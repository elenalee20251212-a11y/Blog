/**
 * @fileoverview 站点路径约定、名称与网址编码规则、配置/分类树/文章数据模型加载及三级内容校验。
 *
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 *
 * 本模块位于依赖图第 2 层（仅依赖第 1 层 `fs-safe.mjs`、`markdown-scan.mjs` 与第三方 YAML/Frontmatter 解析库），
 * 作为固定边界的黑盒模块向上层提供以下 4 组对外接口：
 * 1. 站点路径集合与第 1 层跨平台路径工具透传：`createSitePaths`（透传 `posixPath`、`foldKey`、`foldPath`、`isPathInside`、`walkFiles`）；
 * 2. 名称与分组目录校验：`validateArticleName`、`validateCategoryId`、`normalizeGroupPath`；
 * 3. 统一网址编码、解析与前缀处理：`articleRoute`、`categoryRoute`、`parseArticleRoute`、`parseCategoryRoute`、`withBasePath`（透传 `stripBasePath`）；
 * 4. 公开范围判定、模型加载与三级错误校验：`isPublished`、`flattenCategoryTree`、`loadSiteModel`、`validateSiteConfig`、`validateSiteModel`。
 *
 * 本模块保障的全部核心功能：
 * - 统一以“文章文件夹含精确同名小写 `.md` 文件”识别文章，拦截根目录散落 `.md`/`.MD` 与目录/主文件名大小写不符；
 * - YAML 与 frontmatter 语法错误必带准确相对文件名；分类树（含循环引用检测）与站点配置一次汇总返回全部错误；
 * - 跨 Windows 与 Linux 完全一致的逐级磁盘真实文件名大小写核对（不依赖 `fs.existsSync` 短路，同时校验必须为普通文件且不越出 `content/`）；
 * - 严格执行三级错误分级：一级阻断（配置/YAML/重名/非法标识/已发布缺必填或排序冲突/本地资源大小写不符）、
 *   二级单篇警告（已发布文章或分类缺失本地资源、正文相对链接越出 `content/`、空三级系列）、
 *   三级草稿隔离（未写完草稿只出 `[草稿]` 警告，绝不阻断公开构建）；
 * - 公开范围统一经由 `isPublished(article)` 判定；草稿不参与同系列 `order` 查重；全流程严格只读，零磁盘写入（`loadSiteModel` 的 `allowVirtualCategories` 仅在内存中为本地预览补建临时分类，绝不写盘）。
 *
 * 隐藏在模块内部的实现细节（调用方不得直接依赖）：
 * - `fs.readdirSync` 目录项缓存与逐段大小写及普通文件核对算法；
 * - `gray-matter` / `yaml` 解析异常包装、`tags` 清洗去重、`order` 空值/非数字类型拦截；
 * - 分类简介先剥代码块与公式、再清 HTML 注释并复用 `replaceMarkdownLinks` 提取纯文本摘要的实现；
 * - 文章排序比较器与递归检查嵌套图片链接的本地资源核对逻辑。
 */
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import YAML from 'yaml'
import {
  decodeLocalPath,
  foldKey,
  foldPath,
  isPathInside,
  posixPath,
  splitRouteSegments,
  stripBasePath,
  walkFiles
} from './fs-safe.mjs'
import { collectAllMarkdownLinks, replaceMarkdownLinks, stripCodeAndMath } from './markdown-scan.mjs'

export {
  foldKey,
  foldPath,
  isPathInside,
  posixPath,
  stripBasePath,
  walkFiles
}

// ============================================================================
// 1. 模块内部常量、YAML 安全解析与跨平台大小写核对工具
// 保障功能：YAML 报错带准确文件名、跨 Windows/Linux 一致的磁盘真实文件名大小写与文件类型核对，
// 复用第 1 层 `fs-safe.mjs` 的唯一路径工具提供站点路径集合。
// 最后修改：第 112 轮对话（2026-12-21 07:25）
// ============================================================================

