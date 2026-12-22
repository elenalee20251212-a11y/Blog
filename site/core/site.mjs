/**
 * @fileoverview 静态站点增量构建装配与本地预览服务器（依赖图第 3.5 层，仅调用第 1–3 层）。
 *
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 *
 * 本模块作为固定边界的黑盒模块对外只暴露以下 3 个接口：
 * 1. `BLOG_SERVER_ID`：本博客本地预览服务的唯一身份标识；
 * 2. `buildSite`：执行完整静态站点增量构建（`/` 与 `/Blog/` 共用同一份编译缓存、自动复制非文章嵌入附件、
 *    强制核对 KaTeX/字体/MiniSearch 运行依赖、按需支持严格或占位 TikZ 模式并支持接入运行日志）；
 * 3. `startStaticPreviewServer`：启动本地开发热更新或静态只读预览服务器（阶段 7 将继续加固）。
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
import {
  createSitePaths,
  loadSiteModel,
  validateSiteModel,
  withBasePath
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
// 1. 搜索分词、样式派生与通用文件输出辅助
// 保障功能：生成与 `basePath` 无关的 TikZ 字体样式、流式字号配置、搜索索引、站点地图以及差异写盘辅助。
// 最后修改：第 114 轮对话（2026-12-22 04:38）
// ============================================================================

/**
 * 内部辅助：切分站内搜索索引词元（英文/数字按词切分，中日韩文字按双字切分；阶段 8 将统一到共用分词模块）。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
function tokenizeSearchText(value) {
  const tokens = []
  const segments = String(value).toLowerCase().match(/[a-z0-9]+|[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]+/gu) ?? []
  for (const segment of segments) {
    if (!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(segment)) {
      tokens.push(segment)
      continue
    }
    const chars = [...segment]
    if (chars.length === 1) {
      tokens.push(segment)
    } else {
      for (let i = 0; i < chars.length - 1; i += 1) {
        tokens.push(chars.slice(i, i + 2).join(''))
      }
    }
  }
  return tokens
}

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
 * 内部辅助：生成序列化后的 MiniSearch 搜索索引 JSON（严格只收录分类与已发布文章，排除所有草稿）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function buildSearchIndexJson(model, compiledArticles, compiledCategories, basePath) {
  const index = new MiniSearch({
    fields: ['title', 'titles', 'text'],
    storeFields: ['title', 'titles'],
    tokenize: tokenizeSearchText
  })

  for (const cat of model.categories) {
    const compiled = compiledCategories.get(cat.id)
    const titles = cat.lineage.slice(0, -1).map((item) => item.title)
    index.add({
      id: withBasePath(cat.route, basePath),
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
      id: withBasePath(article.route, basePath),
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
// 最后修改：第 114 轮对话（2026-12-22 04:38）
// ============================================================================

/**
 * 构建完整静态博客站点到目标输出目录。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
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
 * @param {string | null} [options.nodeModulesDir=null] 可选覆盖运行依赖目录（用于测试或自定义安装位置）。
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
  nodeModulesDir = null,
  logger = null,
  renderTikzFn = null
} = {}) {
  const targetOutDir = outDir ?? paths.distRoot
  const model = loadSiteModel(paths)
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
  writeAsset('search-index.json', buildSearchIndexJson(model, compiledArticles, compiledCategories, basePath))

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
// 4. 本地开发与静态只读预览服务器（阶段 7 将继续加固）
// 保障功能：启动本地 HTTP 静态与热更新预览服务，本地开发模式下容忍单张 TikZ 错误占位。
// 最后修改：第 114 轮对话（2026-12-22 04:38）
// ============================================================================

/**
 * 启动本地开发热更新或静态只读预览服务器。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
export async function startStaticPreviewServer({
  paths = createSitePaths(),
  outDir = null,
  port = 5173,
  theme = defaultMinimalTheme(),
  watch = true,
  onEvent = null
} = {}) {
  const serveDir = outDir ?? path.join(paths.cacheRoot, 'preview-dist')
  const compiler = watch
    ? await createCompiler({ tikzDir: path.join(paths.cacheRoot, 'tikz'), enableHighlight: true })
    : null
  const clients = new Set()

  const rebuild = async (reason = 'startup') => {
    const t0 = performance.now()
    const stats = await buildSite({
      paths,
      outDir: serveDir,
      basePath: '/',
      theme,
      compiler,
      liveReload: watch,
      strictTikz: false
    })
    const ms = Math.round(performance.now() - t0)
    onEvent?.({ type: 'built', reason, ms, stats })
    for (const res of clients) {
      res.write(`data: reload\n\n`)
    }
  }

  // 仅在开发监听模式下启动构建；静态预览模式（watch: false）严格只读，绝不覆写已有 dist/。
  if (watch) {
    await rebuild('startup')
  }

  const server = http.createServer((req, res) => {
    const urlPath = (req.url ?? '/').split('?')[0]
    if (urlPath === '/__blog_status' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' })
      res.end(JSON.stringify({ id: BLOG_SERVER_ID }))
      return
    }
    if (urlPath === '/__blog_close' && req.method === 'POST') {
      res.writeHead(202)
      res.end()
      setTimeout(() => closeAll(), 20)
      return
    }
    if (urlPath === '/__blog_events' && watch) {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive'
      })
      res.write(': connected\n\n')
      clients.add(res)
      req.on('close', () => clients.delete(res))
      return
    }

    let decoded = urlPath
    try {
      decoded = decodeURIComponent(urlPath)
    } catch {
      decoded = urlPath
    }
    const cleanRel = decoded.replace(/^\/+/, '')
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
    if (['.html', '.css', '.js', '.json'].includes(ext)) {
      headers['Cache-Control'] = 'no-store'
    }
    res.writeHead(200, headers)
    fs.createReadStream(filePath).pipe(res)
  })

  const watchers = []
  let rebuildTimer = null
  let rebuilding = false
  let pendingRebuild = false

  const scheduleRebuild = (filename) => {
    clearTimeout(rebuildTimer)
    rebuildTimer = setTimeout(async () => {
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
        if (pendingRebuild) {
          pendingRebuild = false
          scheduleRebuild('queued')
        }
      }
    }, 120)
  }

  if (watch) {
    const watchTargets = [paths.articleRoot, paths.categoryRoot, paths.siteConfigPath, paths.treeConfigPath]
    for (const target of watchTargets) {
      if (!fs.existsSync(target)) continue
      try {
        const isDir = fs.statSync(target).isDirectory()
        const w = fs.watch(target, { recursive: isDir }, (_eventType, filename) => {
          if (filename && String(filename).endsWith('.tmp')) return
          scheduleRebuild(filename ? String(filename) : path.basename(target))
        })
        watchers.push(w)
      } catch (error) {
        onEvent?.({ type: 'error', error })
      }
    }
  }

  const closeAll = () => {
    clearTimeout(rebuildTimer)
    for (const w of watchers) w.close()
    for (const client of clients) client.end()
    clients.clear()
    server.close()
  }

  await new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(port, '127.0.0.1', resolve)
  })

  return { server, port, close: closeAll, rebuild }
}
