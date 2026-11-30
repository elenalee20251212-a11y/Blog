import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import YAML from 'yaml'
import {
  findInternalReferences,
  internalReferencesToText,
  resolvedReference
} from './internal-references.mjs'
import { renameWithRetry } from './fs-utils.mjs'
import {
  ARTICLE_ROOT,
  CACHE_ROOT,
  CATEGORY_ROOT,
  categorySummary,
  CONTENT_ROOT,
  extractTikzBlocksFromBody,
  foldPath,
  isPathInsideDirectory,
  MARKDOWN_LINK_PATTERN,
  posixPath,
  searchableTextFromBody,
  SITE_CONFIG_PATH,
  SITE_ROOT,
  transformMarkdownOutsideCode
} from './markdown-utils.mjs'

export const STORE_SCHEMA_VERSION = 2
export const STORE_PARSER_VERSION = '2026-11-25-v2'
export const CONTENT_STORE_CACHE_PATH = path.join(CACHE_ROOT, 'content-store.json')

function normalizeDate(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return value ? String(value).slice(0, 10) : ''
}

function normalizeFrontmatter(raw) {
  const data = raw && typeof raw === 'object' ? { ...raw } : {}
  if (data.date instanceof Date) data.date = data.date.toISOString().slice(0, 10)
  return data
}

function isDraftFrontmatter(frontmatter) {
  return frontmatter?.draft === true
}

