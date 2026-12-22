/**
 * @fileoverview 静态站点增量构建装配与本地预览服务器（依赖图第 3.5 层，仅调用第 1–3 层）。
 *
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 *
 * 本模块作为固定边界的黑盒模块对外只暴露以下 3 个接口：
 * 1. `BLOG_SERVER_ID`：本博客本地预览服务的唯一身份标识；
 * 2. `buildSite`：执行完整静态站点增量构建（`/` 与 `/Blog/` 共用同一份编译缓存、自动复制非文章嵌入附件、
 *    强制核对 KaTeX/字体/MiniSearch 运行依赖、按需支持严格或占位 TikZ 模式、支持预览专用纯内存新分类与运行日志）；
 * 3. `startStaticPreviewServer`：启动全站唯一的本地开发热更新或静态只读预览服务器（支持 `/Blog/` 前缀、`.mjs` 响应头、
 *    监听 `content/public/` 与站点根目录配置、写锁延后 300ms、优雅关闭与环回 `Host`/`Origin` 防跨站关闭）。
 *
 * 本模块保障的全部核心功能：
 * - `/` 与 `/Blog/` 共用同一份 `BuildGraphCache` 编译产物：编译期统一写入 `BASE_PATH_PLACEHOLDER`，
 *   页面渲染前再无副作用地把路径占位符替换成实际前缀（同时覆盖正文 `html`、`titleHtml` 与目录 `toc[].html`）；
 * - 缓存依赖键保留外部文件磁盘真实大小写（`file:<absPath>`），同时跟踪公开文章/分类的 `route:` 依赖，
 *   确保被嵌入目标改 `slug` 或切换 `draft: true` 时宿主文章自动重编；
 * - 递归预提取所有公开文章、分类及被嵌入非草稿 `.md` 文件中的 TikZ 块，并把非文章公共嵌入附件复制到宿主目录 `_embedded/`；
 * - 缺少必需的 KaTeX 样式/字体、被引用的 TikZ 字体或 MiniSearch 脚本时立即报一级硬错，绝不静默生成残缺站点。
 *
 * 隐藏在模块内部的实现细节（调用方不得直接依赖）：
 * - 搜索分词、流式字号与相对路径 TikZ 字体样式生成、`BASE_PATH_PLACEHOLDER` 替换函数、资源归属查找表、必需运行依赖目录探测顺序与过期输出目录清理逻辑。
 */
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import MiniSearch from 'minisearch'
import {
  foldPath,
  isPathInside,
  posixPath,
  walkFiles
} from './fs-safe.mjs'
import { tokenizeSearchText } from './search-tokenizer.mjs'
import {
  createSitePaths,
  loadSiteModel,
  validateSiteModel
} from './model.mjs'
import { BuildGraphCache, hashFileContent, sha256 } from './build-graph.mjs'
import {
  BASE_PATH_PLACEHOLDER,
  COMPILER_VERSION,
  createCompiler,
  ensureTikzCache,
  extractAllTikzBlocks
} from './compiler.mjs'

export const BLOG_SERVER_ID = 'elena-blog-server-v2'

const PACKAGE_NODE_MODULES = path.resolve(import.meta.dirname, '..', 'node_modules')

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8'
}

// ============================================================================
// 1. 样式派生、搜索索引与通用文件输出辅助
// 保障功能：生成与 `basePath` 无关的 TikZ 字体样式、流式字号配置、不带路径前缀的搜索索引、站点地图以及差异写盘辅助。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

