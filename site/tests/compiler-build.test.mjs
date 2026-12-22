/**
 * @fileoverview 阶段 5 与阶段 6 黑盒回归测试（仅通过 `core/compiler.mjs` 5 个接口与 `core/site.mjs` 3 个接口验证全量需求与边界）。
 *
 * 保障覆盖的全部场景：
 * - 行尾接 `$$` 多行公式、引用块多行 `> $$`、未闭合 `$$` 防退化与 HTML 块未闭合 `$$` 防误配；
 * - 标题单次渲染（坏公式仅记 1 次错、含链接标题在目录里不产生嵌套 `<a>`、嵌入标题图片不被二次改写）与文章主标题 `$...$` 渲染（`<title>` 纯文本、`\$` 与 `\\$p$` 转义、`\u0000` 清洗）；
 * - `\![[...]]` 编译期转义、`[[链接]](说明)` 不被抢先解析、`[[#标题]]` 与 `[[^mid-id]]` 精确 `href` 且非 `is-missing`、多行段落中间行 `^block-id`、代码块内 `#` 与 4 反引号隔离；
 * - 跨分组 `A -> B -> C -> D` 4 层嵌入触发 3 层上限、循环嵌入拦截、图片（Markdown/`![[img]]`/原始 HTML `<img>`）与普通相对链接 `link_open`（`.pdf`/`.csv`/`.md` 跨目录无 404）；
 * - 草稿主文件及草稿目录内全部辅助文件（`appendix.md`/`notes.txt`/`secret.pdf`/`secret.png`）零泄漏且不回显路径，草稿辅助 `.md` 里的 TikZ 不进入公开渲染队列；
 * - 非文章公共附件复制到 `_embedded/`、脚注 `env.docId` 隔离、`route:` 依赖在改 `slug`/变草稿时触发宿主重编；
 * - TikZ 缓存键带渲染版本（与旧无版本哈希不同）、`width="120pt"` 与 `width="160px"` 无 `font-size` 字号推算、重复 `style` 合并（保留 `1.1em`）、
 *   `ensureTikzCache` 严格报错 vs 预览占位、递归提取被嵌入非文章 `.md`（含同文件多片段）的 TikZ、`tikz-fonts.css` 相对路径；
 * - `/` 与 `/Blog/` 共用编译缓存（第二次构建 `misses === 0`、自定义主题实测正文与 `compiled.toc` 均无占位符残留且前缀正确）、
 *   以及缺失 KaTeX/MiniSearch 与缺失被引用的 TikZ 字体 `.ttf` 均报一级硬错。
 *
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'
import { sha256 } from '../core/build-graph.mjs'
import { createSitePaths } from '../core/model.mjs'
import {
  BASE_PATH_PLACEHOLDER,
  createCompiler,
  extractAllTikzBlocks
} from '../core/compiler.mjs'
import { buildSite } from '../core/site.mjs'

const SITE_ROOT = path.resolve(import.meta.dirname, '..')
const sandbox = path.join(SITE_ROOT, '.cache', `test-compiler-build-${process.pid}-${Date.now()}`)

/**
 * 辅助函数：初始化用于阶段 5 与阶段 6 端到端测试的最小站点。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
function setupSite(rootDir) {
  const paths = createSitePaths(rootDir)
  fs.mkdirSync(paths.articleRoot, { recursive: true })
  fs.mkdirSync(paths.categoryRoot, { recursive: true })
  fs.mkdirSync(paths.publicRoot, { recursive: true })

  fs.writeFileSync(
    paths.siteConfigPath,
    YAML.stringify({
      title: 'Stage 5-6 Test',
      description: 'desc',
      typography: { contentSize: { mobile: 15, desktop: 18 }, homeSize: { mobile: 16, desktop: 18 } },
      content: { defaultCategory: 'math/alg/s1' },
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
              children: [{ id: 's1', title: '系列一' }]
            }
          ]
        }
      ]
    }),
    'utf8'
  )

  return paths
}

/**
 * 辅助函数：向测试站点写入文章目录与主 Markdown 文件。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
function writeArticle(paths, group, id, frontmatter, body) {
  const dir = group
    ? path.join(paths.articleRoot, ...group.split('/'), id)
    : path.join(paths.articleRoot, id)
  fs.mkdirSync(dir, { recursive: true })
  const file = path.join(dir, `${id}.md`)
  fs.writeFileSync(file, `---\n${YAML.stringify(frontmatter).trim()}\n---\n\n${body}\n`, 'utf8')
  return { dir, file }
}

/**
 * 辅助函数：同时渲染正文、主标题公式与目录 HTML 的自定义测试主题，用于验证 `compiled.toc` 的路径前缀替换。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
function createTocInspectTheme() {
  const esc = (s) => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
  const shell = (title, body) => `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${esc(title)}</title></head><body>${body}</body></html>`
  return {
    renderHome: ({ model }) => shell(model.site.title, `<h1>${esc(model.site.title)}</h1>`),
    renderArticle: ({ article, compiled }) => {
      const tocHtml = (compiled.toc ?? [])
        .map((item) => `<li data-toc-id="${esc(item.id)}">${item.html}</li>`)
        .join('')
      return shell(
        article.title,
        `<nav class="test-toc"><ul>${tocHtml}</ul></nav><article><h1>${compiled.titleHtml || esc(article.title)}</h1>${compiled.html}</article>`
      )
    },
    renderCategory: ({ category, compiled }) => shell(category.title, `<main><h1>${esc(category.title)}</h1>${compiled.html}</main>`),
    renderTags: ({ model }) => shell(`标签 | ${model.site.title}`, '<h1>标签</h1>'),
    renderNotFound: ({ model }) => shell(`404 | ${model.site.title}`, '<h1>页面不存在</h1>'),
    writeThemeAssets: () => []
  }
}

try {
  fs.mkdirSync(sandbox, { recursive: true })

  // ============================================================================
  // 1. MPE 公式解析：行尾接 $$、引用块多行 > $$、未闭合 $$ 防退化与 HTML 块未闭合 $$ 防误配
  // 保障功能：消除段尾 $$ 多行公式错位崩坏、引用块多行公式与 HTML 块未闭合 $$ 空公式误配。
  // 最后修改：第 114 轮对话（2026-12-22 05:15）
  // ============================================================================
  const compiler = await createCompiler({ tikzDir: path.join(sandbox, 'tikz-unit'), enableHighlight: false })

  const pdeStyleMd = [
    '本节研究一阶输运方程：$$',
    '\\begin{cases}',
    'u_t + b \\cdot Du = 0 & \\text{in } \\mathbb{R}^n \\times (0, \\infty), \\\\',
    'u = g & \\text{on } \\mathbb{R}^n \\times \\{t = 0\\},',
    '\\end{cases}',
    '$$其中 $b \\in \\mathbb{R}^n$ 为常向量。',
    '',
    '紧接第二段含行内公式 $x^2 + y^2 = 1$ 与独立公式：',
    '$$',
    '\\int_0^1 f(x)\\,dx = F(1) - F(0).',
    '$$',
    '',
    '> 引用块内的多行公式：',
    '> $$',
    '> \\begin{aligned}',
    '> a &= b + c, \\\\',
    '> d &= e + f.',
    '> \\end{aligned}',
    '> $$',
    '> 引用块后续段落 $k \\ge 1$。'
  ].join('\n')

  const pdeCompiled = compiler.compileDocument({
    markdown: pdeStyleMd,
    sourceFile: path.join(sandbox, 'pde-case.md'),
    siteRoot: sandbox
  })
  assert.equal(pdeCompiled.mathErrors.length, 0, `行尾接 $$ 与引用块多行 > $$ 不得产生 KaTeX 错误，实际：${JSON.stringify(pdeCompiled.mathErrors)}`)
  assert.equal((pdeCompiled.html.match(/class="katex-display"/g) ?? []).length, 3, '应准确渲染出 3 个行间公式块')
  assert.ok(pdeCompiled.html.includes('其中'), '行尾接 $$ 后的同行正文必须保留')
  assert.equal((pdeCompiled.html.match(/<blockquote>/g) ?? []).length, 1, '引用块内多行 > $$ 不得截断引用块')
  assert.ok(pdeCompiled.html.includes('引用块后续段落'), '引用块多行公式后续内容必须保留')

  // 正文与 HTML 块中未闭合的 $$ 均不得退化成空行内公式
  const unclosedCompiled = compiler.compileDocument({
    markdown: '这里误写了一个未闭合的 $$ 后跟正常文字 $a + b$。\n\n<div>HTML 块内未闭合 $$ 文本</div>',
    sourceFile: path.join(sandbox, 'unclosed.md'),
    siteRoot: sandbox
  })
  assert.equal(unclosedCompiled.mathErrors.length, 0, '未闭合 $$ 不应把后续 $a+b$ 搞错位')
  assert.equal((unclosedCompiled.html.match(/class="katex"/g) ?? []).length, 1, '仅有 $a+b$ 应被渲染为 1 个 KaTeX 节点，HTML 块内未闭合 $$ 不得误配成空公式')
  assert.ok(unclosedCompiled.html.includes('HTML 块内未闭合 $$ 文本'), 'HTML 块内未闭合 $$ 应按原文保留')

  // ============================================================================
  // 2. 标题单次渲染、文章主标题 `$...$`、转义 `\![[...]]`、`[[#标题]]` 精确 href、`[[链接]](说明)` 优先级与中间行 `^block-id`
  // 保障功能：标题坏公式仅报 1 次错；目录无嵌套 `<a>`；主标题支持 `$p$`、`\$100`、`\\$q$` 与 `\u0000` 清洗；
  // `[[#标题]]` 与 `[[^mid-id]]` 输出精确锚点 href 且不标 `is-missing`；`[[链接]](说明)` 不被 link 规则抢先破坏。
  // 最后修改：第 114 轮对话（2026-12-22 05:15）
  // ============================================================================
  const headingTest = compiler.compileDocument({
    markdown: [
      '## 含坏公式 $\\badmacroonlyonce$ 的标题',
      '',
      '## 含链接 [官网](https://example.com) 与公式 $G/H$ 的标题',
      '',
      '字面转义：\\![[NotEmbedded]] 与 \\[[NotLink]]。',
      '',
      '紧跟括号：[[#目标小节]](见上文)。',
      '',
      '同文跳转：[[#目标小节|跳到目标]] 与 [[^mid-id|跳到中间行]]。',
      '',
      '## 目标小节',
      '',
      '第一行内容 ^mid-id',
      '第二行续接内容。'
    ].join('\n'),
    title: '第 1 讲：$p$-进 Hodge、\\$100、\\\\$q$-变形与\u0000<script>x</script>',
    sourceFile: path.join(sandbox, 'heading-case.md'),
    siteRoot: sandbox
  })
  assert.equal(headingTest.mathErrors.length, 1, '标题坏公式只渲染一次，绝不能报错翻倍')
  assert.equal(headingTest.toc.length, 3)
  assert.ok(!headingTest.toc[1].html.includes('<a '), '目录项 HTML 必须剥离内层 <a> 防止嵌套链接')
  assert.ok(headingTest.toc[1].html.includes('class="katex"'), '目录项保留公式 HTML')
  assert.equal((headingTest.titleHtml.match(/class="katex"/g) ?? []).length, 2, '主标题中的 $p$ 与 \\\\$q$ 均应渲染为 KaTeX 公式')
  assert.ok(headingTest.titleHtml.includes('$100'), '主标题中转义的 \\$100 应保持为普通文本 $100')
  assert.ok(!headingTest.titleHtml.includes('<script>'), '主标题中的 HTML 标签必须转义')
  assert.ok(!headingTest.titleHtml.includes('\u0000'), '主标题中的 NUL 字符必须被清洗')
  assert.ok(headingTest.html.includes('![[NotEmbedded]]') && !headingTest.html.includes('wikilink-embed-content'), '\\![[...]] 必须按字面文本保留，绝不触发嵌入')
  assert.ok(headingTest.html.includes('[[NotLink]]'), '\\[[...]] 必须按字面文本保留')
  assert.ok(headingTest.html.includes('id="mid-id"'), '多行段落中间行的 ^mid-id 必须生成锚点')

  const expectedSectionHref = `#${encodeURIComponent('目标小节')}`
  assert.ok(
    headingTest.html.includes(`<a class="internal-reference" href="${expectedSectionHref}">跳到目标</a>`),
    `[[#目标小节|跳到目标]] 必须生成精确锚点且不能误标 is-missing，实际：${headingTest.html}`
  )
  assert.ok(
    headingTest.html.includes('<a class="internal-reference" href="#mid-id">跳到中间行</a>'),
    '[[^mid-id|跳到中间行]] 必须生成精确 #mid-id 锚点且不能误标 is-missing'
  )
  assert.ok(
    headingTest.html.includes(`<a class="internal-reference" href="${expectedSectionHref}">目标小节</a>(见上文)`),
    '[[#目标小节]](见上文) 必须优先按 wikilink 解析并保留后面的 (见上文)'
  )

  // 代码块中的 # 与 4 反引号示例不得误命中标题片段提取；嵌入标题内含图片不得被二次改写
  const sharedSnippetPath = path.join(sandbox, 'content', 'shared', 'code-headings.md')
  fs.mkdirSync(path.dirname(sharedSnippetPath), { recursive: true })
  fs.writeFileSync(path.join(sandbox, 'content', 'shared', 'head-icon.png'), 'PNG_HEAD_ICON', 'utf8')
  fs.writeFileSync(
    sharedSnippetPath,
    [
      '````md',
      '```bash',
      '## 目标标题',
      'echo "fake heading inside 4-backtick fence"',
      '```',
      '````',
      '',
      '## 目标标题',
      '',
      '### 含图子标题 ![图标](head-icon.png)',
      '',
      '这是真正的目标章节正文 ^real-block',
      '以及第二行。'
    ].join('\n'),
    'utf8'
  )
  const embedHeadingTest = compiler.compileDocument({
    markdown: '![[/content/shared/code-headings#目标标题]]\n\n![[/content/shared/code-headings#^real-block]]',
    sourceFile: path.join(sandbox, 'content', 'articles', 'Host', 'Host.md'),
    siteRoot: sandbox
  })
  assert.ok(embedHeadingTest.html.includes('这是真正的目标章节正文'), '应准确跳过 4 反引号代码块里的假标题命中真实章节')
  assert.ok(!embedHeadingTest.html.includes('fake heading inside 4-backtick fence'), '不得把代码块里的假标题片段嵌进来')
  const headIconMatch = embedHeadingTest.html.match(/src="(_embedded\/[^"]+)"/)
  assert.ok(headIconMatch, '嵌入标题里的非文章图片应改写为 _embedded/...')
  assert.equal(
    (headIconMatch[1].match(/_embedded\//g) ?? []).length,
    1,
    `嵌入标题里的图片只允许改写一次，严禁嵌套双 _embedded/：${headIconMatch[1]}`
  )
  assert.equal(embedHeadingTest.extraAssets.length, 1, '嵌入标题里的图片只应登记 1 条真实存在的 extraAsset')

  // ============================================================================
  // 3. 跨目录 4 层嵌入（验证 3 层上限）、普通相对链接 link_open、草稿全部辅助文件零泄漏、脚注隔离与 `/` / `/Blog/` 缓存共享
  // 保障功能：完整验证跨目录嵌入、相对 .pdf/.csv/.md 链接无 404、草稿主/辅助文件全拦、TOC 路径占位符替换、TikZ 单位与字号推算及 route: 失效。
  // 最后修改：第 114 轮对话（2026-12-22 05:15）
  // ============================================================================
  const sitePaths = setupSite(path.join(sandbox, 'embed-site'))

  // 共享非文章目录里的图片、CSV 附件与含 2 张 TikZ 的多片段文件
  const sharedDir = path.join(sitePaths.contentRoot, 'shared')
  fs.mkdirSync(sharedDir, { recursive: true })
  fs.writeFileSync(path.join(sharedDir, 'shared-diagram.png'), 'PNG_SHARED_BYTES', 'utf8')
  fs.writeFileSync(path.join(sharedDir, 'data.csv'), 'a,b\n1,2\n', 'utf8')
  fs.writeFileSync(
    path.join(sharedDir, 'multi-tikz.md'),
    [
      '## 第一张',
      '',
      '```tikz',
      '\\begin{tikzcd}',
      'X \\arrow[r] & Y',
      '\\end{tikzcd}',
      '```',
      '',
      '## 第二张',
      '',
      '```tikz',
      '\\begin{tikzcd}',
      'U \\arrow[r] & V',
      '\\end{tikzcd}',
      '```'
    ].join('\n'),
    'utf8'
  )

  // 草稿目录与多种草稿辅助文件（均严禁泄漏给公开页面，其中辅助 .md 的 TikZ 也不得被提取编译）
  const draftArt = writeArticle(
    sitePaths,
    'Secret',
    'Draft Asset Owner',
    { title: '草稿附件宿主', date: '2026-12-22', category: 'math/alg/s1', draft: true },
    '草稿正文'
  )
  fs.writeFileSync(path.join(draftArt.dir, 'secret.png'), 'PNG_SECRET', 'utf8')
  fs.writeFileSync(path.join(draftArt.dir, 'secret.pdf'), 'PDF_SECRET', 'utf8')
  fs.writeFileSync(path.join(draftArt.dir, 'notes.txt'), 'SECRET_RAW_TXT_CONTENT', 'utf8')
  fs.writeFileSync(
    path.join(draftArt.dir, 'appendix.md'),
    'SECRET_DRAFT_APPENDIX_CONTENT\n\n```tikz\n\\begin{tikzcd}\nS \\arrow[r] & T\n\\end{tikzcd}\n```\n',
    'utf8'
  )

  // 第 4 层文章 E（用于测试 A -> B -> C -> D -> E 触发 depth >= 3 拦截）
  writeArticle(
    sitePaths,
    'GroupE',
    'Art E',
    { title: '文章 E', date: '2026-12-22', category: 'math/alg/s1' },
    'TOO_DEEP_CONTENT_E'
  )
  writeArticle(
    sitePaths,
    'GroupD',
    'Art D',
    { title: '文章 D', date: '2026-12-22', category: 'math/alg/s1' },
    'D 层正文。\n\n![[../../GroupE/Art E/Art E]]'
  )

  // C 文章（带图片、相对 PDF/CSV 链接、脚注 [^1] 并嵌入 D）
  const artC = writeArticle(
    sitePaths,
    'GroupC',
    'Art C',
    { title: '文章 C', date: '2026-12-22', category: 'math/alg/s1' },
    [
      '## C 小节',
      'C 的 Markdown 图：![C图](c-pic.png)',
      'C 的双括号图：![[c-wiki.png]]',
      'C 的原始 HTML 图：<img src="c-html.png" alt="html图">',
      'C 的共享非文章图：![共享](../../../shared/shared-diagram.png)',
      'C 的本地讲义链接：[讲义](c-slides.pdf) 与 [附表](../../../shared/data.csv)',
      'C 的脚注[^1]。',
      '![[../../GroupD/Art D/Art D]]',
      '[^1]: 来自文章 C 的脚注'
    ].join('\n\n')
  )
  fs.writeFileSync(path.join(artC.dir, 'c-pic.png'), 'PNG_C1', 'utf8')
  fs.writeFileSync(path.join(artC.dir, 'c-wiki.png'), 'PNG_C2', 'utf8')
  fs.writeFileSync(path.join(artC.dir, 'c-html.png'), 'PNG_C3', 'utf8')
  fs.writeFileSync(path.join(artC.dir, 'c-slides.pdf'), 'PDF_C_SLIDES', 'utf8')

  // B 文章嵌入 C + 自身图片 + 指向 C.md 的普通相对链接 + 脚注 [^1]
  const artB = writeArticle(
    sitePaths,
    'GroupB',
    'Art B',
    { title: '文章 B', date: '2026-12-22', category: 'math/alg/s1' },
    [
      'B 的图：![B图](b-pic.png)',
      'B 的普通相对文档链接：[见文章 C](<../../GroupC/Art C/Art C.md#C 小节>)',
      'B 的脚注[^1]。',
      '![[../../GroupC/Art C/Art C]]',
      '[^1]: 来自文章 B 的脚注'
    ].join('\n\n')
  )
  fs.writeFileSync(path.join(artB.dir, 'b-pic.png'), 'PNG_B', 'utf8')

  // A 文章（标题带公式、二级标题带图片以测试 TOC 占位符替换）嵌入 B、共享多片段 TikZ，并尝试以多种方式越权引用草稿辅助文件
  writeArticle(
    sitePaths,
    'GroupA',
    'Art A',
    { title: '文章 A：群 $G$ 的作用', date: '2026-12-22', category: 'math/alg/s1' },
    [
      '## 含跨文图 ![小图](<../../GroupB/Art B/b-pic.png>) 与链接 [[../../GroupC/Art C/Art C|引理 C]] 的标题',
      '',
      'A 的脚注[^1]。',
      '',
      '![[../../GroupB/Art B/Art B]]',
      '',
      '![[../../../shared/multi-tikz#第一张]]',
      '',
      '![[../../../shared/multi-tikz#第二张]]',
      '',
      '越权引用草稿图：![秘密](<../../Secret/Draft Asset Owner/secret.png>) 与 <img src="../../Secret/Draft%20Asset%20Owner/secret.png">',
      '越权普通链接草稿 PDF：[草稿PDF](<../../Secret/Draft Asset Owner/secret.pdf>) 与 [草稿附录](<../../Secret/Draft Asset Owner/appendix.md>)',
      '越权嵌入草稿辅助文件：',
      '![[../../Secret/Draft Asset Owner/appendix]]',
      '![[../../Secret/Draft Asset Owner/notes.txt]]',
      '![[../../Secret/Draft Asset Owner/secret.pdf]]',
      '',
      '[^1]: 来自文章 A 的脚注'
    ].join('\n')
  )

  // 仅直接引用 Art C 图片（不嵌入 Art C.md，专门验证无 file: 依赖时仍靠 route: 感知 slug 与草稿变化）
  writeArticle(
    sitePaths,
    'GroupRef',
    'Art RefOnly',
    { title: '仅引图文章', date: '2026-12-22', category: 'math/alg/s1' },
    '跨文章直引图片：![直引C图](<../../GroupC/Art C/c-pic.png>)'
  )

  // 循环嵌入测试：Cycle1 <-> Cycle2
  writeArticle(
    sitePaths,
    'Cycles',
    'Cycle 1',
    { title: '循环 1', date: '2026-12-22', category: 'math/alg/s1' },
    '![[../Cycle 2/Cycle 2]]'
  )
  writeArticle(
    sitePaths,
    'Cycles',
    'Cycle 2',
    { title: '循环 2', date: '2026-12-22', category: 'math/alg/s1' },
    '![[../Cycle 1/Cycle 1]]'
  )

  // 自定义 mock TikZ 渲染器：第一张返回 120pt（pt 换算 + 原有 style 合并），第二张返回 160px 无 font-size（触发 widthUnit !== 'pt' 字号推算）
  const renderedTikzSources = []
  const mockTikzRenderer = async (tex) => {
    renderedTikzSources.push(tex)
    if (tex.includes('X \\arrow[r] & Y')) {
      return '<svg width="120pt" viewBox="0 0 120 60" style="display:block"><g><path d="M0 0L10 10"/></g></svg>'
    }
    return '<svg width="160px" viewBox="0 0 240 120"><g><path d="M0 0L10 10"/></g></svg>'
  }

  const tocTheme = createTocInspectTheme()
  const outRoot = path.join(sandbox, 'dist-root')
  const buildLocal = await buildSite({
    paths: sitePaths,
    outDir: outRoot,
    basePath: '/',
    theme: tocTheme,
    strictTikz: true,
    renderTikzFn: mockTikzRenderer
  })

  // 确认草稿辅助 appendix.md 里的 TikZ 没有被提取进公开渲染队列，仅提取了 shared/multi-tikz.md 的 2 张图
  assert.equal(renderedTikzSources.length, 2, '只应提取 shared/multi-tikz.md 的 2 张公开 TikZ，严禁提取草稿辅助 appendix.md 中的 TikZ')
  assert.equal(buildLocal.tikzStats.total, 2)
  assert.equal(buildLocal.tikzStats.rendered, 2)

  // 立即用 /Blog/ 再次构建：必须 100% 复用 BuildGraphCache（misses === 0）且正文与 TOC 均无占位符残留
  const outProd = path.join(sandbox, 'dist-prod')
  const buildProd = await buildSite({
    paths: sitePaths,
    outDir: outProd,
    basePath: '/Blog/',
    siteUrl: 'https://example.github.io/Blog/',
    theme: tocTheme,
    strictTikz: true,
    renderTikzFn: mockTikzRenderer
  })
  assert.equal(buildProd.cacheStats.misses, 0, '从 / 切换到 /Blog/ 构建时，增量编译缓存重编篇数必须严格为 0')
  assert.equal(buildProd.cacheStats.hits, 8, '全部 8 篇公开文章应 100% 命中缓存')

  const htmlALocal = fs.readFileSync(path.join(outRoot, 'articles', 'Art A', 'index.html'), 'utf8')
  const htmlAProd = fs.readFileSync(path.join(outProd, 'articles', 'Art A', 'index.html'), 'utf8')
  assert.ok(!htmlALocal.includes(BASE_PATH_PLACEHOLDER), '本地构建页面（含目录）不得残留路径占位符')
  assert.ok(!htmlAProd.includes(BASE_PATH_PLACEHOLDER), '正式构建页面（含目录）不得残留路径占位符')

  // 核对 TOC 中的图片路径也按 basePath 正确替换（验证 compiled.toc 确实经历了 materializeBasePath）
  assert.ok(htmlALocal.includes('<nav class="test-toc">') && htmlALocal.includes('src="/articles/Art%20B/b-pic.png"'))
  const prodTocMatch = htmlAProd.match(/<nav class="test-toc">([\s\S]*?)<\/nav>/)
  assert.ok(prodTocMatch && prodTocMatch[1].includes('src="/Blog/articles/Art%20B/b-pic.png"'), '目录 compiled.toc 内的路径占位符必须同步替换为 /Blog/')
  assert.ok(!prodTocMatch[1].includes('<a '), '目录 compiled.toc 内绝不能包含嵌套 <a>')

  // 核对文章主标题公式与 <title> 纯文本
  assert.ok(htmlAProd.includes('<title>文章 A：群 $G$ 的作用</title>'), '<title> 必须保持纯文本')
  assert.ok(htmlAProd.includes('<h1>文章 A：群 <span class="katex">'), '<h1> 主标题应渲染 KaTeX 公式')

  // 核对三层跨目录图片与普通相对链接（.pdf/.csv/.md）均无 404
  assert.ok(htmlAProd.includes('src="/Blog/articles/Art%20B/b-pic.png"'))
  assert.ok(htmlAProd.includes('src="/Blog/articles/Art%20C/c-pic.png"'))
  assert.ok(htmlAProd.includes('src="/Blog/articles/Art%20C/c-wiki.png"'))
  assert.ok(htmlAProd.includes('src="/Blog/articles/Art%20C/c-html.png"'))
  assert.ok(htmlAProd.includes('href="/Blog/articles/Art%20C/c-slides.pdf"'), '跨目录嵌入中的相对 PDF 链接必须改写为规范网址')
  assert.ok(
    htmlAProd.includes(`href="/Blog/articles/Art%20C/#${encodeURIComponent('c-小节')}"`),
    '跨目录嵌入中的相对 .md#标题 链接必须改写为带锚点的规范文章网址'
  )

  // 核对非文章公共附件（图片与 CSV）均复制到宿主 `_embedded/` 且真实存在
  const embeddedImgMatch = htmlAProd.match(/src="(_embedded\/[^"]+shared-diagram\.png)"/)
  assert.ok(embeddedImgMatch, '嵌入的非文章公共图片应指向宿主相对路径 _embedded/...')
  const copiedSharedFile = path.join(outProd, 'articles', 'Art A', decodeURIComponent(embeddedImgMatch[1]))
  assert.equal(fs.existsSync(copiedSharedFile), true, '非文章公共图片必须真实复制到宿主目录 _embedded/ 下')
  assert.equal(fs.readFileSync(copiedSharedFile, 'utf8'), 'PNG_SHARED_BYTES')

  const embeddedCsvMatch = htmlAProd.match(/href="(_embedded\/[^"]+data\.csv)"/)
  assert.ok(embeddedCsvMatch, '跨目录嵌入中的非文章相对 CSV 链接应指向 _embedded/...')
  const copiedCsvFile = path.join(outProd, 'articles', 'Art A', decodeURIComponent(embeddedCsvMatch[1]))
  assert.equal(fs.existsSync(copiedCsvFile), true, '非文章相对 CSV 附件必须真实复制到宿主目录 _embedded/ 下')

  // 核对 4 层嵌套（A -> B -> C -> D -> E）在第 3 层后准确触发嵌入上限拦截
  assert.ok(htmlAProd.includes('D 层正文'), '第 3 层（A->B->C->D）应正常渲染')
  assert.ok(htmlAProd.includes('嵌入层级超过上限（3）'), '超过 3 层（D->E）必须触发上限拦截提示')
  assert.ok(!htmlAProd.includes('TOO_DEEP_CONTENT_E'), '第 4 层内容 E 不得被渲染')

  // 核对草稿全部辅助文件（.png/.pdf/.txt/appendix.md）零泄漏、零回显路径
  assert.ok(!htmlAProd.includes('SECRET_DRAFT_APPENDIX_CONTENT'), '公开页面严禁嵌入草稿目录辅助 .md 内容')
  assert.ok(!htmlAProd.includes('SECRET_RAW_TXT_CONTENT'), '公开页面严禁嵌入草稿目录辅助 .txt 内容')
  assert.ok(!htmlAProd.includes('secret.png') && !htmlAProd.includes('secret.pdf') && !htmlAProd.includes('Draft Asset Owner'), '公开页面严禁在任何报错或 href 中回显草稿路径或文件名')
  assert.ok(htmlAProd.includes('title="公开页面不能引用草稿目录内的资源"'), '指向草稿目录的普通相对链接必须被拦住并改写为无害占位')

  // 核对脚注 ID 隔离（三篇均有 [^1]，id 不得重复）
  const fnIds = [...htmlAProd.matchAll(/\bid="(fn[^"]+)"/g)].map((m) => m[1])
  assert.ok(fnIds.length >= 6, '应存在来自 A/B/C 三层的独立脚注与回跳锚点')
  assert.equal(new Set(fnIds).size, fnIds.length, `嵌套嵌入脚注 ID 绝不能冲突重复：${fnIds.join(', ')}`)

  // 核对循环嵌入被安全拦截且不死循环
  const htmlCycle1 = fs.readFileSync(path.join(outProd, 'articles', 'Cycle 1', 'index.html'), 'utf8')
  assert.ok(htmlCycle1.includes('检测到循环嵌入'), '循环嵌入必须触发清晰拦截提示')

  // 核对两张 TikZ SVG 属性：
  // 1) 120pt -> 160px，120/10 * 1.1 = 13.200em，且合并原有 style 不重复
  // 2) 160px viewBox=240 无 font-size -> estimated = 10 * (240 / (160 * 0.75)) = 20，240/20 * 1.1 = 13.200em
  assert.ok(htmlAProd.includes('--tikz-natural-width:160px;--tikz-normalized-width:13.200em'), '120pt 与 160px 无 font-size 的 SVG 均应算出正确的归一化宽度')
  const svgTags = [...htmlAProd.matchAll(/<svg\b[^>]*>/g)].map((m) => m[0])
  assert.equal(svgTags.length, 2)
  for (const tag of svgTags) {
    assert.equal((tag.match(/\bstyle="/g) ?? []).length, 1, `SVG 标签不得出现重复 style 属性：${tag}`)
  }
  assert.ok(svgTags[0].includes('display:block;--tikz-natural-width:160px'), '原有 style 必须与归一化宽度变量合并')

  // 核对 `route:` 依赖失效：修改 Art C 的 slug 后，Art C、Art B、Art A 与仅直引图片的 Art RefOnly 必须自动失效重编
  fs.writeFileSync(
    artC.file,
    fs.readFileSync(artC.file, 'utf8').replace('category: math/alg/s1', 'category: math/alg/s1\nslug: Art-C-V2'),
    'utf8'
  )
  const afterSlugChange = await buildSite({
    paths: sitePaths,
    outDir: outProd,
    basePath: '/Blog/',
    theme: tocTheme,
    strictTikz: true,
    renderTikzFn: mockTikzRenderer
  })
  assert.equal(afterSlugChange.cacheStats.misses, 4, '修改 Art C 的 slug 后，Art C、Art B、Art A 与 Art RefOnly 必须全部联动重编')
  assert.equal(afterSlugChange.cacheStats.hits, 4, '无关的 Art D、Art E、Cycle 1 与 Cycle 2 应继续命中缓存')
  const htmlAAfterSlug = fs.readFileSync(path.join(outProd, 'articles', 'Art A', 'index.html'), 'utf8')
  assert.ok(htmlAAfterSlug.includes('/Blog/articles/Art-C-V2/c-pic.png'))
  assert.ok(htmlAAfterSlug.includes('/Blog/articles/Art-C-V2/c-slides.pdf'))
  const htmlRefAfterSlug = fs.readFileSync(path.join(outProd, 'articles', 'Art RefOnly', 'index.html'), 'utf8')
  assert.ok(htmlRefAfterSlug.includes('/Blog/articles/Art-C-V2/c-pic.png'), '仅靠 route: 依赖的 Art RefOnly 也必须同步更新为新 slug')

  // 修改 Art C 为草稿后，Art B、Art A 与 Art RefOnly 必须自动失效重编并拦截草稿内容！
  fs.writeFileSync(
    artC.file,
    fs.readFileSync(artC.file, 'utf8').replace('slug: Art-C-V2', 'slug: Art-C-V2\ndraft: true'),
    'utf8'
  )
  const afterDraftChange = await buildSite({
    paths: sitePaths,
    outDir: outProd,
    basePath: '/Blog/',
    theme: tocTheme,
    strictTikz: true,
    renderTikzFn: mockTikzRenderer
  })
  assert.equal(afterDraftChange.cacheStats.misses, 3, 'Art C 变为草稿后，依赖它的 Art B、Art A 与 Art RefOnly 必须自动失效重编')
  const htmlRefAfterDraft = fs.readFileSync(path.join(outProd, 'articles', 'Art RefOnly', 'index.html'), 'utf8')
  assert.ok(htmlRefAfterDraft.includes('公开页面不能引用草稿目录内的资源'), 'Art C 变为草稿后，Art RefOnly 必须立即拦截其图片')
  const htmlAAfterDraft = fs.readFileSync(path.join(outProd, 'articles', 'Art A', 'index.html'), 'utf8')
  assert.ok(htmlAAfterDraft.includes('公开页面不能嵌入草稿内容'), 'Art C 变为草稿后，Art A 必须立即阻断嵌入')
  assert.ok(!htmlAAfterDraft.includes('c-pic.png'), 'Art C 变为草稿后，其图片不得继续出现在 Art A 中')

  // ============================================================================
  // 4. TikZ 渲染版本哈希、严格 vs 预览占位、真实 `tikz-fonts.css` 相对路径与运行依赖（含缺失 TikZ 字体）硬错
  // 保障功能：黑盒验证 `TIKZ_RENDER_VERSION` 进入缓存哈希、严格模式单图失败抛错、预览模式占位不影响他文、
  // 真实产出的 `assets/tikz-fonts.css` 使用相对路径，且缺失 KaTeX/MiniSearch 或缺失被引用的 TikZ 字体均报一级硬错。
  // 最后修改：第 114 轮对话（2026-12-22 05:15）
  // ============================================================================
  const sampleTikzBody = '\\begin{tikzcd}\nA \\arrow[r] & B\n\\end{tikzcd}'
  const extractedMap = extractAllTikzBlocks(`\`\`\`tikz\n${sampleTikzBody}\n\`\`\``, 'sample.md')
  const [actualTikzHash] = extractedMap.keys()
  const legacyUnversionedHash = sha256(JSON.stringify([{}, sampleTikzBody]))
  assert.notEqual(actualTikzHash, legacyUnversionedHash, 'TikZ 缓存哈希必须包含渲染版本号，不得与无版本号旧哈希一致')

  // 验证真实产出的 tikz-fonts.css 使用相对路径 ./tikz-fonts/ 且缺字体时直接报硬错
  const fontPaths = setupSite(path.join(sandbox, 'tikz-font-site'))
  writeArticle(
    fontPaths,
    '',
    'Font Diagram',
    { title: '带字体的交换图', date: '2026-12-22', category: 'math/alg/s1' },
    '```tikz\n\\begin{tikzcd}\nF \\arrow[r] & G\n\\end{tikzcd}\n```'
  )
  const outWithFont = path.join(sandbox, 'dist-with-font')
  await buildSite({
    paths: fontPaths,
    outDir: outWithFont,
    basePath: '/Blog/',
    strictTikz: true,
    renderTikzFn: async () => '<svg width="100" viewBox="0 0 100 50"><text font-family="cmr10" font-size="10">A</text></svg>'
  })
  const realFontCss = fs.readFileSync(path.join(outWithFont, 'assets', 'tikz-fonts.css'), 'utf8')
  assert.ok(realFontCss.includes("url('./tikz-fonts/cmr10.ttf')"), '实际生成的 assets/tikz-fonts.css 必须使用相对路径 ./tikz-fonts/')
  assert.ok(!realFontCss.includes('/Blog/'), '实际生成的 assets/tikz-fonts.css 不得硬编码 /Blog/ 前缀')

  // 引用了不存在的 TikZ 字体 missingfont99 时，即使 KaTeX 与 MiniSearch 均存在，构建也必须报一级硬错
  const missingFontPaths = setupSite(path.join(sandbox, 'tikz-missing-font-site'))
  writeArticle(
    missingFontPaths,
    '',
    'Missing Font Diagram',
    { title: '缺字体交换图', date: '2026-12-22', category: 'math/alg/s1' },
    '```tikz\n\\begin{tikzcd}\nM \\arrow[r] & N\n\\end{tikzcd}\n```'
  )
  await assert.rejects(
    () => buildSite({
      paths: missingFontPaths,
      outDir: path.join(sandbox, 'dist-missing-font'),
      strictTikz: true,
      renderTikzFn: async () => '<svg width="100" viewBox="0 0 100 50"><text font-family="missingfont99" font-size="10">A</text></svg>'
    }),
    /TikZ 交换图所需字体缺失[\s\S]*missingfont99\.ttf/,
    '缺少被引用的 TikZ 字体文件时必须报一级硬错'
  )

  // ensureTikzCache 与 buildSite 严格模式 vs 预览占位模式
  const tikzErrPaths = setupSite(path.join(sandbox, 'tikz-err-site'))
  writeArticle(
    tikzErrPaths,
    '',
    'Broken TikZ',
    { title: '破图文章', date: '2026-12-22', category: 'math/alg/s1' },
    '```tikz\n\\broken\n```'
  )
  writeArticle(
    tikzErrPaths,
    '',
    'Healthy Note',
    { title: '正常文章', date: '2026-12-22', category: 'math/alg/s1' },
    '正常正文内容'
  )
  const failingTikzRender = async () => {
    throw new Error('simulated tikz syntax error')
  }
  await assert.rejects(
    () => buildSite({
      paths: tikzErrPaths,
      outDir: path.join(sandbox, 'dist-tikz-strict'),
      strictTikz: true,
      renderTikzFn: failingTikzRender
    }),
    /渲染 TikZ 交换图失败/,
    '正式模式（strictTikz: true）单张 TikZ 失败必须抛错拦住'
  )
  const previewBuilt = await buildSite({
    paths: tikzErrPaths,
    outDir: path.join(sandbox, 'dist-tikz-preview'),
    strictTikz: false,
    renderTikzFn: failingTikzRender
  })
  assert.equal(previewBuilt.tikzStats.failed.length, 1, '预览模式应记录失败的 TikZ 项而不中断整站')
  const brokenPageHtml = fs.readFileSync(path.join(sandbox, 'dist-tikz-preview', 'articles', 'Broken TikZ', 'index.html'), 'utf8')
  const healthyPageHtml = fs.readFileSync(path.join(sandbox, 'dist-tikz-preview', 'articles', 'Healthy Note', 'index.html'), 'utf8')
  assert.ok(brokenPageHtml.includes('tikz-error'), '预览模式破图位置应渲染显眼的错误占位框')
  assert.ok(healthyPageHtml.includes('正常正文内容'), '预览模式单图失败不得影响其他正常文章生成')

  // 缺失必需运行依赖（KaTeX / MiniSearch）时必须报一级硬错
  const emptyModulesDir = path.join(sandbox, 'empty-node-modules')
  fs.mkdirSync(emptyModulesDir, { recursive: true })
  await assert.rejects(
    () => buildSite({
      paths: sitePaths,
      outDir: path.join(sandbox, 'dist-missing-deps'),
      strictTikz: true,
      renderTikzFn: mockTikzRenderer,
      nodeModulesDir: emptyModulesDir
    }),
    /缺少构建网页必需的运行依赖文件[\s\S]*KaTeX[\s\S]*MiniSearch/,
    '缺少 KaTeX 或 MiniSearch 运行依赖时必须抛出明确的一级硬错'
  )

  console.log('Stage 5 & 6 compiler, cross-dir embed, link_open, draft-aux isolation, TikZ hardening & shared-cache tests passed.')
} finally {
  fs.rmSync(sandbox, { recursive: true, force: true })
}
