import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { resolveConfig } from 'vitepress'
import { SITE_ROOT } from './markdown-utils.mjs'

const sandbox = path.join(SITE_ROOT, '.cache', `test-cli-e2e-${process.pid}-${Date.now()}`)

function runCli(args, { expectSuccess = true } = {}) {
  const result = spawnSync(process.execPath, ['blog.mjs', ...args], {
    cwd: sandbox,
    encoding: 'utf8',
    env: { ...process.env, BLOG_BATCH_MODE: '1', BLOG_SKIP_DEV_NOTIFICATION: '1' }
  })
  const combined = `${result.stdout}\n${result.stderr}`.trim()
  if (expectSuccess && result.status !== 0) {
    throw new Error(`CLI failed (exit ${result.status}): node blog.mjs ${args.join(' ')}\n${combined}`)
  }
  if (!expectSuccess && result.status === 0) {
    throw new Error(`CLI unexpectedly succeeded: node blog.mjs ${args.join(' ')}\n${combined}`)
  }
  return { ...result, combined }
}

function runScript(script, args, { expectSuccess = true } = {}) {
  const result = spawnSync(process.execPath, [script, ...args], {
    cwd: sandbox,
    encoding: 'utf8',
    env: { ...process.env, BLOG_BATCH_MODE: '1', BLOG_SKIP_DEV_NOTIFICATION: '1' }
  })
  const combined = `${result.stdout}\n${result.stderr}`.trim()
  if (expectSuccess && result.status !== 0) {
    throw new Error(`Script failed (exit ${result.status}): node ${script} ${args.join(' ')}\n${combined}`)
  }
  if (!expectSuccess && result.status === 0) {
    throw new Error(`Script unexpectedly succeeded: node ${script} ${args.join(' ')}\n${combined}`)
  }
  return { ...result, combined }
}

