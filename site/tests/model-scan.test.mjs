/**
 * @fileoverview 阶段 2 黑盒接口回归测试（覆盖 markdown-scan 全部 7 个接口与 model 全部 20 个接口及全部高危边界）。
 *
 * 最后修改：第 106 轮对话（2026-12-18 02:48）
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'
import {
  findMarkdownLinks,
  isBackslashEscaped,
  replaceMarkdownLinks,
  scanCodeRegions,
  stripCodeAndMath,
  transformOutsideCode,
  transformOutsideCodeAndMath
} from '../core/markdown-scan.mjs'
import {
  articleRoute,
  categoryRoute,
  createSitePaths,
  flattenCategoryTree,
  foldKey,
  foldPath,
  isPathInside,
  isPublished,
  loadSiteModel,
  normalizeGroupPath,
  parseArticleRoute,
  parseCategoryRoute,
  posixPath,
  stripBasePath,
  validateArticleName,
  validateCategoryId,
  validateSiteConfig,
  validateSiteModel,
  walkFiles,
  withBasePath
} from '../core/model.mjs'

const SITE_ROOT = path.resolve(import.meta.dirname, '..')
const sandbox = path.join(SITE_ROOT, '.cache', `test-model-scan-${process.pid}-${Date.now()}`)

/**
 * 辅助函数：在测试沙盒中初始化最小合法站点结构。
 * 最后修改：第 106 轮对话（2026-12-18 02:48）
 */