const DEFAULT_SITE_ROOT = path.resolve(import.meta.dirname, '..')
const WINDOWS_RESERVED_NAME_RE = /^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i
const FORBIDDEN_NAME_CHARS_RE = /[<>:"/\\|?*\[\]\x00-\x1F]/
const MARKDOWN_EXT_CI_RE = /\.md$/i
const EXTERNAL_OR_ROOT_SCHEME_RE = /^(?:[a-z][a-z0-9+.-]*:|#|\/)/i

/**
 * 内部辅助：统一将路径转为相对站点根目录的正斜杠字符串，供报错展示使用。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function displayRelativePath(siteRoot, filePath) {
  return posixPath(path.relative(siteRoot, filePath)) || path.basename(filePath)
}

/**
 * 内部辅助：解析独立 YAML 文件，出错时必定带上准确文件路径。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function parseYamlFile(filePath, siteRoot) {
  const raw = fs.readFileSync(filePath, 'utf8')
  try {
    return YAML.parse(raw) ?? {}
  } catch (error) {
    throw new Error(`解析 YAML 失败（${displayRelativePath(siteRoot, filePath)}）：${error?.message || String(error)}`)
  }
}

/**
 * 内部辅助：解析 Markdown 文件开头的 YAML frontmatter，出错时必定带上准确文件路径。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function parseMarkdownFrontmatter(raw, filePath, siteRoot) {
  try {
    return matter(raw)
  } catch (error) {
    throw new Error(`解析文章/分类开头的 YAML 属性失败（${displayRelativePath(siteRoot, filePath)}）：${error?.message || String(error)}`)
  }
}

/**
 * 内部辅助：读取并缓存单个目录在磁盘上的真实目录项名称（区分大小写），供跨平台大小写核对复用。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function readDirExactEntries(dirPath, dirCache) {
  const key = path.resolve(dirPath)
  if (dirCache.has(key)) return dirCache.get(key)
  let map = null
  try {
    const names = fs.readdirSync(key)
    const exact = new Set(names)
    const folded = new Map()
    for (const name of names) {
      const lower = name.toLocaleLowerCase('en-US')
      if (!folded.has(lower)) folded.set(lower, name)
    }
    map = { exact, folded }
  } catch {
    map = null
  }
  dirCache.set(key, map)
  return map
}

/**
 * 内部辅助：不依赖 `fs.existsSync` 短路，直接沿 `boundaryRoot` 逐级读取磁盘真实目录项，
 * 在 Windows 与 Linux 上以完全一致的逻辑判定目标路径是否缺失、非普通文件、大小写不符或完全精确存在。
 * Why: 若先调用 `fs.existsSync`，在区分大小写的 Linux（如 GitHub Actions）上遇到 `FIG.PNG` 会直接短路返回 missing，
 * 导致大小写错误从一级阻断被降级为二级警告；直接逐级查 `readdirSync` 可在双平台产出完全相同的结果。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string} resolvedTarget 目标绝对路径（须位于 `boundaryRoot` 内部）。
 * @param {string} boundaryRoot 起始校验根目录（该目录以上部分不参与大小写核对，免疫终端 `cwd` 大小写差异）。
 * @param {Map<string, unknown>} dirCache 单次校验复用的目录项缓存。
 * @returns {{ status: 'ok', actualFullPath: string } | { status: 'missing' } | { status: 'not-file' } | { status: 'case-mismatch', actualPath: string, actualFullPath: string }}
 */
function checkLocalFileExactCase(resolvedTarget, boundaryRoot, dirCache) {
  const target = path.resolve(resolvedTarget)
  const resolvedBoundary = path.resolve(boundaryRoot)
  if (!isPathInside(resolvedBoundary, target)) {
    return { status: 'missing' }
  }

  const rel = path.relative(resolvedBoundary, target)
  if (!rel) {
    // 指向 boundaryRoot 自身（是一个目录，不是普通文件）
    return { status: 'not-file' }
  }

  const segments = rel.split(path.sep).filter(Boolean)
  let currentDir = resolvedBoundary
  const actualSegments = []
  let mismatched = false

  for (const seg of segments) {
    const entries = readDirExactEntries(currentDir, dirCache)
    if (!entries) return { status: 'missing' }
    if (entries.exact.has(seg)) {
      actualSegments.push(seg)
      currentDir = path.join(currentDir, seg)
      continue
    }
    const actual = entries.folded.get(seg.toLocaleLowerCase('en-US'))
    if (!actual) return { status: 'missing' }
    mismatched = true
    actualSegments.push(actual)
    currentDir = path.join(currentDir, actual)
  }

  let stat
  try {
    stat = fs.statSync(currentDir)
  } catch {
    return { status: 'missing' }
  }
  if (!stat.isFile()) {
    return { status: 'not-file' }
  }
  if (mismatched) {
    return { status: 'case-mismatch', actualPath: actualSegments.join('/'), actualFullPath: currentDir }
  }
  return { status: 'ok', actualFullPath: currentDir }
}

/**
 * 构建站点全部关键目录与配置文件的绝对路径集合。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string} [siteRoot] 站点根目录，默认指向本仓库 `site/`。
 * @returns {{
 *   siteRoot: string,
 *   contentRoot: string,
 *   articleRoot: string,
 *   categoryRoot: string,
 *   publicRoot: string,
 *   siteConfigPath: string,
 *   treeConfigPath: string,
 *   cacheRoot: string,
 *   distRoot: string
 * }} 站点路径集合对象。
 */
export function createSitePaths(siteRoot = DEFAULT_SITE_ROOT) {
  const resolved = path.resolve(siteRoot)
  const contentRoot = path.join(resolved, 'content')
  return {
    siteRoot: resolved,
    contentRoot,
    articleRoot: path.join(contentRoot, 'articles'),
    categoryRoot: path.join(contentRoot, 'categories'),
    publicRoot: path.join(contentRoot, 'public'),
    siteConfigPath: path.join(resolved, 'site.yml'),
    treeConfigPath: path.join(resolved, 'category-tree.yml'),
    cacheRoot: path.join(resolved, '.cache'),
    distRoot: path.join(resolved, 'dist')
  }
}

// ============================================================================
// 2. 名称校验、统一网址编码解析与公开范围判定
// 保障功能：允许文章名含大小写/中文/单空格同时拦截非法与保留名、统一文章与分类网址编解码、
// 正确剥离带/不带尾斜杠的部署子路径前缀、以及全站唯一的公开文章范围判定。
// 最后修改：第 106 轮对话（2026-12-18 02:46）
// ============================================================================

/**
 * 内部辅助：校验单个目录名或文件名片段是否跨 Windows/Linux 文件系统与站内链接安全。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function validateSegmentName(rawName, label = '名称') {
  const name = String(rawName ?? '')
  if (!name || !name.trim()) {
    return `${label}不能为空。`
  }
  if (name !== name.trim()) {
    return `${label}不能以空格开头或结尾：${name}`
  }
  if (/\s{2,}/.test(name) || /[\t\r\n]/.test(name)) {
    return `${label}只能使用单个普通空格，不能包含连续空格或制表符：${name}`
  }
  if (name === '.' || name === '..' || name.endsWith('.')) {
    return `${label}不能是 .、.. 或以句点结尾：${name}`
  }
  if (FORBIDDEN_NAME_CHARS_RE.test(name)) {
    return `${label}包含文件系统或链接不允许的字符（如 / \\ : * ? " < > | [ ]）：${name}`
  }
  if (WINDOWS_RESERVED_NAME_RE.test(name)) {
    return `${label}不能使用 Windows 保留设备名：${name}`
  }
  return null
}

/**
 * 校验文章文件夹名或自定义 `slug` 是否合法（允许大小写、中文和单个空格，禁止非法字符与 Windows 保留名）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string} name 待校验名称。
 * @returns {string | null} 非法时返回可读错误说明，合法返回 null。
 */
export function validateArticleName(name) {
  return validateSegmentName(name, '文章文件名')
}

/**
 * 校验分类标识 `id` 是否合法（除基础文件名规则外，禁止包含任何空格）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string} id 分类标识。
 * @returns {string | null} 非法时返回可读错误说明，合法返回 null。
 */
export function validateCategoryId(id) {
  const baseError = validateSegmentName(id, '分类标识')
  if (baseError) return baseError
  if (/\s/.test(id)) {
    return `分类标识不能包含空格（显示名称请写在 title 字段中）：${id}`
  }
  return null
}

/**
 * 规范化文章本地分组相对路径并校验每一级目录名。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string} rawGroup 原始分组路径（如 `'课程/第一学期'`）。
 * @returns {string} 规范化后的正斜杠相对路径（空或 `.` 返回空串）。
 * @throws {Error} 任一级目录名不合法时抛错。
 */
export function normalizeGroupPath(rawGroup) {
  const cleaned = String(rawGroup ?? '').trim().replaceAll('\\', '/').replace(/^\/+|\/+$/g, '')
  if (!cleaned || cleaned === '.') return ''
  const parts = cleaned.split('/').filter(Boolean)
  for (const part of parts) {
    const error = validateSegmentName(part, '本地分组目录名')
    if (error) throw new Error(error)
  }
  return parts.join('/')
}

/**
 * 内部辅助：对网址路径片段逐段执行百分号编码。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function encodeRouteSegments(segments) {
  return segments.map((segment) => encodeURIComponent(segment)).join('/')
}

/**
 * 生成文章的标准站内网址（不带站点路径前缀，格式 `/articles/<编码后的 slug>/`）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string | { id: string, slug?: string, frontmatter?: Record<string, unknown> }} slugOrArticle 文章对象或 slug 字符串。
 * @returns {string} 编码后的文章网址。
 */
export function articleRoute(slugOrArticle) {
  const slug = typeof slugOrArticle === 'string'
    ? slugOrArticle
    : (slugOrArticle.slug || String(slugOrArticle.frontmatter?.slug ?? '').trim() || slugOrArticle.id)
  return `/articles/${encodeURIComponent(slug)}/`
}

/**
 * 生成分类页的标准站内网址（不带站点路径前缀，格式 `/categories/<逐段编码的路径>/`）。
 * 全站所有模板与重写逻辑均应通过此函数生成分类网址。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string} categoryPath 分类路径（如 `'math/alg/s1'`）。
 * @returns {string} 编码后的分类网址。
 */
export function categoryRoute(categoryPath) {
  const segments = String(categoryPath).split('/').filter(Boolean)
  return `/categories/${encodeRouteSegments(segments)}/`
}

/**
 * 为站内标准路由拼接站点部署前缀（如 `/` 或 `/Blog/`）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string} route 站内路径。
 * @param {string} [basePath='/'] 站点子路径前缀。
 * @returns {string} 拼接后的完整路径。
 */
export function withBasePath(route, basePath = '/') {
  const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`
  const cleanedRoute = String(route).replace(/^\/+/, '')
  return `${normalizedBase}${cleanedRoute}`
}

/**
 * 从站内文章网址反解出文章 `slug`（自动去掉前缀、查询串与锚点并做 URL 解码）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string} rawUrl 网址。
 * @param {string} [basePath='/'] 站点子路径前缀。
 * @returns {string | null} 文章 slug，不匹配返回 null。
 */
export function parseArticleRoute(rawUrl, basePath = '/') {
  const clean = stripBasePath(String(rawUrl).split(/[?#]/)[0], basePath)
  const match = clean.match(/^\/articles\/([^/]+)\/?$/)
  if (!match) return null
  try {
    return decodeURIComponent(match[1])
  } catch {
    return match[1]
  }
}

/**
 * 从站内分类网址反解出分类路径（如 `'math/alg/s1'`），复用第 1 层 `splitRouteSegments` 保持逐段编解码完全一致。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 *
 * @param {string} rawUrl 网址。
 * @param {string} [basePath='/'] 站点子路径前缀。
 * @returns {string | null} 分类路径，不匹配返回 null。
 */
export function parseCategoryRoute(rawUrl, basePath = '/') {
  const clean = stripBasePath(String(rawUrl).split(/[?#]/)[0], basePath)
  const match = clean.match(/^\/categories\/(.+?)\/?$/)
  if (!match) {
    return null
  }
  return splitRouteSegments(match[1]).join('/')
}

/**
 * 全站唯一公开文章范围判定函数：所有页面、导航、搜索、站点地图和引用嵌入共用此规则。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {{ draft?: boolean }} article 文章对象。
 * @returns {boolean} 非草稿返回 true，草稿返回 false。
 */
export function isPublished(article) {
  return article.draft !== true
}

// ============================================================================
// 3. 站点配置、分类树与文章内容只读加载
// 保障功能：一次汇总站点配置与严格三级分类树的全部错误（含循环引用检测）、
// 分类介绍大小写检测与跳过代码/公式的纯文本摘要提取、文章 `tags` 清洗去重、`order` 空值/非数字拦截、
// 以及精确同名小写 `.md` 文章发现（捕获大写 `.MD` 与根目录散落文件）。
// 最后修改：第 106 轮对话（2026-12-18 02:46）
// ============================================================================

/**
 * 内部辅助：将 YAML frontmatter 解析出的 Date 或日期字符串格式化为 `YYYY-MM-DD`。
 * Why: gray-matter 把裸日期（如 `2026-12-08`）解析为 UTC 零点 Date，必须用 UTC 切片保原日期；
 * 无效 `Date` 返回空串，避免输出 `'Invalid Da'`。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function formatFrontmatterDate(value) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? '' : value.toISOString().slice(0, 10)
  }
  return value ? String(value).slice(0, 10) : ''
}

/**
 * 内部辅助：读取并归一化 `site.yml` 站点配置，YAML 语法错误必带文件名。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function readSiteConfig(paths) {
  if (!fs.existsSync(paths.siteConfigPath)) {
    throw new Error(`缺少站点配置文件：${paths.siteConfigPath}`)
  }
  const data = parseYamlFile(paths.siteConfigPath, paths.siteRoot)
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error(`站点配置文件格式错误（${displayRelativePath(paths.siteRoot, paths.siteConfigPath)}）：根节点必须是键值对象。`)
  }
  return {
    title: String(data.title ?? "Elena's Blog"),
    description: String(data.description ?? ''),
    brand: data.brand ?? {},
    typography: {
      contentSize: {
        mobile: Number(data.typography?.contentSize?.mobile ?? 15),
        desktop: Number(data.typography?.contentSize?.desktop ?? 18)
      },
      homeSize: {
        mobile: Number(data.typography?.homeSize?.mobile ?? 16),
        desktop: Number(data.typography?.homeSize?.desktop ?? 18)
      }
    },
    content: {
      defaultCategory: String(data.content?.defaultCategory ?? '').trim()
    },
    deploy: data.deploy
      ? {
          repository: String(data.deploy.repository ?? '').trim(),
          branch: String(data.deploy.branch ?? 'main').trim(),
          basePath: String(data.deploy.basePath ?? '/').trim(),
          siteUrl: String(data.deploy.siteUrl ?? '').trim()
        }
      : null
  }
}

/**
 * 校验站点配置 `site.yml`，一次收集并返回全部配置错误（含头像路径越界、缺失、指向目录或磁盘大小写不符）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {ReturnType<typeof readSiteConfig>} site 已读取的站点配置对象。
 * @param {ReturnType<typeof createSitePaths>} paths 站点路径集合。
 * @param {{ requireDeploy?: boolean }} [options] 为 true 时强制要求存在合法的 `deploy` 区块。
 * @returns {string[]} 全部错误说明列表（合法时为空数组）。
 */
export function validateSiteConfig(site, paths, { requireDeploy = false } = {}) {
  const errors = []
  const dirCache = new Map()
  const brand = site.brand ?? {}
  if (brand.image) {
    if (typeof brand.image !== 'string' || !brand.image.startsWith('/') || brand.image.includes('..')) {
      errors.push('site.yml 中的 brand.image 必须是 content/public 下以 / 开头的站内路径，且不能包含 ..。')
    } else {
      const stripped = brand.image.replace(/^\/+/, '')
      const brandFile = path.join(paths.publicRoot, stripped)
      if (!stripped) {
        errors.push(`site.yml 中的 brand.image 必须指向图片文件，不能指向根目录：${brand.image}`)
      } else if (!isPathInside(paths.publicRoot, brandFile)) {
        errors.push(`site.yml 中的 brand.image 越界超出 content/public 目录：${brand.image}`)
      } else {
        const status = checkLocalFileExactCase(brandFile, paths.publicRoot, dirCache)
        if (status.status === 'missing') {
          errors.push(`头像图片不存在：${brandFile}`)
        } else if (status.status === 'not-file') {
          errors.push(`site.yml 中的 brand.image 必须指向图片文件，不能指向目录：${brand.image}`)
        } else if (status.status === 'case-mismatch') {
          errors.push(`site.yml 中的 brand.image 大小写与磁盘真实文件名不一致（Linux 线上会 404）：写了 ${brand.image}，磁盘实际为 /${status.actualPath}`)
        }
      }
    }
    if (!String(brand.imageAlt ?? '').trim()) errors.push('配置 brand.image 时必须填写 imageAlt。')
  }
  if (brand.imageFit && !['contain', 'cover'].includes(brand.imageFit)) {
    errors.push('brand.imageFit 只能是 contain 或 cover。')
  }
  for (const key of ['contentSize', 'homeSize']) {
    const size = site.typography?.[key] ?? {}
    for (const device of ['mobile', 'desktop']) {
      if (!Number.isFinite(size[device]) || size[device] < 13 || size[device] > 22) {
        errors.push(`site.yml 中的 typography.${key}.${device} 必须是 13 到 22 之间的数字。`)
      }
    }
    if (size.mobile > size.desktop) {
      errors.push(`site.yml 中的 typography.${key}.mobile 不能大于 desktop。`)
    }
  }
  if (site.deploy) {
    const { repository, branch, basePath, siteUrl } = site.deploy
    if (!/^https:\/\/github\.com\/[^/]+\/[^/]+(?:\.git)?$/i.test(repository)) {
      errors.push('site.yml 中的 deploy.repository 不是完整的 GitHub 仓库地址。')
    }
    if (!/^[A-Za-z0-9._/-]+$/.test(branch)) {
      errors.push('site.yml 中的 deploy.branch 不是有效的 Git 分支名称。')
    }
    if (!basePath.startsWith('/') || !basePath.endsWith('/')) {
      errors.push('site.yml 中的 deploy.basePath 必须以 / 开头并以 / 结尾。')
    }
    if (!siteUrl) {
      errors.push('site.yml 缺少 deploy.siteUrl。')
    } else {
      try {
        new URL(siteUrl)
      } catch {
        errors.push('site.yml 中的 deploy.siteUrl 不是完整网址。')
      }
    }
  } else if (requireDeploy) {
    errors.push('site.yml 缺少 deploy 配置区块。')
  }
  return errors
}

/**
 * 校验并展平严格三级的分类树；发现多处错误时一次汇总全部问题并抛错（附带文件名）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {unknown} tree `category-tree.yml` 中的 `tree` 数组。
 * @param {{ sourceFile?: string }} [options] 报错展示的配置文件名。
 * @returns {{ nodes: object[], roots: object[], byId: Map<string, object>, byPath: Map<string, object> }} 展平后的分类树及索引。
 * @throws {Error} 分类树为空、非三级、含非法/重复标识或循环引用时抛错。
 */
export function flattenCategoryTree(tree, { sourceFile = 'category-tree.yml' } = {}) {
  if (!Array.isArray(tree) || tree.length === 0) {
    throw new Error(`${sourceFile} 中的 tree 必须是非空列表。`)
  }
  const nodes = []
  const byId = new Map()
  const byPath = new Map()
  const foldedIds = new Map()
  const errors = []
  const activeAncestors = new Set()

  const visit = (items, parent = null, depth = 1) => {
    if (!Array.isArray(items) || items.length === 0) {
      errors.push(`${parent?.path || '分类树'} 缺少第 ${depth} 级分类。`)
      return
    }
    if (depth > 3) {
      errors.push(`${parent?.path || '分类树'} 超过三级限制，分类树只能包含三级。`)
      return
    }

    items.forEach((raw, index) => {
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        errors.push(`${parent?.path || '根节点'} 下第 ${index + 1} 项不是有效的分类对象，必须包含 id 和 title。`)
        return
      }
      if (activeAncestors.has(raw)) {
        errors.push(`${parent?.path || '分类树'} 中存在循环引用节点。`)
        return
      }
      activeAncestors.add(raw)
      try {
        // Why: 先校验原始字符串（不先 trim），确保 `id: " math "` 的首尾空格错误能被 validateCategoryId 准确捕获。
        const rawId = raw.id === undefined || raw.id === null ? '' : String(raw.id)
        const idError = validateCategoryId(rawId)
        if (idError) errors.push(idError)
        const id = rawId.trim()
        const title = String(raw.title ?? '').trim()
        if (!title) errors.push(`分类 ${id || `第 ${index + 1} 项`} 缺少显示名称 title。`)

        const categoryPath = parent ? `${parent.path}/${id}` : id
        if (id) {
          const foldedId = foldKey(id)
          if (foldedIds.has(foldedId)) {
            errors.push(`分类标识必须全局唯一（不区分大小写）：${foldedIds.get(foldedId)} 与 ${categoryPath}`)
          } else {
            foldedIds.set(foldedId, categoryPath)
          }
        }

        const children = raw.children ?? []
        if (depth < 3 && (!Array.isArray(children) || children.length === 0)) {
          errors.push(`第 ${depth} 级分类必须包含下级分类：${categoryPath}`)
        }
        if (depth === 3 && Array.isArray(children) && children.length > 0) {
          errors.push(`第三级分类不能再包含下级分类：${categoryPath}`)
        }

        const node = {
          id,
          title,
          depth,
          order: index + 1,
          path: categoryPath,
          parentPath: parent?.path ?? '',
          ids: parent ? [...parent.ids, id] : [id],
          lineage: parent ? [...parent.lineage, { id, title, path: categoryPath }] : [{ id, title, path: categoryPath }],
          route: categoryRoute(categoryPath),
          children: []
        }
        nodes.push(node)
        if (id) byId.set(id, node)
        byPath.set(categoryPath, node)
        if (parent) parent.children.push(node)
        if (depth < 3 && Array.isArray(children) && children.length > 0) {
          visit(children, node, depth + 1)
        }
      } finally {
        activeAncestors.delete(raw)
      }
    })
  }

  visit(tree)
  if (errors.length > 0) {
    throw new Error(`${sourceFile} 分类树结构有误（共 ${errors.length} 项）：\n${errors.map((e) => `- ${e}`).join('\n')}`)
  }
  const roots = nodes.filter((node) => node.depth === 1)
  return { nodes, roots, byId, byPath }
}

/**
 * 内部辅助：跨平台定位分类介绍文件并核对目录名与文件名的磁盘精确大小写（在 Linux 与 Windows 下行为完全一致）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function locateCategoryIntroFile(paths, node, dirCache) {
  const flatFile = path.join(paths.categoryRoot, node.id, `${node.id}.md`)
  const check = checkLocalFileExactCase(flatFile, paths.categoryRoot, dirCache)
  if (check.status === 'ok') {
    return { file: check.actualFullPath, dir: path.dirname(check.actualFullPath), layout: 'flat', caseMismatch: null }
  }
  if (check.status === 'case-mismatch') {
    return {
      file: check.actualFullPath,
      dir: path.dirname(check.actualFullPath),
      layout: 'flat',
      caseMismatch: check.actualPath
    }
  }
  return { file: null, dir: null, layout: 'none', caseMismatch: null }
}

/**
 * 内部辅助：从分类介绍正文提取首页卡片纯文本摘要——先剥代码块与数学公式，再删 HTML 注释，
 * 并复用 `replaceMarkdownLinks` 去除链接语法（彻底消除旧版脆弱正则）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function extractPlainSummary(markdown) {
  const strippedCodeMath = stripCodeAndMath(String(markdown ?? ''), { stripInlineMath: true, keepInlineCode: false })
  const cleaned = strippedCodeMath.replace(/<!--[\s\S]*?-->/g, '').trim()
  const paragraph = cleaned.split(/\r?\n\s*\r?\n/).find((block) => {
    const text = block.trim()
    return text && !text.startsWith('#') && !text.startsWith('<')
  }) ?? ''
  const unwrappedLinks = replaceMarkdownLinks(paragraph, (link) => link.label)
  return unwrappedLinks
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * 内部辅助：读取并解析分类介绍 Markdown 文件。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function readCategoryIntroBody(file, siteRoot) {
  if (!file) return { frontmatter: {}, body: '', summary: '' }
  const raw = fs.readFileSync(file, 'utf8')
  const parsed = parseMarkdownFrontmatter(raw, file, siteRoot)
  const body = parsed.content.replace(/^\s*#\s+[^\r\n]+\r?\n?/, '').trim()
  const summary = String(parsed.data?.summary ?? extractPlainSummary(body))
  return { frontmatter: parsed.data ?? {}, body, summary }
}

/**
 * 内部辅助：清洗文章 frontmatter 中的 `tags` 字段（去首尾空格、丢空串、按首次出现顺序去重）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function normalizeTags(rawTags) {
  const list = Array.isArray(rawTags)
    ? rawTags
    : (rawTags !== undefined && rawTags !== null ? [rawTags] : [])
  const seen = new Set()
  const result = []
  for (const item of list) {
    const cleaned = String(item ?? '').trim()
    if (!cleaned || seen.has(cleaned)) continue
    seen.add(cleaned)
    result.push(cleaned)
  }
  return result
}

/**
 * 内部辅助：解析文章 frontmatter 中的 `order` 字段；仅接受数字或数字字符串，空值保持 null，
 * 数组（如 `[1]`）、布尔值或对象一律判为非法 NaN。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function parseArticleOrder(rawOrder) {
  if (rawOrder === undefined || rawOrder === null) return null
  if (typeof rawOrder === 'number') return rawOrder
  if (typeof rawOrder === 'string') {
    const trimmed = rawOrder.trim()
    return trimmed === '' ? null : Number(trimmed)
  }
  return Number.NaN
}

/**
 * 内部辅助：解析单篇文章文件夹的主 Markdown 文件为标准文章对象。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function parseArticleBundle(paths, dir, file) {
  const id = path.basename(dir)
  const raw = fs.readFileSync(file, 'utf8')
  const parsed = parseMarkdownFrontmatter(raw, file, paths.siteRoot)
  const frontmatter = { ...(parsed.data ?? {}) }
  if (frontmatter.date instanceof Date) frontmatter.date = formatFrontmatterDate(frontmatter.date)
  const groupRel = posixPath(path.relative(paths.articleRoot, path.dirname(dir)))
  const slug = String(frontmatter.slug ?? '').trim() || id
  const draft = frontmatter.draft === true

  const article = {
    id,
    slug,
    route: articleRoute(slug),
    title: String(frontmatter.title ?? id),
    date: formatFrontmatterDate(frontmatter.date),
    order: parseArticleOrder(frontmatter.order),
    tags: normalizeTags(frontmatter.tags),
    categoryPath: String(frontmatter.category ?? '').trim(),
    categoryNote: String(frontmatter.categoryNote ?? ''),
    draft,
    group: groupRel === '.' ? '' : groupRel,
    dir,
    file,
    relativeFile: posixPath(path.relative(paths.siteRoot, file)),
    frontmatter,
    raw,
    body: parsed.content
  }
  article.published = isPublished(article)
  return article
}

/**
 * 内部辅助：递归扫描 `content/articles/`，识别全部文章文件夹、缺少精确同名 `.md` 的目录以及根目录散落 `.md`/`.MD`。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function discoverArticles(paths) {
  const articles = []
  const malformedDirs = []
  if (!fs.existsSync(paths.articleRoot)) return { articles, malformedDirs }

  const rootEntries = fs.readdirSync(paths.articleRoot, { withFileTypes: true })
  const rootStrayMd = rootEntries.filter((entry) => entry.isFile() && MARKDOWN_EXT_CI_RE.test(entry.name))
  if (rootStrayMd.length > 0) {
    malformedDirs.push({
      directory: paths.articleRoot,
      relative: '.',
      isRootStray: true,
      markdownFiles: rootStrayMd.map((entry) => entry.name)
    })
  }

  const visit = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      const fullDir = path.join(directory, entry.name)
      const children = fs.readdirSync(fullDir, { withFileTypes: true })
      const expectedMainName = `${entry.name}.md`
      // Why: 直接在 readdirSync 返回的真实目录项中做精确大小写匹配（要求小写 .md 扩展名），
      // 在 Windows 与 Linux 上统一拦住 Foo/foo.md 与 Foo/Foo.MD。
      const exactMain = children.find((child) => child.isFile() && child.name === expectedMainName)
      if (exactMain) {
        articles.push(parseArticleBundle(paths, fullDir, path.join(fullDir, exactMain.name)))
        continue
      }
      const mdFiles = children.filter((child) => child.isFile() && MARKDOWN_EXT_CI_RE.test(child.name))
      if (mdFiles.length > 0) {
        malformedDirs.push({
          directory: fullDir,
          relative: posixPath(path.relative(paths.articleRoot, fullDir)),
          expectedMainName,
          isRootStray: false,
          markdownFiles: mdFiles.map((child) => child.name)
        })
      }
      if (children.some((child) => child.isDirectory())) {
        visit(fullDir)
      }
    }
  }

  visit(paths.articleRoot)
  articles.sort((a, b) => a.file.localeCompare(b.file))
  return { articles, malformedDirs }
}

/**
 * 内部辅助：同一分类下的文章排序规则（先按 order 升序，其次按日期升序，最后按中文标题排序）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function compareArticlesInCategory(a, b) {
  const aOrder = Number.isFinite(a.order) ? a.order : Number.MAX_SAFE_INTEGER
  const bOrder = Number.isFinite(b.order) ? b.order : Number.MAX_SAFE_INTEGER
  return aOrder - bOrder || a.date.localeCompare(b.date) || a.title.localeCompare(b.title, 'zh-CN')
}

/**
 * 内部辅助：全站最新文章列表排序规则（按日期降序，同日沿用分类内排序）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function compareArticlesByDateDesc(a, b) {
  return b.date.localeCompare(a.date) || compareArticlesInCategory(a, b)
}

/**
 * 内部辅助：在严格只读本地预览模式下，仅在内存中为已发布文章使用但尚未写入 `category-tree.yml` 的合法三级分类补建临时节点（绝不写盘）。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function buildInMemoryPreviewTree(rawTree, articles) {
  const cloned = Array.isArray(rawTree) ? structuredClone(rawTree) : []
  const usedFoldedIds = new Map()
  const collectIds = (items, prefix = '') => {
    if (!Array.isArray(items)) {
      return
    }
    for (const item of items) {
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        continue
      }
      const id = String(item.id ?? '').trim()
      if (!id) {
        continue
      }
      const curPath = prefix ? `${prefix}/${id}` : id
      usedFoldedIds.set(foldKey(id), curPath)
      if (Array.isArray(item.children)) {
        collectIds(item.children, curPath)
      }
    }
  }
  collectIds(cloned)

  const virtualCategories = []
  const seenVirtual = new Set()
  for (const article of articles) {
    if (!article.published || !article.categoryPath) {
      continue
    }
    const parts = article.categoryPath.split('/').filter(Boolean)
    if (parts.length !== 3 || parts.some((seg) => Boolean(validateCategoryId(seg)))) {
      continue
    }
    if (new Set(parts.map((seg) => foldKey(seg))).size !== 3) {
      continue
    }
    const [p1, p2, p3] = parts
    const pathsToCheck = [
      { id: p1, full: p1 },
      { id: p2, full: `${p1}/${p2}` },
      { id: p3, full: `${p1}/${p2}/${p3}` }
    ]
    let hasConflict = false
    for (const item of pathsToCheck) {
      const existingPath = usedFoldedIds.get(foldKey(item.id))
      if (existingPath && existingPath !== item.full) {
        hasConflict = true
        break
      }
    }
    if (hasConflict) {
      continue
    }

    let createdAny = false
    let n1 = cloned.find((item) => item && item.id === p1)
    if (!n1) {
      n1 = { id: p1, title: p1, children: [] }
      cloned.push(n1)
      usedFoldedIds.set(foldKey(p1), p1)
      createdAny = true
    }
    if (!Array.isArray(n1.children)) {
      n1.children = []
    }

    let n2 = n1.children.find((item) => item && item.id === p2)
    if (!n2) {
      n2 = { id: p2, title: p2, children: [] }
      n1.children.push(n2)
      usedFoldedIds.set(foldKey(p2), `${p1}/${p2}`)
      createdAny = true
    }
    if (!Array.isArray(n2.children)) {
      n2.children = []
    }

    let n3 = n2.children.find((item) => item && item.id === p3)
    if (!n3) {
      n3 = { id: p3, title: p3 }
      n2.children.push(n3)
      usedFoldedIds.set(foldKey(p3), `${p1}/${p2}/${p3}`)
      createdAny = true
    }
    if (createdAny && !seenVirtual.has(article.categoryPath)) {
      seenVirtual.add(article.categoryPath)
      virtualCategories.push(article.categoryPath)
    }
  }
  return { tree: cloned, virtualCategories }
}

/**
 * 加载完整的只读站点数据模型（站点配置、三级分类树、分类介绍、全部文章及已发布/草稿索引）。
 * 任何 YAML 或 frontmatter 语法错误均会附带准确文件路径抛出；当 `allowVirtualCategories: true` 时（仅本地只读预览使用），
 * 若已发布文章使用了尚未写入 `category-tree.yml` 的合法三级分类，仅在内存中补建临时分类供预览，绝不写磁盘。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 *
 * @param {ReturnType<typeof createSitePaths>} [paths] 站点路径集合。
 * @param {{ allowVirtualCategories?: boolean }} [options] 加载选项。
 * @returns {object} 完整的只读站点数据模型。
 * @throws {Error} 缺少配置文件、YAML/frontmatter 语法错误或分类树结构非法时抛错。
 */
export function loadSiteModel(paths = createSitePaths(), { allowVirtualCategories = false } = {}) {
  const site = readSiteConfig(paths)
  const treeRel = displayRelativePath(paths.siteRoot, paths.treeConfigPath)
  const treeRaw = fs.existsSync(paths.treeConfigPath)
    ? parseYamlFile(paths.treeConfigPath, paths.siteRoot)
    : { tree: [], changes: [] }
  const { articles, malformedDirs } = discoverArticles(paths)
  const previewTree = allowVirtualCategories
    ? buildInMemoryPreviewTree(treeRaw.tree, articles)
    : { tree: treeRaw.tree, virtualCategories: [] }
  const taxonomy = flattenCategoryTree(previewTree.tree, { sourceFile: treeRel })
  const dirCache = new Map()

  for (const node of taxonomy.nodes) {
    const intro = locateCategoryIntroFile(paths, node, dirCache)
    const parsedIntro = readCategoryIntroBody(intro.file, paths.siteRoot)
    node.file = intro.file
    node.dir = intro.dir
    node.introLayout = intro.layout
    node.introCaseMismatch = intro.caseMismatch
    node.body = parsedIntro.body
    node.summary = parsedIntro.summary
    node.articles = []
  }

  const articlesById = new Map()
  const articlesBySlug = new Map()
  const articlesByFile = new Map()

  for (const article of articles) {
    if (!articlesById.has(article.id)) {
      articlesById.set(article.id, article)
    }
    if (!articlesBySlug.has(article.slug)) {
      articlesBySlug.set(article.slug, article)
    }
    articlesByFile.set(foldPath(article.file), article)
    if (article.published) {
      const cat = taxonomy.byPath.get(article.categoryPath)
      if (cat) {
        cat.articles.push(article)
      }
    }
  }

  for (const node of taxonomy.nodes) {
    node.articles.sort(compareArticlesInCategory)
  }

  const computeTotalCount = (node) => {
    if (node.depth === 3) {
      node.totalArticleCount = node.articles.length
    } else {
      node.totalArticleCount = node.children.reduce((sum, child) => sum + computeTotalCount(child), 0)
    }
    return node.totalArticleCount
  }
  for (const root of taxonomy.roots) {
    computeTotalCount(root)
  }

  const publishedArticles = articles.filter(isPublished).sort(compareArticlesByDateDesc)
  const draftArticles = articles.filter((article) => !isPublished(article))
  const categoriesByFile = new Map(
    taxonomy.nodes.filter((node) => node.file).map((node) => [foldPath(node.file), node])
  )

  return {
    paths,
    site,
    treeChanges: Array.isArray(treeRaw.changes) ? treeRaw.changes : [],
    virtualCategories: previewTree.virtualCategories,
    categories: taxonomy.nodes,
    categoryRoots: taxonomy.roots,
    categoriesById: taxonomy.byId,
    categoriesByPath: taxonomy.byPath,
    categoriesByFile,
    articles,
    publishedArticles,
    draftArticles,
    articlesById,
    articlesBySlug,
    articlesByFile,
    malformedDirs
  }
}

// ============================================================================
// 4. 三级错误分级校验
// 保障功能：按轻重分三级拦截配置/命名/重名/本地资源大小写不一致阻断错误、报告单篇缺失或越出 content/ 的相对链接警告，
// 并彻底隔离未写完的草稿使其绝不阻断公开构建；复用第 1 层 `collectAllMarkdownLinks` 递归检查嵌套图片与反斜杠转义路径。
// 最后修改：第 112 轮对话（2026-12-21 07:45）
// ============================================================================

/**
 * 内部辅助：检查 Markdown 正文中所有相对本地资源链接的存在性、越界情况与磁盘真实大小写。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 *
 * @returns {{ missing: string[], outside: string[], caseMismatches: Array<{ target: string, actualPath: string }> }}
 */
function inspectLocalLinks(markdown, sourceFile, contentRoot, dirCache) {
  const missing = []
  const outside = []
  const caseMismatches = []
  const links = collectAllMarkdownLinks(markdown)

  for (const link of links) {
    const rawTarget = link.target.split(/[?#]/)[0].trim()
    if (!rawTarget || EXTERNAL_OR_ROOT_SCHEME_RE.test(rawTarget)) continue
    const decoded = decodeLocalPath(rawTarget)
    const resolved = path.resolve(path.dirname(sourceFile), decoded)
    if (!isPathInside(contentRoot, resolved)) {
      outside.push(rawTarget)
      continue
    }
    const status = checkLocalFileExactCase(resolved, contentRoot, dirCache)
    if (status.status === 'missing' || status.status === 'not-file') {
      missing.push(rawTarget)
    } else if (status.status === 'case-mismatch') {
      caseMismatches.push({ target: rawTarget, actualPath: status.actualPath })
    }
  }
  return { missing, outside, caseMismatches }
}

/**
 * 对已加载的站点模型执行三级错误分级校验（严格只读，不写磁盘）：
 *
 * - 一级错误（返回在 `errors` 中，阻断构建与上线）：
 *   站点配置错误、默认分类缺失或非三级、畸形文章目录或根目录散落 `.md`/`.MD`、文章 `id`/`slug` 非法或重名（忽略大小写）、
 *   `draft` 字段非布尔值、已发布文章缺 `title`/`category`/排序非法或同系列排序重复、
 *   以及已发布文章或分类介绍中存在但磁盘大小写不符的本地资源链接（Linux 线上会 404）；
 * - 二级提醒（返回在 `warnings` 中，不阻断其余文章构建）：
 *   已发布文章或分类介绍中指向不存在本地资源或越出 `content/` 的相对链接、无已发布文章的非默认三级系列；
 * - 三级草稿容错（返回在 `warnings` 中并带 `[草稿]` 前缀，绝不阻断公开构建）：
 *   草稿文章缺 `title`、缺或无效 `category`、非法 `order`、本地链接缺失/越界或大小写不符；草稿不参与已发布文章的 `order` 查重。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {ReturnType<typeof loadSiteModel>} model 已加载的站点模型。
 * @returns {{ errors: string[], warnings: string[] }}
 */
export function validateSiteModel(model) {
  const errors = validateSiteConfig(model.site, model.paths, { requireDeploy: false })
  const warnings = []
  const dirCache = new Map()

  const defaultCatPath = model.site.content.defaultCategory
  if (!defaultCatPath) {
    errors.push('site.yml 缺少 content.defaultCategory。')
  } else {
    const defaultCat = model.categoriesByPath.get(defaultCatPath)
    if (!defaultCat) errors.push(`content.defaultCategory 指向不存在的分类：${defaultCatPath}`)
    else if (defaultCat.depth !== 3) errors.push(`content.defaultCategory 必须指向第三级分类：${defaultCatPath}`)
  }

  for (const malformed of model.malformedDirs) {
    if (malformed.isRootStray) {
      errors.push(`content/articles/ 根目录不能直接存放散落的 Markdown 文件：${malformed.markdownFiles.join('、')}（每篇文章必须放在同名子文件夹内）`)
    } else {
      errors.push(
        `文章目录缺少精确同名的 Markdown 文件（区分大小写）：${malformed.relative}`
        + `（期望 ${malformed.expectedMainName}，现有 ${malformed.markdownFiles.join('、')}）`
      )
    }
  }

  const seenIds = new Map()
  const seenSlugs = new Map()
  const ordersByCategory = new Map()

  for (const article of model.articles) {
    const nameError = validateArticleName(article.id)
    if (nameError) errors.push(nameError)

    if (article.slug !== article.id) {
      const slugError = validateArticleName(article.slug)
      if (slugError) errors.push(`文章 ${article.id} 的 slug 无效：${slugError}`)
    }

    const foldedId = foldKey(article.id)
    if (seenIds.has(foldedId)) {
      errors.push(`文章文件名不能重复或仅大小写不同：${seenIds.get(foldedId)} 与 ${article.relativeFile}`)
    } else {
      seenIds.set(foldedId, article.relativeFile)
    }

    const foldedSlug = foldKey(article.slug)
    if (seenSlugs.has(foldedSlug)) {
      errors.push(`文章网址路径不能重复或仅大小写不同：${seenSlugs.get(foldedSlug)} 与 ${article.relativeFile}`)
    } else {
      seenSlugs.set(foldedSlug, article.relativeFile)
    }

    if (article.frontmatter.draft !== undefined && typeof article.frontmatter.draft !== 'boolean') {
      errors.push(`文章 ${article.id} 的 draft 必须是布尔值 true 或 false。`)
    }

    const isDraft = !article.published
    const reportByTier = (msg) => {
      if (isDraft) warnings.push(`[草稿] ${msg}`)
      else errors.push(msg)
    }

    if (!String(article.frontmatter.title ?? '').trim()) {
      reportByTier(`文章 ${article.id} 缺少 title。`)
    }
    if (!article.categoryPath) {
      reportByTier(`文章 ${article.id} 缺少 category。`)
    } else {
      const cat = model.categoriesByPath.get(article.categoryPath)
      if (!cat) reportByTier(`文章 ${article.id} 指向不存在的分类：${article.categoryPath}`)
      else if (cat.depth !== 3) reportByTier(`文章 ${article.id} 必须归入第三级分类：${article.categoryPath}`)
    }

    if (article.order !== null) {
      if (!Number.isInteger(article.order) || article.order < 1) {
        reportByTier(`文章 ${article.id} 的 order 必须是正整数。`)
      } else if (!isDraft && article.categoryPath) {
        // Why: 草稿不出现在公开分类列表中，不与已发布文章争抢同系列 order 编号。
        const used = ordersByCategory.get(article.categoryPath) ?? new Map()
        if (used.has(article.order)) {
          errors.push(`同一系列的文章 order 重复：${used.get(article.order)} 与 ${article.id}`)
        } else {
          used.set(article.order, article.id)
        }
        ordersByCategory.set(article.categoryPath, used)
      }
    }

    const linkAudit = inspectLocalLinks(article.body, article.file, model.paths.contentRoot, dirCache)
    for (const mismatch of linkAudit.caseMismatches) {
      reportByTier(
        `文章 ${article.id} 引用的本地资源大小写与磁盘真实文件名不一致（Linux 线上会 404）：`
        + `写了 ${mismatch.target}，磁盘实际为 ${mismatch.actualPath}`
      )
    }
    for (const outTarget of linkAudit.outside) {
      const msg = `文章 ${article.id} 引用了超出站点 content/ 目录的本地路径（线上无法访问）：${outTarget}`
      warnings.push(isDraft ? `[草稿] ${msg}` : msg)
    }
    for (const missingTarget of linkAudit.missing) {
      const msg = `文章 ${article.id} 引用了不存在的本地资源：${missingTarget}`
      warnings.push(isDraft ? `[草稿] ${msg}` : msg)
    }
  }

  for (const node of model.categories) {
    if (node.introCaseMismatch) {
      errors.push(
        `分类 ${node.path} 的介绍文件目录或文件名大小写与分类标识不一致（Linux 线上会找不到）：`
        + `期望 ${node.id}/${node.id}.md，磁盘实际为 ${node.introCaseMismatch}`
      )
    }
    if (node.file && node.body) {
      const linkAudit = inspectLocalLinks(node.body, node.file, model.paths.contentRoot, dirCache)
      for (const mismatch of linkAudit.caseMismatches) {
        errors.push(
          `分类 ${node.path} 引用的本地资源大小写与磁盘真实文件名不一致（Linux 线上会 404）：`
          + `写了 ${mismatch.target}，磁盘实际为 ${mismatch.actualPath}`
        )
      }
      for (const outTarget of linkAudit.outside) {
        warnings.push(`分类 ${node.path} 引用了超出站点 content/ 目录的本地路径（线上无法访问）：${outTarget}`)
      }
      for (const missingTarget of linkAudit.missing) {
        warnings.push(`分类 ${node.path} 引用了不存在的本地资源：${missingTarget}`)
      }
    }
    if (node.depth === 3 && node.path !== defaultCatPath && node.articles.length === 0) {
      warnings.push(`三级系列暂时没有已发布文章：${node.path}`)
    }
  }

  return { errors, warnings }
}