try {
  fs.mkdirSync(sandbox, { recursive: true })
  for (const file of ['blog.mjs', 'package.json', 'site.yml', 'category-tree.yml']) {
    fs.copyFileSync(path.join(SITE_ROOT, file), path.join(sandbox, file))
  }
  for (const dir of ['scaffolds', 'scripts']) {
    fs.cpSync(path.join(SITE_ROOT, dir), path.join(sandbox, dir), { recursive: true })
  }
  fs.cpSync(path.join(SITE_ROOT, 'content', 'categories'), path.join(sandbox, 'content', 'categories'), { recursive: true })
  fs.cpSync(path.join(SITE_ROOT, 'content', 'public'), path.join(sandbox, 'content', 'public'), { recursive: true })
  fs.cpSync(path.join(SITE_ROOT, 'content', 'articles', '[__article_page]'), path.join(sandbox, 'content', 'articles', '[__article_page]'), { recursive: true })
  fs.copyFileSync(path.join(SITE_ROOT, 'content', 'index.md'), path.join(sandbox, 'content', 'index.md'))
  fs.mkdirSync(path.join(sandbox, 'content', 'tags'), { recursive: true })
  fs.copyFileSync(path.join(SITE_ROOT, 'content', 'tags', 'index.md'), path.join(sandbox, 'content', 'tags', 'index.md'))
  fs.cpSync(path.join(SITE_ROOT, 'content', '.vitepress'), path.join(sandbox, 'content', '.vitepress'), {
    recursive: true,
    filter: (src) => !/[\\/](?:cache|dist)(?:[\\/]|$)/.test(src)
  })

  // 1. 帮助、简写与非法参数拦截
  assert.match(runCli(['h']).stdout, /高频日常/)
  assert.match(runCli(['h', 'd']).stdout, /deploy/)
  assert.match(runCli(['h', 's']).stdout, /server/)
  assert.match(runCli(['group', '--help']).stdout, /本地分组/)
  runCli(['nonexistent-command'], { expectSuccess: false })
  runCli(['n'], { expectSuccess: false })
  runCli(['n', 'draft'], { expectSuccess: false })
  runCli(['f'], { expectSuccess: false })
  runCli(['group', 'only-one-arg'], { expectSuccess: false })
  runCli(['rename', 'only-one-arg'], { expectSuccess: false })
  runCli(['remove'], { expectSuccess: false })
  runCli(['restore', 'draft'], { expectSuccess: false })

  // 2. 新建文章：平铺、中文嵌套分组、英文嵌套草稿、命名冲突与非法 ID 拦截
  runCli(['n', 'alpha-note'])
  runCli(['n', '代数几何/第一卷/beta-note'])
  runCli(['n', 'draft', 'books/gamma-draft'])

  runCli(['n', 'ALPHA-NOTE'], { expectSuccess: false })
  runCli(['n', 'alpha-note/nested-inside-article'], { expectSuccess: false })
  runCli(['n', 'bad_underscore_id'], { expectSuccess: false })
  runCli(['n', '../escape-id'], { expectSuccess: false })

  const alphaFile = path.join(sandbox, 'content/articles/alpha-note/alpha-note.md')
  const betaFile = path.join(sandbox, 'content/articles/代数几何/第一卷/beta-note/beta-note.md')
  const gammaFile = path.join(sandbox, 'content/articles/books/gamma-draft/gamma-draft.md')
  assert.ok(fs.existsSync(alphaFile))
  assert.ok(fs.existsSync(betaFile))
  assert.match(fs.readFileSync(gammaFile, 'utf8'), /draft:\s*true/)

  // 写入双向站内引用、路由链接及代码块示例（验证改名与分组移动不改写代码块）
  fs.appendFileSync(
    alphaFile,
    '\n引用 [[../代数几何/第一卷/beta-note/beta-note.md|Beta]] 与 /articles/beta-note/\n\n```md\n[[../代数几何/第一卷/beta-note/beta-note.md]]\n```\n'
  )
  fs.appendFileSync(betaFile, '\n返回 [[../../../alpha-note/alpha-note.md|Alpha]]\n')

  // 3. VitePress resolveConfig 实测：嵌套中英文分组文章生成正确动态路由，草稿不生成公开页面
  const vpConfig = await resolveConfig(path.join(sandbox, 'content'))
  assert.ok(vpConfig.pages.includes('articles/alpha-note/index.md'))
  assert.ok(vpConfig.pages.includes('articles/beta-note/index.md'))
  assert.ok(!vpConfig.pages.includes('articles/gamma-draft/index.md'), 'draft: true 草稿不得进入 VitePress 页面集合')
  assert.ok(!vpConfig.pages.some((page) => page.includes('代数几何')), 'raw 源文件路径必须被 srcExclude 排除')

  // 4. find / list / drafts / publish
  assert.match(runCli(['f', 'beta']).stdout, /代数几何\/第一卷\/beta-note\/beta-note\.md/)
  assert.match(runCli(['ls']).stdout, /共 3 篇/)
  assert.match(runCli(['ls', '--drafts']).stdout, /gamma-draft/)
  assert.doesNotMatch(runCli(['ls', '--drafts']).stdout, /alpha-note/)
  assert.match(runCli(['drafts']).stdout, /gamma-draft/)

  runCli(['publish', 'gamma-draft'])
  assert.doesNotMatch(fs.readFileSync(gammaFile, 'utf8'), /draft:\s*true/)
  runCli(['publish', 'gamma-draft'], { expectSuccess: false })
  assert.match(runCli(['drafts']).stdout, /没有草稿/)

  // 5. group 本地分组迁移（嵌套 <-> 根目录 `.`）与双向 wikilink 自动重算
  runCli(['group', 'beta-note', 'books/serre'])
  const groupedBeta = path.join(sandbox, 'content/articles/books/serre/beta-note/beta-note.md')
  assert.ok(fs.existsSync(groupedBeta))
  assert.ok(!fs.existsSync(betaFile))
  assert.ok(fs.readFileSync(alphaFile, 'utf8').includes('引用 [[../books/serre/beta-note/beta-note.md|Beta]]'))
  assert.ok(fs.readFileSync(alphaFile, 'utf8').includes('```md\n[[../代数几何/第一卷/beta-note/beta-note.md]]\n```'), '代码块内 wikilink 示例不得被改写')
  assert.ok(fs.readFileSync(groupedBeta, 'utf8').includes('[[../../../alpha-note/alpha-note.md|Alpha]]'))

  runCli(['group', 'beta-note', '.'])
  const rootBeta = path.join(sandbox, 'content/articles/beta-note/beta-note.md')
  assert.ok(fs.existsSync(rootBeta))
  assert.ok(fs.readFileSync(alphaFile, 'utf8').includes('引用 [[../beta-note/beta-note.md|Beta]]'))
  assert.ok(fs.readFileSync(rootBeta, 'utf8').includes('[[../alpha-note/alpha-note.md|Alpha]]'))

  // 6. 嵌套分组内 rename
  runCli(['group', 'beta-note', 'books/serre'])
  runCli(['rename', 'beta-note', 'beta-v2'])
  const renamedBeta = path.join(sandbox, 'content/articles/books/serre/beta-v2/beta-v2.md')
  assert.ok(fs.existsSync(renamedBeta))
  assert.match(fs.readFileSync(renamedBeta, 'utf8'), /articleId:\s*beta-v2/)
  assert.ok(fs.readFileSync(alphaFile, 'utf8').includes('[[../books/serre/beta-v2/beta-v2.md|Beta]]'))
  assert.ok(fs.readFileSync(alphaFile, 'utf8').includes('/articles/beta-v2/'))

  // 7. remove / trash / restore article（非交互缺 --yes 拒绝；带 --yes 报反链并移入回收区；恢复回到原分组）
  runCli(['remove', 'beta-v2'], { expectSuccess: false })
  fs.writeFileSync(alphaFile, fs.readFileSync(alphaFile, 'utf8').replace(' 与 /articles/beta-v2/', ''), 'utf8')
  const rmOut = runCli(['remove', 'beta-v2', '--yes'])
  assert.match(rmOut.stdout, /alpha-note\.md/)
  assert.ok(!fs.existsSync(renamedBeta))
  assert.match(runCli(['trash']).stdout, /beta-v2-/)
  const trashEntry = fs.readdirSync(path.join(sandbox, '.trash', 'articles')).find((name) => name.startsWith('beta-v2-'))
  runScript('scripts/blog.mjs', ['restore', 'article', '--entry', trashEntry])
  assert.ok(fs.existsSync(renamedBeta), '恢复的文章必须回到原先的 books/serre/ 本地分组')
  assert.ok(!fs.existsSync(path.join(path.dirname(renamedBeta), '.trash-meta.json')))

  // 8. check-content 负向分支校验（畸形目录、非法 draft 类型、越界相对资源链接）
  const malformedDir = path.join(sandbox, 'content', 'articles', 'broken-dir')
  fs.mkdirSync(malformedDir, { recursive: true })
  fs.writeFileSync(path.join(malformedDir, 'wrong-name.md'), '# oops', 'utf8')
  assert.match(runScript('scripts/check-content.mjs', [], { expectSuccess: false }).combined, /缺少同名 Markdown 文件/)
  fs.rmSync(malformedDir, { recursive: true, force: true })

  const savedGamma = fs.readFileSync(gammaFile, 'utf8')
  fs.writeFileSync(gammaFile, savedGamma.replace('category:', 'draft: "yes"\ncategory:'), 'utf8')
  assert.match(runScript('scripts/check-content.mjs', [], { expectSuccess: false }).combined, /draft 必须是布尔值/)
  fs.writeFileSync(gammaFile, `${savedGamma}\n![越界](../gamma-draft-sibling/leak.png)\n`, 'utf8')
  assert.match(runScript('scripts/check-content.mjs', [], { expectSuccess: false }).combined, /本地链接越出文章目录/)
  fs.writeFileSync(gammaFile, savedGamma, 'utf8')
  runScript('scripts/check-content.mjs', [])

  // 9. clean
  runCli(['u'])
  runCli(['clean'])
  assert.ok(!fs.existsSync(path.join(sandbox, '.cache', 'content-store.json')))

  // 10. 对抗边界与跨功能组合回归：$& 标题、UTF-8 BOM、YAML 特殊标签、路径穿越与回滚保元数据、同包辅助文档双向重算、Windows 保留名、refreshFile 隔离与草稿嵌入拦截
  runScript('scripts/blog.mjs', ['draft', 'new', 'adv-dollar', '$A_1$ & $& cost $$50', '--tags', 'a: b, [x], #hash, true'])
  const advDollarFile = path.join(sandbox, 'content/articles/adv-dollar/adv-dollar.md')
  fs.writeFileSync(advDollarFile, `\uFEFF${fs.readFileSync(advDollarFile, 'utf8')}`, 'utf8')
  runCli(['publish', 'adv-dollar'])
  runCli(['rename', 'adv-dollar', 'Adv-Dollar-V2'])
  const advDollarV2 = path.join(sandbox, 'content/articles/Adv-Dollar-V2/Adv-Dollar-V2.md')
  assert.ok(fs.existsSync(advDollarV2))
  assert.match(fs.readFileSync(advDollarV2, 'utf8'), /title: "\$A_1\$ & \$& cost \$\$50"/)
  assert.match(fs.readFileSync(advDollarV2, 'utf8'), /- "a: b"/)
  assert.match(fs.readFileSync(advDollarV2, 'utf8'), /- "#hash"/)
  assert.match(fs.readFileSync(advDollarV2, 'utf8'), /- "true"/)

  // restore 路径穿越拒绝 + 校验失败回滚保留 .trash-meta.json
  assert.match(runScript('scripts/blog.mjs', ['restore', 'article', '--entry', '../../scripts'], { expectSuccess: false }).combined, /回收区条目名无效/)
  runCli(['group', 'Adv-Dollar-V2', '回滚组'])
  runCli(['remove', 'Adv-Dollar-V2', '--yes'])
  const advTrashEntry = fs.readdirSync(path.join(sandbox, '.trash', 'articles')).find((name) => name.startsWith('Adv-Dollar-V2-'))
  const siteOrigText = fs.readFileSync(path.join(sandbox, 'site.yml'), 'utf8')
  fs.writeFileSync(path.join(sandbox, 'site.yml'), siteOrigText.replace('mobile: 15', 'mobile: 99'), 'utf8')
  runScript('scripts/blog.mjs', ['restore', 'article', '--entry', advTrashEntry], { expectSuccess: false })
  assert.ok(fs.existsSync(path.join(sandbox, '.trash', 'articles', advTrashEntry, '.trash-meta.json')), 'restore 回滚时必须完整保留 .trash-meta.json')
  runCli(['n', 'orphan-a/orphan-b/fail-art'], { expectSuccess: false })
  assert.ok(!fs.existsSync(path.join(sandbox, 'content/articles/orphan-a')), '新建文章回滚时必须清理空父分组目录')
  fs.writeFileSync(path.join(sandbox, 'site.yml'), siteOrigText, 'utf8')

  // Windows 保留名与尾点拦截
  runCli(['n', 'CON/reserved-art'], { expectSuccess: false })
  runCli(['n', 'bad-dot./dot-art'], { expectSuccess: false })

  // 同包辅助 Markdown（appendix.md）随 group + rename 双向重算、缺失目标重算、代码块保护
  const bundleSub = path.join(path.dirname(renamedBeta), 'appendix.md')
  fs.writeFileSync(bundleSub, '---\ntitle: Appendix\n---\n\n指向 Alpha：[[../../../alpha-note/alpha-note.md|Alpha]]\n\n## Setup\n\n```bash\n# Bash Comment\necho ok\n```\n\nAFTER_BASH_KEEP\n', 'utf8')
  fs.appendFileSync(renamedBeta, '\n缺失未来文：[[../../../future-note/future-note.md|Future]]\n', 'utf8')
  fs.appendFileSync(alphaFile, '\n附文档：[[../books/serre/beta-v2/appendix.md|App]]\n\n```md\n/articles/beta-v2/\n```\n\n> ~~~md\n> [[../books/serre/beta-v2/beta-v2.md]]\n> ~~~\n', 'utf8')
  runCli(['group', 'beta-v2', '书架/深层/卷二'])
  runCli(['rename', 'beta-v2', 'beta-v3'])
  const movedBeta3 = path.join(sandbox, 'content/articles/书架/深层/卷二/beta-v3/beta-v3.md')
  const movedAppendix = path.join(sandbox, 'content/articles/书架/深层/卷二/beta-v3/appendix.md')
  assert.ok(fs.readFileSync(alphaFile, 'utf8').includes('[[../书架/深层/卷二/beta-v3/appendix.md|App]]'))
  assert.ok(fs.readFileSync(alphaFile, 'utf8').includes('```md\n/articles/beta-v2/\n```'), '代码块内旧路由不应被 rename 篡改')
  assert.ok(fs.readFileSync(alphaFile, 'utf8').includes('> [[../books/serre/beta-v2/beta-v2.md]]'), '引用块波浪线围栏内 wikilink 不应被篡改')
  assert.ok(fs.readFileSync(movedAppendix, 'utf8').includes('[[../../../../alpha-note/alpha-note.md|Alpha]]'))
  assert.ok(fs.readFileSync(movedBeta3, 'utf8').includes('[[../../../../future-note/future-note.md|Future]]'))

  // refreshFile 忽略同包辅助 .md + renderEmbed 禁止嵌入草稿且不被 bash # 注释截断
  runCli(['n', 'draft', 'secret-draft'])
  fs.appendFileSync(path.join(sandbox, 'content/articles/secret-draft/secret-draft.md'), '\nSECRET_DRAFT_CONTENT\n', 'utf8')
  const runtimeProbe = `
    import path from 'node:path'
    import assert from 'node:assert/strict'
    import { createMarkdownRenderer } from 'vitepress'
    import { getContentStore } from './scripts/content-store.mjs'
    import { internalReferences } from './content/.vitepress/markdown-internal-references.mjs'
    import { markdownPreviewEnhancedCore, markdownPreviewEnhancedHeadingText, markdownPreviewEnhancedSlugify } from './content/.vitepress/markdown-mpe-core.mjs'
    import { markdownPreviewEnhancedMath } from './content/.vitepress/markdown-mpe-math.mjs'

    const store = getContentStore({ refresh: true, persist: false })
    const before = store.articles.length
    store.refreshFile(path.resolve('content/articles/书架/深层/卷二/beta-v3/appendix.md'), { persist: false })
    assert.equal(store.articles.length, before, 'refreshFile 不应把同包辅助 .md 注册成独立文章')

    const md = await createMarkdownRenderer(path.resolve('content'), {
      math: false,
      breaks: true,
      anchor: { slugify: markdownPreviewEnhancedSlugify, getTokensText: markdownPreviewEnhancedHeadingText },
      config(i) { markdownPreviewEnhancedCore(i); markdownPreviewEnhancedMath(i); internalReferences(i) }
    })
    const env = { __mpeSourceFile: path.resolve('content/articles/alpha-note/alpha-note.md'), __mpeDynamicPage: 'articles/alpha-note/index.md' }
    const secHtml = md.render('![[../书架/深层/卷二/beta-v3/appendix.md#Setup]]', env)
    assert.ok(secHtml.includes('AFTER_BASH_KEEP'), '嵌入章节不应在 bash 代码块内的 # 注释处被截断')
    const draftEmbedHtml = md.render('![[../secret-draft/secret-draft.md]]', env)
    assert.match(draftEmbedHtml, /Cannot embed draft content/, '公开文章不应嵌入 draft: true 草稿正文')
    assert.ok(!draftEmbedHtml.includes('SECRET_DRAFT_CONTENT'))
  `
  const probeRes = spawnSync(process.execPath, ['--input-type=module', '-e', runtimeProbe], { cwd: sandbox, encoding: 'utf8' })
  assert.equal(probeRes.status, 0, probeRes.stderr || probeRes.stdout)

  // deploy 配置集中校验 + 共享写锁清理失效锁文件
  fs.writeFileSync(path.join(sandbox, 'site.yml'), siteOrigText.replace(/basePath:\s*.+/, 'basePath: /Blog'), 'utf8')
  assert.match(runScript('scripts/check-content.mjs', [], { expectSuccess: false }).combined, /basePath/, 'check-content 应拦截缺少尾斜杠的 deploy.basePath')
  fs.writeFileSync(path.join(sandbox, 'site.yml'), siteOrigText, 'utf8')

  const lockProbe = `
    import fs from 'node:fs'
    import path from 'node:path'
    import assert from 'node:assert/strict'
    import { WRITE_LOCK_PATH, withWriteLock } from './scripts/fs-utils.mjs'
    import { parseDeploymentConfig } from './scripts/site-lib.mjs'

    fs.mkdirSync(path.dirname(WRITE_LOCK_PATH), { recursive: true })
    fs.writeFileSync(WRITE_LOCK_PATH, '99999999', 'utf8')
    let ranInsideLock = false
    withWriteLock(() => {
      assert.equal(fs.existsSync(WRITE_LOCK_PATH), true)
      ranInsideLock = true
    })
    assert.equal(ranInsideLock, true)
    assert.equal(fs.existsSync(WRITE_LOCK_PATH), false, 'withWriteLock 退出后应释放锁文件')

    const deploy = parseDeploymentConfig()
    assert.ok(deploy.basePath.startsWith('/') && deploy.basePath.endsWith('/'))
    assert.ok(deploy.siteUrl.startsWith('https://'))
  `
  const lockProbeRes = spawnSync(process.execPath, ['--input-type=module', '-e', lockProbe], { cwd: sandbox, encoding: 'utf8' })
  assert.equal(lockProbeRes.status, 0, lockProbeRes.stderr || lockProbeRes.stdout)

  // writeFileAtomic 原子写入与失败不遗留临时文件验证
  const atomicProbe = `
    import fs from 'node:fs'
    import path from 'node:path'
    import assert from 'node:assert/strict'
    import { writeFileAtomic } from './scripts/fs-utils.mjs'

    const artDir = path.resolve('content/articles/alpha-note')
    const sample = path.join(artDir, 'alpha-note.md')
    const orig = fs.readFileSync(sample, 'utf8')
    writeFileAtomic(sample, orig, 'utf8')
    assert.equal(fs.readFileSync(sample, 'utf8'), orig)
    assert.throws(() => writeFileAtomic(artDir, 'bad', 'utf8'))
    const leftovers = fs.readdirSync(path.dirname(artDir)).filter((name) => name.endsWith('.tmp'))
    assert.equal(leftovers.length, 0, 'writeFileAtomic 失败后不应残留 .tmp 文件')
  `
  const atomicRes = spawnSync(process.execPath, ['--input-type=module', '-e', atomicProbe], { cwd: sandbox, encoding: 'utf8' })
  assert.equal(atomicRes.status, 0, atomicRes.stderr || atomicRes.stdout)

  console.log('CLI E2E checks passed (12 suites covering all public commands, nested groups, drafts, locks, atomic writes, deploy validation, and adversarial combos)')
} finally {
  fs.rmSync(sandbox, { recursive: true, force: true })
}