/**
 * 内部辅助：根据手机端与桌面端字号计算 CSS `clamp(...)` 线性流式字号表达式。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function fluidFontSize(mobile, desktop) {
  if (mobile === desktop) {
    return `${mobile}px`
  }
  const slope = ((desktop - mobile) / (1440 - 390)) * 100
  const intercept = mobile - (slope * 390) / 100
  return `clamp(${mobile}px, calc(${intercept.toFixed(4)}px + ${slope.toFixed(4)}vw), ${desktop}px)`
}

/**
 * 内部辅助：根据 `site.yml` 排版配置生成 `assets/site-settings.css` 内容。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
function buildSiteSettingsCss(site) {
  const contentExpr = fluidFontSize(site.typography.contentSize.mobile, site.typography.contentSize.desktop)
  const homeExpr = fluidFontSize(site.typography.homeSize.mobile, site.typography.homeSize.desktop)
  const brandMark = typeof site.brand?.mark === 'string' ? site.brand.mark : ''
  return `:root {\n  --site-content-font-size: ${contentExpr};\n  --site-home-font-size: ${homeExpr};\n  --site-brand-mark: ${JSON.stringify(brandMark)};\n}\n`
}

/**
 * 内部辅助：生成 `assets/tikz-fonts.css` 内容，统一采用相对路径 `./tikz-fonts/${font}.ttf`，
 * 使同一份字体样式在 `/` 与 `/Blog/` 等任意部署前缀下完全一致生效。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
function buildTikzFontsCss(fontNames) {
  const list = Array.isArray(fontNames) ? fontNames : []
  if (list.length === 0) {
    return ''
  }
  return list
    .map((font) => `@font-face { font-family: ${font}; src: url('./tikz-fonts/${font}.ttf'); font-display: swap; }`)
    .join('\n') + '\n'
}

/**
 * 内部辅助：仅在目标文件不存在或字节内容确实变化时写入磁盘，避免无谓刷新文件时间戳。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function writeIfChanged(filePath, content) {
  const next = Buffer.isBuffer(content) ? content : Buffer.from(String(content), 'utf8')
  if (fs.existsSync(filePath)) {
    const prev = fs.readFileSync(filePath)
    if (prev.equals(next)) {
      return false
    }
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, next)
  return true
}

/**
 * 内部辅助：将源目录中的非跳过后缀文件递归复制到目标目录，并返回全部目标文件路径。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function copyDirFiles(sourceDir, targetDir, { skipExtensions = [] } = {}) {
  if (!sourceDir || !fs.existsSync(sourceDir)) {
    return []
  }
  const skipped = new Set(skipExtensions.map((ext) => ext.toLowerCase()))
  const copied = []
  for (const absFile of walkFiles(sourceDir)) {
    if (skipped.has(path.extname(absFile).toLowerCase())) {
      continue
    }
    const rel = path.relative(sourceDir, absFile)
    const dest = path.join(targetDir, rel)
    writeIfChanged(dest, fs.readFileSync(absFile))
    copied.push(dest)
  }
  return copied
}

/**
 * 内部辅助：生成序列化后的 MiniSearch 搜索索引 JSON（严格只收录分类与已发布文章，排除所有草稿；
 * `id` 使用不带 `basePath` 的标准站内路由，由浏览器端按当前 `data-base-path` 拼接，保证索引与部署前缀无关）。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function buildSearchIndexJson(model, compiledArticles, compiledCategories) {
  const index = new MiniSearch({
    fields: ['title', 'titles', 'text'],
    storeFields: ['title', 'titles'],
    tokenize: tokenizeSearchText
  })

  for (const cat of model.categories) {
    const compiled = compiledCategories.get(cat.id)
    const titles = cat.lineage.slice(0, -1).map((item) => item.title)
    index.add({
      id: cat.route,
      title: cat.title,
      titles,
      text: `${cat.lineage.map((i) => i.title).join(' ')} ${compiled?.searchText ?? ''}`.trim()
    })
  }

  for (const article of model.publishedArticles) {
    const compiled = compiledArticles.get(article.id)
    const cat = model.categoriesByPath.get(article.categoryPath)
    const titles = cat ? cat.lineage.map((item) => item.title) : []
    index.add({
      id: article.route,
      title: article.title,
      titles,
      text: `${titles.join(' ')} ${article.tags.join(' ')} ${compiled?.searchText ?? ''}`.trim()
    })
  }

  return JSON.stringify(index)
}

/**
 * 内部辅助：生成 `sitemap.xml`（严格只包含首页、标签页、分类页与已发布文章，绝不泄漏草稿）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function buildSitemapXml(model, siteUrl) {
  if (!siteUrl) {
    return ''
  }
  const origin = siteUrl.replace(/\/+$/, '')
  const urls = [
    `${origin}/`,
    `${origin}/tags/`,
    ...model.categories.map((cat) => `${origin}${cat.route}`),
    ...model.publishedArticles.map((article) => `${origin}${article.route}`)
  ]
  const body = urls.map((loc) => `  <url><loc>${loc.replaceAll('&', '&amp;')}</loc></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
}

// ============================================================================
// 2. 编译依赖解析、路径占位符替换、资源归属查找与运行依赖强校验
// 保障功能：
// - `createTargetLookup` 与 `createAssetOwnerLookup` 统一隔离草稿与公开资源并识别平铺分类目录附件；
// - `createDepResolver` 保留外部文件真实大小写键，同时监听 `route:` 与 `tikz:` 变化；
// - `materializeBasePath` 在不修改缓存对象的前提下，将正文、标题与目录中的 `BASE_PATH_PLACEHOLDER` 替换成实际路径前缀；
// - `copyRequiredRuntimeAssets` 在构建期强制检查并复制 KaTeX、TikZ 字体与 MiniSearch，任一缺失立刻报一级硬错。
// 最后修改：第 114 轮对话（2026-12-22 05:15）
// ============================================================================

/**
 * 内部辅助：规范化站点路径前缀为以 `/` 开头且以 `/` 结尾的字符串（如 `/` 或 `/Blog/`）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function normalizeBasePrefix(basePath = '/') {
  const trimmed = String(basePath ?? '/').trim()
  if (!trimmed || trimmed === '/') {
    return '/'
  }
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`
}

/**
 * 内部辅助：返回将 `BASE_PATH_PLACEHOLDER` 替换为真实 `basePath` 的浅拷贝编译结果（不污染缓存对象）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function materializeBasePath(compiled, basePath) {
  const prefix = normalizeBasePrefix(basePath)
  const replace = (text) => String(text ?? '').replaceAll(BASE_PATH_PLACEHOLDER, prefix)
  return {
    ...compiled,
    html: replace(compiled.html),
    titleHtml: replace(compiled.titleHtml),
    toc: (compiled.toc ?? []).map((item) => ({
      ...item,
      html: replace(item.html)
    }))
  }
}

/**
 * 内部辅助：创建按文件路径查找站内目标文档（文章/分类）的查询函数。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function createTargetLookup(model) {
  return (targetFile, { includeDrafts = false } = {}) => {
    const key = foldPath(targetFile)
    const article = model.articlesByFile.get(key)
    if (article) {
      if (!article.published && !includeDrafts) {
        return null
      }
      return { kind: 'article', route: article.route, body: article.body, draft: article.draft }
    }
    const cat = model.categoriesByFile.get(key)
    if (cat) {
      return { kind: 'category', route: cat.route, body: cat.body, draft: false }
    }
    return null
  }
}

/**
 * 内部辅助：创建按绝对路径反查附件归属包（文章目录或平铺分类目录）的查询函数。
 * Why: 仅平铺分类目录会把目录内非 `.md` 资源复制到对应分类网址下，嵌套分类目录附件需走 `_embedded/` 复制通道防 404。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function createAssetOwnerLookup(model) {
  const owners = []
  for (const article of model.articles) {
    owners.push({
      kind: 'article',
      dir: article.dir,
      file: article.file,
      route: article.route,
      draft: article.draft
    })
  }
  for (const cat of model.categories) {
    if (cat.dir && cat.introLayout === 'flat' && cat.file) {
      owners.push({
        kind: 'category',
        dir: cat.dir,
        file: cat.file,
        route: cat.route,
        draft: false
      })
    }
  }
  return (absAsset) => {
    for (const owner of owners) {
      if (isPathInside(owner.dir, absAsset)) {
        return owner
      }
    }
    return null
  }
}

/**
 * 内部辅助：创建增量编译缓存依赖值解析器（不含 `site:basePath`，并保留外部文件真实大小写）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function createDepResolver(model, tikzDir) {
  const fileHashCache = new Map()
  const lookup = createTargetLookup(model)

  return (depKey) => {
    if (depKey === 'compiler:version') {
      return COMPILER_VERSION
    }
    if (depKey.startsWith('file:')) {
      const target = depKey.slice('file:'.length)
      if (!fileHashCache.has(target)) {
        fileHashCache.set(target, hashFileContent(target))
      }
      return fileHashCache.get(target)
    }
    if (depKey.startsWith('route:')) {
      const target = depKey.slice('route:'.length)
      const info = lookup(target)
      return info ? `${info.route}|${sha256(info.body)}` : 'missing'
    }
    if (depKey.startsWith('tikz:')) {
      const hash = depKey.slice('tikz:'.length)
      return hashFileContent(path.join(tikzDir, `${hash}.svg`))
    }
    return 'unknown'
  }
}

/**
 * 内部辅助：将跨目录嵌入登记的非文章公共附件复制到宿主页面目录的 `_embedded/` 下并登记到 `expectedFiles`。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function copyExtraAssets(extraAssets, pageOutDir, expectedFiles) {
  for (const item of extraAssets ?? []) {
    if (!item?.src || !item?.relDest) {
      continue
    }
    if (!fs.existsSync(item.src) || !fs.statSync(item.src).isFile()) {
      continue
    }
    const dest = path.resolve(pageOutDir, item.relDest)
    if (!isPathInside(pageOutDir, dest)) {
      continue
    }
    writeIfChanged(dest, fs.readFileSync(item.src))
    expectedFiles.add(foldPath(dest))
  }
}

/**
 * 内部辅助：定位当前构建使用的 `node_modules` 目录（优先显式参数，其次站点自身 `node_modules`，
 * 再次工具安装目录 `PACKAGE_NODE_MODULES`，最后仅查找包含 `katex` 的祖先 `node_modules` 以免误选无关父目录）。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
function resolveRuntimeNodeModules(paths, explicitNodeModulesDir = null) {
  if (explicitNodeModulesDir) {
    return path.resolve(explicitNodeModulesDir)
  }
  const localModules = path.join(paths.siteRoot, 'node_modules')
  if (fs.existsSync(localModules)) {
    return localModules
  }
  if (fs.existsSync(path.join(PACKAGE_NODE_MODULES, 'katex', 'dist', 'katex.min.css'))) {
    return PACKAGE_NODE_MODULES
  }
  let dir = path.resolve(paths.siteRoot)
  while (true) {
    const candidate = path.join(dir, 'node_modules')
    if (fs.existsSync(path.join(candidate, 'katex', 'dist', 'katex.min.css'))) {
      return candidate
    }
    const parent = path.dirname(dir)
    if (parent === dir) {
      break
    }
    dir = parent
  }
  if (fs.existsSync(PACKAGE_NODE_MODULES)) {
    return PACKAGE_NODE_MODULES
  }
  return localModules
}

/**
 * 内部辅助：强校验并复制网页运行必需的第三方资产（KaTeX 样式与字体、MiniSearch 脚本、被引用的 TikZ 字体）；
 * 任一文件缺失立即抛出清晰的一级硬错，阻止输出残缺站点。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function copyRequiredRuntimeAssets(nodeModulesDir, assetsDir, tikzFontNames, expectedFiles) {
  const katexCssSrc = path.join(nodeModulesDir, 'katex', 'dist', 'katex.min.css')
  const katexFontsSrc = path.join(nodeModulesDir, 'katex', 'dist', 'fonts')
  const miniSearchSrc = path.join(nodeModulesDir, 'minisearch', 'dist', 'umd', 'index.js')
  const bakomaDir = path.join(nodeModulesDir, 'node-tikzjax', 'css', 'bakoma', 'ttf')

  const missing = []
  if (!fs.existsSync(katexCssSrc) || !fs.statSync(katexCssSrc).isFile()) {
    missing.push(`KaTeX 样式表缺失：${posixPath(path.relative(nodeModulesDir, katexCssSrc))}`)
  }
  const katexFontFiles = fs.existsSync(katexFontsSrc) && fs.statSync(katexFontsSrc).isDirectory()
    ? walkFiles(katexFontsSrc)
    : []
  if (katexFontFiles.length === 0) {
    missing.push(`KaTeX 字体目录缺失或为空：${posixPath(path.relative(nodeModulesDir, katexFontsSrc))}`)
  }
  if (!fs.existsSync(miniSearchSrc) || !fs.statSync(miniSearchSrc).isFile()) {
    missing.push(`MiniSearch 浏览器脚本缺失：${posixPath(path.relative(nodeModulesDir, miniSearchSrc))}`)
  }
  for (const font of tikzFontNames) {
    const fontSrc = path.join(bakomaDir, `${font}.ttf`)
    if (!fs.existsSync(fontSrc) || !fs.statSync(fontSrc).isFile()) {
      missing.push(`TikZ 交换图所需字体缺失：${posixPath(path.relative(nodeModulesDir, fontSrc))}`)
    }
  }

  if (missing.length > 0) {
    throw new Error(
      `缺少构建网页必需的运行依赖文件（查找目录：${nodeModulesDir}），请在 site 目录执行 npm install：\n`
      + missing.map((item) => `- ${item}`).join('\n')
    )
  }

  const katexCssDest = path.join(assetsDir, 'katex', 'katex.min.css')
  writeIfChanged(katexCssDest, fs.readFileSync(katexCssSrc))
  expectedFiles.add(foldPath(katexCssDest))

  for (const copied of copyDirFiles(katexFontsSrc, path.join(assetsDir, 'katex', 'fonts'))) {
    expectedFiles.add(foldPath(copied))
  }

  const miniSearchDest = path.join(assetsDir, 'minisearch.js')
  writeIfChanged(miniSearchDest, fs.readFileSync(miniSearchSrc))
  expectedFiles.add(foldPath(miniSearchDest))

  for (const font of tikzFontNames) {
    const src = path.join(bakomaDir, `${font}.ttf`)
    const dest = path.join(assetsDir, 'tikz-fonts', `${font}.ttf`)
    writeIfChanged(dest, fs.readFileSync(src))
    expectedFiles.add(foldPath(dest))
  }
}

/**
 * 内部辅助：内置最小 HTML 主题（供无主题依赖的核心单元测试与最小静态生成复用，支持文章主标题公式 HTML）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function defaultMinimalTheme() {
  const esc = (s) => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
  const shell = (title, body) => `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${esc(title)}</title></head><body>${body}</body></html>`
  return {
    renderHome: ({ model }) => shell(model.site.title, `<h1>${esc(model.site.title)}</h1>`),
    renderArticle: ({ article, compiled }) => shell(article.title, `<article><h1>${compiled.titleHtml || esc(article.title)}</h1>${compiled.html}</article>`),
    renderCategory: ({ category, compiled }) => shell(category.title, `<main><h1>${esc(category.title)}</h1>${compiled.html}</main>`),
    renderTags: ({ model }) => shell(`标签 | ${model.site.title}`, '<h1>标签</h1>'),
    renderNotFound: ({ model }) => shell(`404 | ${model.site.title}`, '<h1>页面不存在</h1>'),
    writeThemeAssets: () => []
  }
}

// ============================================================================
// 3. 静态站点增量构建主编排
// 保障功能：校验内容模型、递归提取与预渲染 TikZ、按依赖图增量编译并共享 `/` 与 `/Blog/` 缓存、
// 输出页面与全部附件（含 `_embedded/` 非文章嵌入附件与强校验第三方运行资产），最后清理过期产物。
// 最后修改：第 116 轮对话（2026-12-22 06:59）
// ============================================================================

/**
 * 构建完整静态博客站点到目标输出目录。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 *
 * @param {object} [options]
 * @param {ReturnType<typeof createSitePaths>} [options.paths] 站点路径集合。
 * @param {string | null} [options.outDir=null] 输出目录，默认 `paths.distRoot`。
 * @param {string} [options.basePath='/'] 站点部署路径前缀（如 `/` 或 `/Blog/`）。
 * @param {string} [options.siteUrl=''] 完整公开网址（传入时生成 `sitemap.xml`）。
 * @param {object} [options.theme] 主题渲染器对象。
 * @param {object | null} [options.compiler=null] 可复用的编译器实例。
 * @param {Function | null} [options.onTikzProgress=null] TikZ 渲染进度回调。
 * @param {boolean} [options.liveReload=false] 是否注入本地预览热刷新脚本。
 * @param {boolean} [options.strictTikz] 单张 TikZ 失败时是否抛错中止（默认 `!liveReload`）。
 * @param {boolean} [options.allowVirtualCategories=false] 仅本地只读预览使用：在内存中补建文章引用的未登记新分类，绝不写盘。
 * @param {string | null} [options.nodeModulesDir=null] 可选覆盖运行依赖目录（用于测试或自定义安装位置）。
 * @param {object | null} [options.logger=null] 可选运行日志记录器。
 * @param {Function | null} [options.renderTikzFn=null] 可选替换单图 TikZ 渲染实现（用于自动化测试）。
 * @returns {Promise<{ model: object, validation: object, tikzStats: object, cacheStats: object, writtenHtmlCount: number, outDir: string }>}
 */
