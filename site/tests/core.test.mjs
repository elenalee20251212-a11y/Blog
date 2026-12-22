/**
 * @fileoverview 核心功能端到端回归测试（命名路由、无损 YAML、MPE 隔离、草稿禁嵌入/禁索引/禁站点地图、依赖图增量构建、分类合并与撤销、真实站点校验）。
 *
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'
import {
  articleRoute,
  categoryRoute,
  createSitePaths,
  loadSiteModel,
  parseArticleRoute,
  parseCategoryRoute,
  validateArticleName,
  validateSiteModel
} from '../core/model.mjs'
import { createCompiler, ensureTikzCache, extractAllTikzBlocks } from '../core/compiler.mjs'
import { transformOutsideCode } from '../core/markdown-scan.mjs'
import {
  removeFrontmatterField,
  rewriteLinksForMove,
  updateFrontmatterField
} from '../core/rewrite.mjs'
import { applyTaxonomyUpdate, undoTaxonomyUpdate } from '../core/taxonomy.mjs'
import { buildSite } from '../core/site.mjs'

const SITE_ROOT = path.resolve(import.meta.dirname, '..')
const sandbox = path.join(SITE_ROOT, '.cache', `test-core-${process.pid}-${Date.now()}`)

function setupSandboxSite() {
  const paths = createSitePaths(sandbox)
  fs.mkdirSync(paths.articleRoot, { recursive: true })
  fs.mkdirSync(paths.categoryRoot, { recursive: true })
  fs.mkdirSync(paths.publicRoot, { recursive: true })

  fs.writeFileSync(
    paths.siteConfigPath,
    YAML.stringify({
      title: 'Test Blog',
      description: 'Unit test site',
      typography: { contentSize: { mobile: 15, desktop: 18 }, homeSize: { mobile: 16, desktop: 18 } },
      content: { defaultCategory: 'math/alg/s1' }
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
              children: [
                { id: 's1', title: '系列一' },
                { id: 's2', title: '系列二' },
                { id: 's3', title: '系列三' }
              ]
            }
          ]
        }
      ]
    }),
    'utf8'
  )

  // 平铺分类介绍目录
  fs.mkdirSync(path.join(paths.categoryRoot, 's1'), { recursive: true })
  fs.writeFileSync(path.join(paths.categoryRoot, 's1', 's1.md'), '系列一的介绍正文。\n', 'utf8')

  return paths
}

function writeArticle(paths, group, id, frontmatter, body) {
  const dir = group
    ? path.join(paths.articleRoot, ...group.split('/'), id)
    : path.join(paths.articleRoot, id)
  fs.mkdirSync(dir, { recursive: true })
  const file = path.join(dir, `${id}.md`)
  const yaml = YAML.stringify(frontmatter).trim()
  fs.writeFileSync(file, `---\n${yaml}\n---\n\n${body}\n`, 'utf8')
  return file
}

try {
  // 1. 文章名与路由编解码：支持大小写、空格、中文；拦截非法字符与 Windows 保留名
  assert.equal(validateArticleName('Scholze AG 1'), null)
  assert.equal(validateArticleName('代数几何 第一讲'), null)
  assert.equal(validateArticleName('morrow-FF-curve-2'), null)
  assert.ok(validateArticleName(' leading-space'))
  assert.ok(validateArticleName('double  space'))
  assert.ok(validateArticleName('CON'))
  assert.ok(validateArticleName('bad[bracket]'))

  const encodedRoute = articleRoute('Scholze AG 1')
  assert.equal(encodedRoute, '/articles/Scholze%20AG%201/')
  assert.equal(parseArticleRoute(encodedRoute), 'Scholze AG 1')
  assert.equal(parseArticleRoute('/Blog/articles/Scholze%20AG%201/', '/Blog/'), 'Scholze AG 1')
  assert.equal(parseCategoryRoute(categoryRoute('math/alg/s1')), 'math/alg/s1')

  // 2. YAML 无损修改与含空格相对路径自动加尖括号
  const rawYaml = '---\n# 保留注释\ntitle: "原始标题"\ndate: 2026-12-09\ncategory: math/alg/s1\n---\n\n正文\n'
  const updatedYaml = updateFrontmatterField(rawYaml, 'category', 'math/alg/s2')
  assert.ok(updatedYaml.includes('# 保留注释'), 'YAML 修改不应破坏原有注释')
  assert.ok(updatedYaml.includes('title: "原始标题"'), 'YAML 修改不应破坏未改字段的引号格式')
  assert.ok(updatedYaml.includes('category: math/alg/s2'))
  const removedYaml = removeFrontmatterField(updatedYaml, 'draft')
  assert.equal(removedYaml, updatedYaml)

  const rewrittenSpace = rewriteLinksForMove(
    '![图](fig1.png)\n```md\n![代码](fig1.png)\n```',
    {
      oldSourceFile: path.join(sandbox, 'a', 'Scholze AG 1', 'Scholze AG 1.md'),
      newSourceFile: path.join(sandbox, 'a', 'other', 'other.md'),
      siteRoot: sandbox
    }
  )
  assert.ok(rewrittenSpace.includes('![图](<../Scholze AG 1/fig1.png>)'), '含空格的改写路径必须自动加尖括号')
  assert.ok(rewrittenSpace.includes('```md\n![代码](fig1.png)\n```'), '代码块内链接不应被改写')

  // ============================================================================
  // 3. MPE 编译器回归测试：[X] 不变复选框、引用块内 $$...$$ 不截断、公式目录、GFM 列表项复选框、草稿禁嵌入/禁索引/禁站点地图
  // 保障功能：验证正文与公式中 `[X]` 隔离、引用块内行间公式不截断、目录公式 HTML、HTML 注释公式隔离与缩进代码块保护。
  // 最后修改：第 114 轮对话（2026-12-22 05:15）
  // ============================================================================
  const compiler = await createCompiler({ tikzDir: path.join(sandbox, '.cache', 'tikz'), enableHighlight: false })
  const mathTest = compiler.compileDocument({
    markdown: [
      '## 环 $A[X]$ 的性质',
      '',
      '正文中出现 [X] 与公式 $B_1 = A[X]/f$ 均不应变成复选框。',
      '',
      '- [x] 真正的任务列表项',
      '- [ ] 未完成项',
      '',
      '> 第一段 $x=1$ $$y=2$$ 续接文字',
      '>',
      '> 第二段文字'
    ].join('\n'),
    sourceFile: path.join(sandbox, 'content/articles/test/test.md'),
    siteRoot: sandbox
  })
  assert.ok(!mathTest.html.includes('type="checkbox"> /f'), '公式中的 [X] 绝不能被渲染成复选框')
  assert.equal((mathTest.html.match(/type="checkbox"/g) ?? []).length, 2, '只有 GFM 列表项开头才应渲染复选框')
  assert.ok(mathTest.html.includes('正文中出现 [X]'), '正文普通文本中的 [X] 不应变成复选框')
  assert.equal((mathTest.html.match(/<blockquote>/g) ?? []).length, 1, '引用块内的 $$...$$ 不得把引用块截断成多个')
  assert.equal((mathTest.html.match(/<p>/g) ?? []).length, 3, '1 个正文段 + 2 个引用块段落应生成 3 个独立 <p>')
  assert.equal(mathTest.toc.length, 1)
  assert.ok(mathTest.toc[0].html.includes('katex'), '目录项应自带已渲染的公式 HTML')

  // 3b. 行间公式闭合 $$ 同行后续正文不得被吞掉；HTML 注释内不得编译公式且不得进入搜索文本；4 空格缩进代码块隔离
  const trailingTest = compiler.compileDocument({
    markdown: [
      '$$x = 1$$同理可得结论一。',
      '',
      '$$',
      '\\begin{aligned}',
      'a &= b',
      '\\end{aligned}$$事实上，这是结论二。',
      '',
      '- 列表里的多行公式：',
      '  $$',
      '  0 \\to A \\to B \\to 0',
      '  $$应用长正合序列即可。',
      '',
      '<!-- 隐藏注释 $z^2$ -> SECRET_COMMENT_TEXT -->',
      '',
      '可见正文。'
    ].join('\n'),
    sourceFile: path.join(sandbox, 'trailing.md'),
    siteRoot: sandbox
  })
  assert.ok(trailingTest.html.includes('同理可得结论一'), '单行 $$...$$ 后的同行正文不得被吞掉')
  assert.ok(trailingTest.html.includes('事实上，这是结论二'), '多行 $$...$$ 闭合行后的同行正文不得被吞掉')
  assert.ok(trailingTest.html.includes('应用长正合序列即可'), '列表项内多行 $$...$$ 闭合行后的同行正文不得被吞掉或错位')
  assert.equal(trailingTest.mathErrors.length, 0, '列表项内 $$...$$ 后跟正文不应触发配对错位报错')
  assert.equal((trailingTest.html.match(/class="katex-display"/g) ?? []).length, 3, '仅 3 个真实行间公式块应被 KaTeX 渲染，HTML 注释内不得产生第 4 个')
  assert.ok(trailingTest.html.includes('<!-- 隐藏注释 $z^2$ -> SECRET_COMMENT_TEXT -->'), 'HTML 注释原文应完整保留')
  const commentOnlyCompiled = compiler.compileDocument({
    markdown: '<!-- 隐藏注释 $z^2$ -> SECRET_COMMENT_TEXT -->\n\n可见正文。',
    sourceFile: path.join(sandbox, 'comment-only.md'),
    siteRoot: sandbox
  })
  assert.equal((commentOnlyCompiled.html.match(/class="katex/g) ?? []).length, 0, '纯 HTML 注释内的 $z^2$ 绝不能被 KaTeX 编译出任何 katex 节点')
  assert.ok(!trailingTest.searchText.includes('SECRET_COMMENT_TEXT'), 'HTML 注释含 > 符号也不得泄漏进搜索文本')

  const indentedPreserved = transformOutsideCode(
    '正文 [[a]]\n\n    [[should-not-change]]\n\n尾段 [[b]]',
    (chunk) => chunk.replaceAll('[[', '{{')
  )
  assert.ok(indentedPreserved.includes('    [[should-not-change]]'), '4 空格缩进代码块内不得被改写')
  assert.ok(indentedPreserved.includes('{{a]]') && indentedPreserved.includes('{{b]]'))

  // 3c. 列表缩进 TikZ 围栏与渲染期哈希一致 + TikZ 废弃缓存清理
  const listTikzMd = '1. 例子：\n   ```tikz {embedFontCss=true}\n   \\begin{tikzcd}\n   A \\arrow[r] & B\n   \\end{tikzcd}\n   ```\n'
  const extractedTikz = extractAllTikzBlocks(listTikzMd, 'list-tikz.md')
  const compiledTikz = compiler.compileDocument({
    markdown: listTikzMd,
    sourceFile: path.join(sandbox, 'list-tikz.md'),
    siteRoot: sandbox,
    skipTikzSvg: true
  })
  assert.deepEqual([...extractedTikz.keys()], compiledTikz.tikzHashes, '列表缩进内的 TikZ 预提取哈希必须与渲染期完全一致')

  const tmpTikzDir = path.join(sandbox, 'tikz-prune-test')
  fs.mkdirSync(tmpTikzDir, { recursive: true })
  fs.writeFileSync(path.join(tmpTikzDir, 'keep-hash.svg'), '<svg></svg>', 'utf8')
  fs.writeFileSync(path.join(tmpTikzDir, 'stale-hash.svg'), '<svg></svg>', 'utf8')
  const pruneStats = await ensureTikzCache(tmpTikzDir, new Map(), null, { keepHashes: new Set(['keep-hash']) })
  assert.equal(pruneStats.pruned, 1)
  assert.ok(fs.existsSync(path.join(tmpTikzDir, 'keep-hash.svg')))
  assert.ok(!fs.existsSync(path.join(tmpTikzDir, 'stale-hash.svg')))

  // ============================================================================
  // 4. 依赖跟踪增量缓存图：改普通文章只重编 1 篇；改被嵌入文章自动联动重编宿主；草稿禁嵌入/禁索引/禁站点地图
  // 保障功能：验证冷构建、无改动全命中缓存、嵌入源变动精准失效宿主且不重编无关文章，以及草稿彻底隔离。
  // 最后修改：第 114 轮对话（2026-12-22 05:15）
  // ============================================================================
  const paths = setupSandboxSite()
  const artHost = writeArticle(
    paths,
    'Algebraic Geometry',
    'Scholze AG 1',
    { title: '代数几何 1', date: '2026-12-09', category: 'math/alg/s1' },
    '正文引用 [[../Lemma Note/Lemma Note]] 并嵌入：\n\n![[../Lemma Note/Lemma Note]]\n\n尝试嵌入草稿：\n\n![[../../Hidden Draft/Hidden Draft]]'
  )
  const artLemma = writeArticle(
    paths,
    'Algebraic Geometry',
    'Lemma Note',
    { title: '引理笔记', date: '2026-12-09', category: 'math/alg/s1' },
    '初始引理内容 V1'
  )
  const artUnrelated = writeArticle(
    paths,
    '',
    'Unrelated Note',
    { title: '无关笔记', date: '2026-12-09', category: 'math/alg/s2' },
    '无关正文'
  )
  const artDraft = writeArticle(
    paths,
    '',
    'Hidden Draft',
    { title: '隐藏草稿', date: '2026-12-09', category: 'math/alg/s1', draft: true },
    'SECRET_DRAFT'
  )

  const outDir = path.join(sandbox, 'dist')
  const cold = await buildSite({ paths, outDir, compiler, siteUrl: 'https://example.github.io/Blog/' })
  assert.equal(cold.cacheStats.misses, 4, '首次冷构建应编译 3 篇公开文章 + 1 个有正文的分类')
  assert.equal(cold.cacheStats.hits, 0)
  assert.ok(fs.existsSync(path.join(outDir, 'articles', 'Scholze AG 1', 'index.html')))
  assert.ok(!fs.existsSync(path.join(outDir, 'articles', 'Hidden Draft', 'index.html')), '草稿不得生成公开页面')
  const hostHtml = fs.readFileSync(path.join(outDir, 'articles', 'Scholze AG 1', 'index.html'), 'utf8')
  assert.ok(hostHtml.includes('初始引理内容 V1'))
  assert.ok(!hostHtml.includes('SECRET_DRAFT'), '公开文章严禁把草稿正文嵌入进 HTML')
  assert.ok(hostHtml.includes('公开页面不能嵌入草稿内容'), '公开文章嵌入草稿时必须显示拦截提示')
  const searchIndexRaw = fs.readFileSync(path.join(outDir, 'assets', 'search-index.json'), 'utf8')
  assert.ok(!searchIndexRaw.includes('Hidden Draft') && !searchIndexRaw.includes('隐藏草稿') && !searchIndexRaw.includes('SECRET_DRAFT'), '草稿绝不能进入搜索索引')
  const sitemapRaw = fs.readFileSync(path.join(outDir, 'sitemap.xml'), 'utf8')
  assert.ok(!sitemapRaw.includes('Hidden%20Draft') && !sitemapRaw.includes('Hidden Draft'), '草稿绝不能进入站点地图')

  // 二次无变化构建：全部命中缓存
  const warm = await buildSite({ paths, outDir, compiler })
  assert.equal(warm.cacheStats.misses, 0, '无改动时全部文章应命中缓存')
  assert.equal(warm.cacheStats.hits, 4)

  // 修改被嵌入的 Lemma Note：Lemma Note 与宿主 Scholze AG 1 自动失效重编，无关文章 Unrelated Note 继续命中缓存！
  fs.writeFileSync(artLemma, fs.readFileSync(artLemma, 'utf8').replace('初始引理内容 V1', '更新引理内容 V2'), 'utf8')
  const afterEmbedEdit = await buildSite({ paths, outDir, compiler })
  assert.equal(afterEmbedEdit.cacheStats.misses, 2, '仅被改的 Lemma Note 与嵌入它的宿主 Scholze AG 1 应重编')
  assert.equal(afterEmbedEdit.cacheStats.hits, 2, '无关文章与分类介绍应继续命中缓存')
  assert.ok(fs.readFileSync(path.join(outDir, 'articles', 'Scholze AG 1', 'index.html'), 'utf8').includes('更新引理内容 V2'))

  // 只改无关文章：仅重编 1 篇
  fs.writeFileSync(artUnrelated, fs.readFileSync(artUnrelated, 'utf8').replace('无关正文', '无关正文2'), 'utf8')
  const afterSingleEdit = await buildSite({ paths, outDir, compiler })
  assert.equal(afterSingleEdit.cacheStats.misses, 1, '改普通文章只重编这 1 篇')
  assert.equal(afterSingleEdit.cacheStats.hits, 3)

  // ============================================================================
  // 5. 分类合并链 A -> B -> C + 真实改名平铺目录 s3 -> s3-final + 撤销完整恢复目录、草稿与正文
  // 保障功能：多步分类合并串联、真实平铺分类目录改名与撤销后草稿/主文/分类介绍原文全部恢复。
  // 最后修改：第 108 轮对话（2026-12-18 04:05）
  // ============================================================================
  const s3Dir = path.join(paths.categoryRoot, 's3')
  const s3Md = path.join(s3Dir, 's3.md')
  const s3FinalDir = path.join(paths.categoryRoot, 's3-final')
  const s3FinalMd = path.join(s3FinalDir, 's3-final.md')
  const s3OriginalText = '# 系列三\n\n真实存在的 s3 分类介绍正文。\n'
  fs.mkdirSync(s3Dir, { recursive: true })
  fs.writeFileSync(s3Md, s3OriginalText, 'utf8')

  const treeDoc = YAML.parse(fs.readFileSync(paths.treeConfigPath, 'utf8'))
  treeDoc.changes = [
    { merge: { from: 'math/alg/s1', into: 'math/alg/s2' } },
    { merge: { from: 'math/alg/s2', into: 'math/alg/s3' } },
    { rename: { from: 'math/alg/s3', to: 'math/alg/s3-final' } }
  ]
  fs.writeFileSync(paths.treeConfigPath, YAML.stringify(treeDoc), 'utf8')
  const taxResult = applyTaxonomyUpdate(paths)
  assert.equal(taxResult.changed, true)
  assert.equal(taxResult.summary.renamedCategoryDirs.length, 1, '必须真实执行 1 次平铺分类目录改名（s3 -> s3-final）')
  assert.equal(fs.existsSync(s3Dir), false, '旧分类目录 s3 应已改名消失')
  assert.equal(fs.existsSync(s3FinalMd), true, '新分类目录及主文件 s3-final/s3-final.md 必须真实存在')
  assert.ok(fs.readFileSync(artHost, 'utf8').includes('category: math/alg/s3-final'))
  assert.ok(fs.readFileSync(artUnrelated, 'utf8').includes('category: math/alg/s3-final'))
  assert.ok(fs.readFileSync(artDraft, 'utf8').includes('category: math/alg/s3-final'), '草稿归属也应同步更新')

  // 撤销应完整恢复分类树、默认分类、全部文章（含草稿）归属与 s3/s3.md 原文
  const undoRes = undoTaxonomyUpdate(paths)
  assert.equal(undoRes.restoredCategoryDirs, 1, '撤销必须真实恢复 1 个被改名的分类目录')
  assert.equal(fs.existsSync(s3Md), true, '撤销后 s3/s3.md 必须恢复存在')
  assert.equal(fs.readFileSync(s3Md, 'utf8'), s3OriginalText, '撤销后 s3.md 正文必须与改名前一致')
  assert.equal(fs.existsSync(s3FinalDir), false, '撤销后 s3-final 目录必须已移回')
  assert.ok(fs.readFileSync(artHost, 'utf8').includes('category: math/alg/s1'))
  assert.ok(fs.readFileSync(artUnrelated, 'utf8').includes('category: math/alg/s2'))
  assert.ok(fs.readFileSync(artDraft, 'utf8').includes('category: math/alg/s1'), '撤销后草稿分类也必须恢复回 s1')

  // 6. 校验器应拦截非法 slug 与损坏的本地图片引用（代码块内忽略）
  const badArt = writeArticle(
    paths,
    '',
    'Bad Asset Test',
    { title: '测试损坏资源', date: '2026-12-09', category: 'math/alg/s1', slug: '../bad-slug' },
    '![缺失图片](missing-pic.png)\n\n```md\n![代码示例里不检查](ignored.png)\n```\n'
  )
  const badCheck = validateSiteModel(loadSiteModel(paths))
  assert.ok(badCheck.errors.some((e) => e.includes('slug 无效')), '非法 slug 应被拦截')
  assert.ok(badCheck.warnings.some((w) => w.includes('missing-pic.png')), '已发布文章缺失本地图片应记入二级警告')
  assert.ok(!badCheck.errors.some((e) => e.includes('missing-pic.png')), '单篇缺失本地图片不应阻断整站构建')
  assert.ok(!badCheck.warnings.some((w) => w.includes('ignored.png')) && !badCheck.errors.some((e) => e.includes('ignored.png')), '代码块内的图片语法不应误报')
  fs.rmSync(path.dirname(badArt), { recursive: true, force: true })

  // 验证真实 176 篇文章模型可读且无误
  const realModel = loadSiteModel(createSitePaths(SITE_ROOT))
  const realCheck = validateSiteModel(realModel)
  assert.equal(realCheck.errors.length, 0, `真实站点校验出错：${realCheck.errors.join('; ')}`)
  assert.ok(realModel.publishedArticles.length >= 170)

  console.log(`Core unit tests passed (naming/routes, lossless YAML, MPE/[X] isolation, dependency-graph incremental build, taxonomy merge chain & undo, real ${realModel.publishedArticles.length}-article model check).`)
} finally {
  fs.rmSync(sandbox, { recursive: true, force: true })
}
