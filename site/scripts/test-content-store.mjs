import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { createMarkdownRenderer } from 'vitepress'
import { ContentStore, STORE_PARSER_VERSION, STORE_SCHEMA_VERSION } from './content-store.mjs'
import {
  ARTICLE_ROOT,
  CATEGORY_ROOT,
  extractTikzBlocks,
  extractTikzBlocksFromBody,
  isPathInsideDirectory,
  isTikzFenceInfo,
  preserveTikzFenceInfo,
  rebaseMarkdownResources,
  SITE_ROOT,
  tikzCacheKey,
  transformMarkdownOutsideCode
} from './markdown-utils.mjs'
import { markdownPreviewEnhancedMath, mathCompatibilityInternals } from '../content/.vitepress/markdown-mpe-math.mjs'

const tmp = path.join(SITE_ROOT, '.cache', `unit-store-test-${process.pid}-${Date.now()}`)

try {
  fs.mkdirSync(tmp, { recursive: true })

  // 1. 持久化增量缓存：冷启动 -> 热重载 100% 命中 -> 版本失效重建 -> 损坏缓存自愈 -> persist:false 不写盘
  const cachePath = path.join(tmp, 'content-store.json')
  const coldStore = new ContentStore(cachePath)
  coldStore.refresh({ persist: true })
  assert.ok(fs.existsSync(cachePath), 'persist=true 必须写出缓存文件')
  const totalLiveFiles = coldStore.articles.length + coldStore.categories.length
  assert.ok(coldStore.articles.length > 0 && coldStore.categories.length > 0)
  assert.equal(coldStore.lastStats.cacheHits, 0)
  assert.equal(coldStore.lastStats.parsedFiles, totalLiveFiles)

  const warmStore = new ContentStore(cachePath)
  warmStore.refresh({ persist: false })
  assert.equal(warmStore.lastStats.parsedFiles, 0, '热重载未改动文件时重解析数必须为 0')
  assert.equal(warmStore.lastStats.cacheHits, totalLiveFiles)

  // 版本号不匹配时自动失效重建
  const staleData = JSON.parse(fs.readFileSync(cachePath, 'utf8'))
  staleData.parserVersion = 'outdated-version'
  fs.writeFileSync(cachePath, JSON.stringify(staleData), 'utf8')
  const staleReload = new ContentStore(cachePath)
  staleReload.refresh({ persist: false })
  assert.equal(staleReload.lastStats.cacheHits, 0, 'parserVersion 变更必须整体失效重建')
  assert.equal(staleReload.lastStats.parsedFiles, totalLiveFiles)

  // 损坏 JSON 缓存自动容错重建
  const corruptCachePath = path.join(tmp, 'corrupt-store.json')
  fs.writeFileSync(corruptCachePath, '{ invalid json', 'utf8')
  const corruptReload = new ContentStore(corruptCachePath)
  corruptReload.refresh({ persist: false })
  assert.equal(corruptReload.lastStats.parsedFiles, totalLiveFiles)

  // persist=false 对不存在的缓存路径不得写盘
  const roCachePath = path.join(tmp, 'readonly-store.json')
  const roStore = new ContentStore(roCachePath)
  roStore.refresh({ persist: false })
  assert.equal(fs.existsSync(roCachePath), false, 'persist=false 不得写入缓存文件')

  // 2. O(1) 索引查询、大小写无关查找、动态页映射与搜索
  const firstArticle = warmStore.publishedArticles[0]
  const firstCategory = warmStore.categories[0]
  assert.equal(warmStore.getArticle(firstArticle.id)?.id, firstArticle.id)
  assert.equal(warmStore.getArticleByFile(firstArticle.file.toUpperCase())?.id, firstArticle.id)
  assert.equal(warmStore.resolveDynamicPage(firstArticle.file), `articles/${firstArticle.id}/index.md`)
  assert.equal(warmStore.resolveDynamicPage(firstCategory.file), `categories/${firstCategory.path}/index.md`)
  assert.equal(warmStore.resolvePublishedTarget(firstArticle.file)?.route, `/articles/${firstArticle.id}/`)
  assert.equal(warmStore.resolvePublishedTarget(firstCategory.file)?.route, `/categories/${firstCategory.path}/`)
  assert.ok(warmStore.searchArticles(firstArticle.id).some((item) => item.id === firstArticle.id))
  assert.equal(warmStore.searchArticles('__definitely_nonexistent_keyword_xyz__').length, 0)

  // 3. TikZ 围栏提取与 VitePress 渲染期 preserveTikzFenceInfo 完全一致
  const tikzCases = [
    '```tikz {embedFontCss=true}\n\\begin{tikzcd} A \\ar[r] & B \\end{tikzcd}\n```',
    '~~~tikz {tikzLibraries="arrows,calc"}\n\\begin{tikzcd} C \\ar[r] & D \\end{tikzcd}\n~~~',
    '> ```tikz {texPackages=\'{"xcolor":""}\' addToPreamble="\\\\usetikzlibrary{cd}"}\n> \\begin{tikzcd} E \\ar[r] & F \\end{tikzcd}\n> ```',
    '- 列表内交换图：\n\n  ```tikz {tikz_libraries="arrows"}\n  \\begin{tikzcd} G \\ar[r] & H \\end{tikzcd}\n  ```',
    '````markdown\n```tikz {embedFontCss=true}\n\\begin{tikzcd} EXAMPLE_IGNORED \\end{tikzcd}\n```\n````'
  ].join('\n\n')
  const extractedTikz = extractTikzBlocks(tikzCases)
  assert.equal(extractedTikz.length, 4, '应提取反引号、波浪线、引用块、列表缩进 4 个 TikZ 块，忽略 4 反引号内示例')
  assert.equal(tikzCacheKey('A -> B\r\n', 'tikz {embedFontCss=true}'), tikzCacheKey('A -> B\n', 'tikz'))
  assert.equal(
    tikzCacheKey('A -> B', 'tikz {tikzLibraries="arrows"}'),
    tikzCacheKey('A -> B', 'tikz {tikz_libraries="arrows"}'),
    'camelCase 与 snake_case 围栏属性应产出相同缓存键'
  )
  assert.notEqual(
    tikzCacheKey('A -> B', 'tikz {tikzLibraries="arrows"}'),
    tikzCacheKey('A -> B', 'tikz'),
    '影响编译的属性必须进入缓存键'
  )

  const renderedKeys = []
  const vpMd = await createMarkdownRenderer(SITE_ROOT, {
    math: false,
    breaks: true,
    typographer: false,
    linkify: false,
    config(instance) {
      preserveTikzFenceInfo(instance)
      markdownPreviewEnhancedMath(instance)
      const fallback = instance.renderer.rules.fence
      instance.renderer.rules.fence = (tokens, idx, opts, env, self) => {
        const token = tokens[idx]
        const rawInfo = token.meta?.tikzRawInfo ?? token.info
        if (isTikzFenceInfo(rawInfo)) {
          renderedKeys.push(tikzCacheKey(token.content, rawInfo))
          return '<svg />'
        }
        return fallback(tokens, idx, opts, env, self)
      }
    }
  })
  vpMd.render(tikzCases, {})
  assert.deepEqual(renderedKeys, extractedTikz.map((block) => block.hash))

  // 4. Markdown 非代码区扫描、资源重定位与目录边界校验
  const nestedSource = path.join(ARTICLE_ROOT, '代数几何', 'hartshorne', 'ch1', 'ch1.md')
  const trickyMd = [
    '正文图 ![图1](images/a.png) 与链接 [附](note.pdf#page=2) 与外链 [站外](https://example.com/a.png) 与根路径 [根](/brand/a.png)',
    '行内代码 `[skip1](a.png)`、双反引号 ``![skip2](`b.png`)``、转义反引号 \\`[keep1](c.png)\\`、未闭合反引号 ` [keep2](d.png)',
    '```markdown',
    '[fenced-backtick](skip.png)',
    '```',
    '~~~~md',
    '```',
    '[nested-fence](skip2.png)',
    '```',
    '~~~~',
    '> ```md',
    '> [quoted-fence](skip3.png)',
    '> ```',
    '结束 [tail](sub/e.png)'
  ].join('\n')

  const rebased = rebaseMarkdownResources(trickyMd, 'articles/ch1/index.md', nestedSource)
  assert.ok(rebased.includes('![图1](../代数几何/hartshorne/ch1/images/a.png)'))
  assert.ok(rebased.includes('[附](../代数几何/hartshorne/ch1/note.pdf#page=2)'))
  assert.ok(rebased.includes('[站外](https://example.com/a.png)'))
  assert.ok(rebased.includes('[根](/brand/a.png)'))
  assert.ok(rebased.includes('`[skip1](a.png)`'))
  assert.ok(rebased.includes('``![skip2](`b.png`)``'))
  assert.ok(rebased.includes('[keep1](../代数几何/hartshorne/ch1/c.png)'))
  assert.ok(rebased.includes('[keep2](../代数几何/hartshorne/ch1/d.png)'))
  assert.ok(rebased.includes('[fenced-backtick](skip.png)'))
  assert.ok(rebased.includes('[nested-fence](skip2.png)'))
  assert.ok(rebased.includes('> [quoted-fence](skip3.png)'))
  assert.ok(rebased.includes('[tail](../代数几何/hartshorne/ch1/sub/e.png)'))

  // transformMarkdownOutsideCode 往返恒等
  assert.equal(transformMarkdownOutsideCode(trickyMd, (chunk) => chunk), trickyMd)

  // isPathInsideDirectory 边界与前缀碰撞
  const baseDir = path.join(ARTICLE_ROOT, 'foo')
  assert.equal(isPathInsideDirectory(baseDir, baseDir), true)
  assert.equal(isPathInsideDirectory(baseDir, path.join(baseDir, 'img', 'a.png')), true)
  assert.equal(isPathInsideDirectory(baseDir, path.join(ARTICLE_ROOT, 'foo-bar', 'a.png')), false)
  assert.equal(isPathInsideDirectory(baseDir, path.join(baseDir, '..', 'foo-bar', 'a.png')), false)
  assert.equal(isPathInsideDirectory(baseDir, path.join(CATEGORY_ROOT, 'mathematics')), false)

  // 5. HTML 块内嵌套标签 KaTeX 保护
  const { protectRenderedMathBlocks } = mathCompatibilityInternals
  const nestedHtml = '<div><span class="katex-display"><span class="katex"><annotation>\\text{$5} + \\text{$6}</annotation><span class="katex-html"><span>inner</span></span></span></span> and $x^2$</div>'
  const protectedBlocks = []
  const hidden = protectRenderedMathBlocks(nestedHtml, protectedBlocks)
  assert.equal(protectedBlocks.length, 1)
  assert.ok(protectedBlocks[0].endsWith('</span></span></span></span>'))
  assert.ok(!hidden.includes('$5'))
  assert.ok(hidden.includes('and $x^2$'))

  const renderedHtml = vpMd.render('<div>$$\\text{\\$5 + \\$6}$$ and $y^2$</div>')
  assert.doesNotMatch(renderedHtml, /mpe-math-error|ParseError/)
  assert.equal((renderedHtml.match(/class="katex-display"/g) ?? []).length, 1)
  assert.equal((renderedHtml.match(/class="katex"/g) ?? []).length, 2)

  // 6. 尖括号含空格资源路径、独立四空格缩进代码块隔离、HTML 块内转义 \$ 保护
  const spacedRebased = rebaseMarkdownResources(
    '![spaced](<my diagram 1.png>) and [pdf](<sub dir/doc 2.pdf>)',
    'articles/ch1/index.md',
    nestedSource
  )
  assert.ok(spacedRebased.includes('![spaced](<../代数几何/hartshorne/ch1/my diagram 1.png>)'))
  assert.ok(spacedRebased.includes('[pdf](<../代数几何/hartshorne/ch1/sub dir/doc 2.pdf>)'))

  const indentedTikz = 'Normal paragraph.\n\n    ```tikz\n    \\begin{tikzcd} INDENTED \\end{tikzcd}\n    ```\n'
  assert.equal(extractTikzBlocksFromBody(indentedTikz).length, 0, '独立四空格缩进代码块不应被误判为 TikZ 围栏')

  const htmlEscapedDollar = vpMd.render('<div>Price is \\$50 and math is $x^2$ and \\$60</div>')
  assert.match(htmlEscapedDollar, /Price is \\\$50 and math is <span class="katex">/)
  assert.equal((htmlEscapedDollar.match(/class="katex"/g) ?? []).length, 1)

  // 确认持久化缓存 schema 常量有效
  assert.equal(typeof STORE_SCHEMA_VERSION, 'number')
  assert.equal(typeof STORE_PARSER_VERSION, 'string')

  console.log('ContentStore, TikZ, Markdown utils, and HTML math unit checks passed (25+ assertions)')
} finally {
  fs.rmSync(tmp, { recursive: true, force: true })
}