export async function buildSite({
  paths = createSitePaths(),
  outDir = null,
  basePath = '/',
  siteUrl = '',
  theme = defaultMinimalTheme(),
  compiler = null,
  onTikzProgress = null,
  liveReload = false,
  strictTikz = !liveReload,
  allowVirtualCategories = false,
  nodeModulesDir = null,
  logger = null,
  renderTikzFn = null
} = {}) {
  const targetOutDir = outDir ?? paths.distRoot
  const model = loadSiteModel(paths, { allowVirtualCategories })
  const validation = validateSiteModel(model)
  if (validation.errors.length) {
    throw new Error(`内容校验未通过：\n${validation.errors.map((e) => `- ${e}`).join('\n')}`)
  }

  const lookupTarget = createTargetLookup(model)
  const lookupAssetOwner = createAssetOwnerLookup(model)

  const tikzDir = path.join(paths.cacheRoot, 'tikz')
  const allTikz = new Map()
  const referencedTikzHashes = new Set()
  for (const article of model.publishedArticles) {
    const extracted = extractAllTikzBlocks(article.body, article.file, {
      siteRoot: paths.siteRoot,
      recursive: true,
      sourceIsDraft: false,
      lookupTarget,
      lookupAssetOwner
    })
    for (const [hash, block] of extracted) {
      if (!allTikz.has(hash)) {
        allTikz.set(hash, block)
      }
      referencedTikzHashes.add(hash)
    }
  }
  for (const draft of model.draftArticles) {
    const extracted = extractAllTikzBlocks(draft.body, draft.file, {
      siteRoot: paths.siteRoot,
      recursive: true,
      sourceIsDraft: true,
      lookupTarget,
      lookupAssetOwner
    })
    for (const hash of extracted.keys()) {
      referencedTikzHashes.add(hash)
    }
  }
  for (const cat of model.categories) {
    if (!cat.body) {
      continue
    }
    const extracted = extractAllTikzBlocks(cat.body, cat.file || cat.id, {
      siteRoot: paths.siteRoot,
      recursive: Boolean(cat.file),
      sourceIsDraft: false,
      lookupTarget,
      lookupAssetOwner
    })
    for (const [hash, block] of extracted) {
      if (!allTikz.has(hash)) {
        allTikz.set(hash, block)
      }
      referencedTikzHashes.add(hash)
    }
  }

  const tikzCacheOpts = { keepHashes: referencedTikzHashes, strict: strictTikz, logger }
  if (typeof renderTikzFn === 'function') {
    tikzCacheOpts.renderFn = renderTikzFn
  }
  const tikzStats = await ensureTikzCache(tikzDir, allTikz, onTikzProgress, tikzCacheOpts)

  const activeCompiler = compiler ?? await createCompiler({ tikzDir, enableHighlight: true })
  const cache = new BuildGraphCache(path.join(paths.cacheRoot, 'build-graph'))
  const resolveDep = createDepResolver(model, tikzDir)

  const compiledArticles = new Map()
  const compiledCategories = new Map()
  const activeTaskKeys = new Set()

  for (const article of model.publishedArticles) {
    const taskKey = `article:${article.id}`
    activeTaskKeys.add(taskKey)
    const { value } = cache.run(taskKey, resolveDep, (ctx) => {
      ctx.depend('compiler:version')
      ctx.depend(`file:${article.file}`)
      const result = activeCompiler.compileDocument({
        markdown: article.body,
        title: article.title,
        sourceFile: article.file,
        siteRoot: paths.siteRoot,
        basePath: BASE_PATH_PLACEHOLDER,
        lookupTarget,
        lookupAssetOwner,
        allowTikzErrorPlaceholder: !strictTikz,
        trackDep: (key) => ctx.depend(key)
      })
      for (const hash of result.tikzHashes) {
        ctx.depend(`tikz:${hash}`)
      }
      return result
    })
    compiledArticles.set(article.id, materializeBasePath(value, basePath))
  }

  for (const cat of model.categories) {
    const taskKey = `category:${cat.id}`
    activeTaskKeys.add(taskKey)
    if (!cat.file || !cat.body) {
      compiledCategories.set(cat.id, {
        html: '',
        titleHtml: '',
        toc: [],
        tikzHashes: [],
        tikzErrors: [],
        extraAssets: [],
        searchText: '',
        mathErrors: []
      })
      continue
    }
    const { value } = cache.run(taskKey, resolveDep, (ctx) => {
      ctx.depend('compiler:version')
      ctx.depend(`file:${cat.file}`)
      const result = activeCompiler.compileDocument({
        markdown: cat.body,
        sourceFile: cat.file,
        siteRoot: paths.siteRoot,
        basePath: BASE_PATH_PLACEHOLDER,
        lookupTarget,
        lookupAssetOwner,
        allowTikzErrorPlaceholder: !strictTikz,
        trackDep: (key) => ctx.depend(key)
      })
      for (const hash of result.tikzHashes) {
        ctx.depend(`tikz:${hash}`)
      }
      return result
    })
    compiledCategories.set(cat.id, materializeBasePath(value, basePath))
  }

  cache.prune(activeTaskKeys)
  cache.save()

  // 输出静态站点文件（仅写入内容真正变化的页面与资源）。
  fs.mkdirSync(targetOutDir, { recursive: true })
  let writtenHtmlCount = 0
  const expectedFiles = new Set()

  const writeHtml = (relPath, html) => {
    const full = path.join(targetOutDir, relPath)
    expectedFiles.add(foldPath(full))
    if (writeIfChanged(full, html)) {
      writtenHtmlCount += 1
    }
  }

  const renderCtxBase = { model, basePath, liveReload }
  writeHtml('index.html', theme.renderHome(renderCtxBase))
  writeHtml(path.join('tags', 'index.html'), theme.renderTags(renderCtxBase))
  writeHtml('404.html', theme.renderNotFound(renderCtxBase))

  for (const cat of model.categories) {
    const relDir = path.join('categories', ...cat.ids)
    const catOutDir = path.join(targetOutDir, relDir)
    const compiled = compiledCategories.get(cat.id)
    writeHtml(
      path.join(relDir, 'index.html'),
      theme.renderCategory({ ...renderCtxBase, category: cat, compiled })
    )
    if (cat.dir && cat.introLayout === 'flat') {
      for (const copied of copyDirFiles(cat.dir, catOutDir, { skipExtensions: ['.md'] })) {
        expectedFiles.add(foldPath(copied))
      }
    }
    copyExtraAssets(compiled?.extraAssets, catOutDir, expectedFiles)
  }

  for (const article of model.publishedArticles) {
    const cat = model.categoriesByPath.get(article.categoryPath)
    const siblings = cat ? cat.articles : []
    const idx = siblings.findIndex((item) => item.id === article.id)
    const prev = idx > 0 ? siblings[idx - 1] : null
    const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null
    const relDir = path.join('articles', article.slug)
    const articleOutDir = path.join(targetOutDir, relDir)
    const compiled = compiledArticles.get(article.id)

    writeHtml(
      path.join(relDir, 'index.html'),
      theme.renderArticle({
        ...renderCtxBase,
        article,
        category: cat,
        prev,
        next,
        compiled
      })
    )
    for (const copied of copyDirFiles(article.dir, articleOutDir, { skipExtensions: ['.md'] })) {
      expectedFiles.add(foldPath(copied))
    }
    copyExtraAssets(compiled?.extraAssets, articleOutDir, expectedFiles)
  }

  // 复制 public 静态资源、强校验第三方运行资产（KaTeX/MiniSearch/TikZ 字体）及生成派生资产。
  for (const copied of copyDirFiles(paths.publicRoot, targetOutDir)) {
    expectedFiles.add(foldPath(copied))
  }

  const assetsDir = path.join(targetOutDir, 'assets')
  const runtimeModulesDir = resolveRuntimeNodeModules(paths, nodeModulesDir)
  copyRequiredRuntimeAssets(runtimeModulesDir, assetsDir, tikzStats.fontNames, expectedFiles)

  const writeAsset = (rel, text) => {
    const dest = path.join(assetsDir, rel)
    writeIfChanged(dest, text)
    expectedFiles.add(foldPath(dest))
  }
  writeAsset('site-settings.css', buildSiteSettingsCss(model.site))
  writeAsset('tikz-fonts.css', buildTikzFontsCss(tikzStats.fontNames))
  writeAsset('search-index.json', buildSearchIndexJson(model, compiledArticles, compiledCategories))

  const extraThemeAssets = theme.writeThemeAssets?.(assetsDir, { basePath }) ?? []
  for (const file of extraThemeAssets) {
    expectedFiles.add(foldPath(file))
  }

  if (siteUrl) {
    const sitemapFile = path.join(targetOutDir, 'sitemap.xml')
    writeIfChanged(sitemapFile, buildSitemapXml(model, siteUrl))
    expectedFiles.add(foldPath(sitemapFile))
  }

  // 清理已删除页面遗留在输出目录里的过期文件与空目录。
  pruneStaleOutputs(targetOutDir, expectedFiles)

  return {
    model,
    validation,
    tikzStats,
    cacheStats: { ...cache.stats },
    writtenHtmlCount,
    outDir: targetOutDir
  }
}

