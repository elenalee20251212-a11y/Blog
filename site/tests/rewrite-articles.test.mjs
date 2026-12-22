/**
 * @fileoverview 阶段 3 黑盒接口回归测试（覆盖 core/rewrite.mjs 全部 7 接口、cli/articles.mjs 全部 5 接口与 cli/commands.mjs 写锁/日志/端口提示）。
 *
 * 保障覆盖的全部场景：
 * - YAML frontmatter 无损增删（保注释、引号、CRLF/BOM、删光不写 `{}`）、双括号引用解析与反斜杠转义；
 * - 相对链接与站内多步路由重写（含 `/Blog/`、`+`/`&`/`#` 逐段编解码、`%2F` 段隔离、嵌套图片与编码大小写）；
 * - 文章新建/改名/移分组/公开/搜索（本地日期、重名与 `slug` 冲突、防覆盖目录内辅助 `.md`、跨平台分组大小写碰撞、失败完整回滚）；
 * - CLI 统一入口（只读零日志、真实运行端口提示、写锁串行排队、单命令 `valueOptions` 与 `--` 分隔符防 `-h`/`--drafts`/`--dry-run` 误判）。
 *
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'
import { localDateString, withWriteLockAsync } from '../core/fs-safe.mjs'
import { getLogsDir } from '../core/logger.mjs'
import { createSitePaths, loadSiteModel } from '../core/model.mjs'
import {
  findWikilinks,
  parseWikilinkRaw,
  rebaseRelativeLinks,
  removeFrontmatterField,
  resolveWikilinkPath,
  rewriteLinksForMove,
  updateFrontmatterField
} from '../core/rewrite.mjs'
import {
  createNewArticle,
  groupArticle,
  publishArticle,
  renameArticle,
  searchArticles
} from '../cli/articles.mjs'
import { DEFAULT_DEV_PORT, findRunningBlogServers, LAST_DEV_PORT } from '../cli/server-control.mjs'
import { runCli } from '../cli/commands.mjs'

const SITE_ROOT = path.resolve(import.meta.dirname, '..')
const sandbox = path.join(SITE_ROOT, '.cache', `test-rewrite-articles-${process.pid}-${Date.now()}`)

/**
 * 辅助函数：在测试沙盒中初始化带 `/Blog/` 部署配置的最小合法站点。
 * 最后修改：第 107 轮对话（2026-12-18 03:08）
 */
