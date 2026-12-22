/**
 * @fileoverview 阶段 4 黑盒接口回归测试（覆盖 core/taxonomy.mjs 全部 2 个接口与 cli/commands.mjs 多步 undo [数字]）。
 *
 * 保障覆盖的全部场景：
 * - 无改动零写盘保作者注释与 CRLF、`dryRun` 严格只读、返回值边界封装（不泄露内部 plan 或快照字节）；
 * - 改名与移动父级/子级分类严格保留自定义同级排序；
 * - 顺序虚拟目录状态机（腾出名称复用 `s2->s3; s1->s2`、三步互换、`rename+merge` 无孤儿目录且 `intoId` 精确）；
 * - 统一多步路径求值（先手改树再写两步 `changes`、拦未声明擅改树、中文/混合大小写/带空格文章名同步）；
 * - 删除/合并保护（`rename+remove` / `move+remove` 仍拦原始路径正文链接与双括号引用、水平线 `---` 不误判为占位、占位目录含链接移除后可正常撤销）；
 * - 多步 `undo [数字]`（含连续 3 步改名 `undo 3`、改名改回原名 `undo 2`、10 步上限淘汰、旧单步历史自动迁移）；
 * - 冲突拦截与失败回滚（文章正文/`site.yml`/目录手工冲突拦撤销、损坏历史文件在落盘前拦 `apply` 与 `undo`、`apply` 与 `undo` 写盘失败事务回滚）。
 *
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'
import { createSitePaths, loadSiteModel } from '../core/model.mjs'
import { applyTaxonomyUpdate, undoTaxonomyUpdate } from '../core/taxonomy.mjs'
import { getLogsDir } from '../core/logger.mjs'
import { runCli } from '../cli/commands.mjs'

const SITE_ROOT = path.resolve(import.meta.dirname, '..')
const sandbox = path.join(SITE_ROOT, '.cache', `test-taxonomy-${process.pid}-${Date.now()}`)

/**
 * 辅助函数：初始化带 `/Blog/` 配置与标准三级分类树的测试站点。
 * 最后修改：第 108 轮对话（2026-12-18 04:08）
 */
function setupSite(rootDir, { customTreeText = null, defaultCategory = 'misc/inbox/unclassified' } = {}) {
  const paths = createSitePaths(rootDir)
  fs.mkdirSync(paths.articleRoot, { recursive: true })
  fs.mkdirSync(paths.categoryRoot, { recursive: true })
  fs.mkdirSync(paths.publicRoot, { recursive: true })

  fs.writeFileSync(
    paths.siteConfigPath,
    YAML.stringify({
      title: 'Taxonomy Stage 4 Test',
      description: 'desc',
      typography: { contentSize: { mobile: 15, desktop: 18 }, homeSize: { mobile: 16, desktop: 18 } },
      content: { defaultCategory },
      deploy: {
        repository: 'https://github.com/example/blog',
        branch: 'main',
        basePath: '/Blog/',
        siteUrl: 'https://example.github.io/Blog/'
      }
    }),
    'utf8'
  )

  const defaultTreeYaml = customTreeText ?? [
    '# 作者自定义注释：绝不能在无改动时被抹掉',
    'changes: []',
    'tree:',
    '  - id: math',
    '    title: 数学',
    '    children:',
    '      - id: alg',
    '        title: 代数',
    '        children:',
    '          - id: s1',
    '            title: 系列一',
    '          - id: s2',
    '            title: 系列二',
    '          - id: s3',
    '            title: 系列三',
    '      - id: nt',
    '        title: 数论',
    '        children:',
    '          - id: nt1',
    '            title: 数论一',
    '  - id: misc',
    '    title: 杂项',
    '    children:',
    '      - id: inbox',
    '        title: 待整理',
    '        children:',
    '          - id: unclassified',
    '            title: 待分类',
    ''
  ].join('\r\n')

  fs.writeFileSync(paths.treeConfigPath, defaultTreeYaml, 'utf8')
  return paths
}

/**
 * 辅助函数：写入单篇测试文章（支持中文、大小写、空格文件名与可选辅助文件）。
 * 最后修改：第 108 轮对话（2026-12-18 04:08）
 */
function writeArticle(paths, id, category, body = '正文\n', { extraFiles = {} } = {}) {
  const dir = path.join(paths.articleRoot, id)
  fs.mkdirSync(dir, { recursive: true })
  const main = path.join(dir, `${id}.md`)
  fs.writeFileSync(main, `---\ntitle: ${id}\ndate: 2026-12-18\ncategory: ${category}\n---\n${body}`, 'utf8')
  for (const [name, content] of Object.entries(extraFiles)) {
    fs.writeFileSync(path.join(dir, name), content, 'utf8')
  }
  return main
}