/**
 * 内部辅助：清理输出目录中已不再属于当前构建的过期文件与空目录。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function pruneStaleOutputs(rootDir, expectedFiles) {
  if (!fs.existsSync(rootDir)) {
    return
  }
  for (const file of walkFiles(rootDir)) {
    if (!expectedFiles.has(foldPath(file))) {
      fs.unlinkSync(file)
    }
  }
  const cleanEmptyDirs = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) {
        continue
      }
      const child = path.join(dir, entry.name)
      cleanEmptyDirs(child)
      if (fs.readdirSync(child).length === 0) {
        fs.rmdirSync(child)
      }
    }
  }
  cleanEmptyDirs(rootDir)
}

// ============================================================================
// 4. 本地开发与静态只读预览服务器（唯一服务器实现，供 `server`/`preview`/`visual-check` 共用）
// 保障功能：
// - 支持 `/` 与 `/Blog/` 等任意部署前缀静态服务，补全 `.mjs` 类型头与 `no-store` 防缓存；
// - `/__blog_status` 返回站点根目录供多目录隔离，/__blog_close 校验 Host 与 Origin 拦截跨站关闭；
// - 文件流与 SSE 热刷新连接均有错误保护，监听 `content/public/` 与站点配置目录（兼容临时文件替换写盘）；
// - 遇到 `.cache/.write-lock` 延后 300ms 重编；预览新分类仅在内存中临时补建绝不改 `category-tree.yml`；
// - 关闭服务时等待当前构建写完、断开浏览器 SSE 连接并回调 `onClose` 正确收口运行日志。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

/**
 * 内部辅助：校验 `/__blog_close` 请求的 `Host` 与 `Origin` 是否严格来自本机回环地址，防止外部网页误关本地预览服务。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function isTrustedLoopbackCloseRequest(req, port) {
  const hostHeader = String(req.headers.host ?? '').trim().toLowerCase()
  const allowedHosts = new Set([`127.0.0.1:${port}`, `localhost:${port}`, '127.0.0.1', 'localhost'])
  if (!allowedHosts.has(hostHeader)) {
    return false
  }
  const originHeader = String(req.headers.origin ?? '').trim()
  if (originHeader) {
    try {
      const parsed = new URL(originHeader)
      if (!['127.0.0.1', 'localhost'].includes(parsed.hostname.toLowerCase())) {
        return false
      }
    } catch {
      return false
    }
  }
  return true
}

/**
 * 启动本地开发热更新或静态只读预览服务器。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 *
 * @param {object} [options]
 * @param {ReturnType<typeof createSitePaths>} [options.paths] 站点路径集合。
 * @param {string | null} [options.outDir=null] 静态文件根目录，默认 `.cache/preview-dist`。
 * @param {number} [options.port=5173] 监听端口（仅绑定 `127.0.0.1`）。
 * @param {string} [options.basePath='/'] 静态站点路径前缀（如 `/` 或 `/Blog/`）。
 * @param {object} [options.theme] 主题渲染器对象。
 * @param {boolean} [options.watch=true] 为 `true` 时启动只读开发构建与监听；为 `false` 时严格只读直服已有目录。
 * @param {object | null} [options.logger=null] 可选运行日志记录器。
 * @param {Function | null} [options.onEvent=null] 构建、虚拟分类、错误事件回调。
 * @param {Function | null} [options.onClose=null] 服务完全关闭后的收口回调。
 * @returns {Promise<{ server: http.Server, port: number, basePath: string, close: () => Promise<void>, rebuild: (reason?: string) => Promise<void> }>}
 */