function setupSite(rootDir) {
  const paths = createSitePaths(rootDir)
  fs.mkdirSync(paths.articleRoot, { recursive: true })
  fs.mkdirSync(paths.categoryRoot, { recursive: true })
  fs.mkdirSync(paths.publicRoot, { recursive: true })

  fs.writeFileSync(
    paths.siteConfigPath,
    YAML.stringify({
      title: 'Stage 3 Test',
      description: 'desc',
      typography: { contentSize: { mobile: 15, desktop: 18 }, homeSize: { mobile: 16, desktop: 18 } },
      content: { defaultCategory: 'misc/inbox/unclassified' },
      deploy: {
        repository: 'https://github.com/example/blog',
        branch: 'main',
        basePath: '/Blog/',
        siteUrl: 'https://example.github.io/Blog/'
      }
    }),
    'utf8'
  )

  fs.writeFileSync(
    paths.treeConfigPath,
    YAML.stringify({
      changes: [],
      tree: [
        {
          id: 'math',
          title: '数学',
          children: [
            {
              id: 'alg',
              title: '代数',
              children: [{ id: 's1', title: '系列一' }, { id: 's2', title: '系列二' }]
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
    }),
    'utf8'
  )

  return paths
}

try {
  fs.mkdirSync(sandbox, { recursive: true })

  // ============================================================================
  // 1. core/rewrite.mjs 全部 7 个接口与全部高危边界
  // 保障功能：CRLF/LF 与 BOM 保真、删光最后字段不输出 `{}`、标题含 `#` 解析、
  // 拦截 `\![[...]]` 与 `\[[...]]`、普通未折叠 `movedFiles` 键直接生效、无尾斜杠/小写百分号编码/路径段边界、
  // 多步 `/Blog/` 串联、`%23`/`%3F`/括号相对路径与 `rebaseRelativeLinks` 跳过 `?query`。
  // 最后修改：第 107 轮对话（2026-12-18 03:08）
  // ============================================================================
  const crlfDoc = '\uFEFF---\r\n# 保留注释\r\ntitle: "原标题"\r\ndraft: true\r\ncategory: math/alg/s1\r\n---\r\n第一行\r\n第二行\r\n'
  const crlfUpdated = updateFrontmatterField(crlfDoc, 'category', 'math/alg/s2')
  assert.ok(crlfUpdated.startsWith('\uFEFF---\r\n# 保留注释\r\n'))
  assert.ok(!crlfUpdated.replace(/\r\n/g, '').includes('\n'), 'CRLF 文件修改后不得混入裸 LF')
  assert.ok(crlfUpdated.includes('category: math/alg/s2\r\n'))

  const crlfRemoved = removeFrontmatterField(crlfUpdated, 'draft')
  assert.ok(!crlfRemoved.includes('draft:') && crlfRemoved.includes('# 保留注释\r\n'))
  assert.ok(!crlfRemoved.replace(/\r\n/g, '').includes('\n'))

  // 删除最后一个 frontmatter 字段时，写回空属性块而非 `{}`
  const lastFieldRemoved = removeFrontmatterField('---\ndraft: true\n---\n正文\n', 'draft')
  assert.equal(lastFieldRemoved, '---\n---\n正文\n', '删光最后一个 frontmatter 字段不得写出 {}')
  assert.throws(() => updateFrontmatterField('---\ntitle: [broken\n---\nbody\n', 'title', 'ok'), /语法错误/)

  // parseWikilinkRaw（含空目标与标题自带 `#` 如 [[Note#C# 基础]]）
  const parsedSelf = parseWikilinkRaw('#第 1 节^thm1|见定理')
  assert.equal(parsedSelf.target, '')
  assert.equal(parsedSelf.hash, '#第 1 节')
  assert.equal(parsedSelf.blockRef, '^thm1')
  assert.equal(parsedSelf.display, '见定理')

  const parsedMultiHash = parseWikilinkRaw('Note#C# 基础')
  assert.equal(parsedMultiHash.target, 'Note', '标题含 # 时应按首个 # 切出目标文件名 Note')
  assert.equal(parsedMultiHash.hash, '#C# 基础')

  const sampleSource = path.join(sandbox, 'content', 'articles', 'A', 'A.md')
  assert.equal(resolveWikilinkPath('', sampleSource, sandbox), path.resolve(sampleSource))
  assert.equal(resolveWikilinkPath('ch1.2', sampleSource, sandbox), path.resolve(path.dirname(sampleSource), 'ch1.2.md'))
  assert.equal(
    resolveWikilinkPath('/content/articles/B/B', sampleSource, sandbox),
    path.resolve(sandbox, 'content', 'articles', 'B', 'B.md')
  )

  // findWikilinks：拦截 \![[A]] 与 \[[B]]，允许 \\![[C]]，忽略代码块与公式
  const wikiSample = [
    '转义嵌入：\\![[EscapedEmbed]] 与转义链接：\\[[EscapedLink]]',
    '真实嵌入：\\\\![[RealEmbed]] 与普通链接：[[RealLink#sec|别名]] 与同文：[[#小节]]',
    '公式里：$[[MathFake]] + ![[MathFake2]]$ 与代码块 `[[InlineFake]]`',
    '```md',
    '![[FenceFake]]',
    '```'
  ].join('\n')
  const foundWikis = findWikilinks(wikiSample)
  assert.deepEqual(
    foundWikis.map((w) => ({ target: w.target, hash: w.hash, embedded: w.embedded })),
    [
      { target: 'RealEmbed', hash: '', embedded: true },
      { target: 'RealLink', hash: '#sec', embedded: false },
      { target: '', hash: '#小节', embedded: false }
    ]
  )

  // rewriteLinksForMove：直接传入未折叠的普通大小写绝对路径 Map（黑盒验证无需调用方折叠键）
  const multiStepMd = [
    '同文跳转 [[#引理 1]] 与 [[^proof-1]] 以及转义 \\![[../Old/Old]]',
    '根相对双括号 [[/content/articles/Old/Old#C# 节]]',
    '旧分类1：[s1](/categories/math/alg/s1/#top)',
    '旧分类2：[s1线上](/Blog/categories/math/alg/s1/?q=1#sec)',
    '旧分类边界保护：[s10不动](/categories/math/alg/s10/)',
    '无尾斜杠旧文：[无尾斜杠](/articles/Old#h1) 与 [小写编码](/articles/%e4%b8%ad%e6%96%87/)',
    '含方括号图片：![环 $A[X]$ 的图](../Old/fig.png)',
    '含特殊字符图片：[带井号](../Old/a%231.png)',
    '嵌套图片链接：[![图标](../Old/icon.png)](/Blog/articles/Old/)',
    '```md',
    '代码块不动：[s1](/categories/math/alg/s1/) 与 ![图](../Old/fig.png)',
    '```',
    '公式不动：$[a](../Old/fig.png)$'
  ].join('\n')

  const oldHost = path.join(sandbox, 'content', 'articles', 'Host', 'Host.md')
  const newHost = path.join(sandbox, 'content', 'articles', 'Grp', 'Host', 'Host.md')
  // 故意使用原始大小写路径（未做 foldPath）传给 rewriteLinksForMove！
  const plainMovedMap = new Map([
    [path.join(sandbox, 'content', 'articles', 'Old', 'Old.md'), path.join(sandbox, 'content', 'articles', 'New', 'New.md')],
    [path.join(sandbox, 'content', 'articles', 'Old', 'fig.png'), path.join(sandbox, 'content', 'articles', 'New', 'fig.png')],
    [path.join(sandbox, 'content', 'articles', 'Old', 'a#1.png'), path.join(sandbox, 'content', 'articles', 'New', 'a#1.png')],
    [path.join(sandbox, 'content', 'articles', 'Old', 'icon.png'), path.join(sandbox, 'content', 'articles', 'New', 'icon.png')]
  ])
  const rewrittenMulti = rewriteLinksForMove(multiStepMd, {
    oldSourceFile: oldHost,
    newSourceFile: newHost,
    movedFiles: plainMovedMap,
    routeReplacements: [
      { from: '/categories/math/alg/s1/', to: '/categories/math/alg/s2/' },
      { from: '/categories/math/alg/s2/', to: '/categories/math/alg/s3/' },
      { from: '/articles/Old/', to: '/articles/New/' },
      { from: '/articles/中文/', to: '/articles/%E6%96%B0%E5%90%8D/' }
    ],
    siteRoot: sandbox,
    basePath: '/Blog/'
  })
  assert.ok(rewrittenMulti.includes('同文跳转 [[#引理 1]] 与 [[^proof-1]] 以及转义 \\![[../Old/Old]]'))
  assert.ok(rewrittenMulti.includes('[[/content/articles/New/New#C# 节]]'), '根相对双括号与标题含 # 必须准确重写')
  assert.ok(rewrittenMulti.includes('[s1](/categories/math/alg/s3/#top)'))
  assert.ok(rewrittenMulti.includes('[s1线上](/Blog/categories/math/alg/s3/?q=1#sec)'))
  assert.ok(rewrittenMulti.includes('[s10不动](/categories/math/alg/s10/)'), 's1 规则绝不能误匹配 s10')
  assert.ok(rewrittenMulti.includes('[无尾斜杠](/articles/New/#h1)'), '无尾斜杠站内链接必须被正确改写')
  assert.ok(rewrittenMulti.includes('[小写编码](/articles/%E6%96%B0%E5%90%8D/)'), '小写百分号编码与未编码 from 必须正确匹配')
  assert.ok(rewrittenMulti.includes('![环 $A[X]$ 的图](../../New/fig.png)'))
  assert.ok(rewrittenMulti.includes('[带井号](../../New/a%231.png)'), '路径里的 # 必须重新编码为 %23 避免被误判锚点')
  assert.ok(rewrittenMulti.includes('[![图标](../../New/icon.png)](/Blog/articles/New/)'))
  assert.ok(rewrittenMulti.includes('代码块不动：[s1](/categories/math/alg/s1/) 与 ![图](../Old/fig.png)'))
  assert.ok(rewrittenMulti.includes('公式不动：$[a](../Old/fig.png)$'))

  // rebaseRelativeLinks：支持含 [ ]、嵌套图片，且跳过 ?query
  const rebased = rebaseRelativeLinks(
    '![环 $A[X]$](a.png) [![内图](in.png)](?p=2)',
    path.join(sandbox, 'a', 'b'),
    path.join(sandbox, 'a')
  )
  assert.equal(rebased, '![环 $A[X]$](b/a.png) [![内图](b/in.png)](?p=2)')

  // ============================================================================
  // 2. cli/articles.mjs 全部 5 个业务接口、安全拦截与失败完整回滚
  // 保障功能：本地日期、slug 冲突拦截、文章内同名辅助 .md 防覆盖、中间分组目录大小写碰撞拦截、
  // 仅改大小写重命名同步、重名损坏仓库拦截、create/rename/group 写盘失败完整回滚。
  // 最后修改：第 107 轮对话（2026-12-18 03:08）
  // ============================================================================
  const sitePaths = setupSite(path.join(sandbox, 'articles-site'))
  const created1 = createNewArticle(sitePaths, 'Course/Target Note')
  assert.ok(fs.readFileSync(created1.file, 'utf8').includes(`date: ${localDateString()}`))

  // 跨平台防护：已有分组目录 Course，传入仅大小写不同的 course 必须被拦下
  assert.throws(() => createNewArticle(sitePaths, 'course/Another Note'), /仅大小写不同/, '中间分组目录大小写碰撞必须拦截')

  const targetDir = path.dirname(created1.file)
  fs.writeFileSync(path.join(targetDir, 'pic.png'), 'png', 'utf8')
  const appendixFile = path.join(targetDir, 'appendix.md')
  fs.writeFileSync(appendixFile, '回到主文：[主文](<Target Note.md>) 与 [[Target Note]] 与同文 [[#证明]]\n', 'utf8')

  // 防数据丢失：若文章目录里已有同名辅助文件 ConflictAux.md，rename Target Note -> conflictaux 必须直接拦截，绝不覆盖！
  const auxConflictFile = path.join(targetDir, 'ConflictAux.md')
  fs.writeFileSync(auxConflictFile, '重要辅助笔记，绝不能被覆盖！\n', 'utf8')
  assert.throws(() => renameArticle(sitePaths, 'Target Note', 'conflictaux'), /已存在同名文件/, '重命名绝不能覆盖目录内已有同名辅助 .md')
  assert.equal(fs.readFileSync(auxConflictFile, 'utf8'), '重要辅助笔记，绝不能被覆盖！\n')
  fs.unlinkSync(auxConflictFile)

  const customSlugArt = createNewArticle(sitePaths, 'Other Note')
  fs.writeFileSync(
    customSlugArt.file,
    [
      '---',
      'title: 自定义网址文章',
      'date: 2026-12-18',
      'category: math/alg/s1',
      'slug: Custom-Alias',
      '---',
      '引用1：[[../Course/Target Note/Target Note|目标]]',
      '引用2：![环 $A[X]$ 的图](<../Course/Target Note/pic.png>)',
      '引用3：[线上链接](/Blog/articles/Target%20Note/#sec)',
      '引用4：[相对主文](<../Course/Target Note/Target Note.md>)',
      '引用5：\\![[../Course/Target Note/Target Note]]'
    ].join('\r\n'),
    'utf8'
  )

  assert.throws(() => createNewArticle(sitePaths, 'custom-alias'), /slug 网址冲突/)
  assert.throws(() => createNewArticle(sitePaths, 'Other Note/Nested'), /现有文章文件夹/)
  assert.throws(() => renameArticle(sitePaths, 'Target Note', 'custom-alias'), /slug 网址冲突/)

  // 故障回滚 1：createNewArticle 写盘失败时不得留下空文章目录
  const realWriteFileSync = fs.writeFileSync
  fs.writeFileSync = () => {
    const err = new Error('simulated create disk failure')
    err.code = 'ENOSPC'
    throw err
  }
  try {
    assert.throws(() => createNewArticle(sitePaths, 'FreshGroup/FailCreate'), /simulated create disk failure/)
  } finally {
    fs.writeFileSync = realWriteFileSync
  }
  assert.equal(fs.existsSync(path.join(sitePaths.articleRoot, 'FreshGroup')), false, 'createNewArticle 失败回滚必须删掉新建的空目录')

  // 故障回滚 2：renameArticle 改写关联文件失败时全部恢复原状（不依赖内部 .tmp 后缀，匹配目标目录内第二次写文件）
  const hostBeforeRename = fs.readFileSync(customSlugArt.file, 'utf8')
  const appendixBeforeRename = fs.readFileSync(appendixFile, 'utf8')
  let contentWriteCalls = 0
  fs.writeFileSync = (file, data, opts) => {
    if (String(file).startsWith(sitePaths.contentRoot)) {
      contentWriteCalls += 1
      if (contentWriteCalls === 2) {
        const err = new Error('simulated disk full on 2nd markdown rewrite')
        err.code = 'ENOSPC'
        throw err
      }
    }
    return realWriteFileSync(file, data, opts)
  }
  try {
    assert.throws(() => renameArticle(sitePaths, 'Target Note', 'Renamed Note'), /simulated disk full/)
  } finally {
    fs.writeFileSync = realWriteFileSync
  }
  assert.equal(fs.existsSync(created1.file), true)
  assert.equal(fs.existsSync(path.join(path.dirname(targetDir), 'Renamed Note')), false)
  assert.equal(fs.readFileSync(customSlugArt.file, 'utf8'), hostBeforeRename)
  assert.equal(fs.readFileSync(appendixFile, 'utf8'), appendixBeforeRename)

  // 正常 rename + 仅改大小写 rename（同步全部引用并保留 CRLF）
  const renameRes = renameArticle(sitePaths, 'Target Note', 'Renamed Note')
  assert.equal(renameRes.updatedLinks, 2)
  const hostAfterRename = fs.readFileSync(customSlugArt.file, 'utf8')
  assert.ok(hostAfterRename.includes('[[../Course/Renamed Note/Renamed Note|目标]]'))
  assert.ok(hostAfterRename.includes('![环 $A[X]$ 的图](<../Course/Renamed Note/pic.png>)'))
  assert.ok(hostAfterRename.includes('[线上链接](/Blog/articles/Renamed%20Note/#sec)'))
  assert.ok(hostAfterRename.includes('[相对主文](<../Course/Renamed Note/Renamed Note.md>)'))
  assert.ok(hostAfterRename.includes('\\![[../Course/Target Note/Target Note]]'))
  assert.ok(!hostAfterRename.replace(/\r\n/g, '').includes('\n'))

  renameArticle(sitePaths, 'Renamed Note', 'renamed note')
  const hostAfterCaseRename = fs.readFileSync(customSlugArt.file, 'utf8')
  assert.ok(hostAfterCaseRename.includes('[[../Course/renamed note/renamed note|目标]]'), '仅改大小写重命名也必须同步更新全站引用')
  assert.ok(hostAfterCaseRename.includes('/Blog/articles/renamed%20note/#sec'))

  // 故障回滚 3：groupArticle 写盘失败时恢复原位并删掉新建空分组目录
  const hostBeforeGroup = fs.readFileSync(customSlugArt.file, 'utf8')
  fs.writeFileSync = (file, data, opts) => {
    if (String(file).startsWith(sitePaths.contentRoot)) {
      const err = new Error('simulated group rewrite failure')
      err.code = 'ENOSPC'
      throw err
    }
    return realWriteFileSync(file, data, opts)
  }
  try {
    assert.throws(() => groupArticle(sitePaths, 'renamed note', '全新分组/子层'), /simulated group rewrite failure/)
  } finally {
    fs.writeFileSync = realWriteFileSync
  }
  assert.equal(fs.existsSync(path.join(sitePaths.articleRoot, 'Course', 'renamed note', 'renamed note.md')), true)
  assert.equal(fs.existsSync(path.join(sitePaths.articleRoot, '全新分组')), false)
  assert.equal(fs.readFileSync(customSlugArt.file, 'utf8'), hostBeforeGroup)

  const groupRes = groupArticle(sitePaths, 'renamed note', '归档/2026')
  assert.equal(groupRes.unchanged, false)
  assert.ok(fs.readFileSync(customSlugArt.file, 'utf8').includes('[[../归档/2026/renamed note/renamed note|目标]]'))

  // 损坏仓库拦截：手工放入一篇跨分组重名文章，rename/group/publish 均须拒绝盲目操作
  const dupDir = path.join(sitePaths.articleRoot, 'DupGrp', 'Other Note')
  fs.mkdirSync(dupDir, { recursive: true })
  fs.writeFileSync(path.join(dupDir, 'Other Note.md'), '---\ntitle: 重复文章\ncategory: math/alg/s1\n---\n', 'utf8')
  assert.throws(() => renameArticle(sitePaths, 'Other Note', 'SafeName'), /多篇重名/, '存在重名文章时必须拒绝盲目操作')
  fs.rmSync(path.join(sitePaths.articleRoot, 'DupGrp'), { recursive: true, force: true })

  // publishArticle 与 searchArticles
  const draftArt = createNewArticle(sitePaths, 'My Draft', { draft: true })
  fs.writeFileSync(draftArt.file, fs.readFileSync(draftArt.file, 'utf8').replace(/\n/g, '\r\n'), 'utf8')
  const modelBeforePub = loadSiteModel(sitePaths)
  assert.equal(searchArticles(modelBeforePub, 'My Draft', { draftsOnly: true }).length, 1)
  assert.equal(searchArticles(modelBeforePub, 'Custom-Alias').length, 1)

  const pubRes = publishArticle(sitePaths, 'My Draft')
  assert.equal(pubRes.alreadyPublished, false)
  const pubRaw = fs.readFileSync(draftArt.file, 'utf8')
  assert.ok(!pubRaw.includes('draft:') && !pubRaw.replace(/\r\n/g, '').includes('\n'))
  assert.equal(publishArticle(sitePaths, 'My Draft').alreadyPublished, true)

  // ============================================================================
  // 3. cli/commands.mjs（runCli）：只读零日志、new 真实端口断言、写锁串行、帮助隐藏 sync
  // 保障功能：check/find/list/drafts/help/--help/close 不建 .cache/logs/；
  // new 准确根据真实运行端口输出提示（不写死 5173）；写命令记录完整日志；并发持锁串行等待。
  // 最后修改：第 107 轮对话（2026-12-18 03:08）
  // ============================================================================
  const cliSitePaths = setupSite(path.join(sandbox, 'cli-site'))

  // 全部只读与帮助命令绝不创建 .cache/logs/，且默认帮助不展示已淘汰别名 sync
  const helpCaptured = []
  const origConsoleLog = console.log
  console.log = (...args) => helpCaptured.push(args.join(' '))
  try {
    await runCli(['--help'], { siteRoot: cliSitePaths.siteRoot })
    await runCli(['check'], { siteRoot: cliSitePaths.siteRoot })
    await runCli(['list'], { siteRoot: cliSitePaths.siteRoot })
    await runCli(['drafts'], { siteRoot: cliSitePaths.siteRoot })
    await runCli(['find', 'anything'], { siteRoot: cliSitePaths.siteRoot })
    await runCli(['help', 'new'], { siteRoot: cliSitePaths.siteRoot })
  } finally {
    console.log = origConsoleLog
  }
  assert.equal(fs.existsSync(getLogsDir(cliSitePaths.siteRoot)), false, '纯只读与帮助命令绝不能创建 .cache/logs/ 目录')
  assert.ok(!helpCaptured[0].includes('sync'), '总帮助列表不应继续展示已废弃的 sync 别名')

  // new 命令真实端口提示断言（根据本机实时端口状态严格断言，杜绝空断言）
  const activeDevPorts = (await findRunningBlogServers()).filter((p) => p >= DEFAULT_DEV_PORT && p <= LAST_DEV_PORT)
  const newLogsCaptured = []
  console.log = (...args) => newLogsCaptured.push(args.join(' '))
  try {
    await runCli(['new', 'Fresh Note'], { siteRoot: cliSitePaths.siteRoot })
  } finally {
    console.log = origConsoleLog
  }
  const newOutput = newLogsCaptured.join('\n')
  assert.ok(newOutput.includes('/articles/Fresh%20Note/'))
  if (activeDevPorts.length === 0) {
    assert.ok(!newOutput.includes('5173'), '本机未启动本地预览服务时，new 命令绝不能硬编码输出 5173 端口')
    assert.ok(newOutput.includes('启动本地预览后即可查看'), '未启动预览时应明确提示先运行 node blog.mjs s')
  } else {
    assert.ok(newOutput.includes(`http://127.0.0.1:${activeDevPorts[0]}/articles/Fresh%20Note/`), '运行中有预览服务时应输出真实运行端口')
  }

  const logFilesAfterNew = fs.readdirSync(getLogsDir(cliSitePaths.siteRoot)).filter((n) => n.endsWith('.log'))
  assert.equal(logFilesAfterNew.length, 1)
  const newLogContent = fs.readFileSync(path.join(getLogsDir(cliSitePaths.siteRoot), logFilesAfterNew[0]), 'utf8')
  assert.ok(newLogContent.includes('[START]') && newLogContent.includes('created article:') && newLogContent.includes('status=ok'))

  // 写入命令失败必须写入 status=failed 日志
  await assert.rejects(() => runCli(['rename', 'NonExistent', 'Other'], { siteRoot: cliSitePaths.siteRoot }), /找不到文章/)
  const logFilesAfterFail = fs.readdirSync(getLogsDir(cliSitePaths.siteRoot)).filter((n) => n.endsWith('.log')).sort()
  assert.equal(logFilesAfterFail.length, 2)
  const failLogContent = fs.readFileSync(path.join(getLogsDir(cliSitePaths.siteRoot), logFilesAfterFail[1]), 'utf8')
  assert.ok(failLogContent.includes('status=failed') && failLogContent.includes('找不到文章'))

  // 并发持写锁期间执行同站点写入命令会等待直到锁释放后串行完成
  const orderTrace = []
  await Promise.all([
    withWriteLockAsync(cliSitePaths.siteRoot, async () => {
      orderTrace.push('lock-enter')
      await new Promise((r) => setTimeout(r, 150))
      orderTrace.push('lock-exit')
    }),
    (async () => {
      await new Promise((r) => setTimeout(r, 30))
      await runCli(['new', 'Queued Note'], { siteRoot: cliSitePaths.siteRoot })
      orderTrace.push('cli-done')
    })()
  ])
  assert.deepEqual(orderTrace, ['lock-enter', 'lock-exit', 'cli-done'])

  // ============================================================================
  // 4. 跨阶段编解码（含 `+`/`&`/`#` 与 `%2F` 隔离）与 CLI 选项值防 `-h`/`--drafts`/`--dry-run` 误判测试
  // 保障功能：验证含 `+`/`&`/`#` 的文章与分类网址绝不二次编码成 `%252B` 或漏改；
  // 验证 `deploy -m "-h"`、`find -- -h`、`list -- -h`、`list -- --drafts`、`find -m -h` 均按对应命令规则准确解析，
  // 且 `deploy --dry-run` 零写盘而 `deploy -m --dry-run` 正常写日志。
  // 最后修改：第 112 轮对话（2026-12-21 07:45）
  // ============================================================================
  const specialRewriteSrc = [
    '[c++](/categories/math/alg/c%2B%2B/)',
    '[c++未编](/Blog/categories/math/alg/c++/#sec)',
    '[c++小写](/categories/math/alg/c%2b%2b)',
    '[A+B](/articles/A+B/)',
    '[A+B编](/Blog/articles/A%2BB/#top)',
    '[Q&A](/articles/Q%26A/)',
    '[C#](/articles/C%23%20Notes/)',
    '[防跨段](/categories/math/alg%2Fsub/)'
  ].join('\n')
  const specialRewriteOut = rewriteLinksForMove(specialRewriteSrc, {
    oldSourceFile: path.join(sandbox, 'content/articles/Host/Host.md'),
    newSourceFile: path.join(sandbox, 'content/articles/Host/Host.md'),
    routeReplacements: [
      { from: '/categories/math/alg/', to: '/categories/math/algebra/' },
      { from: '/articles/A%2BB/', to: '/articles/A%2BB%20New/' },
      { from: '/articles/Q%26A/', to: '/articles/Q%26A%202/' },
      { from: '/articles/C%23%20Notes/', to: '/articles/C%23%20V2/' }
    ],
    siteRoot: sandbox,
    basePath: '/Blog/'
  })
  assert.ok(specialRewriteOut.includes('[c++](/categories/math/algebra/c%2B%2B/)'), '含 + 的子分类绝不能被二次编码成 c%252B%252B')
  assert.ok(!specialRewriteOut.includes('%252B'), '严禁出现二次编码 %252B')
  assert.ok(specialRewriteOut.includes('[c++未编](/Blog/categories/math/algebra/c%2B%2B/#sec)'))
  assert.ok(specialRewriteOut.includes('[c++小写](/categories/math/algebra/c%2B%2B)'))
  assert.ok(specialRewriteOut.includes('[A+B](/articles/A%2BB%20New/)'))
  assert.ok(specialRewriteOut.includes('[A+B编](/Blog/articles/A%2BB%20New/#top)'))
  assert.ok(specialRewriteOut.includes('[Q&A](/articles/Q%26A%202/)'))
  assert.ok(specialRewriteOut.includes('[C#](/articles/C%23%20V2/)'))
  assert.ok(specialRewriteOut.includes('[防跨段](/categories/math/alg%2Fsub/)'), '%2F 不得跨段误匹配 /categories/math/alg/')

  // CLI 选项防误判测试（在独立无日志目录的沙盒站测试 `find`/`list` 的 `--` 分隔符、单命令 valueOptions 与 `deploy` 开关）
  const optCliPaths = setupSite(path.join(sandbox, 'cli-option-guards'))
  const flagNoteDir = path.join(optCliPaths.articleRoot, 'FlagNote')
  fs.mkdirSync(flagNoteDir, { recursive: true })
  fs.writeFileSync(
    path.join(flagNoteDir, 'FlagNote.md'),
    '---\ntitle: 含 -h 与 --drafts 关键词的文章\ndate: 2026-12-21\ncategory: misc/inbox/unclassified\n---\n正文\n',
    'utf8'
  )
  const findLogs = []
  console.log = (...args) => findLogs.push(args.join(' '))
  try {
    await runCli(['find', '--', '-h'], { siteRoot: optCliPaths.siteRoot })
  } finally {
    console.log = origConsoleLog
  }
  assert.ok(findLogs.join('\n').includes('FlagNote'), 'find -- -h 必须真正执行关键词搜索而不是打印帮助')

  const listDashHLogs = []
  console.log = (...args) => listDashHLogs.push(args.join(' '))
  try {
    await runCli(['list', '--', '-h'], { siteRoot: optCliPaths.siteRoot })
  } finally {
    console.log = origConsoleLog
  }
  assert.ok(listDashHLogs.join('\n').includes('FlagNote'), 'list -- -h 必须剥离 -- 并搜索 -h，不能连带 -- 查空')

  const listDashDraftsLogs = []
  console.log = (...args) => listDashDraftsLogs.push(args.join(' '))
  try {
    await runCli(['list', '--', '--drafts'], { siteRoot: optCliPaths.siteRoot })
  } finally {
    console.log = origConsoleLog
  }
  assert.ok(listDashDraftsLogs.join('\n').includes('FlagNote'), 'list -- --drafts 必须把 --drafts 当字面关键词而非只列草稿开关')

  const findMinusMHelpLogs = []
  console.log = (...args) => findMinusMHelpLogs.push(args.join(' '))
  try {
    await runCli(['find', '-m', '-h'], { siteRoot: optCliPaths.siteRoot })
  } finally {
    console.log = origConsoleLog
  }
  assert.ok(findMinusMHelpLogs.join('\n').includes('node blog.mjs find <关键词>'), 'find 不接受 -m 带值选项，find -m -h 必须识别 -h 并打印帮助')
  assert.equal(fs.existsSync(getLogsDir(optCliPaths.siteRoot)), false, 'find/list 只读命令不得创建日志目录')

  // deploy --dry-run：不建日志目录（即使因为无 git 仓库报错也不会写日志）
  await assert.rejects(() => runCli(['deploy', '--dry-run'], { siteRoot: optCliPaths.siteRoot }))
  assert.equal(fs.existsSync(getLogsDir(optCliPaths.siteRoot)), false, 'deploy --dry-run 必须关闭日志写盘')

  // deploy -m "-h"：不能被误判成 --help，应真正进入 deploy 流程并写失败日志
  const deployHelpCaptured = []
  console.log = (...args) => deployHelpCaptured.push(args.join(' '))
  try {
    await assert.rejects(() => runCli(['deploy', '-m', '-h'], { siteRoot: optCliPaths.siteRoot }))
  } finally {
    console.log = origConsoleLog
  }
  assert.ok(!deployHelpCaptured.join('\n').includes('node blog.mjs deploy [-m'), 'deploy -m "-h" 不得误判为打印帮助')
  assert.equal(fs.readdirSync(getLogsDir(optCliPaths.siteRoot)).filter((n) => n.endsWith('.log')).length, 1, 'deploy -m "-h" 属于正式发布入口，应生成 1 份日志')

  // deploy -m --dry-run：--dry-run 是 -m 的提交说明值而非开关，同样必须进入正式 deploy 并写日志
  await assert.rejects(() => runCli(['deploy', '-m', '--dry-run'], { siteRoot: optCliPaths.siteRoot }))
  assert.equal(fs.readdirSync(getLogsDir(optCliPaths.siteRoot)).filter((n) => n.endsWith('.log')).length, 2, 'deploy -m --dry-run 必须按正式发布记录日志')

  console.log('Stage 3 rewrite, articles & CLI lock/log tests passed (CRLF, \\![[ & [[#]], multi-step /Blog/ routes, +/&/# codec, aux-.md overwrite guard, group case guard, slug conflict, disk-fail rollback, real port-hint check, CLI option guards, write-lock serialization).')
} finally {
  fs.rmSync(sandbox, { recursive: true, force: true })
}