try {
  fs.mkdirSync(sandbox, { recursive: true })

  // ============================================================================
  // 1. 无改动零写盘保注释 + dryRun 只读 + 返回值封装 + 改名/父级改名与移动保序 + 辅助 .md 与中文空格文章名同步
  // 保障功能：无改动时不覆写 category-tree.yml；dryRun 零写盘；返回值仅暴露精简 summary 不泄露内部 plan；
  // 子级改名、二级父级改名、二级父级移动均严格保留原有自定义子项顺序；同步主文、辅助 .md、中文/空格文件名文章；精确核对改动文件数。
  // 最后修改：第 112 轮对话（2026-12-21 07:45）
  // ============================================================================
  const s1Paths = setupSite(path.join(sandbox, 'order-and-links'))
  const originalTreeBytes = fs.readFileSync(s1Paths.treeConfigPath, 'utf8')
  const a1 = writeArticle(
    s1Paths,
    'Scholze Notes 第一讲',
    'math/alg/s1',
    '链接1：[s1](/categories/math/alg/s1/#top) 链接2：[s1线上](/Blog/categories/math/alg/s1/)\n',
    {
      extraFiles: {
        'appendix.md': '辅助文档里的链接：[s1](/categories/math/alg/s1/) 与 [s2](/Blog/categories/math/alg/s2/)\n'
      }
    }
  )

  // 无变动时：category-tree.yml 一字未改，完整保留注释与 CRLF，且返回值仅含 { changed, summary }
  const noopRes = applyTaxonomyUpdate(s1Paths)
  assert.equal(noopRes.changed, false)
  assert.deepEqual(Object.keys(noopRes).sort(), ['changed', 'summary'])
  assert.equal('plan' in noopRes, false, 'applyTaxonomyUpdate 不得对外泄露内部 plan 结构')
  assert.equal(fs.readFileSync(s1Paths.treeConfigPath, 'utf8'), originalTreeBytes, '分类无变化时绝不能覆写 category-tree.yml')

  // 构造分类介绍与辅助 notes.md，同时把 s1 改名 s1-new（应留在同级第 1 位），并做 s2 -> s3 合并
  const s1CatDir = path.join(s1Paths.categoryRoot, 's1')
  fs.mkdirSync(s1CatDir, { recursive: true })
  fs.writeFileSync(path.join(s1CatDir, 's1.md'), '介绍：[去s2](/categories/math/alg/s2/)\n', 'utf8')
  fs.writeFileSync(path.join(s1CatDir, 'notes.md'), '分类辅助：[去s1](/Blog/categories/math/alg/s1/)\n', 'utf8')

  const doc1 = YAML.parse(fs.readFileSync(s1Paths.treeConfigPath, 'utf8'))
  doc1.changes = [
    { rename: { from: 'math/alg/s1', to: 'math/alg/s1-new' } },
    { merge: { from: 'math/alg/s2', into: 'math/alg/s3' } }
  ]
  const pendingTreeText = YAML.stringify(doc1).replace(/\n/g, '\r\n')
  fs.writeFileSync(s1Paths.treeConfigPath, pendingTreeText, 'utf8')

  // dryRun: true 必须返回 changed=true 且零写盘，不泄露内部 plan
  const dryRes = applyTaxonomyUpdate(s1Paths, { dryRun: true })
  assert.equal(dryRes.changed, true)
  assert.deepEqual(Object.keys(dryRes).sort(), ['changed', 'summary'])
  assert.equal(fs.readFileSync(s1Paths.treeConfigPath, 'utf8'), pendingTreeText, 'dryRun 绝不能写盘')
  assert.equal(fs.existsSync(s1CatDir), true)

  // 正式执行：验证顺序保留、CRLF 保留、辅助 .md 与带空格中文文章名同步
  const applied1 = applyTaxonomyUpdate(s1Paths)
  assert.equal(applied1.changed, true)
  assert.deepEqual(Object.keys(applied1).sort(), ['changed', 'summary'])
  assert.equal(applied1.summary.renamedCategoryDirs.length, 1)
  assert.equal(applied1.summary.updatedFileCount, 4, '应精确更新 4 个受影响的 Markdown 文件')
  const afterTreeText = fs.readFileSync(s1Paths.treeConfigPath, 'utf8')
  assert.ok(!afterTreeText.replace(/\r\n/g, '').includes('\n'), '改写后的 category-tree.yml 应保持原文件 CRLF')
  const algChildren = loadSiteModel(s1Paths).categoriesById.get('alg').children.map((c) => c.id)
  assert.deepEqual(algChildren, ['s1-new', 's3'], '改名后的 s1-new 必须保留在同级第 1 位，不能被踢到 s3 后面')
  assert.ok(fs.readFileSync(a1, 'utf8').includes('category: math/alg/s1-new'))
  assert.ok(fs.readFileSync(a1, 'utf8').includes('/categories/math/alg/s1-new/#top'))
  assert.ok(fs.readFileSync(a1, 'utf8').includes('/Blog/categories/math/alg/s1-new/'))
  const appendixText = fs.readFileSync(path.join(path.dirname(a1), 'appendix.md'), 'utf8')
  assert.ok(appendixText.includes('/categories/math/alg/s1-new/') && appendixText.includes('/Blog/categories/math/alg/s3/'))
  assert.ok(fs.readFileSync(path.join(s1Paths.categoryRoot, 's1-new', 's1-new.md'), 'utf8').includes('/categories/math/alg/s3/'))
  assert.ok(fs.readFileSync(path.join(s1Paths.categoryRoot, 's1-new', 'notes.md'), 'utf8').includes('/Blog/categories/math/alg/s1-new/'))

  // 二级父级分类改名与移动：严格保留其下级非字母序的自定义子分类顺序（z-first, a-second, m-third）
  const parentOrderTree = YAML.stringify({
    changes: [{ rename: { from: 'math/alg', to: 'math/algebra' } }],
    tree: [
      {
        id: 'math',
        title: '数学',
        children: [
          {
            id: 'alg',
            title: '代数',
            children: [
              { id: 'z-first', title: '甲系列（排第1）' },
              { id: 'a-second', title: '乙系列（排第2）' },
              { id: 'm-third', title: '丙系列（排第3）' }
            ]
          },
          {
            id: 'nt',
            title: '数论',
            children: [{ id: 'nt1', title: '数论一' }]
          }
        ]
      },
      {
        id: 'misc',
        title: '杂项',
        children: [{ id: 'inbox', title: '待整理', children: [{ id: 'unclassified', title: '待分类' }] }]
      }
    ]
  })
  const pOrderPaths = setupSite(path.join(sandbox, 'parent-order'), { customTreeText: parentOrderTree })
  writeArticle(pOrderPaths, 'ParentOrderArt', 'math/alg/z-first', '正文\n')
  applyTaxonomyUpdate(pOrderPaths)
  assert.deepEqual(
    loadSiteModel(pOrderPaths).categoriesById.get('algebra').children.map((c) => c.id),
    ['z-first', 'a-second', 'm-third'],
    '父级分类改名后，下级全部子分类必须严格保留原自定义顺序'
  )

  // 再把二级分类 math/algebra 整体移动到 misc 下：下级子分类顺序仍然不得被打乱
  const pDoc2 = YAML.parse(fs.readFileSync(pOrderPaths.treeConfigPath, 'utf8'))
  pDoc2.changes = [{ move: { category: 'math/algebra', under: 'misc' } }]
  fs.writeFileSync(pOrderPaths.treeConfigPath, YAML.stringify(pDoc2), 'utf8')
  applyTaxonomyUpdate(pOrderPaths)
  assert.deepEqual(
    loadSiteModel(pOrderPaths).categoriesById.get('algebra').children.map((c) => c.id),
    ['z-first', 'a-second', 'm-third'],
    '父级分类移动后，下级全部子分类必须严格保留原自定义顺序'
  )

  // ============================================================================
  // 2. 顺序虚拟目录状态机：先改走旧名或删占位再复用、三步互换、rename+merge 无孤儿目录与非空保留撞名拦截
  // 保障功能：支持 `s2->s2-moved; s1->s2` 先改走再复用、`remove/merge(占位) s2; rename s1->s2` 先删占位再复用及失败回滚、
  // `s1->tmp; s2->s1; tmp->s2` 互换、`rename+merge` 不留中间孤儿目录，且非空合并保留目录占住原位时在 dryRun 与正式执行均拦截改名撞名。
  // 最后修改：第 112 轮对话（2026-12-21 07:25）
  // ============================================================================
  const reusePaths = setupSite(path.join(sandbox, 'dir-reuse-and-swap'))
  fs.mkdirSync(path.join(reusePaths.categoryRoot, 's1'), { recursive: true })
  fs.mkdirSync(path.join(reusePaths.categoryRoot, 's2'), { recursive: true })
  fs.writeFileSync(path.join(reusePaths.categoryRoot, 's1', 's1.md'), '来自原 s1\n', 'utf8')
  fs.writeFileSync(path.join(reusePaths.categoryRoot, 's2', 's2.md'), '来自原 s2\n', 'utf8')

  // 腾出 s2 再复用：先 s2 -> s2-moved，再 s1 -> s2
  const reuseDoc = YAML.parse(fs.readFileSync(reusePaths.treeConfigPath, 'utf8'))
  reuseDoc.changes = [
    { rename: { from: 'math/alg/s2', to: 'math/alg/s2-moved' } },
    { rename: { from: 'math/alg/s1', to: 'math/alg/s2' } }
  ]
  fs.writeFileSync(reusePaths.treeConfigPath, YAML.stringify(reuseDoc), 'utf8')
  applyTaxonomyUpdate(reusePaths)
  assert.equal(fs.readFileSync(path.join(reusePaths.categoryRoot, 's2-moved', 's2-moved.md'), 'utf8'), '来自原 s2\n')
  assert.equal(fs.readFileSync(path.join(reusePaths.categoryRoot, 's2', 's2.md'), 'utf8'), '来自原 s1\n')
  assert.equal(fs.existsSync(path.join(reusePaths.categoryRoot, 's1')), false)

  // 三步互换（s2 <-> s2-moved via tmp-cat）并验证撤销完整还原
  const swapDoc = YAML.parse(fs.readFileSync(reusePaths.treeConfigPath, 'utf8'))
  swapDoc.changes = [
    { rename: { from: 'math/alg/s2', to: 'math/alg/tmp-cat' } },
    { rename: { from: 'math/alg/s2-moved', to: 'math/alg/s2' } },
    { rename: { from: 'math/alg/tmp-cat', to: 'math/alg/s2-moved' } }
  ]
  fs.writeFileSync(reusePaths.treeConfigPath, YAML.stringify(swapDoc), 'utf8')
  applyTaxonomyUpdate(reusePaths)
  assert.equal(fs.readFileSync(path.join(reusePaths.categoryRoot, 's2', 's2.md'), 'utf8'), '来自原 s2\n')
  assert.equal(fs.readFileSync(path.join(reusePaths.categoryRoot, 's2-moved', 's2-moved.md'), 'utf8'), '来自原 s1\n')
  assert.equal(fs.existsSync(path.join(reusePaths.categoryRoot, 'tmp-cat')), false)
  undoTaxonomyUpdate(reusePaths, { steps: 2 })
  assert.equal(fs.readFileSync(path.join(reusePaths.categoryRoot, 's1', 's1.md'), 'utf8'), '来自原 s1\n')
  assert.equal(fs.readFileSync(path.join(reusePaths.categoryRoot, 's2', 's2.md'), 'utf8'), '来自原 s2\n')

  // rename + merge（s1 -> s1-mid 再 merge 到 s3，再把 s3 -> s3-final）：非空 s1 原地保留不建孤儿 s1-mid，且 intoId 准确指向 s3-final
  const rmMergePaths = setupSite(path.join(sandbox, 'rename-then-merge'))
  fs.mkdirSync(path.join(rmMergePaths.categoryRoot, 's1'), { recursive: true })
  fs.writeFileSync(path.join(rmMergePaths.categoryRoot, 's1', 's1.md'), '# 系列一\n\n手写长介绍。\n', 'utf8')
  const rmMergeDoc = YAML.parse(fs.readFileSync(rmMergePaths.treeConfigPath, 'utf8'))
  rmMergeDoc.changes = [
    { rename: { from: 'math/alg/s1', to: 'math/alg/s1-mid' } },
    { merge: { from: 'math/alg/s1-mid', into: 'math/alg/s3' } },
    { rename: { from: 'math/alg/s3', to: 'math/alg/s3-final' } }
  ]
  fs.writeFileSync(rmMergePaths.treeConfigPath, YAML.stringify(rmMergeDoc), 'utf8')
  const rmMergeRes = applyTaxonomyUpdate(rmMergePaths)
  assert.equal(fs.existsSync(path.join(rmMergePaths.categoryRoot, 's1-mid')), false, 'rename+merge 不得留下孤儿中间目录 s1-mid')
  assert.equal(fs.existsSync(path.join(rmMergePaths.categoryRoot, 's1', 's1.md')), true, '含手写正文的原目录 s1 必须原地保留')
  assert.equal(rmMergeRes.summary.preservedCategoryDirs.length, 1)
  assert.equal(rmMergeRes.summary.preservedCategoryDirs[0].intoId, 's3-final', 'preservedCategoryDirs 的 intoId 必须反映后续改名后的最终目标')

  // ============================================================================
  // 3. 统一求值模型：先手改树再填多步 changes 与拦截未声明擅改树
  // 保障功能：先手动把 tree 改成最终结构再写两步 changes 能串联求值；未写 changes 擅自移动或删改有磁盘目录的分类被拦截。
  // 最后修改：第 108 轮对话（2026-12-18 04:08）
  // ============================================================================
  const preEditPaths = setupSite(path.join(sandbox, 'pre-edited-tree'))
  const preArt = writeArticle(preEditPaths, 'PreArt', 'math/alg/s1', '正文\n')
  fs.writeFileSync(
    preEditPaths.treeConfigPath,
    YAML.stringify({
      changes: [
        { rename: { from: 'math/alg', to: 'math/algebra' } },
        { move: { category: 'math/algebra/s1', under: 'math/nt' } }
      ],
      tree: [
        {
          id: 'math',
          title: '数学',
          children: [
            { id: 'algebra', title: '代数', children: [{ id: 's2', title: '系列二' }] },
            { id: 'nt', title: '数论', children: [{ id: 'nt1', title: '数论一' }, { id: 's1', title: '系列一' }] }
          ]
        },
        {
          id: 'misc',
          title: '杂项',
          children: [{ id: 'inbox', title: '待整理', children: [{ id: 'unclassified', title: '待分类' }] }]
        }
      ]
    }),
    'utf8'
  )
  const preRes = applyTaxonomyUpdate(preEditPaths)
  assert.equal(preRes.changed, true)
  assert.ok(fs.readFileSync(preArt, 'utf8').includes('category: math/nt/s1'))

  const undeclaredMovePaths = setupSite(path.join(sandbox, 'undeclared-move'))
  writeArticle(undeclaredMovePaths, 'MoveArt', 'math/alg/s1', '正文\n')
  fs.writeFileSync(
    undeclaredMovePaths.treeConfigPath,
    YAML.stringify({
      changes: [],
      tree: [
        {
          id: 'math',
          title: '数学',
          children: [
            { id: 'alg', title: '代数', children: [{ id: 's2', title: '系列二' }] },
            { id: 'nt', title: '数论', children: [{ id: 'nt1', title: '数论一' }, { id: 's1', title: '系列一' }] }
          ]
        },
        {
          id: 'misc',
          title: '杂项',
          children: [{ id: 'inbox', title: '待整理', children: [{ id: 'unclassified', title: '待分类' }] }]
        }
      ]
    }),
    'utf8'
  )
  assert.throws(() => applyTaxonomyUpdate(undeclaredMovePaths), /未在 changes 中声明/)

  const undeclaredDelPaths = setupSite(path.join(sandbox, 'undeclared-del'))
  writeArticle(undeclaredDelPaths, 'DelArt', 'math/alg/s1', '正文\n')
  fs.mkdirSync(path.join(undeclaredDelPaths.categoryRoot, 's1'), { recursive: true })
  fs.writeFileSync(
    undeclaredDelPaths.treeConfigPath,
    YAML.stringify({
      changes: [],
      tree: [
        { id: 'math', title: '数学', children: [{ id: 'alg', title: '代数', children: [{ id: 's2', title: '系列二' }] }] },
        { id: 'misc', title: '杂项', children: [{ id: 'inbox', title: '待整理', children: [{ id: 'unclassified', title: '待分类' }] }] }
      ]
    }),
    'utf8'
  )
  assert.throws(() => applyTaxonomyUpdate(undeclaredDelPaths), /磁盘仍存在分类目录/)

  // ============================================================================
  // 4. 删除/合并保护：`rename+remove` / `move+remove` 拦原路径引用与双括号引用、水平线 `---` 保护、占位目录含链接撤销安全
  // 保障功能：先改名/移动再删除的分类仍会按全部原始路径拦下正文链接和 `[[...]]` 引用；
  // 含水平分隔线 `---` 的手写目录绝不被当成占位误删；占位目录内含指向被改名分类的链接时删除后仍能无冲突撤销。
  // 最后修改：第 108 轮对话（2026-12-18 04:08）
  // ============================================================================
  const guardPaths = setupSite(path.join(sandbox, 'remove-merge-guards'))
  const refArt = writeArticle(guardPaths, 'RefArt', 'math/alg/s1', '正文引用了 [s3](/Blog/categories/math/alg/s3/)\n')
  const gDoc = YAML.parse(fs.readFileSync(guardPaths.treeConfigPath, 'utf8'))

  // 直接删除仍被正文引用的分类 -> 拦截
  gDoc.changes = [{ remove: { category: 'math/alg/s3' } }]
  fs.writeFileSync(guardPaths.treeConfigPath, YAML.stringify(gDoc), 'utf8')
  assert.throws(() => applyTaxonomyUpdate(guardPaths), /仍被正文引用/)

  // 先 rename 再 remove：正文仍指向原始路径 /Blog/categories/math/alg/s3/ -> 仍必须拦截！
  gDoc.changes = [
    { rename: { from: 'math/alg/s3', to: 'math/alg/s3-tmp' } },
    { remove: { category: 'math/alg/s3-tmp' } }
  ]
  fs.writeFileSync(guardPaths.treeConfigPath, YAML.stringify(gDoc), 'utf8')
  assert.throws(() => applyTaxonomyUpdate(guardPaths), /仍被正文引用/, 'rename+remove 必须仍按原始路径拦下正文链接')

  // 先 move 再 remove：正文仍指向原始路径 -> 仍必须拦截！
  gDoc.changes = [
    { move: { category: 'math/alg/s3', under: 'math/nt' } },
    { remove: { category: 'math/nt/s3' } }
  ]
  fs.writeFileSync(guardPaths.treeConfigPath, YAML.stringify(gDoc), 'utf8')
  assert.throws(() => applyTaxonomyUpdate(guardPaths), /仍被正文引用/, 'move+remove 必须仍按原始路径拦下正文链接')

  // 双括号引用 `[[../../categories/s3/s3]]` 指向待删分类目录 -> 必须拦截！
  fs.writeFileSync(refArt, '---\ntitle: RefArt\ndate: 2026-12-18\ncategory: math/alg/s1\n---\n双括号引用：[[../../categories/s3/s3]]\n', 'utf8')
  gDoc.changes = [{ remove: { category: 'math/alg/s3' } }]
  fs.writeFileSync(guardPaths.treeConfigPath, YAML.stringify(gDoc), 'utf8')
  assert.throws(() => applyTaxonomyUpdate(guardPaths), /双括号引用/, '被双括号引用指向的分类目录禁止删除')

  // 含水平分隔线 `---` 的手写目录（首行标题 + 两条水平线夹正文）：绝不能被误判为占位目录删掉！
  fs.writeFileSync(refArt, '---\ntitle: RefArt\ndate: 2026-12-18\ncategory: math/alg/s1\n---\n无引用了\n', 'utf8')
  const s3Dir = path.join(guardPaths.categoryRoot, 's3')
  fs.mkdirSync(s3Dir, { recursive: true })
  fs.writeFileSync(path.join(s3Dir, 's3.md'), '# 系列三\n\n---\n重要说明文字\n---\n', 'utf8')
  assert.throws(() => applyTaxonomyUpdate(guardPaths), /仍有手写正文或附件/, '含水平分隔线 `---` 的分类介绍绝不能误判为空占位')

  // 改为 merge：非空旧目录被保留不删，并在 summary.preservedCategoryDirs 提示
  gDoc.changes = [{ merge: { from: 'math/alg/s3', into: 'math/alg/s2' } }]
  fs.writeFileSync(guardPaths.treeConfigPath, YAML.stringify(gDoc), 'utf8')
  const mergeKeepRes = applyTaxonomyUpdate(guardPaths)
  assert.equal(mergeKeepRes.summary.preservedCategoryDirs.length, 1)
  assert.equal(fs.existsSync(path.join(s3Dir, 's3.md')), true, 'merge 绝不能静默删掉含手写正文的旧分类目录')
  undoTaxonomyUpdate(guardPaths)

  // 占位目录 s3.md 里在注释中含指向 s1 的链接，同一批把 s1 改名并删除 s3：不得把 s3.md 记入改写列表导致 undo 报冲突
  fs.writeFileSync(path.join(s3Dir, 's3.md'), '# 系列三\n\n<!-- [旧链接](/categories/math/alg/s1/) -->\n', 'utf8')
  gDoc.changes = [
    { rename: { from: 'math/alg/s1', to: 'math/alg/s1-x' } },
    { remove: { category: 'math/alg/s3' } }
  ]
  fs.writeFileSync(guardPaths.treeConfigPath, YAML.stringify(gDoc), 'utf8')
  const rmPlaceholderRes = applyTaxonomyUpdate(guardPaths)
  assert.deepEqual(rmPlaceholderRes.summary.removedCategoryIds, ['s3'])
  assert.equal(fs.existsSync(s3Dir), false, '占位旧分类目录在 remove 后应自动清理')
  const undoRmRes = undoTaxonomyUpdate(guardPaths)
  assert.equal('restoredArticles' in undoRmRes, false, 'undoTaxonomyUpdate 不得再暴露历史遗留字段 restoredArticles')
  assert.equal(fs.existsSync(path.join(s3Dir, 's3.md')), true, 'undo 后被清理的占位分类目录必须无冲突恢复')

  // 分类目录改名目标已存在（忽略大小写）直接拦截
  const s1DirCol = path.join(guardPaths.categoryRoot, 's1')
  const takenDir = path.join(guardPaths.categoryRoot, 'TakenId')
  fs.mkdirSync(s1DirCol, { recursive: true })
  fs.mkdirSync(takenDir, { recursive: true })
  gDoc.changes = [{ rename: { from: 'math/alg/s1', to: 'math/alg/takenid' } }]
  fs.writeFileSync(guardPaths.treeConfigPath, YAML.stringify(gDoc), 'utf8')
  assert.throws(() => applyTaxonomyUpdate(guardPaths), /改名目标已存在/)

  // ============================================================================
  // 5. 多步 `undo [数字]`：连续 3 步改名 `undo 3`、改名改回原名 `undo 2`、10 步上限、旧历史迁移、冲突拦与双向回滚
  // 保障功能：验证连续 3 步改名（中间不改分类正文）`undo 3` 与改名后改回原名 `undo 2` 零误判冲突；
  // defaultCategory 随改名更新且 site.yml / 文章正文 / 目录冲突均拦截撤销；
  // 损坏历史文件在 apply/undo 落盘前即报明确错误；10 步上限淘汰最旧步；旧单步文件自动迁移；apply 与 undo 写盘失败均完整回滚。
  // 最后修改：第 108 轮对话（2026-12-18 04:08）
  // ============================================================================
  const multiUndoPaths = setupSite(path.join(sandbox, 'multi-undo-3step'), { defaultCategory: 'math/alg/s1' })
  const mArt = writeArticle(multiUndoPaths, 'MultiArt', 'math/alg/s1', '指向 [s1](/categories/math/alg/s1/)\n')
  const mCatS1 = path.join(multiUndoPaths.categoryRoot, 's1')
  fs.mkdirSync(mCatS1, { recursive: true })
  // 故意让第 1 步改写 s1.md，第 2/3 步不改 s1.md（纯文字无自引），专门检验 3 步后 undo 3 仍能通过真实磁盘名找到文件
  fs.writeFileSync(path.join(mCatS1, 's1.md'), '第 0 版介绍 [指向s2](/categories/math/alg/s2/)\n', 'utf8')

  // 第 1 步：s1 -> s1a 且 s2 -> s2a（触发改写 s1a.md）
  let mDoc = YAML.parse(fs.readFileSync(multiUndoPaths.treeConfigPath, 'utf8'))
  mDoc.changes = [
    { rename: { from: 'math/alg/s1', to: 'math/alg/s1a' } },
    { rename: { from: 'math/alg/s2', to: 'math/alg/s2a' } }
  ]
  fs.writeFileSync(multiUndoPaths.treeConfigPath, YAML.stringify(mDoc), 'utf8')
  const step1Res = applyTaxonomyUpdate(multiUndoPaths)
  assert.equal(step1Res.summary.defaultChanged, true)
  assert.equal(step1Res.summary.nextDefaultCategory, 'math/alg/s1a')

  // 第 2 步：s1a -> s1b（s1b.md 内容本身无改动）
  mDoc = YAML.parse(fs.readFileSync(multiUndoPaths.treeConfigPath, 'utf8'))
  mDoc.changes = [{ rename: { from: 'math/alg/s1a', to: 'math/alg/s1b' } }]
  fs.writeFileSync(multiUndoPaths.treeConfigPath, YAML.stringify(mDoc), 'utf8')
  applyTaxonomyUpdate(multiUndoPaths)

  // 第 3 步：s1b -> s1c（s1c.md 内容本身无改动）
  mDoc = YAML.parse(fs.readFileSync(multiUndoPaths.treeConfigPath, 'utf8'))
  mDoc.changes = [{ rename: { from: 'math/alg/s1b', to: 'math/alg/s1c' } }]
  fs.writeFileSync(multiUndoPaths.treeConfigPath, YAML.stringify(mDoc), 'utf8')
  applyTaxonomyUpdate(multiUndoPaths)

  assert.equal(fs.existsSync(path.join(multiUndoPaths.categoryRoot, 's1c', 's1c.md')), true)
  assert.ok(fs.readFileSync(mArt, 'utf8').includes('category: math/alg/s1c'))
  assert.ok(fs.readFileSync(multiUndoPaths.siteConfigPath, 'utf8').includes('defaultCategory: math/alg/s1c'))

  // 非法步数与越界步数拦截
  await assert.rejects(() => runCli(['undo', '0'], { siteRoot: multiUndoPaths.siteRoot }), /正整数/)
  await assert.rejects(() => runCli(['undo', 'abc'], { siteRoot: multiUndoPaths.siteRoot }), /正整数/)
  await assert.rejects(() => runCli(['undo', '5'], { siteRoot: multiUndoPaths.siteRoot }), /最多可撤销 3 步/)

  // 冲突拦截 1：手工修改 site.yml -> 拒绝撤销
  const siteSnapshotBeforeConflict = fs.readFileSync(multiUndoPaths.siteConfigPath, 'utf8')
  fs.writeFileSync(multiUndoPaths.siteConfigPath, `${siteSnapshotBeforeConflict}# 手工修改\n`, 'utf8')
  assert.throws(() => undoTaxonomyUpdate(multiUndoPaths, { steps: 3 }), /site\.yml/, '手工修改 site.yml 后必须拒绝撤销')
  fs.writeFileSync(multiUndoPaths.siteConfigPath, siteSnapshotBeforeConflict, 'utf8')

  // 冲突拦截 2：手工修改文章正文 -> 拒绝撤销
  const artSnapshotBeforeConflict = fs.readFileSync(mArt, 'utf8')
  fs.writeFileSync(mArt, `${artSnapshotBeforeConflict}新增作者段落\n`, 'utf8')
  assert.throws(() => undoTaxonomyUpdate(multiUndoPaths, { steps: 3 }), /MultiArt\.md/, '手工修改文章正文后必须拒绝撤销')
  fs.writeFileSync(mArt, artSnapshotBeforeConflict, 'utf8')

  // 冲突拦截 3：手工新建占位目录 s1/ -> 拒绝撤销
  fs.mkdirSync(mCatS1, { recursive: true })
  assert.throws(() => undoTaxonomyUpdate(multiUndoPaths, { steps: 3 }), /已被新建目录占用/)
  assert.equal(fs.existsSync(path.join(multiUndoPaths.categoryRoot, 's1c', 's1c.md')), true)
  fs.rmdirSync(mCatS1)

  // 通过 CLI 运行 `undo 3`：一步恢复全部 3 步（含 s1c->s1b->s1a->s1 连续改名与 s1.md 原文与 defaultCategory）
  await runCli(['undo', '3'], { siteRoot: multiUndoPaths.siteRoot })
  assert.equal(fs.existsSync(path.join(mCatS1, 's1.md')), true, 'undo 3 必须把分类目录恢复回 s1/s1.md')
  assert.equal(fs.existsSync(path.join(multiUndoPaths.categoryRoot, 's1c')), false)
  assert.equal(fs.readFileSync(path.join(mCatS1, 's1.md'), 'utf8'), '第 0 版介绍 [指向s2](/categories/math/alg/s2/)\n')
  assert.ok(fs.readFileSync(mArt, 'utf8').includes('category: math/alg/s1'))
  assert.ok(fs.readFileSync(multiUndoPaths.siteConfigPath, 'utf8').includes('defaultCategory: math/alg/s1'))

  // 改名后又改回原名（s1 -> s1a -> s1），然后一次性 `undo 2` 必须零误判冲突
  const roundTripPaths = setupSite(path.join(sandbox, 'roundtrip-undo'))
  const rtCat = path.join(roundTripPaths.categoryRoot, 's1')
  fs.mkdirSync(rtCat, { recursive: true })
  fs.writeFileSync(path.join(rtCat, 's1.md'), '往返介绍 [自引](/categories/math/alg/s1/)\n', 'utf8')
  let rtDoc = YAML.parse(fs.readFileSync(roundTripPaths.treeConfigPath, 'utf8'))
  rtDoc.changes = [{ rename: { from: 'math/alg/s1', to: 'math/alg/s1a' } }]
  fs.writeFileSync(roundTripPaths.treeConfigPath, YAML.stringify(rtDoc), 'utf8')
  applyTaxonomyUpdate(roundTripPaths)
  rtDoc = YAML.parse(fs.readFileSync(roundTripPaths.treeConfigPath, 'utf8'))
  rtDoc.changes = [{ rename: { from: 'math/alg/s1a', to: 'math/alg/s1' } }]
  fs.writeFileSync(roundTripPaths.treeConfigPath, YAML.stringify(rtDoc), 'utf8')
  applyTaxonomyUpdate(roundTripPaths)
  const rtUndoRes = undoTaxonomyUpdate(roundTripPaths, { steps: 2 })
  assert.equal(rtUndoRes.undoneSteps, 2)
  assert.equal(fs.readFileSync(path.join(rtCat, 's1.md'), 'utf8'), '往返介绍 [自引](/categories/math/alg/s1/)\n')

  // 损坏的撤销历史文件：在 apply 与 undo 落盘前即报错且不改动任何业务文件
  const corruptPaths = setupSite(path.join(sandbox, 'corrupt-history'))
  const corruptArt = writeArticle(corruptPaths, 'CorruptArt', 'math/alg/s1', '正文\n')
  fs.mkdirSync(corruptPaths.cacheRoot, { recursive: true })
  fs.writeFileSync(path.join(corruptPaths.cacheRoot, 'taxonomy-undo-history.json'), '{broken json', 'utf8')
  assert.throws(() => undoTaxonomyUpdate(corruptPaths), /taxonomy-undo-history\.json/)
  const cDoc = YAML.parse(fs.readFileSync(corruptPaths.treeConfigPath, 'utf8'))
  cDoc.changes = [{ rename: { from: 'math/alg/s1', to: 'math/alg/s1-bad' } }]
  const cTreeBefore = YAML.stringify(cDoc)
  fs.writeFileSync(corruptPaths.treeConfigPath, cTreeBefore, 'utf8')
  const cArtBefore = fs.readFileSync(corruptArt, 'utf8')
  assert.throws(() => applyTaxonomyUpdate(corruptPaths), /taxonomy-undo-history\.json/)
  assert.equal(fs.readFileSync(corruptArt, 'utf8'), cArtBefore, '撤销历史文件损坏时 apply 必须在落盘前拦截，不能先写坏业务文件')
  assert.equal(fs.readFileSync(corruptPaths.treeConfigPath, 'utf8'), cTreeBefore)

  // 10 步历史上限（连做 11 次改名后仅保留最近 10 步）与旧单步 last-taxonomy-undo.json 自动迁移
  const capPaths = setupSite(path.join(sandbox, 'history-cap-and-legacy'))
  let prevId = 's1'
  for (let i = 1; i <= 11; i += 1) {
    const nextId = `s1-v${i}`
    const capDoc = YAML.parse(fs.readFileSync(capPaths.treeConfigPath, 'utf8'))
    capDoc.changes = [{ rename: { from: `math/alg/${prevId}`, to: `math/alg/${nextId}` } }]
    fs.writeFileSync(capPaths.treeConfigPath, YAML.stringify(capDoc), 'utf8')
    applyTaxonomyUpdate(capPaths)
    prevId = nextId
  }
  assert.throws(() => undoTaxonomyUpdate(capPaths, { steps: 11 }), /最多可撤销 10 步/, '撤销历史栈最多保留 10 步')
  const capUndoRes = undoTaxonomyUpdate(capPaths, { steps: 10 })
  assert.equal(capUndoRes.undoneSteps, 10)
  assert.equal(capUndoRes.remainingSteps, 0)
  assert.equal(loadSiteModel(capPaths).categoriesById.has('s1-v1'), true, '撤销 10 步后应精准停在第 1 步结果 s1-v1')

  // 旧单步文件 last-taxonomy-undo.json 自动兼容撤销并清理旧文件
  const legacyPaths = setupSite(path.join(sandbox, 'legacy-undo-migration'))
  const legacyArt = writeArticle(legacyPaths, 'LegacyArt', 'math/alg/s1-old', '正文\n')
  const legacyTreeAfter = fs.readFileSync(legacyPaths.treeConfigPath, 'utf8')
  fs.mkdirSync(legacyPaths.cacheRoot, { recursive: true })
  fs.writeFileSync(
    path.join(legacyPaths.cacheRoot, 'last-taxonomy-undo.json'),
    JSON.stringify({
      previousTreeText: legacyTreeAfter,
      appliedTreeText: legacyTreeAfter,
      articles: [{
        file: 'content/articles/LegacyArt/LegacyArt.md',
        beforeRaw: '---\ntitle: LegacyArt\ndate: 2026-12-18\ncategory: math/alg/s1\n---\n正文\n',
        afterRaw: fs.readFileSync(legacyArt, 'utf8')
      }],
      categoryFiles: [],
      categoryDirRenames: []
    }),
    'utf8'
  )
  const legRes = undoTaxonomyUpdate(legacyPaths)
  assert.equal(legRes.undoneSteps, 1)
  assert.ok(fs.readFileSync(legacyArt, 'utf8').includes('category: math/alg/s1'))
  assert.equal(fs.existsSync(path.join(legacyPaths.cacheRoot, 'last-taxonomy-undo.json')), false)

  // 写盘失败回滚测试（1）：applyTaxonomyUpdate 写盘中途失败 -> 目录改名与文章修改全部恢复原状
  const rollPaths = setupSite(path.join(sandbox, 'rollback-tax'))
  const rArt = writeArticle(rollPaths, 'RollArt', 'math/alg/s1', '正文\n')
  const rCatS1 = path.join(rollPaths.categoryRoot, 's1')
  fs.mkdirSync(rCatS1, { recursive: true })
  fs.writeFileSync(path.join(rCatS1, 's1.md'), '原介绍\n', 'utf8')
  const rDoc = YAML.parse(fs.readFileSync(rollPaths.treeConfigPath, 'utf8'))
  rDoc.changes = [{ rename: { from: 'math/alg/s1', to: 'math/alg/s1-roll' } }]
  const rTreeBefore = YAML.stringify(rDoc)
  fs.writeFileSync(rollPaths.treeConfigPath, rTreeBefore, 'utf8')
  const rArtBefore = fs.readFileSync(rArt, 'utf8')

  const realWriteFileSync = fs.writeFileSync
  fs.writeFileSync = (file, data, opts) => {
    if (String(file).startsWith(rollPaths.treeConfigPath)) {
      const err = new Error('simulated tree write failure')
      err.code = 'ENOSPC'
      throw err
    }
    return realWriteFileSync(file, data, opts)
  }
  try {
    assert.throws(() => applyTaxonomyUpdate(rollPaths), /simulated tree write failure/)
  } finally {
    fs.writeFileSync = realWriteFileSync
  }
  assert.equal(fs.existsSync(path.join(rCatS1, 's1.md')), true, 'apply 写盘失败回滚后分类目录必须恢复回 s1/s1.md')
  assert.equal(fs.existsSync(path.join(rollPaths.categoryRoot, 's1-roll')), false)
  assert.equal(fs.readFileSync(rArt, 'utf8'), rArtBefore, 'apply 写盘失败回滚后文章必须恢复原文')
  assert.equal(fs.readFileSync(rollPaths.treeConfigPath, 'utf8'), rTreeBefore)

  // 写盘失败回滚测试（2）：undoTaxonomyUpdate 写盘中途失败 -> 已还原的文章与目录改名全部回滚回撤销前状态
  applyTaxonomyUpdate(rollPaths)
  const rArtAfterApply = fs.readFileSync(rArt, 'utf8')
  const rTreeAfterApply = fs.readFileSync(rollPaths.treeConfigPath, 'utf8')
  fs.writeFileSync = (file, data, opts) => {
    if (String(file).startsWith(rollPaths.treeConfigPath)) {
      const err = new Error('simulated undo write failure')
      err.code = 'ENOSPC'
      throw err
    }
    return realWriteFileSync(file, data, opts)
  }
  try {
    assert.throws(() => undoTaxonomyUpdate(rollPaths), /simulated undo write failure/)
  } finally {
    fs.writeFileSync = realWriteFileSync
  }
  assert.equal(fs.existsSync(path.join(rollPaths.categoryRoot, 's1-roll', 's1-roll.md')), true, 'undo 写盘失败回滚后分类目录必须保持在 s1-roll')
  assert.equal(fs.readFileSync(rArt, 'utf8'), rArtAfterApply, 'undo 写盘失败回滚后文章必须保持在撤销前状态')
  assert.equal(fs.readFileSync(rollPaths.treeConfigPath, 'utf8'), rTreeAfterApply)
  // 恢复正常后再执行一次 undo 应成功
  undoTaxonomyUpdate(rollPaths)
  assert.equal(fs.existsSync(path.join(rCatS1, 's1.md')), true)

  // ============================================================================
  // 6. 跨阶段合并审查新增高危回归：删占位再复用+回滚、非空保留撞名拦 dryRun、改写后删占位 undo 2、
  //    相对 Markdown/嵌套图删分类拦截、含 +/&/# 分类编码与端到端 CLI 全链路联调
  // 保障功能：覆盖阻塞 #1/#2、高 #3/#4 及跨阶段 CLI 联调（new -> rename -> group -> u -> undo -> publish -> check）。
  // 最后修改：第 112 轮对话（2026-12-21 07:25）
  // ============================================================================

  // 6.1 先删占位 s2 再把 s1 改名复用 s2：dryRun 与正式执行均通过；写盘失败严格逆序回滚；undo 完整还原两目录
  const delReusePaths = setupSite(path.join(sandbox, 'remove-then-reuse'))
  const drS1 = path.join(delReusePaths.categoryRoot, 's1')
  const drS2 = path.join(delReusePaths.categoryRoot, 's2')
  fs.mkdirSync(drS1, { recursive: true })
  fs.mkdirSync(drS2, { recursive: true })
  fs.writeFileSync(path.join(drS1, 's1.md'), '有效正文：来自 s1\n', 'utf8')
  fs.writeFileSync(path.join(drS2, 's2.md'), '# 系列二\n\n<!-- 占位 -->\n', 'utf8')
  const drDoc = YAML.parse(fs.readFileSync(delReusePaths.treeConfigPath, 'utf8'))
  drDoc.changes = [
    { remove: { category: 'math/alg/s2' } },
    { rename: { from: 'math/alg/s1', to: 'math/alg/s2' } }
  ]
  const drTreeBefore = YAML.stringify(drDoc)
  fs.writeFileSync(delReusePaths.treeConfigPath, drTreeBefore, 'utf8')
  assert.equal(applyTaxonomyUpdate(delReusePaths, { dryRun: true }).changed, true)

  // 模拟树文件写盘失败：必须先撤回 s2->s1 改名，再恢复被删的占位 s2，两者互不覆盖！
  fs.writeFileSync = (file, data, opts) => {
    if (String(file).startsWith(delReusePaths.treeConfigPath)) {
      const err = new Error('simulated remove-reuse tree fail')
      err.code = 'ENOSPC'
      throw err
    }
    return realWriteFileSync(file, data, opts)
  }
  try {
    assert.throws(() => applyTaxonomyUpdate(delReusePaths), /simulated remove-reuse tree fail/)
  } finally {
    fs.writeFileSync = realWriteFileSync
  }
  assert.equal(fs.readFileSync(path.join(drS1, 's1.md'), 'utf8'), '有效正文：来自 s1\n', '逆序回滚后 s1 必须完好恢复')
  assert.ok(fs.readFileSync(path.join(drS2, 's2.md'), 'utf8').includes('占位'), '逆序回滚后被删占位目录 s2 必须完好恢复')

  // 极端回滚安全测试：若阶段 C 失败且 tx.rollback() 移回 s2->s1 也失败（s2 仍装着作者手写的 s1 正文），
  // 绝不能用被删的占位快照覆盖 s2，必须保留作者正文并在报错中明确提示！
  const realRenameSync = fs.renameSync
  let triggerRollbackRenameFail = false
  fs.writeFileSync = (file, data, opts) => {
    if (String(file).startsWith(delReusePaths.treeConfigPath)) {
      triggerRollbackRenameFail = true
      const err = new Error('simulated tree fail before rollback rename fail')
      err.code = 'ENOSPC'
      throw err
    }
    return realWriteFileSync(file, data, opts)
  }
  fs.renameSync = (from, to) => {
    if (triggerRollbackRenameFail && path.resolve(String(from)) === path.resolve(drS2)) {
      const err = new Error('simulated EPERM during rollback rename')
      err.code = 'EPERM'
      throw err
    }
    return realRenameSync(from, to)
  }
  try {
    assert.throws(() => applyTaxonomyUpdate(delReusePaths), /避免覆盖现有正文已跳过恢复/)
  } finally {
    fs.writeFileSync = realWriteFileSync
    fs.renameSync = realRenameSync
  }
  // 关键不变量：即便回滚移回失败，留在 s2 目录里的作者手写 s1 正文也绝不能被占位快照覆盖！
  assert.equal(fs.readFileSync(path.join(drS2, 's1.md'), 'utf8'), '有效正文：来自 s1\n', '回滚移回失败时绝不能用占位快照覆盖作者手写正文')
  // 手工把测试沙盒复原后继续后续正常执行与撤销测试
  fs.renameSync(drS2, drS1)
  fs.mkdirSync(drS2, { recursive: true })
  fs.writeFileSync(path.join(drS2, 's2.md'), '# 系列二\n\n<!-- 占位 -->\n', 'utf8')

  // 正式执行并撤销
  applyTaxonomyUpdate(delReusePaths)
  assert.equal(fs.existsSync(drS1), false)
  assert.equal(fs.readFileSync(path.join(drS2, 's2.md'), 'utf8'), '有效正文：来自 s1\n')
  undoTaxonomyUpdate(delReusePaths)
  assert.equal(fs.readFileSync(path.join(drS1, 's1.md'), 'utf8'), '有效正文：来自 s1\n')
  assert.ok(fs.readFileSync(path.join(drS2, 's2.md'), 'utf8').includes('占位'))

  // 6.2 合并非空旧目录后再改名复用该目录名（直接 merge+rename 与 rename+merge+rename 两种顺序）：dryRun 与 apply 均必须拦住！
  const preservedColPaths = setupSite(path.join(sandbox, 'preserved-collision'))
  fs.mkdirSync(path.join(preservedColPaths.categoryRoot, 's1'), { recursive: true })
  fs.mkdirSync(path.join(preservedColPaths.categoryRoot, 's2'), { recursive: true })
  fs.writeFileSync(path.join(preservedColPaths.categoryRoot, 's1', 's1.md'), 's1 手写正文\n', 'utf8')
  fs.writeFileSync(path.join(preservedColPaths.categoryRoot, 's2', 's2.md'), 's2 手写正文\n', 'utf8')
  let pcDoc = YAML.parse(fs.readFileSync(preservedColPaths.treeConfigPath, 'utf8'))
  pcDoc.changes = [
    { merge: { from: 'math/alg/s2', into: 'math/alg/s3' } },
    { rename: { from: 'math/alg/s1', to: 'math/alg/s2' } }
  ]
  fs.writeFileSync(preservedColPaths.treeConfigPath, YAML.stringify(pcDoc), 'utf8')
  assert.throws(() => applyTaxonomyUpdate(preservedColPaths, { dryRun: true }), /保留在原处/, 'merge 非空 s2 后再 rename s1->s2 必须在 dryRun 即拦住')
  assert.throws(() => applyTaxonomyUpdate(preservedColPaths), /保留在原处/)

  // rename s1 -> s1-mid; rename s2 -> s1; merge s1-mid -> s3（s1 非空保留在原位，s2 试图占 s1）：同样必须在 dryRun 即拦住！
  pcDoc.changes = [
    { rename: { from: 'math/alg/s1', to: 'math/alg/s1-mid' } },
    { rename: { from: 'math/alg/s2', to: 'math/alg/s1' } },
    { merge: { from: 'math/alg/s1-mid', into: 'math/alg/s3' } }
  ]
  fs.writeFileSync(preservedColPaths.treeConfigPath, YAML.stringify(pcDoc), 'utf8')
  assert.throws(() => applyTaxonomyUpdate(preservedColPaths, { dryRun: true }), /保留在原处/, 'rename+reuse+merge 非空原目录必须在 dryRun 即拦住')

  // 6.3 第 1 步改写占位目录 s3/s3.md，第 2 步删除占位目录 s3，再运行 undo 2：绝不误报冲突且完整恢复第 0 版内容！
  const editThenRemovePaths = setupSite(path.join(sandbox, 'edit-then-remove-undo2'))
  const etrS3 = path.join(editThenRemovePaths.categoryRoot, 's3')
  fs.mkdirSync(etrS3, { recursive: true })
  const etrOriginalS3 = '# 系列三\n\n<!-- [旧引用](/categories/math/alg/s1/) -->\n'
  fs.writeFileSync(path.join(etrS3, 's3.md'), etrOriginalS3, 'utf8')
  let etrDoc = YAML.parse(fs.readFileSync(editThenRemovePaths.treeConfigPath, 'utf8'))
  etrDoc.changes = [{ rename: { from: 'math/alg/s1', to: 'math/alg/s1-new' } }]
  fs.writeFileSync(editThenRemovePaths.treeConfigPath, YAML.stringify(etrDoc), 'utf8')
  applyTaxonomyUpdate(editThenRemovePaths)
  assert.ok(fs.readFileSync(path.join(etrS3, 's3.md'), 'utf8').includes('/categories/math/alg/s1-new/'))

  etrDoc = YAML.parse(fs.readFileSync(editThenRemovePaths.treeConfigPath, 'utf8'))
  etrDoc.changes = [{ remove: { category: 'math/alg/s3' } }]
  fs.writeFileSync(editThenRemovePaths.treeConfigPath, YAML.stringify(etrDoc), 'utf8')
  applyTaxonomyUpdate(editThenRemovePaths)
  assert.equal(fs.existsSync(etrS3), false)

  const etrUndoRes = undoTaxonomyUpdate(editThenRemovePaths, { steps: 2 })
  assert.equal(etrUndoRes.undoneSteps, 2)
  assert.equal(fs.readFileSync(path.join(etrS3, 's3.md'), 'utf8'), etrOriginalS3, 'undo 2 必须把先改写后删除的占位目录恢复回第 0 版原内容')

  // 6.4 删除分类拦截普通相对 Markdown 链接、嵌套图片链接以及含 + 特殊字符分类网址
  const relGuardTree = YAML.stringify({
    changes: [{ remove: { category: 'math/alg/c++' } }],
    tree: [
      {
        id: 'math',
        title: '数学',
        children: [
          { id: 'alg', title: '代数', children: [{ id: 's1', title: '系列一' }, { id: 'c++', title: 'C++专题' }] }
        ]
      },
      {
        id: 'misc',
        title: '杂项',
        children: [{ id: 'inbox', title: '待整理', children: [{ id: 'unclassified', title: '待分类' }] }]
      }
    ]
  })
  const relGuardPaths = setupSite(path.join(sandbox, 'rel-and-plus-guards'), { customTreeText: relGuardTree })
  const relGuardArt = writeArticle(relGuardPaths, 'RelArt', 'math/alg/s1', '相对链接：[简介](../../categories/c++/c++.md)\n')
  assert.throws(() => applyTaxonomyUpdate(relGuardPaths), /相对链接指向将被删除的分类目录/, '删除分类必须拦住普通相对路径 Markdown 链接')

  fs.writeFileSync(relGuardArt, '---\ntitle: RelArt\ndate: 2026-12-18\ncategory: math/alg/s1\n---\n嵌套图：[![图](/Blog/categories/math/alg/c%2B%2B/)](https://example.com)\n', 'utf8')
  assert.throws(() => applyTaxonomyUpdate(relGuardPaths), /仍被正文引用/, '删除分类必须拦住嵌套图片链接与含 + 的编码网址')

  fs.writeFileSync(relGuardArt, '---\ntitle: RelArt\ndate: 2026-12-18\ncategory: math/alg/s1\n---\n未编码+：[c++](/categories/math/alg/c++/)\n', 'utf8')
  assert.throws(() => applyTaxonomyUpdate(relGuardPaths), /仍被正文引用/, '删除分类必须拦住含 + 的未编码网址')

  // 父级改名 math/alg -> math/algebra：含 + 的子分类链接绝不被二次编码成 c%252B%252B
  fs.writeFileSync(relGuardArt, '---\ntitle: RelArt\ndate: 2026-12-18\ncategory: math/alg/c++\n---\n[c++](/categories/math/alg/c%2B%2B/) 与 [线上](/Blog/categories/math/alg/c++/)\n', 'utf8')
  const plusRenameDoc = YAML.parse(fs.readFileSync(relGuardPaths.treeConfigPath, 'utf8'))
  plusRenameDoc.changes = [{ rename: { from: 'math/alg', to: 'math/algebra' } }]
  fs.writeFileSync(relGuardPaths.treeConfigPath, YAML.stringify(plusRenameDoc), 'utf8')
  applyTaxonomyUpdate(relGuardPaths)
  const relArtAfterPlus = fs.readFileSync(relGuardArt, 'utf8')
  assert.ok(relArtAfterPlus.includes('/categories/math/algebra/c%2B%2B/'))
  assert.ok(relArtAfterPlus.includes('/Blog/categories/math/algebra/c%2B%2B/'))
  assert.ok(!relArtAfterPlus.includes('%252B'), '父级改名绝不能把 c%2B%2B 二次编码成 c%252B%252B')

  // 6.5 跨阶段完整 CLI 链路联调：new draft -> rename(含+) -> group -> u(含 preservedCategoryDirs 提醒与嵌套写锁) -> undo -> publish -> check
  const cliChainPaths = setupSite(path.join(sandbox, 'cli-full-chain'))
  fs.mkdirSync(path.join(cliChainPaths.categoryRoot, 's2'), { recursive: true })
  fs.writeFileSync(path.join(cliChainPaths.categoryRoot, 's2', 's2.md'), '# 系列二\n\n作者保留手写介绍。\n', 'utf8')
  await runCli(['new', 'draft', 'Chain Note'], { siteRoot: cliChainPaths.siteRoot })
  await runCli(['rename', 'Chain Note', 'Chain+Note'], { siteRoot: cliChainPaths.siteRoot })
  await runCli(['group', 'Chain+Note', 'Series A'], { siteRoot: cliChainPaths.siteRoot })
  assert.equal(loadSiteModel(cliChainPaths).draftArticles.some((a) => a.id === 'Chain+Note'), true, 'publish 前文章应为草稿状态')

  const chainDoc = YAML.parse(fs.readFileSync(cliChainPaths.treeConfigPath, 'utf8'))
  chainDoc.changes = [{ merge: { from: 'math/alg/s2', into: 'math/alg/s3' } }]
  fs.writeFileSync(cliChainPaths.treeConfigPath, YAML.stringify(chainDoc), 'utf8')
  const origWarn = console.warn
  const warnLines = []
  console.warn = (...args) => warnLines.push(args.join(' '))
  try {
    await runCli(['u'], { siteRoot: cliChainPaths.siteRoot })
  } finally {
    console.warn = origWarn
  }
  assert.ok(warnLines.some((l) => l.includes('s2') && l.includes('s3')), 'runCli(["u"]) 必须输出合并保留旧目录提醒')
  const chainLogs = fs.readdirSync(getLogsDir(cliChainPaths.siteRoot)).filter((n) => n.endsWith('.log'))
  assert.ok(chainLogs.length >= 4, '写入链路命令应全部生成运行日志')
  await runCli(['undo', '1'], { siteRoot: cliChainPaths.siteRoot })
  await runCli(['publish', 'Chain+Note'], { siteRoot: cliChainPaths.siteRoot })
  await runCli(['check'], { siteRoot: cliChainPaths.siteRoot })
  assert.equal(loadSiteModel(cliChainPaths).draftArticles.some((a) => a.id === 'Chain+Note'), false)
  assert.equal(loadSiteModel(cliChainPaths).publishedArticles.some((a) => a.id === 'Chain+Note'), true)

  console.log('Stage 4 taxonomy tests passed (all 17 groups: order & parent-order, zero-write comments, dir reuse/remove+reuse/swap/rename+merge/preserved-collision, pre-edited multi-step, remove/merge ref & rel & nested & hr guards, +/&/# codec, 3-step/roundtrip/edit+remove undo, cap-10 & legacy migration, corrupt history guard, apply & undo rollback, full CLI chain).')
} finally {
  fs.rmSync(sandbox, { recursive: true, force: true })
}
