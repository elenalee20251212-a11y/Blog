import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'
import { SITE_ROOT } from './markdown-utils.mjs'

const sandbox = path.join(SITE_ROOT, '.cache', `test-categories-sync-${process.pid}-${Date.now()}`)

function run(scriptArgs, { expectSuccess = true } = {}) {
  const result = spawnSync(process.execPath, scriptArgs, {
    cwd: sandbox,
    encoding: 'utf8',
    env: { ...process.env, BLOG_BATCH_MODE: '1', BLOG_SKIP_DEV_NOTIFICATION: '1' }
  })
  const combined = `${result.stdout}\n${result.stderr}`.trim()
  if (expectSuccess && result.status !== 0) {
    throw new Error(`Expected success for node ${scriptArgs.join(' ')} (exit ${result.status}):\n${combined}`)
  }
  if (!expectSuccess && result.status === 0) {
    throw new Error(`Expected failure for node ${scriptArgs.join(' ')}:\n${combined}`)
  }
  return { ...result, combined }
}

function writeCategory(relPath, title, order, body = '') {
  const parts = relPath.split('/')
  const id = parts.at(-1)
  const dir = path.join(sandbox, 'content', 'categories', ...parts)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(
    path.join(dir, `${id}.md`),
    `---\ntitle: ${JSON.stringify(title)}\nlayout: doc\ncategory: ${relPath}\norder: ${order}\n---\n\n# ${title}\n\n${body}\n`,
    'utf8'
  )
}

function writeArticle(relGroup, id, category, extraBody = '', extraFm = '') {
  const dir = relGroup
    ? path.join(sandbox, 'content', 'articles', ...relGroup.split('/'), id)
    : path.join(sandbox, 'content', 'articles', id)
  fs.mkdirSync(dir, { recursive: true })
  const file = path.join(dir, `${id}.md`)
  fs.writeFileSync(
    file,
    `---\ntitle: ${JSON.stringify(id)}\ndate: 2026-10-01\narticleId: ${id}\ncategory: ${category}\n${extraFm}---\n\n${extraBody}\n`,
    'utf8'
  )
  return file
}

function writeTree(tree, changes = []) {
  fs.writeFileSync(
    path.join(sandbox, 'category-tree.yml'),
    YAML.stringify({ changes, tree }, { lineWidth: 0 }),
    'utf8'
  )
}

