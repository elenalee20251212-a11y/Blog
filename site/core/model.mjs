import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import YAML from 'yaml'

export const SITE_ROOT = path.resolve(import.meta.dirname, '..')

const WINDOWS_RESERVED_NAME_RE = /^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i
const FORBIDDEN_NAME_CHARS_RE = /[<>:"/\\|?*\[\]\x00-\x1F]/
// 允许链接目标路径内出现成对括号（如 例10.9-K(4,2)的完美匹配图.png）
const MARKDOWN_LOCAL_LINK_RE = /(!?\[[^\]]*\]\()(?:\<([^>\r\n]+)\>|((?:[^\s()\\]|\\.|(?:\([^\s()]*\)))+))((?:\s+["'][^"']*["'])?\))/g

export function createSitePaths(siteRoot = SITE_ROOT) {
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

export function posixPath(value) {
  return String(value).split(path.sep).join('/')
}

export function foldKey(value) {
  return String(value ?? '').toLocaleLowerCase('en-US')
}

export function foldPath(value) {
  return foldKey(path.resolve(value))
}

export function isPathInside(directory, target) {
  const relative = path.relative(path.resolve(directory), path.resolve(target))
  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative))
}

export function formatDate(value) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10)
  }
  return value ? String(value).slice(0, 10) : ''
}

export function isBackslashEscaped(source, index) {
  let slashes = 0
  for (let cursor = index - 1; cursor >= 0 && source[cursor] === '\\'; cursor -= 1) {
    slashes += 1
  }
  return slashes % 2 === 1
}

function findFenceEnd(source, openLineEnd, char, minLength) {
  let cursor = openLineEnd < source.length ? openLineEnd + 1 : source.length
  while (cursor < source.length) {
    const lineEnd = source.indexOf('\n', cursor)
    const nextStart = lineEnd < 0 ? source.length : lineEnd + 1
    const line = source.slice(cursor, lineEnd < 0 ? source.length : lineEnd).replace(/\r$/, '')
    const stripped = line.replace(/^(?:[ \t]*>[ \t]?)*[ \t]*/, '')
    let count = 0
    while (stripped[count] === char) count += 1
    if (count >= minLength && /^[ \t]*$/.test(stripped.slice(count))) {
      return nextStart
    }
    cursor = nextStart
  }
  return source.length
}

function findInlineCodeEnd(source, start) {
  let ticks = 0
  while (source[start + ticks] === '`') ticks += 1
  let cursor = start + ticks
  while (cursor < source.length) {
    if (source[cursor] === '`') {
      let run = 0
      while (source[cursor + run] === '`') run += 1
      if (run === ticks) return cursor + run
      cursor += run
      continue
    }
    cursor += 1
  }
  return -1
}