function extractMarkdownLinks(body) {
  const localLinks = []
  const articleRouteIds = new Set()
  transformMarkdownOutsideCode(body, (chunk) => {
    for (const match of chunk.matchAll(MARKDOWN_LINK_PATTERN)) {
      const raw = match[2] ?? match[3]
      if (raw && !/^(?:[a-z]+:|#|\/)/i.test(raw)) localLinks.push(raw)
    }
    for (const match of chunk.matchAll(/\/articles\/([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)\//g)) {
      articleRouteIds.add(match[1])
    }
    return chunk
  })
  return { localLinks, articleRouteIds: [...articleRouteIds] }
}

function parseSourceFile(absFile, kind, stat) {
  const raw = fs.readFileSync(absFile, 'utf8')
  const hash = crypto.createHash('sha256').update(raw).digest('hex').slice(0, 20)
  const parsed = matter(raw)
  const frontmatter = normalizeFrontmatter(parsed.data)
  const body = parsed.content
  const tikzBlocks = extractTikzBlocksFromBody(body)
  const internalRefs = findInternalReferences(body).map((ref) => {
    const resolved = resolvedReference(ref, absFile, SITE_ROOT)
    return {
      link: ref.link,
      text: ref.text,
      hash: ref.hash,
      blockRef: ref.blockRef,
      embedded: ref.embedded,
      targetRelative: posixPath(resolved.targetRelative)
    }
  })
  const { localLinks, articleRouteIds } = extractMarkdownLinks(body)
  const base = {
    mtimeMs: stat.mtimeMs,
    size: stat.size,
    hash,
    kind,
    frontmatter,
    searchText: searchableTextFromBody(body, '', internalReferencesToText),
    tikzBlocks,
    internalRefs,
    localLinks,
    articleRouteIds
  }

  if (kind === 'article') {
    const dir = path.dirname(absFile)
    const id = path.basename(dir)
    const groupRelative = posixPath(path.relative(ARTICLE_ROOT, path.dirname(dir)))
    return {
      ...base,
      id,
      group: groupRelative === '.' ? '' : groupRelative,
      draft: isDraftFrontmatter(frontmatter),
      date: normalizeDate(frontmatter.date)
    }
  }

  const relativeDir = path.relative(CATEGORY_ROOT, path.dirname(absFile))
  const ids = relativeDir.split(path.sep).filter(Boolean)
  return {
    ...base,
    id: ids.at(-1) ?? '',
    ids,
    categoryPath: ids.join('/'),
    parentPath: ids.slice(0, -1).join('/'),
    depth: ids.length,
    summary: String(frontmatter.summary ?? categorySummary(body, internalReferencesToText))
  }
}

export function isMainArticleFile(absFile) {
  const resolved = path.resolve(absFile)
  if (!isPathInsideDirectory(ARTICLE_ROOT, resolved)) return false
  if (!resolved.endsWith('.md')) return false
  const dir = path.dirname(resolved)
  if (foldPath(dir) === foldPath(ARTICLE_ROOT)) return false
  const relativeParts = path.relative(ARTICLE_ROOT, resolved).split(path.sep)
  if (relativeParts.some((part) => part.includes('['))) return false
  if (path.basename(resolved) !== `${path.basename(dir)}.md`) return false
  // Ensure no ancestor directory between ARTICLE_ROOT and dir is itself an article bundle.
  let ancestor = path.dirname(dir)
  while (isPathInsideDirectory(ARTICLE_ROOT, ancestor) && foldPath(ancestor) !== foldPath(ARTICLE_ROOT)) {
    const ancestorBundle = path.join(ancestor, `${path.basename(ancestor)}.md`)
    if (fs.existsSync(ancestorBundle) && fs.statSync(ancestorBundle).isFile()) return false
    ancestor = path.dirname(ancestor)
  }
  return true
}

export function isMainCategoryFile(absFile) {
  const resolved = path.resolve(absFile)
  if (!isPathInsideDirectory(CATEGORY_ROOT, resolved)) return false
  if (!resolved.endsWith('.md')) return false
  const dir = path.dirname(resolved)
  if (foldPath(dir) === foldPath(CATEGORY_ROOT)) return false
  const relativeParts = path.relative(CATEGORY_ROOT, resolved).split(path.sep)
  if (relativeParts.some((part) => part.includes('['))) return false
  return path.basename(resolved) === `${path.basename(dir)}.md`
}

function discoverArticleFiles(root) {
  const files = []
  const malformedDirs = []
  if (!fs.existsSync(root)) return { files, malformedDirs }

  const visit = (directory) => {
    const entries = fs.readdirSync(directory, { withFileTypes: true })
    for (const entry of entries) {
      if (!entry.isDirectory() || entry.name.includes('[')) continue
      const full = path.join(directory, entry.name)
      const bundleFile = path.join(full, `${entry.name}.md`)
      if (fs.existsSync(bundleFile) && fs.statSync(bundleFile).isFile()) {
        // Directory contains <dirname>.md: it is an Article Bundle.
        // Do not descend into attachment subdirectories inside an article bundle.
        files.push(bundleFile)
        continue
      }
      const childEntries = fs.readdirSync(full, { withFileTypes: true })
      const childDirs = childEntries.filter((child) => child.isDirectory() && !child.name.includes('['))
      const childMarkdowns = childEntries.filter((child) => child.isFile() && child.name.endsWith('.md'))
      if (childMarkdowns.length > 0) {
        malformedDirs.push({
          directory: full,
          relative: posixPath(path.relative(ARTICLE_ROOT, full)),
          markdownFiles: childMarkdowns.map((child) => child.name)
        })
      }
      if (childDirs.length > 0) {
        visit(full)
      }
    }
  }

  visit(root)
  files.sort((a, b) => a.localeCompare(b))
  return { files, malformedDirs }
}

function discoverCategoryFiles(root) {
  const files = []
  if (!fs.existsSync(root)) return files

  const visit = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const full = path.join(directory, entry.name)
      if (entry.isDirectory()) {
        if (entry.name.includes('[')) continue
        visit(full)
      } else if (entry.isFile() && entry.name === `${path.basename(path.dirname(full))}.md`) {
        files.push(full)
      }
    }
  }

  visit(root)
  files.sort((a, b) => a.localeCompare(b))
  return files
}

function writeJsonAtomic(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  const tempPath = `${filePath}.${process.pid}.${Date.now()}.tmp`
  fs.writeFileSync(tempPath, JSON.stringify(data), 'utf8')
  try {
    renameWithRetry(tempPath, filePath, { attempts: 8, delayMs: 50 })
    return
  } catch {
    try { fs.unlinkSync(tempPath) } catch {}
    // Fallback direct write if atomic rename is blocked; cache is strictly derived.
    try { fs.writeFileSync(filePath, JSON.stringify(data), 'utf8') } catch {}
  }
}

export class ContentStore {
  constructor(cachePath = CONTENT_STORE_CACHE_PATH) {
    this.cachePath = cachePath
    this.entries = new Map()
    this.bodyCache = new Map()
    this.siteCache = { mtimeMs: -1, size: -1, data: {} }
    this.articles = []
    this.publishedArticles = []
    this.draftArticles = []
    this.articlesById = new Map()
    this.articlesByFile = new Map()
    this.categories = []
    this.categoriesByPath = new Map()
    this.categoriesByFile = new Map()
    this.categoryRoots = []
    this.malformedArticleDirs = []
    this.lastStats = { cacheHits: 0, parsedFiles: 0 }
    this._loadDiskCache()
  }

  _loadDiskCache() {
    if (!fs.existsSync(this.cachePath)) return
    try {
      const parsed = JSON.parse(fs.readFileSync(this.cachePath, 'utf8'))
      if (parsed?.schemaVersion !== STORE_SCHEMA_VERSION || parsed?.parserVersion !== STORE_PARSER_VERSION) return
      if (!parsed.files || typeof parsed.files !== 'object') return
      for (const [key, entry] of Object.entries(parsed.files)) {
        if (entry && typeof entry === 'object' && typeof entry.mtimeMs === 'number') {
          this.entries.set(key, entry)
        }
      }
    } catch {
      this.entries.clear()
    }
  }

  _saveDiskCache() {
    const payload = {
      schemaVersion: STORE_SCHEMA_VERSION,
      parserVersion: STORE_PARSER_VERSION,
      files: Object.fromEntries(this.entries)
    }
    writeJsonAtomic(this.cachePath, payload)
  }

  _cacheKey(absFile) {
    return posixPath(path.relative(SITE_ROOT, absFile))
  }

  readSite() {
    if (!fs.existsSync(SITE_CONFIG_PATH)) return {}
    const stat = fs.statSync(SITE_CONFIG_PATH)
    if (this.siteCache.mtimeMs === stat.mtimeMs && this.siteCache.size === stat.size) {
      return this.siteCache.data
    }
    const data = YAML.parse(fs.readFileSync(SITE_CONFIG_PATH, 'utf8')) ?? {}
    this.siteCache = { mtimeMs: stat.mtimeMs, size: stat.size, data }
    return data
  }

  readContent(absFile) {
    const resolved = path.resolve(absFile)
    if (!fs.existsSync(resolved)) return ''
    const stat = fs.statSync(resolved)
    const key = foldPath(resolved)
    const cached = this.bodyCache.get(key)
    if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
      return cached.content
    }
    const content = matter(fs.readFileSync(resolved, 'utf8')).content
    this.bodyCache.set(key, { mtimeMs: stat.mtimeMs, size: stat.size, content })
    return content
  }

  refresh({ persist = true } = {}) {
    const { files: articleFiles, malformedDirs } = discoverArticleFiles(ARTICLE_ROOT)
    const categoryFiles = discoverCategoryFiles(CATEGORY_ROOT)
    this.malformedArticleDirs = malformedDirs

    const seenKeys = new Set()
    let dirty = false
    let cacheHits = 0
    let parsedFiles = 0

    const syncFile = (absFile, kind) => {
      const key = this._cacheKey(absFile)
      seenKeys.add(key)
      const stat = fs.statSync(absFile)
      const cached = this.entries.get(key)
      if (cached && cached.kind === kind && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
        cacheHits += 1
        return cached
      }
      const next = parseSourceFile(absFile, kind, stat)
      this.entries.set(key, next)
      this.bodyCache.delete(foldPath(absFile))
      dirty = true
      parsedFiles += 1
      return next
    }

    for (const file of articleFiles) syncFile(file, 'article')
    for (const file of categoryFiles) syncFile(file, 'category')

    for (const key of [...this.entries.keys()]) {
      if (!seenKeys.has(key)) {
        this.entries.delete(key)
        dirty = true
      }
    }

    this.lastStats = { cacheHits, parsedFiles }
    this._rebuildIndexes(articleFiles, categoryFiles)
    if (dirty && persist) this._saveDiskCache()
    return this
  }

  refreshFile(absFile, { persist = true } = {}) {
    const resolved = path.resolve(absFile)
    const key = this._cacheKey(resolved)
    this.bodyCache.delete(foldPath(resolved))
    if (!fs.existsSync(resolved)) {
      this.entries.delete(key)
      return this.refresh({ persist })
    }
    const isArticle = isMainArticleFile(resolved)
    const isCategory = !isArticle && isMainCategoryFile(resolved)
    if (!isArticle && !isCategory) return this
    const kind = isArticle ? 'article' : 'category'
    const stat = fs.statSync(resolved)
    this.entries.set(key, parseSourceFile(resolved, kind, stat))
    // Rebuild indexes from current entries without re-reading unchanged files
    const articleFiles = []
    const categoryFiles = []
    for (const [entryKey, entry] of this.entries) {
      const full = path.resolve(SITE_ROOT, entryKey)
      if (entry.kind === 'article') articleFiles.push(full)
      else if (entry.kind === 'category') categoryFiles.push(full)
    }
    articleFiles.sort((a, b) => a.localeCompare(b))
    categoryFiles.sort((a, b) => a.localeCompare(b))
    this._rebuildIndexes(articleFiles, categoryFiles)
    if (persist) this._saveDiskCache()
    return this
  }

  _rebuildIndexes(articleFiles, categoryFiles) {
    const self = this
    const articles = articleFiles.map((file) => {
      const entry = this.entries.get(this._cacheKey(file))
      return {
        id: entry.id,
        group: entry.group,
        file,
        relativeFile: posixPath(path.relative(SITE_ROOT, file)),
        route: `/articles/${entry.id}/`,
        draft: Boolean(entry.draft),
        date: entry.date,
        frontmatter: entry.frontmatter,
        searchText: entry.searchText,
        tikzBlocks: entry.tikzBlocks,
        internalRefs: entry.internalRefs,
        localLinks: entry.localLinks,
        articleRouteIds: entry.articleRouteIds,
        hash: entry.hash,
        get content() {
          return self.readContent(file)
        }
      }
    })

    const categories = categoryFiles.map((file) => {
      const entry = this.entries.get(this._cacheKey(file))
      return {
        id: entry.id,
        ids: entry.ids,
        path: entry.categoryPath,
        parentPath: entry.parentPath,
        depth: entry.depth,
        title: String(entry.frontmatter.title ?? entry.id ?? ''),
        order: Number(entry.frontmatter.order ?? Number.MAX_SAFE_INTEGER),
        declaredPath: String(entry.frontmatter.category ?? ''),
        note: entry.summary,
        file,
        relativeFile: posixPath(path.relative(SITE_ROOT, file)),
        route: `/categories/${entry.categoryPath}/`,
        frontmatter: entry.frontmatter,
        searchText: entry.searchText,
        tikzBlocks: entry.tikzBlocks,
        internalRefs: entry.internalRefs,
        localLinks: entry.localLinks,
        articleRouteIds: entry.articleRouteIds,
        hash: entry.hash,
        children: [],
        get content() {
          return self.readContent(file)
        }
      }
    })

    const categoriesByPath = new Map(categories.map((category) => [category.path, category]))
    for (const category of categories) {
      if (category.parentPath && categoriesByPath.has(category.parentPath)) {
        categoriesByPath.get(category.parentPath).children.push(category)
      }
    }
    const compareCategory = (a, b) => a.order - b.order || a.title.localeCompare(b.title, 'zh-CN')
    for (const category of categories) category.children.sort(compareCategory)
    const categoryRoots = categories.filter((category) => !category.parentPath).sort(compareCategory)

    this.articles = articles
    this.publishedArticles = articles.filter((article) => !article.draft)
    this.draftArticles = articles.filter((article) => article.draft)
    this.articlesById = new Map(articles.map((article) => [article.id, article]))
    this.articlesByFile = new Map(articles.map((article) => [foldPath(article.file), article]))
    this.categories = categories
    this.categoriesByPath = categoriesByPath
    this.categoriesByFile = new Map(categories.map((category) => [foldPath(category.file), category]))
    this.categoryRoots = categoryRoots
  }

  getArticle(id) {
    return this.articlesById.get(id) ?? null
  }

  getArticleByFile(absFile) {
    return this.articlesByFile.get(foldPath(absFile)) ?? null
  }

  getOwningArticle(absFile) {
    const direct = this.getArticleByFile(absFile)
    if (direct) return direct
    const resolved = path.resolve(absFile)
    if (!isPathInsideDirectory(ARTICLE_ROOT, resolved)) return null
    for (const article of this.articles) {
      if (isPathInsideDirectory(path.dirname(article.file), resolved)) return article
    }
    return null
  }

  getCategory(categoryPath) {
    return this.categoriesByPath.get(categoryPath) ?? null
  }

  getCategoryByFile(absFile) {
    return this.categoriesByFile.get(foldPath(absFile)) ?? null
  }

  resolveDynamicPage(sourceFile) {
    const article = this.getArticleByFile(sourceFile)
    if (article) return `articles/${article.id}/index.md`
    const category = this.getCategoryByFile(sourceFile)
    if (category) return `categories/${category.path}/index.md`
    return posixPath(path.relative(CONTENT_ROOT, sourceFile))
  }

  resolvePublishedTarget(targetFile) {
    const article = this.getArticleByFile(targetFile)
    if (article && !article.draft) {
      return {
        kind: 'article',
        id: article.id,
        route: article.route,
        file: article.file,
        get markdown() { return article.content }
      }
    }
    const category = this.getCategoryByFile(targetFile)
    if (category) {
      return {
        kind: 'category',
        path: category.path,
        route: category.route,
        file: category.file,
        get markdown() { return category.content }
      }
    }
    return null
  }

  allTikzBlocks({ includeDrafts = true } = {}) {
    const blocks = new Map()
    const items = [
      ...(includeDrafts ? this.articles : this.publishedArticles),
      ...this.categories
    ]
    for (const item of items) {
      for (const block of item.tikzBlocks) {
        if (!blocks.has(block.hash)) blocks.set(block.hash, { tex: block.tex, info: block.info, files: [item.file] })
        else blocks.get(block.hash).files.push(item.file)
      }
    }
    return blocks
  }

  findBacklinks(targetAbsFile, targetRoute = '', excludedDirectory = '') {
    const targetFolded = targetAbsFile ? foldPath(targetAbsFile) : ''
    const excludedPrefix = excludedDirectory ? `${foldPath(excludedDirectory)}${path.sep}` : ''
    const matches = []
    for (const item of [...this.articles, ...this.categories]) {
      if (excludedPrefix && foldPath(item.file).startsWith(excludedPrefix)) continue
      const hasWikiRef = targetFolded && item.internalRefs.some((ref) => {
        const absTarget = path.resolve(SITE_ROOT, ref.targetRelative)
        return foldPath(absTarget) === targetFolded
      })
      const articleIdMatch = targetRoute.match(/^\/articles\/([^/]+)\/$/)?.[1]
      const hasRouteRef = articleIdMatch
        ? item.articleRouteIds.includes(articleIdMatch)
        : Boolean(targetRoute && item.content.includes(targetRoute))
      if (hasWikiRef || hasRouteRef) matches.push(item.relativeFile)
    }
    return matches
  }

  searchArticles(keyword = '') {
    const needle = String(keyword ?? '').trim().toLowerCase()
    const results = []
    for (const article of this.articles) {
      const categoryPath = String(article.frontmatter.category ?? '')
      const category = this.categoriesByPath.get(categoryPath)
      const lineageTitles = category
        ? category.ids.map((_, depth) => this.categoriesByPath.get(category.ids.slice(0, depth + 1).join('/'))?.title).filter(Boolean)
        : []
      const tags = Array.isArray(article.frontmatter.tags)
        ? article.frontmatter.tags.map(String)
        : article.frontmatter.tags ? [String(article.frontmatter.tags)] : []
      const title = String(article.frontmatter.title ?? article.id)
      const haystack = [
        title,
        article.id,
        article.group,
        article.relativeFile,
        categoryPath,
        ...lineageTitles,
        ...tags
      ].join(' ').toLowerCase()
      if (!needle || haystack.includes(needle)) {
        results.push({
          id: article.id,
          title,
          date: article.date,
          draft: article.draft,
          group: article.group,
          categoryPath,
          categoryTitle: lineageTitles.join(' / '),
          tags,
          relativeFile: article.relativeFile,
          route: article.route
        })
      }
    }
    return results.sort((a, b) => a.categoryPath.localeCompare(b.categoryPath) || a.title.localeCompare(b.title, 'zh-CN'))
  }
}

let sharedStore = null

export function getContentStore({ persist = true, refresh = false } = {}) {
  if (!sharedStore) {
    sharedStore = new ContentStore()
    sharedStore.refresh({ persist })
  } else if (refresh) {
    sharedStore.refresh({ persist })
  }
  return sharedStore
}

export function resetContentStore() {
  sharedStore = null
}