try {
  fs.mkdirSync(sandbox, { recursive: true })
  for (const file of ['blog.mjs', 'package.json']) {
    fs.copyFileSync(path.join(SITE_ROOT, file), path.join(sandbox, file))
  }
  for (const dir of ['scaffolds', 'scripts']) {
    fs.cpSync(path.join(SITE_ROOT, dir), path.join(sandbox, dir), { recursive: true })
  }
  fs.cpSync(path.join(SITE_ROOT, 'content', 'public'), path.join(sandbox, 'content', 'public'), { recursive: true })
  fs.cpSync(path.join(SITE_ROOT, 'content', 'articles', '[__article_page]'), path.join(sandbox, 'content', 'articles', '[__article_page]'), { recursive: true })
  fs.cpSync(path.join(SITE_ROOT, 'content', 'categories', '[__category_path]'), path.join(sandbox, 'content', 'categories', '[__category_path]'), { recursive: true })

  fs.writeFileSync(
    path.join(sandbox, 'site.yml'),
    YAML.stringify({
      title: 'Test Blog',
      description: 'Test',
      typography: { contentSize: { mobile: 15, desktop: 18 }, homeSize: { mobile: 16, desktop: 18 } },
      content: { defaultCategory: 'misc/inbox/unclassified' }
    }),
    'utf8'
  )

  const initialTree = [
    {
      id: 'math',
      title: '数学',
      children: [
        {
          id: 'alg',
          title: '代数',
          children: [
            { id: 's1', title: '系列一' },
            { id: 's2', title: '系列二' },
            { id: 's3', title: '系列三' }
          ]
        },
        {
          id: 'nt',
          title: '数论',
          children: [{ id: 'local', title: '局部域' }]
        }
      ]
    },
    {
      id: 'misc',
      title: '杂项',
      children: [
        {
          id: 'inbox',
          title: '待整理',
          children: [{ id: 'unclassified', title: '待分类' }]
        }
      ]
    }
  ]

  writeCategory('math', '数学', 1, '数学总介绍')
  writeCategory('math/alg', '代数', 1, '代数介绍')
  writeCategory('math/alg/s1', '系列一', 1, '系列一介绍')
  writeCategory('math/alg/s2', '系列二', 2, '系列二介绍')
  writeCategory('math/alg/s3', '系列三', 3, '系列三介绍')
  writeCategory('math/nt', '数论', 2, '数论介绍')
  writeCategory('math/nt/local', '局部域', 1, '局部域介绍')
  writeCategory('misc', '杂项', 2)
  writeCategory('misc/inbox', '待整理', 1)
  writeCategory('misc/inbox/unclassified', '待分类', 1)
  writeTree(initialTree)

  // 在分类目录下放直接附件和嵌套子目录附件，验证同步重建不丢失
  const s3Dir = path.join(sandbox, 'content', 'categories', 'math', 'alg', 's3')
  fs.mkdirSync(path.join(s3Dir, 'assets', 'nested'), { recursive: true })
  fs.writeFileSync(path.join(s3Dir, 'cover.txt'), 'direct-file', 'utf8')
  fs.writeFileSync(path.join(s3Dir, 'assets', 'nested', 'diagram.svg'), '<svg/>', 'utf8')

  const a1 = writeArticle('代数/书一', 'art-1', 'math/alg/s1', '链接到 /categories/math/alg/s1/ 和 /categories/math/alg/s2/')
  const a2 = writeArticle('', 'art-2', 'math/alg/s2', '正文')
  const a3 = writeArticle('books', 'art-3', 'math/alg/s3', '草稿正文', 'draft: true\n')

  // 1. 首次同步与幂等检查
  run(['scripts/categories.mjs', 'sync'])
  const noop = run(['scripts/categories.mjs', 'sync'])
  assert.match(noop.stdout, /没有发现文章或分类变化/)

  // 2. 多跳合并链 s1 -> s2 -> s3，同时改名 s3 -> s3-final，验证附件子目录、嵌套文章与草稿全部同步
  const treeAfterChain = structuredClone(initialTree)
  treeAfterChain[0].children[0].children = [{ id: 's3-final', title: '合并终极系列' }]
  writeTree(treeAfterChain, [
    { merge: { from: 'math/alg/s1', into: 'math/alg/s2' } },
    { merge: { from: 'math/alg/s2', into: 'math/alg/s3' } },
    { rename: { from: 'math/alg/s3', to: 'math/alg/s3-final' } }
  ])
  run(['scripts/categories.mjs', 'sync'])
  assert.match(fs.readFileSync(a1, 'utf8'), /category:\s*math\/alg\/s3-final/)
  assert.match(fs.readFileSync(a1, 'utf8'), /\/categories\/math\/alg\/s3-final\//)
  assert.match(fs.readFileSync(a2, 'utf8'), /category:\s*math\/alg\/s3-final/)
  assert.match(fs.readFileSync(a3, 'utf8'), /category:\s*math\/alg\/s3-final/, '草稿的 category 也应随合并链更新')
  const finalDir = path.join(sandbox, 'content', 'categories', 'math', 'alg', 's3-final')
  assert.ok(fs.existsSync(path.join(finalDir, 'cover.txt')), '直接附件应保留')
  assert.ok(fs.existsSync(path.join(finalDir, 'assets', 'nested', 'diagram.svg')), '嵌套附件子目录应保留')
  assert.match(fs.readFileSync(path.join(finalDir, 's3-final.md'), 'utf8'), /系列三介绍/, '分类介绍正文应保留')

  // 3. 一次 undo 完整恢复嵌套分组文章、草稿、附件与树
  run(['scripts/categories.mjs', 'undo'])
  assert.match(fs.readFileSync(a1, 'utf8'), /category:\s*math\/alg\/s1/)
  assert.match(fs.readFileSync(a2, 'utf8'), /category:\s*math\/alg\/s2/)
  assert.match(fs.readFileSync(a3, 'utf8'), /category:\s*math\/alg\/s3/)
  assert.ok(fs.existsSync(path.join(s3Dir, 'assets', 'nested', 'diagram.svg')))

  // 4. 合并后删除接收方：仍有文章指向来源时必须报错并保留原状
  const treeRemoveBad = structuredClone(initialTree)
  treeRemoveBad[0].children[0].children = [{ id: 's3', title: '系列三' }]
  writeTree(treeRemoveBad, [
    { merge: { from: 'math/alg/s1', into: 'math/alg/s2' } },
    { remove: { category: 'math/alg/s2' } }
  ])
  const badRemove = run(['scripts/categories.mjs', 'sync'], { expectSuccess: false })
  assert.match(badRemove.combined, /仍包含文章/)
  assert.ok(fs.existsSync(path.join(sandbox, 'content', 'categories', 'math', 'alg', 's1', 's1.md')))

  // 先将 a1、a2 改到 s3 且移除 s1/s2 链接后，再次执行 s1 -> s2 并 remove s2 应成功
  fs.writeFileSync(a1, fs.readFileSync(a1, 'utf8').replace('math/alg/s1', 'math/alg/s3').replace(/\/categories\/math\/alg\/s[12]\//g, ''), 'utf8')
  fs.writeFileSync(a2, fs.readFileSync(a2, 'utf8').replace('math/alg/s2', 'math/alg/s3'), 'utf8')
  run(['scripts/categories.mjs', 'sync'])
  assert.ok(!fs.existsSync(path.join(sandbox, 'content', 'categories', 'math', 'alg', 's1')))
  assert.ok(!fs.existsSync(path.join(sandbox, 'content', 'categories', 'math', 'alg', 's2')))

  // 5. 同时修改分类树标题与文章归属（双阶段单事务）-> 一次 undo 完整撤销两阶段
  const dualTree = YAML.parse(fs.readFileSync(path.join(sandbox, 'category-tree.yml'), 'utf8')).tree
  dualTree[0].children[1].children[0].title = '局部域（新版）'
  writeTree(dualTree, [])
  fs.writeFileSync(a2, fs.readFileSync(a2, 'utf8').replace('math/alg/s3', 'math/nt/local'), 'utf8')
  run(['scripts/categories.mjs', 'sync'])
  assert.match(fs.readFileSync(path.join(sandbox, 'content', 'categories', 'math', 'nt', 'local', 'local.md'), 'utf8'), /局部域（新版）/)
  assert.match(fs.readFileSync(a2, 'utf8'), /category:\s*math\/nt\/local/)

  // 6. undo 冲突保护：事后手工编辑文章后 undo 必须拒绝覆盖
  const a2AfterSync = fs.readFileSync(a2, 'utf8')
  fs.writeFileSync(a2, `${a2AfterSync}\n手工追加内容\n`, 'utf8')
  const conflictUndo = run(['scripts/categories.mjs', 'undo'], { expectSuccess: false })
  assert.match(conflictUndo.combined, /为避免覆盖新内容/)
  fs.writeFileSync(a2, a2AfterSync, 'utf8')

  const dualUndo = run(['scripts/categories.mjs', 'undo'])
  assert.match(dualUndo.stdout, /分类树与文章归属同步/)
  assert.match(fs.readFileSync(path.join(sandbox, 'content', 'categories', 'math', 'nt', 'local', 'local.md'), 'utf8'), /title:\s*局部域/)
  assert.match(fs.readFileSync(a2, 'utf8'), /category:\s*math\/alg\/s3/)

  // 7. 文章引用尚未存在的新三级分类路径 -> 自动补建分类页并写回 tree
  fs.writeFileSync(a2, fs.readFileSync(a2, 'utf8').replace('math/alg/s3', 'math/nt/class-field'), 'utf8')
  run(['scripts/categories.mjs', 'sync'])
  assert.ok(fs.existsSync(path.join(sandbox, 'content', 'categories', 'math', 'nt', 'class-field', 'class-field.md')))
  assert.match(fs.readFileSync(path.join(sandbox, 'category-tree.yml'), 'utf8'), /id:\s*class-field/)

  // 8. 崩溃恢复：构造中途崩溃的 pending-*（带 committing 标记与篡改后的文章），下次 sync 启动前自动回滚
  const historyDir = path.join(sandbox, '.category-history')
  const fakePending = path.join(historyDir, 'pending-99999-1')
  fs.mkdirSync(path.join(fakePending, 'articles'), { recursive: true })
  fs.mkdirSync(path.join(fakePending, 'pre-sync-articles'), { recursive: true })
  fs.cpSync(path.join(sandbox, 'content', 'categories'), path.join(fakePending, 'categories'), { recursive: true })
  fs.copyFileSync(path.join(sandbox, 'site.yml'), path.join(fakePending, 'site.yml'))
  fs.copyFileSync(path.join(sandbox, 'category-tree.yml'), path.join(fakePending, 'requested-tree.yml'))
  fs.copyFileSync(path.join(historyDir, 'state.json'), path.join(fakePending, 'state.json'))
  fs.copyFileSync(a2, path.join(fakePending, 'pre-sync-articles', 'art-2.md'))
  fs.copyFileSync(a2, path.join(fakePending, 'articles', 'art-2.md'))
  const a2BeforeCrash = fs.readFileSync(a2, 'utf8')
  fs.writeFileSync(
    path.join(fakePending, 'manifest.json'),
    JSON.stringify({ kind: '中断测试', affectedArticles: ['art-2'], articlePaths: { 'art-2': 'content/articles/art-2/art-2.md' } }),
    'utf8'
  )
  fs.writeFileSync(path.join(fakePending, 'committing'), '99999', 'utf8')

  // 8a. 检测到上次中断遗留的 committing 备份目录时：直接停下提示备份路径，绝不自动覆盖作者当前文件
  fs.writeFileSync(a2, `${a2BeforeCrash}\nUSER_POST_CRASH_EDIT\n`, 'utf8')
  const blockedRecovery = run(['scripts/categories.mjs', 'sync'], { expectSuccess: false })
  assert.match(blockedRecovery.combined, /检测到上次未完成的分类同步备份目录/)
  assert.ok(fs.readFileSync(a2, 'utf8').includes('USER_POST_CRASH_EDIT'), '遇到中断残留时绝不能自动覆盖作者当前文章')
  assert.ok(fs.existsSync(fakePending), '遇到中断残留时应保留备份目录供核对')
  // 用户确认后删掉备份目录，恢复正常同步
  fs.rmSync(fakePending, { recursive: true, force: true })
  fs.writeFileSync(a2, a2BeforeCrash, 'utf8')
  run(['scripts/categories.mjs', 'sync'])

  // 9. 对抗边界回归：$& 标题转义、代码块内分类链接隔离、分类 wikilink 同步、仅改大小写改名、undo 中途崩溃恢复
  const advArt = path.join(sandbox, 'content', 'articles', '书籍A', 'art-adv', 'art-adv.md')
  fs.mkdirSync(path.dirname(advArt), { recursive: true })
  fs.writeFileSync(
    advArt,
    [
      '---',
      'title: "对抗测试"',
      'date: 2026-10-05',
      'articleId: art-adv',
      'category: math/nt/class-field',
      '---',
      '',
      '真实链接：[类域论](/categories/math/nt/class-field/)',
      '分类引用：[[../../../categories/math/nt/class-field/class-field.md|类域论页]]',
      '',
      '```markdown',
      '代码块原样保留：/categories/math/nt/class-field/',
      '待删分类示例：/categories/math/nt/local/',
      '```',
      '',
      '行内代码原样保留：`/categories/math/nt/class-field/`'
    ].join('\n'),
    'utf8'
  )
  run(['scripts/categories.mjs', 'sync'])

  const advTree = YAML.parse(fs.readFileSync(path.join(sandbox, 'category-tree.yml'), 'utf8')).tree
  const ntNode = advTree[0].children.find((c) => c.id === 'nt')
  ntNode.children = ntNode.children.filter((c) => c.id !== 'local')
  const cfNode = ntNode.children.find((c) => c.id === 'class-field')
  cfNode.id = 'Class-Field-V2'
  cfNode.title = '$p$-进 & $& 专题'
  writeTree(advTree, [
    { remove: { category: 'math/nt/local' } },
    { rename: { from: 'math/nt/class-field', to: 'math/nt/Class-Field-V2' } }
  ])
  run(['scripts/categories.mjs', 'sync'])

  const advArtAfter = fs.readFileSync(advArt, 'utf8')
  assert.ok(advArtAfter.includes('[类域论](/categories/math/nt/Class-Field-V2/)'), '正文路由链接应更新')
  assert.ok(advArtAfter.includes('[[../../../categories/math/nt/Class-Field-V2/Class-Field-V2.md|类域论页]]'), '指向被改名分类 .md 的 wikilink 应完整更新目录与文件名')
  assert.ok(advArtAfter.includes('代码块原样保留：/categories/math/nt/class-field/'), '围栏代码块内分类链接不应被改写')
  assert.ok(advArtAfter.includes('`/categories/math/nt/class-field/`'), '行内代码内分类链接不应被改写')
  const cfPage = fs.readFileSync(path.join(sandbox, 'content', 'categories', 'math', 'nt', 'Class-Field-V2', 'Class-Field-V2.md'), 'utf8')
  assert.equal(cfPage.split(/\r?\n/).find((l) => l.startsWith('# ')), '# $p$-进 & $& 专题', '分类标题中的 $& 不应触发 JS replace 展开')

  // 模拟 undo 中途中断（undo-rollback-* 带 committing 标记）：停下提示不擅自覆盖；缺失分类目录时从 categories-displaced-* 归位
  const fakeUndoRb = path.join(historyDir, 'undo-rollback-88888-1')
  fs.mkdirSync(path.join(fakeUndoRb, 'articles'), { recursive: true })
  fs.cpSync(path.join(sandbox, 'content', 'categories'), path.join(fakeUndoRb, 'categories'), { recursive: true })
  fs.copyFileSync(path.join(sandbox, 'site.yml'), path.join(fakeUndoRb, 'site.yml'))
  fs.copyFileSync(path.join(sandbox, 'category-tree.yml'), path.join(fakeUndoRb, 'category-tree.yml'))
  fs.copyFileSync(path.join(historyDir, 'state.json'), path.join(fakeUndoRb, 'state.json'))
  fs.writeFileSync(path.join(fakeUndoRb, 'committing'), '88888', 'utf8')
  const mathPage = path.join(sandbox, 'content', 'categories', 'math', 'math.md')
  const mathOrig = fs.readFileSync(mathPage, 'utf8')
  fs.writeFileSync(mathPage, `${mathOrig}\nUSER_EDITED_AFTER_UNDO_CRASH\n`, 'utf8')
  const blockedUndoRb = run(['scripts/categories.mjs', 'sync'], { expectSuccess: false })
  assert.match(blockedUndoRb.combined, /检测到上次未完成的分类撤销备份目录/)
  assert.ok(fs.readFileSync(mathPage, 'utf8').includes('USER_EDITED_AFTER_UNDO_CRASH'))
  fs.rmSync(fakeUndoRb, { recursive: true, force: true })
  fs.writeFileSync(mathPage, mathOrig, 'utf8')

  // 若 content/categories 自身缺失且存在 categories-displaced-*，启动时把缺失目录归位
  const displacedDir = path.join(sandbox, '.cache', 'categories-displaced-77777-1')
  fs.renameSync(path.join(sandbox, 'content', 'categories'), displacedDir)
  const restoredMissing = run(['scripts/categories.mjs', 'sync'])
  assert.match(restoredMissing.combined, /正在恢复缺失目录/)
  assert.ok(fs.existsSync(mathPage))

  console.log('Category sync transaction, merge chain, nested resources, dual undo, adversarial guards, and interrupted-backup guard checks passed (10 suites)')
} finally {
  fs.rmSync(sandbox, { recursive: true, force: true })
}