// 轻量扫描：只在非围栏代码块、非 4 空格缩进代码块、非行内代码区间内执行变换。
export function transformOutsideCode(markdown, transform) {
  const source = String(markdown ?? '')
  let output = ''
  let plainStart = 0
  let cursor = 0
  let prevLineBlank = true

  const flush = (end) => {
    if (end > plainStart) output += transform(source.slice(plainStart, end), plainStart)
  }

  while (cursor < source.length) {
    if (cursor === 0 || source[cursor - 1] === '\n') {
      const lineEnd = source.indexOf('\n', cursor)
      const endOfLine = lineEnd < 0 ? source.length : lineEnd
      const nextLineStart = lineEnd < 0 ? source.length : lineEnd + 1
      const line = source.slice(cursor, endOfLine).replace(/\r$/, '')

      const fenceMatch = line.match(/^(?:[ \t]*>[ \t]?)*[ \t]{0,3}(`{3,}|~{3,})([^\r\n]*)$/)
      if (fenceMatch && !(fenceMatch[1][0] === '`' && fenceMatch[2].includes('`'))) {
        flush(cursor)
        const blockEnd = findFenceEnd(source, endOfLine, fenceMatch[1][0], fenceMatch[1].length)
        output += source.slice(cursor, blockEnd)
        cursor = blockEnd
        plainStart = cursor
        prevLineBlank = false
        continue
      }

      if (prevLineBlank && /^(?: {4}|\t)\S/.test(line)) {
        flush(cursor)
        let blockEnd = nextLineStart
        while (blockEnd < source.length) {
          const nextEnd = source.indexOf('\n', blockEnd)
          const sliceEnd = nextEnd < 0 ? source.length : nextEnd
          const nextLine = source.slice(blockEnd, sliceEnd).replace(/\r$/, '')
          if (nextLine.trim() === '' || /^(?: {4}|\t)/.test(nextLine)) {
            blockEnd = nextEnd < 0 ? source.length : nextEnd + 1
          } else {
            break
          }
        }
        output += source.slice(cursor, blockEnd)
        cursor = blockEnd
        plainStart = cursor
        prevLineBlank = true
        continue
      }

      prevLineBlank = line.trim() === ''
    }

    if (source[cursor] === '`' && !isBackslashEscaped(source, cursor)) {
      const spanEnd = findInlineCodeEnd(source, cursor)
      if (spanEnd > 0) {
        flush(cursor)
        output += source.slice(cursor, spanEnd)
        cursor = spanEnd
        plainStart = cursor
        continue
      }
      while (source[cursor] === '`') cursor += 1
      continue
    }
    cursor += 1
  }

  flush(source.length)
  return output
}

function stripMathSpans(chunk) {
  let out = ''
  let cursor = 0
  while (cursor < chunk.length) {
    if (chunk[cursor] === '$' && !isBackslashEscaped(chunk, cursor)) {
      const len = chunk[cursor + 1] === '$' ? 2 : 1
      let end = cursor + len
      let closed = -1
      while (end < chunk.length) {
        if (len === 1 && chunk[end] === '\n') break
        if (chunk.startsWith('$'.repeat(len), end) && !isBackslashEscaped(chunk, end)) {
          closed = end + len
          break
        }
        end += 1
      }
      if (closed > 0) {
        cursor = closed
        continue
      }
    }
    out += chunk[cursor]
    cursor += 1
  }
  return out
}

function findBrokenLocalLinks(markdown, sourceFile) {
  const broken = []
  transformOutsideCode(markdown, (chunk) => {
    const plain = stripMathSpans(chunk)
    for (const match of plain.matchAll(MARKDOWN_LOCAL_LINK_RE)) {
      const rawTarget = (match[2] ?? match[3] ?? '').split(/[?#]/)[0].trim()
      if (!rawTarget || /^(?:[a-z]+:|#|\/)/i.test(rawTarget)) continue
      let decoded = rawTarget
      try {
        decoded = decodeURIComponent(rawTarget)
      } catch {
        decoded = rawTarget
      }
      const resolved = path.resolve(path.dirname(sourceFile), decoded)
      if (!fs.existsSync(resolved)) {
        broken.push(rawTarget)
      }
    }
    return chunk
  })
  return broken
}

export function walkFiles(root, { ignoreDirs = [] } = {}) {
  const files = []
  if (!fs.existsSync(root)) return files
  const ignored = new Set(ignoreDirs)
  const visit = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const full = path.join(directory, entry.name)
      if (entry.isDirectory()) {
        if (ignored.has(entry.name) || entry.name.includes('[')) continue
        visit(full)
      } else if (entry.isFile()) {
        files.push(full)
      }
    }
  }
  visit(root)
  files.sort((a, b) => a.localeCompare(b))
  return files
}

export function validateSegmentName(rawName, label = '名称') {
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

export function validateArticleName(name) {
  return validateSegmentName(name, '文章文件名')
}

export function validateCategoryId(id) {
  const baseError = validateSegmentName(id, '分类标识')
  if (baseError) return baseError
  if (/\s/.test(id)) {
    return `分类标识不能包含空格（显示名称请写在 title 字段中）：${id}`
  }
  return null
}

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

export function encodeRouteSegments(segments) {
  return segments.map((segment) => encodeURIComponent(segment)).join('/')
}

export function articleSlug(article) {
  const custom = String(article.frontmatter?.slug ?? '').trim()
  return custom || article.id
}

export function articleRoute(slugOrArticle) {
  const slug = typeof slugOrArticle === 'string' ? slugOrArticle : articleSlug(slugOrArticle)
  return `/articles/${encodeURIComponent(slug)}/`
}

export function categoryRoute(categoryPath) {
  const segments = String(categoryPath).split('/').filter(Boolean)
  return `/categories/${encodeRouteSegments(segments)}/`
}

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

export function parseCategoryRoute(rawUrl, basePath = '/') {
  const clean = stripBasePath(String(rawUrl).split(/[?#]/)[0], basePath)
  const match = clean.match(/^\/categories\/(.+?)\/?$/)
  if (!match) return null
  return match[1].split('/').map((part) => {
    try {
      return decodeURIComponent(part)
    } catch {
      return part
    }
  }).join('/')
}

export function stripBasePath(urlPath, basePath = '/') {
  const normalizedBase = basePath === '/' ? '' : basePath.replace(/\/+$/, '')
  if (normalizedBase && urlPath.startsWith(`${normalizedBase}/`)) {
    return urlPath.slice(normalizedBase.length)
  }
  return urlPath
}

export function withBasePath(route, basePath = '/') {
  const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`
  const cleanedRoute = String(route).replace(/^\/+/, '')
  return `${normalizedBase}${cleanedRoute}`
}

// 唯一公开范围判定函数：所有页面、导航、搜索、站点地图和引用嵌入共用此规则。
export function isPublished(article) {
  return article.draft !== true
}

export function readSiteConfig(paths) {
  if (!fs.existsSync(paths.siteConfigPath)) {
    throw new Error(`缺少站点配置文件：${paths.siteConfigPath}`)
  }
  const raw = fs.readFileSync(paths.siteConfigPath, 'utf8')
  const data = YAML.parse(raw) ?? {}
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
      defaultCategory: String(data.content?.defaultCategory ?? '')
    },
    deploy: data.deploy
      ? {
          repository: String(data.deploy.repository ?? '').trim(),
          branch: String(data.deploy.branch ?? 'main').trim(),
          basePath: String(data.deploy.basePath ?? '/').trim(),
          siteUrl: String(data.deploy.siteUrl ?? '').trim()
        }
      : null,
    raw: data
  }
}

export function validateSiteConfig(site, paths, { requireDeploy = false } = {}) {
  const errors = []
  const brand = site.brand ?? {}
  if (brand.image) {
    if (typeof brand.image !== 'string' || !brand.image.startsWith('/') || brand.image.includes('..')) {
      errors.push('site.yml 中的 brand.image 必须是 content/public 下以 / 开头的站内路径，且不能包含 ..。')
    } else {
      const brandFile = path.join(paths.publicRoot, brand.image.replace(/^\/+/, ''))
      if (!fs.existsSync(brandFile)) errors.push(`头像图片不存在：${brandFile}`)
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

export function flattenCategoryTree(tree) {
  if (!Array.isArray(tree) || tree.length === 0) {
    throw new Error('category-tree.yml 中的 tree 必须是非空列表。')
  }
  const nodes = []
  const byId = new Map()
  const byPath = new Map()
  const foldedIds = new Map()

  const visit = (items, parent = null, depth = 1) => {
    if (!Array.isArray(items) || items.length === 0) {
      throw new Error(`${parent?.path || '分类树'} 缺少第 ${depth} 级分类。`)
    }
    if (depth > 3) throw new Error('分类树只能包含三级。')

    items.forEach((raw, index) => {
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        throw new Error('分类节点必须包含 id 和 title。')
      }
      const id = String(raw.id ?? '').trim()
      const title = String(raw.title ?? '').trim()
      const idError = validateCategoryId(id)
      if (idError) throw new Error(idError)
      if (!title) throw new Error(`分类 ${id} 缺少显示名称 title。`)

      const foldedId = foldKey(id)
      if (foldedIds.has(foldedId)) {
        throw new Error(`分类标识必须全局唯一（不区分大小写）：${foldedIds.get(foldedId)} 与 ${id}`)
      }
      const categoryPath = parent ? `${parent.path}/${id}` : id
      foldedIds.set(foldedId, categoryPath)

      const children = raw.children ?? []
      if (depth < 3 && (!Array.isArray(children) || children.length === 0)) {
        throw new Error(`第 ${depth} 级分类必须包含下级分类：${categoryPath}`)
      }
      if (depth === 3 && Array.isArray(children) && children.length > 0) {
        throw new Error(`第三级分类不能再包含下级分类：${categoryPath}`)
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
      byId.set(id, node)
      byPath.set(categoryPath, node)
      if (parent) parent.children.push(node)
      if (depth < 3) visit(children, node, depth + 1)
    })
  }

  visit(tree)
  const roots = nodes.filter((node) => node.depth === 1)
  return { nodes, roots, byId, byPath }
}

function locateCategoryIntroFile(paths, node) {
  const flatFile = path.join(paths.categoryRoot, node.id, `${node.id}.md`)
  if (fs.existsSync(flatFile) && fs.statSync(flatFile).isFile()) {
    return { file: flatFile, dir: path.dirname(flatFile), layout: 'flat' }
  }
  return { file: null, dir: null, layout: 'none' }
}

function readCategoryIntroBody(file) {
  if (!file) return { frontmatter: {}, body: '', summary: '' }
  const raw = fs.readFileSync(file, 'utf8')
  const parsed = matter(raw)
  const body = parsed.content.replace(/^\s*#\s+[^\r\n]+\r?\n?/, '').trim()
  const summary = String(parsed.data?.summary ?? extractPlainSummary(body))
  return { frontmatter: parsed.data ?? {}, body, summary }
}

export function extractPlainSummary(markdown) {
  const cleaned = String(markdown ?? '').replace(/<!--[\s\S]*?-->/g, '').trim()
  const paragraph = cleaned.split(/\r?\n\s*\r?\n/).find((block) => {
    const text = block.trim()
    return text && !text.startsWith('#') && !text.startsWith('<')
  }) ?? ''
  return paragraph
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function discoverArticles(paths) {
  const articles = []
  const malformedDirs = []
  if (!fs.existsSync(paths.articleRoot)) return { articles, malformedDirs }

  const visit = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.includes('[')) continue
      const fullDir = path.join(directory, entry.name)
      const mainFile = path.join(fullDir, `${entry.name}.md`)
      if (fs.existsSync(mainFile) && fs.statSync(mainFile).isFile()) {
        articles.push(parseArticleBundle(paths, fullDir, mainFile))
        continue
      }
      const children = fs.readdirSync(fullDir, { withFileTypes: true })
      const mdFiles = children.filter((child) => child.isFile() && child.name.endsWith('.md'))
      if (mdFiles.length > 0) {
        malformedDirs.push({
          directory: fullDir,
          relative: posixPath(path.relative(paths.articleRoot, fullDir)),
          markdownFiles: mdFiles.map((child) => child.name)
        })
      }
      if (children.some((child) => child.isDirectory() && !child.name.includes('['))) {
        visit(fullDir)
      }
    }
  }

  visit(paths.articleRoot)
  articles.sort((a, b) => a.file.localeCompare(b.file))
  return { articles, malformedDirs }
}

function parseArticleBundle(paths, dir, file) {
  const id = path.basename(dir)
  const raw = fs.readFileSync(file, 'utf8')
  const parsed = matter(raw)
  const frontmatter = { ...(parsed.data ?? {}) }
  if (frontmatter.date instanceof Date) frontmatter.date = formatDate(frontmatter.date)
  const groupRel = posixPath(path.relative(paths.articleRoot, path.dirname(dir)))
  const slug = String(frontmatter.slug ?? '').trim() || id
  const tags = Array.isArray(frontmatter.tags)
    ? frontmatter.tags.map(String)
    : frontmatter.tags
      ? [String(frontmatter.tags)]
      : []

  const draft = frontmatter.draft === true
  const article = {
    id,
    slug,
    route: articleRoute(slug),
    title: String(frontmatter.title ?? id),
    date: formatDate(frontmatter.date),
    order: frontmatter.order === undefined ? null : Number(frontmatter.order),
    tags,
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

export function compareArticlesInCategory(a, b) {
  const aOrder = Number.isFinite(a.order) ? a.order : Number.MAX_SAFE_INTEGER
  const bOrder = Number.isFinite(b.order) ? b.order : Number.MAX_SAFE_INTEGER
  return aOrder - bOrder || a.date.localeCompare(b.date) || a.title.localeCompare(b.title, 'zh-CN')
}

export function compareArticlesByDateDesc(a, b) {
  return b.date.localeCompare(a.date) || compareArticlesInCategory(a, b)
}

export function loadSiteModel(paths = createSitePaths()) {
  const site = readSiteConfig(paths)
  const treeRaw = fs.existsSync(paths.treeConfigPath)
    ? YAML.parse(fs.readFileSync(paths.treeConfigPath, 'utf8')) ?? {}
    : { tree: [], changes: [] }
  const taxonomy = flattenCategoryTree(treeRaw.tree)

  for (const node of taxonomy.nodes) {
    const intro = locateCategoryIntroFile(paths, node)
    const parsedIntro = readCategoryIntroBody(intro.file)
    node.file = intro.file
    node.dir = intro.dir
    node.introLayout = intro.layout
    node.body = parsedIntro.body
    node.summary = parsedIntro.summary
    node.articles = []
  }

  const { articles, malformedDirs } = discoverArticles(paths)
  const articlesById = new Map()
  const articlesBySlug = new Map()
  const articlesByFile = new Map()

  for (const article of articles) {
    articlesById.set(article.id, article)
    articlesBySlug.set(article.slug, article)
    articlesByFile.set(foldPath(article.file), article)
    if (article.published) {
      const cat = taxonomy.byPath.get(article.categoryPath)
      if (cat) cat.articles.push(article)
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
  for (const root of taxonomy.roots) computeTotalCount(root)

  const publishedArticles = articles.filter(isPublished).sort(compareArticlesByDateDesc)
  const draftArticles = articles.filter((article) => !isPublished(article))
  const categoriesByFile = new Map(
    taxonomy.nodes.filter((node) => node.file).map((node) => [foldPath(node.file), node])
  )

  return {
    paths,
    site,
    treeChanges: Array.isArray(treeRaw.changes) ? treeRaw.changes : [],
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

export function validateSiteModel(model) {
  const errors = validateSiteConfig(model.site, model.paths, { requireDeploy: false })
  const warnings = []

  const defaultCatPath = model.site.content.defaultCategory
  if (!defaultCatPath) {
    errors.push('site.yml 缺少 content.defaultCategory。')
  } else {
    const defaultCat = model.categoriesByPath.get(defaultCatPath)
    if (!defaultCat) errors.push(`content.defaultCategory 指向不存在的分类：${defaultCatPath}`)
    else if (defaultCat.depth !== 3) errors.push(`content.defaultCategory 必须指向第三级分类：${defaultCatPath}`)
  }

  for (const malformed of model.malformedDirs) {
    errors.push(`文章目录缺少同名 Markdown 文件：${malformed.relative}（现有 ${malformed.markdownFiles.join('、')}）`)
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

    if (!String(article.frontmatter.title ?? '').trim()) {
      errors.push(`文章 ${article.id} 缺少 title。`)
    }
    if (article.frontmatter.draft !== undefined && typeof article.frontmatter.draft !== 'boolean') {
      errors.push(`文章 ${article.id} 的 draft 必须是布尔值 true 或 false。`)
    }
    if (!article.categoryPath) {
      errors.push(`文章 ${article.id} 缺少 category。`)
    } else {
      const cat = model.categoriesByPath.get(article.categoryPath)
      if (!cat) errors.push(`文章 ${article.id} 指向不存在的分类：${article.categoryPath}`)
      else if (cat.depth !== 3) errors.push(`文章 ${article.id} 必须归入第三级分类：${article.categoryPath}`)
    }

    if (article.order !== null) {
      if (!Number.isInteger(article.order) || article.order < 1) {
        errors.push(`文章 ${article.id} 的 order 必须是正整数。`)
      } else if (article.categoryPath) {
        const used = ordersByCategory.get(article.categoryPath) ?? new Map()
        if (used.has(article.order)) {
          errors.push(`同一系列的文章 order 重复：${used.get(article.order)} 与 ${article.id}`)
        } else {
          used.set(article.order, article.id)
        }
        ordersByCategory.set(article.categoryPath, used)
      }
    }

    for (const missingTarget of findBrokenLocalLinks(article.body, article.file)) {
      errors.push(`文章 ${article.id} 引用了不存在的本地资源：${missingTarget}`)
    }
  }

  for (const node of model.categories) {
    if (node.file && node.body) {
      for (const missingTarget of findBrokenLocalLinks(node.body, node.file)) {
        errors.push(`分类 ${node.path} 引用了不存在的本地资源：${missingTarget}`)
      }
    }
    if (node.depth === 3 && node.path !== defaultCatPath && node.articles.length === 0) {
      warnings.push(`三级系列暂时没有已发布文章：${node.path}`)
    }
  }

  return { errors, warnings }
}