export async function startStaticPreviewServer({
  paths = createSitePaths(),
  outDir = null,
  port = 5173,
  basePath = '/',
  theme = defaultMinimalTheme(),
  watch = true,
  logger = null,
  onEvent = null,
  onClose = null
} = {}) {
  const serveDir = outDir ?? path.join(paths.cacheRoot, 'preview-dist')
  const serveBase = normalizeBasePrefix(basePath)
  const writeLockPath = path.join(paths.cacheRoot, '.write-lock')
  const compiler = watch
    ? await createCompiler({ tikzDir: path.join(paths.cacheRoot, 'tikz'), enableHighlight: true })
    : null
  const clients = new Set()
  let closing = false
  let closePromise = null
  let activeBuildPromise = null
  let boundPort = port

  const rebuild = async (reason = 'startup') => {
    if (closing) {
      return
    }
    const run = (async () => {
      const t0 = performance.now()
      const stats = await buildSite({
        paths,
        outDir: serveDir,
        basePath: serveBase,
        theme,
        compiler,
        liveReload: watch,
        strictTikz: false,
        allowVirtualCategories: true,
        logger
      })
      const ms = Math.round(performance.now() - t0)
      onEvent?.({ type: 'built', reason, ms, stats })
      if (stats.model.virtualCategories?.length) {
        onEvent?.({ type: 'virtual-categories', categories: stats.model.virtualCategories })
      }
      for (const client of [...clients]) {
        try {
          if (!client.writableEnded && !client.destroyed) {
            client.write('data: reload\n\n')
          } else {
            clients.delete(client)
          }
        } catch {
          clients.delete(client)
        }
      }
    })()
    activeBuildPromise = run
    try {
      await run
    } finally {
      if (activeBuildPromise === run) {
        activeBuildPromise = null
      }
    }
  }

  // 仅在开发监听模式下启动构建；静态预览模式（watch: false）严格只读，绝不覆写已有 dist/。
  if (watch) {
    await rebuild('startup')
  }

  const server = http.createServer((req, res) => {
    const urlPath = (req.url ?? '/').split('?')[0]
    if (urlPath === '/__blog_status' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
      res.end(JSON.stringify({ id: BLOG_SERVER_ID, siteRoot: foldPath(paths.siteRoot), basePath: serveBase }))
      return
    }
    if (urlPath === '/__blog_close' && req.method === 'POST') {
      if (!isTrustedLoopbackCloseRequest(req, boundPort)) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' })
        res.end('Forbidden')
        return
      }
      res.writeHead(202, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('closing')
      setTimeout(() => {
        void closeAll()
      }, 20)
      return
    }
    if (urlPath === '/__blog_events' && watch) {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive'
      })
      try {
        res.write(': connected\n\n')
      } catch {
        return
      }
      clients.add(res)
      const cleanupClient = () => {
        clients.delete(res)
      }
      req.on('close', cleanupClient)
      res.on('error', cleanupClient)
      res.on('close', cleanupClient)
      return
    }

    let decoded = urlPath
    try {
      decoded = decodeURIComponent(urlPath)
    } catch {
      decoded = urlPath
    }

    let relativeUrl = decoded
    if (serveBase !== '/') {
      const baseNoSlash = serveBase.slice(0, -1)
      if (decoded === '/' || decoded === baseNoSlash) {
        res.writeHead(302, { Location: serveBase })
        res.end()
        return
      }
      if (!decoded.startsWith(serveBase)) {
        const notFound = path.join(serveDir, '404.html')
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' })
        res.end(fs.existsSync(notFound) ? fs.readFileSync(notFound) : '404 Not Found')
        return
      }
      relativeUrl = decoded.slice(serveBase.length)
    }

    const cleanRel = relativeUrl.replace(/^\/+/, '')
    let filePath = path.resolve(serveDir, cleanRel)
    if (!isPathInside(serveDir, filePath)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Forbidden')
      return
    }
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html')
    } else if (!fs.existsSync(filePath) && fs.existsSync(`${filePath}.html`)) {
      filePath = `${filePath}.html`
    }

    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      const notFound = path.join(serveDir, '404.html')
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' })
      res.end(fs.existsSync(notFound) ? fs.readFileSync(notFound) : '404 Not Found')
      return
    }
    const ext = path.extname(filePath).toLowerCase()
    const headers = { 'Content-Type': MIME_TYPES[ext] ?? 'application/octet-stream' }
    if (['.html', '.css', '.js', '.mjs', '.json'].includes(ext)) {
      headers['Cache-Control'] = 'no-store'
    }
    const stream = fs.createReadStream(filePath)
    res.on('close', () => {
      if (!stream.destroyed) {
        stream.destroy()
      }
    })
    stream.on('open', () => {
      if (!res.headersSent) {
        res.writeHead(200, headers)
      }
      stream.pipe(res)
    })
    stream.on('error', (error) => {
      onEvent?.({ type: 'error', error })
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
      }
      if (!res.writableEnded) {
        res.end('Internal Server Error')
      }
    })
  })

  const watchers = []
  let rebuildTimer = null
  let rebuilding = false
  let pendingRebuild = false

  const scheduleRebuild = (filename, delayMs = 120) => {
    if (closing) {
      return
    }
    clearTimeout(rebuildTimer)
    rebuildTimer = setTimeout(async () => {
      if (closing) {
        return
      }
      // Why: 其他命令持有写锁正在事务性更新文章或分类时延后 300ms 重编，避免读到写了一半的中间状态。
      if (fs.existsSync(writeLockPath)) {
        scheduleRebuild(filename || 'write-lock-wait', 300)
        return
      }
      if (rebuilding) {
        pendingRebuild = true
        return
      }
      rebuilding = true
      try {
        await rebuild(filename || 'change')
      } catch (error) {
        onEvent?.({ type: 'error', error })
      } finally {
        rebuilding = false
        if (pendingRebuild && !closing) {
          pendingRebuild = false
          scheduleRebuild('queued', 120)
        }
      }
    }, delayMs)
  }

  const closeAll = () => {
    if (!closePromise) {
      closePromise = (async () => {
        closing = true
        clearTimeout(rebuildTimer)
        for (const w of watchers) {
          try {
            w.close()
          } catch {
            // 忽略重复关闭监听器的平台差异
          }
        }
        watchers.length = 0
        if (activeBuildPromise) {
          try {
            await activeBuildPromise
          } catch {
            // 正在进行的构建异常已在 rebuild 内上报
          }
        }
        for (const client of [...clients]) {
          try {
            client.end()
          } catch {
            // 忽略已断开的 SSE 连接
          }
        }
        clients.clear()
        await new Promise((resolve) => {
          server.close(() => resolve())
          server.closeAllConnections?.()
        })
        onClose?.()
      })()
    }
    return closePromise
  }

  await new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(port, '127.0.0.1', resolve)
  })
  const addr = server.address()
  if (addr && typeof addr === 'object' && typeof addr.port === 'number') {
    boundPort = addr.port
  }

  // Why: 必须在端口监听成功后再注册文件监听器，防止端口冲突绑定失败时泄漏 `fs.watch` 句柄导致进程挂住。
  if (watch) {
    const dirTargets = [paths.articleRoot, paths.categoryRoot, paths.publicRoot]
    for (const target of dirTargets) {
      if (!fs.existsSync(target)) {
        continue
      }
      try {
        const w = fs.watch(target, { recursive: true }, (_eventType, filename) => {
          if (filename && String(filename).endsWith('.tmp')) {
            return
          }
          scheduleRebuild(filename ? String(filename) : path.basename(target))
        })
        watchers.push(w)
      } catch (error) {
        onEvent?.({ type: 'error', error })
      }
    }

    // Why: 监听站点根目录（非递归）并按文件名过滤 `site.yml`/`category-tree.yml`，
    // 防止 Windows 上写临时文件再替换覆盖配置文件后单文件句柄失效。
    if (fs.existsSync(paths.siteRoot)) {
      try {
        const configNames = new Set([
          path.basename(paths.siteConfigPath).toLowerCase(),
          path.basename(paths.treeConfigPath).toLowerCase()
        ])
        const w = fs.watch(paths.siteRoot, { recursive: false }, (_eventType, filename) => {
          if (!filename) {
            return
          }
          const base = path.basename(String(filename)).toLowerCase()
          if (configNames.has(base)) {
            scheduleRebuild(String(filename))
          }
        })
        watchers.push(w)
      } catch (error) {
        onEvent?.({ type: 'error', error })
      }
    }
  }

  return { server, port: boundPort, basePath: serveBase, close: closeAll, rebuild }
}