function setupMinimalSite(rootDir, { siteExtra = {}, tree = null } = {}) {
  const paths = createSitePaths(rootDir)
  fs.mkdirSync(paths.articleRoot, { recursive: true })
  fs.mkdirSync(paths.categoryRoot, { recursive: true })
  fs.mkdirSync(paths.publicRoot, { recursive: true })

  fs.writeFileSync(
    paths.siteConfigPath,
    YAML.stringify({
      title: 'Test Blog',
      description: 'desc',
      typography: { contentSize: { mobile: 15, desktop: 18 }, homeSize: { mobile: 16, desktop: 18 } },
      content: { defaultCategory: 'misc/inbox/unclassified' },
      ...siteExtra
    }),
    'utf8'
  )

  const defaultTree = tree ?? [
    {
      id: 'math',
      title: '数学',
      children: [
        {
          id: 'alg',
          title: '代数',
          children: [{ id: 's1', title: '系列一' }]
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

  fs.writeFileSync(paths.treeConfigPath, YAML.stringify({ changes: [], tree: defaultTree }), 'utf8')
  return paths
}

/**
 * 辅助函数：写入单篇测试文章。
 * 最后修改：第 106 轮对话（2026-12-18 02:48）
 */
function writeArticle(paths, relDir, mainName, rawContent) {
  const dir = path.join(paths.articleRoot, relDir)
  fs.mkdirSync(dir, { recursive: true })
  const file = path.join(dir, mainName)
  fs.writeFileSync(file, rawContent, 'utf8')
  return file
}

/**
 * 辅助函数：递归拍摄目录内所有文件与目录的完整快照，用于严格验证只读操作零写盘。
 * 最后修改：第 106 轮对话（2026-12-18 02:48）
 */
function snapshotDirectory(rootDir) {
  const records = []
  const visit = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(dir, entry.name)
      const rel = posixPath(path.relative(rootDir, full))
      if (entry.isDirectory()) {
        records.push(`D:${rel}`)
        visit(full)
      } else if (entry.isFile()) {
        const stat = fs.statSync(full)
        records.push(`F:${rel}:${stat.size}:${fs.readFileSync(full, 'utf8')}`)
      }
    }
  }
  visit(rootDir)
  return records
}

try {
  fs.mkdirSync(sandbox, { recursive: true })

  // ============================================================================
  // 1. markdown-scan.mjs 全部 7 个公开接口与全部恶意/边界场景
  // 保障功能：围栏闭合防截断（顶层内含 > ``` 与 4 空格缩进 ```）、5+ 空格缩进代码块、
  // 单段落行内代码不跨空行、未闭合 $$ 防退化、保留行内代码不被内部 $ 干扰、
  // 嵌套方括号与以 [ 开头的标签、嵌套圆括号/尖括号/转义路径。
  // 最后修改：第 106 轮对话（2026-12-18 02:48）
  // ============================================================================
  assert.equal(isBackslashEscaped('\\$x', 1), true)
  assert.equal(isBackslashEscaped('\\\\$x', 2), false)

  const complexCodeMd = [
    '正文开始',
    '````md',
    '```js',
    '![外层4反引号里的假图](fake1.png)',
    '```',
    '![仍在4反引号里](fake2.png)',
    '````',
    '```md',
    '> ```',
    '![顶层围栏里遇到 > ``` 不得提前截断](fake-bq-inner.png)',
    '    ```',
    '![顶层围栏里遇到 4 空格缩进 ``` 不得提前截断](fake-indent-inner.png)',
    '```',
    '~~~txt',
    '![波浪线围栏假图](fake3.png)',
    '~~~',
    '> ```md',
    '> ![引用块围栏假图](fake4.png)',
    '> ```',
    '- 列表项：',
    '  ```md',
    '  ![列表缩进围栏假图](fake5.png)',
    '  ```',
    '',
    '      ![6空格缩进代码块假图](fake6.png)',
    '',
    '孤立反引号 ` 跨空行不得吞掉下一段。',
    '',
    '行内代码 `![行内代码假图](fake7.png)` 和公式 $f(x) = [a](fake8.png)$ 以及 $$\\int [b](fake9.png)$$',
    '真实图片1：![环 $A[X]$ 的图](fig-ring.png)',
    '真实图片2：![例10.9 图](例10.9-K(4,2)的完美匹配图.png "标题")',
    '真实链接3：[看 `a[0]` 说明](<folder with space/note.pdf>)',
    '真实图片4：![图 [1] 说明](fig-bracket.png)',
    '真实图片5：![[0,1] 闭区间](fig-interval.png)',
    '真实链接6：[[1] 参考](ref.pdf)',
    '真实链接7：[[WikiLink 不应误判]] 与 ![[Embed 不应误判]] 与 \\[转义](not-link.png) 与 末尾孤立 ` 反引号'
  ].join('\n')

  const regions = scanCodeRegions(complexCodeMd)
  const fenceRegions = regions.filter((r) => r.type === 'fence')
  assert.equal(fenceRegions.length, 5, '应精确识别 5 个围栏代码块，顶层围栏不被内部 > ``` 或 4 空格 ``` 提前截断')
  assert.equal(fenceRegions[0].startLine, 1)
  assert.equal(fenceRegions[0].endLine, 6)
  assert.equal(fenceRegions[1].startLine, 7)
  assert.equal(fenceRegions[1].endLine, 12, '顶层三反引号围栏必须在第 12 行真正闭合，而非第 8 或第 10 行')
  assert.ok(regions.some((r) => r.type === 'indented'), '空行后 6 个空格缩进代码块必须被识别')

  // 未闭合围栏在末尾仅带单个 \n 时不应多出幽灵空行
  const unclosedFenceRegions = scanCodeRegions('```js\nline1\n')
  assert.equal(unclosedFenceRegions[0].startLine, 0)
  assert.equal(unclosedFenceRegions[0].endLine, 1, '末尾带换行符的未闭合围栏 endLine 不得多算幽灵空行')

  // 引用块内未闭合围栏在引用块结束时自动收敛，不吞后续正文
  const bqAutoClose = scanCodeRegions('> ```js\n> code\n\n普通正文 ![真实图](after-bq.png)')
  assert.equal(bqAutoClose.length, 1)
  assert.equal(bqAutoClose[0].endLine, 1)
  assert.deepEqual(findMarkdownLinks('> ```js\n> code\n\n普通正文 ![真实图](after-bq.png)').map((l) => l.target), ['after-bq.png'])

  const foundLinks = findMarkdownLinks(complexCodeMd)
  assert.deepEqual(
    foundLinks.map((l) => l.target),
    ['fig-ring.png', '例10.9-K(4,2)的完美匹配图.png', 'folder with space/note.pdf', 'fig-bracket.png', 'fig-interval.png', 'ref.pdf'],
    '应精确命中 6 条真实链接（含 $A[X]$、纯文本 [1]、以 [ 开头标签、成对括号路径、行内代码标签与尖括号），彻底跳过所有代码块与孤立反引号干扰'
  )
  assert.equal(foundLinks[0].isImage, true)
  assert.equal(foundLinks[0].label, '环 $A[X]$ 的图')
  assert.equal(foundLinks[2].angleWrapped, true)

  // 未闭合的 $$ 不得退化成单 $ 吃掉后面正常行内公式与链接；单 $ 不得被后方 $$ 的第一个 $ 误闭合
  const brokenMathPara = '坏公式 $$x+1 紧接正常 $a$ 与 ![真实图](survive.png) 与 $b$'
  assert.deepEqual(
    findMarkdownLinks(brokenMathPara).map((l) => l.target),
    ['survive.png'],
    '同段前方的未闭合 $$ 不得退化为单 $ 吞掉后续正常链接'
  )
  const singleThenDisplay = '孤立 $a 后跟 $$b$$ 再接 ![真实图](after-display.png)'
  assert.deepEqual(
    findMarkdownLinks(singleThenDisplay).map((l) => l.target),
    ['after-display.png'],
    '孤立单 $ 遇到后方 $$ 时不得把 $$ 的第一个 $ 当成闭合符'
  )

  // transformOutsideCode 与 transformOutsideCodeAndMath
  assert.equal(transformOutsideCode('A `B` C', (chunk) => chunk.toLowerCase()), 'a `B` c')
  assert.equal(
    transformOutsideCodeAndMath('TEXT $X$ `CODE` $$Y$$ MORE', (chunk) => chunk.toLowerCase()),
    'text $X$ `CODE` $$Y$$ more'
  )
  assert.equal(
    transformOutsideCodeAndMath('$$UNCLOSED $X$ KEEP', (chunk) => chunk.replace('KEEP', 'ok')),
    '$$UNCLOSED $X$ ok',
    'transformOutsideCodeAndMath 遇未闭合 $$ 时不得破坏后续公式隔离与正文变换'
  )

  // replaceMarkdownLinks 绝不改代码块和公式里的假链接
  const replaced = replaceMarkdownLinks(complexCodeMd, (link) => {
    if (link.target === 'fig-ring.png') return `![${link.label}](renamed-ring.png)`
    return null
  })
  assert.ok(replaced.includes('![环 $A[X]$ 的图](renamed-ring.png)'))
  assert.ok(replaced.includes('![外层4反引号里的假图](fake1.png)'))
  assert.ok(replaced.includes('$f(x) = [a](fake8.png)$'))

  // stripCodeAndMath：保留行内代码时，行内代码内的 $ 绝不能触发公式剥离损坏后文
  const keptInline = stripCodeAndMath('`a $ b` 正文保留 $c$ 尾声', { keepInlineCode: true })
  assert.ok(keptInline.includes('`a $ b`') && keptInline.includes('正文保留') && keptInline.includes('尾声') && !keptInline.includes('$c$'))
  const strippedSummary = stripCodeAndMath('```tikz\n\\draw (0,0);\n```\n\n$$x^2 + y^2$$\n\n真正摘要文字。')
  assert.ok(!strippedSummary.includes('\\draw') && !strippedSummary.includes('x^2') && strippedSummary.includes('真正摘要文字。'))

  // ============================================================================
  // 2. model.mjs 路径、名称校验、分组规范化与路由编解码全部公开接口
  // 保障功能：posixPath、foldKey、foldPath、isPathInside（含 ..note.md 不误判）、
  // walkFiles（不跳过 [ 目录）、validateArticleName、validateCategoryId、normalizeGroupPath、
  // articleRoute、categoryRoute、parseArticleRoute、parseCategoryRoute、stripBasePath、withBasePath。
  // 最后修改：第 106 轮对话（2026-12-18 02:48）
  // ============================================================================
  assert.equal(posixPath('a\\b\\c.md'), 'a/b/c.md')
  assert.equal(foldKey('Scholze AG 1'), 'scholze ag 1')
  assert.equal(foldPath(path.join(sandbox, 'Sub', 'File.md')), foldPath(path.join(sandbox, 'sub', 'file.md')))
  assert.equal(isPathInside(sandbox, path.join(sandbox, '..note.md')), true, '目录内以 .. 开头的合法文件名不得误判越界')
  assert.equal(isPathInside(sandbox, path.join(sandbox, '..', 'outside.md')), false)
  assert.equal(isPathInside(sandbox, sandbox), true)

  assert.equal(validateArticleName('Scholze AG 1 中文'), null)
  assert.ok(validateArticleName(' bad '), '文章名首尾空格必须报错')
  assert.ok(validateArticleName('a  b'), '文章名连续空格必须报错')
  assert.ok(validateArticleName('CON'), 'Windows 保留设备名必须报错')
  assert.ok(validateArticleName('a[b]'), '文章名含 [ ] 必须报错')

  assert.equal(validateCategoryId('scholze-ag1'), null)
  assert.ok(validateCategoryId(' math '), '分类标识首尾空格必须报错')
  assert.ok(validateCategoryId('bad id'), '分类标识内部空格必须报错')

  assert.equal(normalizeGroupPath('课程\\第一学期/'), '课程/第一学期')
  assert.equal(normalizeGroupPath('.'), '')
  assert.throws(() => normalizeGroupPath('课程/../越界'), /不能是/)

  // 含大小写、中文、空格的文章与分类路由编码往返
  const spaceRoute = articleRoute('Scholze AG 1 讲义')
  assert.equal(spaceRoute, '/articles/Scholze%20AG%201%20%E8%AE%B2%E4%B9%89/')
  assert.equal(parseArticleRoute(withBasePath(spaceRoute, '/Blog/'), '/Blog/'), 'Scholze AG 1 讲义')
  const catRt = categoryRoute('math/alg/系列 一')
  assert.equal(parseCategoryRoute(withBasePath(catRt, '/Blog/'), '/Blog/'), 'math/alg/系列 一')
  assert.equal(stripBasePath('/Blog', '/Blog/'), '/', '无尾斜杠 /Blog 必须剥掉前缀变成 /')
  assert.equal(stripBasePath('/Blog/articles/a/', '/Blog/'), '/articles/a/')
  assert.equal(stripBasePath('/other/x', '/Blog/'), '/other/x')
  assert.equal(withBasePath('/articles/a/', '/Blog'), '/Blog/articles/a/')

  const bracketWalkDir = path.join(sandbox, 'walk-brackets')
  fs.mkdirSync(path.join(bracketWalkDir, 'sub[v1]'), { recursive: true })
  fs.writeFileSync(path.join(bracketWalkDir, 'sub[v1]', 'pic.png'), 'ok', 'utf8')
  assert.ok(walkFiles(bracketWalkDir).some((f) => f.endsWith('pic.png')), 'walkFiles 不得跳过名称含 [ 的子目录')

  // ============================================================================
  // 3. model.mjs：YAML 报错带文件名、配置与分类树一次汇总全部 10 项错误、目录与循环引用拦截
  // 保障功能：YAML/frontmatter 异常带准确相对路径、flattenCategoryTree 一次报全并检出首尾空格与循环、
  // validateSiteConfig 一次返回全部 10 项错误并拦截 brand.image 指向 `/` 或目录与磁盘大小写不符。
  // 最后修改：第 106 轮对话（2026-12-18 02:48）
  // ============================================================================
  const badYamlPaths = setupMinimalSite(path.join(sandbox, 'bad-yaml'))
  writeArticle(badYamlPaths, 'BrokenYaml', 'BrokenYaml.md', '---\ntitle: [unclosed\n---\nbody\n')
  assert.throws(
    () => loadSiteModel(badYamlPaths),
    (err) => err.message.includes('BrokenYaml.md'),
    '文章 YAML 语法错误必须明确指出出错文件名'
  )

  const badSiteYamlPaths = setupMinimalSite(path.join(sandbox, 'bad-site-yaml'))
  fs.writeFileSync(badSiteYamlPaths.siteConfigPath, 'title: [broken\n', 'utf8')
  assert.throws(
    () => loadSiteModel(badSiteYamlPaths),
    (err) => err.message.includes('site.yml')
  )

  // 分类树一次汇总全部错误（含首尾空格、缺 title、重复 id）
  assert.throws(
    () => flattenCategoryTree([
      { id: ' leading ', title: '', children: [] },
      { id: 'dup', title: '一', children: [{ id: 'DUP', title: '二', children: [{ id: 'leaf', title: '' }] }] }
    ]),
    (err) => err.message.includes('category-tree.yml')
      && err.message.includes('不能以空格开头或结尾')
      && err.message.includes('缺少显示名称')
      && err.message.includes('全局唯一')
  )

  const cyclicNode = { id: 'loop', title: '循环', children: [] }
  cyclicNode.children.push(cyclicNode)
  assert.throws(() => flattenCategoryTree([cyclicNode]), /循环引用/)

  // 精确逐条断言全部 10 项站点配置错误（杜绝宽松计数断言）
  const cfgPaths = setupMinimalSite(path.join(sandbox, 'bad-config'), {
    siteExtra: {
      brand: { image: '/Avatar.PNG', imageFit: 'stretch' },
      typography: { contentSize: { mobile: 25, desktop: 12 }, homeSize: { mobile: 16, desktop: 18 } },
      deploy: { repository: 'not-github', branch: 'bad branch', basePath: 'Blog', siteUrl: 'not-a-url' }
    }
  })
  fs.writeFileSync(path.join(cfgPaths.publicRoot, 'avatar.png'), 'png', 'utf8')
  const cfgModel = loadSiteModel(cfgPaths)
  const cfgErrors = validateSiteConfig(cfgModel.site, cfgPaths, { requireDeploy: true })
  assert.equal(cfgErrors.length, 10, `应精确返回全部 10 项配置错误，实际返回 ${cfgErrors.length} 条：\n${cfgErrors.join('\n')}`)
  assert.ok(cfgErrors.some((e) => e.includes('大小写') && e.includes('avatar.png')))
  assert.ok(cfgErrors.some((e) => e.includes('imageAlt')))
  assert.ok(cfgErrors.some((e) => e.includes('imageFit')))
  assert.ok(cfgErrors.some((e) => e.includes('contentSize.mobile')))
  assert.ok(cfgErrors.some((e) => e.includes('contentSize.desktop')))
  assert.ok(cfgErrors.some((e) => e.includes('mobile 不能大于 desktop')))
  assert.ok(cfgErrors.some((e) => e.includes('deploy.repository')))
  assert.ok(cfgErrors.some((e) => e.includes('deploy.branch')))
  assert.ok(cfgErrors.some((e) => e.includes('deploy.basePath')))
  assert.ok(cfgErrors.some((e) => e.includes('deploy.siteUrl')))

  // brand.image 指向 `/` 或已有子目录必须被拒绝
  fs.mkdirSync(path.join(cfgPaths.publicRoot, 'images'), { recursive: true })
  const rootBrandErrors = validateSiteConfig({ ...cfgModel.site, brand: { image: '/', imageAlt: 'a' } }, cfgPaths)
  assert.ok(rootBrandErrors.some((e) => e.includes('不能指向根目录')), 'brand.image 为 / 必须报错')
  const dirBrandErrors = validateSiteConfig({ ...cfgModel.site, brand: { image: '/images', imageAlt: 'a' } }, cfgPaths)
  assert.ok(dirBrandErrors.some((e) => e.includes('不能指向目录')), 'brand.image 指向子目录必须报错')

  // ============================================================================
  // 4. model.mjs：空 order:、tags 去重、裸日期与 CRLF、分类摘要先剥代码块再清注释并解包复杂链接
  // 保障功能：空 order: 解析为 null、tags 清洗去重、裸 YAML 日期不变、分类摘要跳过代码块/公式且
  // 两个代码块里出现 <!-- 与 --> 不误删中间正文，并正确解包带括号/方括号链接。
  // 最后修改：第 106 轮对话（2026-12-18 02:48）
  // ============================================================================
  const cleanPaths = setupMinimalSite(path.join(sandbox, 'clean-features'))
  fs.mkdirSync(path.join(cleanPaths.categoryRoot, 's1'), { recursive: true })
  fs.writeFileSync(
    path.join(cleanPaths.categoryRoot, 's1', 's1.md'),
    [
      '# 系列一',
      '',
      '```html',
      '<!-- 代码块里的注释开头',
      '```',
      '',
      '$$\\operatorname{Spec} A$$',
      '',
      '参考 [例10.9](K(4,2).png) 与 ![图 [1]](fig.png) 的真正简介。',
      '',
      '```html',
      '代码块里的注释结尾 -->',
      '```'
    ].join('\r\n'),
    'utf8'
  )
  writeArticle(
    cleanPaths,
    'EmptyOrder',
    'EmptyOrder.md',
    '---\r\ntitle: 空排序测试\r\ndate: 2026-12-08\r\ncategory: math/alg/s1\r\norder:\r\ntags:\r\n  - "  代数  "\r\n  - "代数"\r\n  - ""\r\n  - " 几何 "\r\n---\r\n正文\r\n'
  )

  // 严格只读验证：对整个沙盒拍前后完整文件快照，确认 loadSiteModel 与 validateSiteModel 零磁盘写入
  const beforeSnap = snapshotDirectory(cleanPaths.siteRoot)
  const cleanModel = loadSiteModel(cleanPaths)
  const cleanRes = validateSiteModel(cleanModel)
  const afterSnap = snapshotDirectory(cleanPaths.siteRoot)
  assert.deepEqual(afterSnap, beforeSnap, 'loadSiteModel 与 validateSiteModel 必须严格只读，绝不改动任何文件或新建缓存目录')
  assert.equal(fs.existsSync(cleanPaths.cacheRoot), false, '只读校验绝不得创建 .cache 目录')

  const emptyOrderArt = cleanModel.articlesById.get('EmptyOrder')
  assert.equal(emptyOrderArt.order, null)
  assert.equal(emptyOrderArt.date, '2026-12-08', '裸 YAML 日期不得受本地时区影响发生偏移')
  assert.deepEqual(emptyOrderArt.tags, ['代数', '几何'])
  assert.equal(
    cleanModel.categoriesById.get('s1').summary,
    '参考 例10.9 与 图 [1] 的真正简介。',
    '分类摘要必须先剥代码块与公式再清 HTML 注释，并正确解包带括号与方括号链接'
  )
  assert.equal(cleanRes.errors.length, 0)

  // ============================================================================
  // 5. 三级错误分级、跨平台大小写核对、已发布 order 冲突、草稿隔离、越界/转义/嵌套图/大写 .MD
  // 保障功能：已发布同系列 order 撞号阻断、草稿同号与残缺只出 [草稿] 警告、分类介绍大小写错阻断、
  // 嵌套图 [![图](INNER.PNG)](page.md) 检出、转义括号 foo\(1\).png 正常识别、越出 content/ 告警、
  // 根目录散落 .MD 与文章目录 .MD 拦住、非布尔 draft 与数组 order: [1] 拦住。
  // 最后修改：第 106 轮对话（2026-12-18 02:48）
  // ============================================================================
  const tierPaths = setupMinimalSite(path.join(sandbox, 'three-tiers'))

  // 分类介绍文件磁盘大小写不符（S1/s1.md）：在 Windows 与 Linux 都必须报一级阻断错误
  fs.mkdirSync(path.join(tierPaths.categoryRoot, 'S1'), { recursive: true })
  fs.writeFileSync(path.join(tierPaths.categoryRoot, 'S1', 's1.md'), '分类大小写错测试\n', 'utf8')

  const pubFile = writeArticle(
    tierPaths,
    'PubOne',
    'PubOne.md',
    [
      '---',
      'title: 公开文章一',
      'date: 2026-12-18',
      'category: math/alg/s1',
      'order: 1',
      '---',
      '![环 $A[X]$ 大小写错](FIG.PNG)',
      '[![嵌套图大小写错](INNER.PNG)](https://example.com)',
      '[转义圆括号合法图](foo\\(1\\).png)',
      '[越出content目录的外部文件](../../../site.yml)',
      '![缺失资源只出警告](not-there.png)'
    ].join('\n')
  )
  fs.writeFileSync(path.join(path.dirname(pubFile), 'fig.png'), 'png', 'utf8')
  fs.writeFileSync(path.join(path.dirname(pubFile), 'inner.png'), 'png', 'utf8')
  fs.writeFileSync(path.join(path.dirname(pubFile), 'foo(1).png'), 'png', 'utf8')

  // 第二篇已发布文章与 PubOne 同系列同 order: 1 -> 必须报一级阻断错误！
  writeArticle(
    tierPaths,
    'PubTwo',
    'PubTwo.md',
    '---\ntitle: 公开文章二\ndate: 2026-12-18\ncategory: math/alg/s1\norder: 1\n---\n正文\n'
  )

  // 草稿文章：缺 title、order 与已发布同为 1、带缺失链接与大小写错链接 -> 全部只进 [草稿] warnings，0 个 errors
  const draftFile = writeArticle(
    tierPaths,
    'DraftMessy',
    'DraftMessy.md',
    [
      '---',
      'draft: true',
      'category: math/alg/s1',
      'order: 1',
      '---',
      '![草稿大小写错](DRAFT.PNG)',
      '![草稿坏链](draft-missing.png)'
    ].join('\n')
  )
  fs.writeFileSync(path.join(path.dirname(draftFile), 'draft.png'), 'png', 'utf8')

  // 根目录散落大写 .MD、目录主文件大小写不符（CaseDir/casedir.md）、大写扩展名（UpperExt/UpperExt.MD）
  fs.writeFileSync(path.join(tierPaths.articleRoot, 'STRAY-ROOT.MD'), '# stray', 'utf8')
  writeArticle(tierPaths, 'CaseDir', 'casedir.md', '---\ntitle: 大小写错\ncategory: math/alg/s1\n---\n')
  writeArticle(tierPaths, 'UpperExt', 'UpperExt.MD', '---\ntitle: 大写扩展名\ncategory: math/alg/s1\n---\n')

  const tierModel = loadSiteModel(tierPaths)
  assert.equal(isPublished(tierModel.articlesById.get('PubOne')), true)
  assert.equal(isPublished(tierModel.articlesById.get('DraftMessy')), false)

  const tierResult = validateSiteModel(tierModel)
  assert.ok(tierResult.errors.some((e) => e.includes('PubOne') && e.includes('FIG.PNG') && e.includes('大小写')))
  assert.ok(tierResult.errors.some((e) => e.includes('PubOne') && e.includes('INNER.PNG') && e.includes('大小写')), '嵌套图片链接大小写错必须检出')
  assert.ok(!tierResult.errors.some((e) => e.includes('foo')) && !tierResult.warnings.some((w) => w.includes('foo')), '转义圆括号 foo\\(1\\).png 应正确匹配磁盘上的 foo(1).png')
  assert.ok(tierResult.errors.some((e) => e.includes('order 重复') && e.includes('PubOne') && e.includes('PubTwo')), '两篇已发布文章同系列 order 撞号必须报一级错误')
  assert.ok(tierResult.errors.some((e) => e.includes('math/alg/s1') && e.includes('大小写')), '分类介绍目录大小写错必须报一级错误')
  assert.ok(tierResult.errors.some((e) => e.includes('STRAY-ROOT.MD')), '根目录散落大写 .MD 必须报一级错误')
  assert.ok(tierResult.errors.some((e) => e.includes('CaseDir') && e.includes('CaseDir.md')))
  assert.ok(tierResult.errors.some((e) => e.includes('UpperExt') && e.includes('UpperExt.MD')), '大写 .MD 扩展名主文件必须报畸形目录错误')
  assert.ok(!tierResult.errors.some((e) => e.includes('DraftMessy')), '未写完草稿绝不能产生一级阻断错误')
  assert.ok(!tierResult.errors.some((e) => e.includes('not-there.png')))

  assert.ok(tierResult.warnings.some((w) => w.includes('not-there.png')))
  assert.ok(tierResult.warnings.some((w) => w.includes('超出站点 content/ 目录') && w.includes('site.yml')), '相对路径越出 content/ 必须告警而非放过')
  assert.ok(tierResult.warnings.some((w) => w.startsWith('[草稿]') && w.includes('DraftMessy') && w.includes('title')))
  assert.ok(tierResult.warnings.some((w) => w.startsWith('[草稿]') && w.includes('draft-missing.png')))

  // 草稿与已发布文章忽略大小写重名仍须报一级错误
  writeArticle(tierPaths, 'sub/pubone', 'pubone.md', '---\ndraft: true\ntitle: 重名草稿\n---\n')
  assert.ok(validateSiteModel(loadSiteModel(tierPaths)).errors.some((e) => e.includes('文章文件名不能重复')))

  // 非布尔 draft、布尔 order 与数组 order: [1] 均须报一级错误
  const badTypesPaths = setupMinimalSite(path.join(sandbox, 'bad-types'))
  writeArticle(badTypesPaths, 'BadDraft', 'BadDraft.md', '---\ntitle: 非法草稿字段\ncategory: math/alg/s1\ndraft: "true"\n---\n')
  writeArticle(badTypesPaths, 'BoolOrder', 'BoolOrder.md', '---\ntitle: 布尔排序\ncategory: math/alg/s1\norder: true\n---\n')
  writeArticle(badTypesPaths, 'ArrOrder', 'ArrOrder.md', '---\ntitle: 数组排序\ncategory: math/alg/s1\norder: [1]\n---\n')
  const badTypesRes = validateSiteModel(loadSiteModel(badTypesPaths))
  assert.ok(badTypesRes.errors.some((e) => e.includes('BadDraft') && e.includes('draft 必须是布尔值')))
  assert.ok(badTypesRes.errors.some((e) => e.includes('BoolOrder') && e.includes('order 必须是正整数')))
  assert.ok(badTypesRes.errors.some((e) => e.includes('ArrOrder') && e.includes('order 必须是正整数')))

  // 真实站点 265 篇文章只读模型与校验
  const realModel = loadSiteModel(createSitePaths(SITE_ROOT))
  const realRes = validateSiteModel(realModel)
  assert.equal(realRes.errors.length, 0, `真实站点校验意外报错：\n${realRes.errors.join('\n')}`)

  console.log('Stage 2 markdown-scan & model tests passed (all 7+20 exports, cross-platform case check, fence/math/link edges, read-only snapshot, three-tier errors, real-site check).')
} finally {
  fs.rmSync(sandbox, { recursive: true, force: true })
}
