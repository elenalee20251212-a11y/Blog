import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import MiniSearch from 'minisearch'
import {
  createSitePaths,
  foldPath,
  isPathInside,
  loadSiteModel,
  posixPath,
  validateSiteModel,
  walkFiles,
  withBasePath
} from './model.mjs'
import { BuildGraphCache, hashFileContent, sha256 } from './build-graph.mjs'
import { COMPILER_VERSION, createCompiler, ensureTikzCache, extractAllTikzBlocks } from './compiler.mjs'

export const BLOG_SERVER_ID = 'elena-blog-server-v2'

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

export function tokenizeSearchText(value) {
  const tokens = []
  const segments = String(value).toLowerCase().match(/[a-z0-9]+|[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]+/gu) ?? []
  for (const segment of segments) {
    if (!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(segment)) {
      tokens.push(segment)
      continue
    }
    const chars = [...segment]
    if (chars.length === 1) tokens.push(segment)
    else for (let i = 0; i < chars.length - 1; i += 1) tokens.push(chars.slice(i, i + 2).join(''))
  }
  return tokens
}

function fluidFontSize(mobile, desktop) {
  if (mobile === desktop) return `${mobile}px`
  const slope = ((desktop - mobile) / (1440 - 390)) * 100
  const intercept = mobile - (slope * 390) / 100
  return `clamp(${mobile}px, calc(${intercept.toFixed(4)}px + ${slope.toFixed(4)}vw), ${desktop}px)`
}

export function buildSiteSettingsCss(site) {
  const contentExpr = fluidFontSize(site.typography.contentSize.mobile, site.typography.contentSize.desktop)
  const homeExpr = fluidFontSize(site.typography.homeSize.mobile, site.typography.homeSize.desktop)
  const brandMark = typeof site.brand?.mark === 'string' ? site.brand.mark : ''
  return `:root {\n  --site-content-font-size: ${contentExpr};\n  --site-home-font-size: ${homeExpr};\n  --site-brand-mark: ${JSON.stringify(brandMark)};\n}\n`
}

export function buildTikzFontsCss(fontNames, basePath = '/') {
  return fontNames
    .map((font) => `@font-face { font-family: ${font}; src: url('${withBasePath(`assets/tikz-fonts/${font}.ttf`, basePath)}'); font-display: swap; }`)
    .join('\n') + (fontNames.length ? '\n' : '')
}

function writeIfChanged(filePath, content) {
  const next = Buffer.isBuffer(content) ? content : Buffer.from(String(content), 'utf8')
  if (fs.existsSync(filePath)) {
    const prev = fs.readFileSync(filePath)
    if (prev.equals(next)) return false
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, next)
  return true
}

function copyDirFiles(sourceDir, targetDir, { skipExtensions = [] } = {}) {
  if (!sourceDir || !fs.existsSync(sourceDir)) return []
  const skipped = new Set(skipExtensions.map((ext) => ext.toLowerCase()))
  const copied = []
  for (const absFile of walkFiles(sourceDir)) {
    if (skipped.has(path.extname(absFile).toLowerCase())) continue
    const rel = path.relative(sourceDir, absFile)
    const dest = path.join(targetDir, rel)
    writeIfChanged(dest, fs.readFileSync(absFile))
    copied.push(dest)
  }
  return copied
}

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

function buildSitemapXml(model, siteUrl) {
  if (!siteUrl) return ''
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

function createTargetLookup(model) {
  return (targetFile, { includeDrafts = false } = {}) => {
    const key = foldPath(targetFile)
    const article = model.articlesByFile.get(key)
    if (article) {
      if (!article.published && !includeDrafts) return null
      return { kind: 'article', route: article.route, body: article.body, draft: article.draft }
    }
    const cat = model.categoriesByFile.get(key)
    if (cat) {
      return { kind: 'category', route: cat.route, body: cat.body, draft: false }
    }
    return null
  }
}

function createDepResolver(model, tikzDir, basePath) {
  const fileHashCache = new Map()
  const lookup = createTargetLookup(model)

  return (depKey) => {
    if (depKey === 'compiler:version') return COMPILER_VERSION
    if (depKey === 'site:basePath') return basePath
    if (depKey.startsWith('file:')) {
      const target = depKey.slice('file:'.length)
      if (!fileHashCache.has(target)) {
        const known = model.articlesByFile.get(target) ?? model.categoriesByFile.get(target)
        const realPath = known?.file ?? target
        fileHashCache.set(target, hashFileContent(realPath))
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

function defaultMinimalTheme() {
  const esc = (s) => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
  const shell = (title, body) => `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${esc(title)}</title></head><body>${body}</body></html>`
  return {
    renderHome: ({ model }) => shell(model.site.title, `<h1>${esc(model.site.title)}</h1>`),
    renderArticle: ({ article, compiled }) => shell(article.title, `<article><h1>${esc(article.title)}</h1>${compiled.html}</article>`),
    renderCategory: ({ category, compiled }) => shell(category.title, `<main><h1>${esc(category.title)}</h1>${compiled.html}</main>`),
    renderTags: ({ model }) => shell(`标签 | ${model.site.title}`, '<h1>标签</h1>'),
    renderNotFound: ({ model }) => shell(`404 | ${model.site.title}`, '<h1>页面不存在</h1>'),
    writeThemeAssets: () => {}
  }
}

export async function buildSite({
  paths = createSitePaths(),
  outDir = null,
  basePath = '/',
  siteUrl = '',
  theme = defaultMinimalTheme(),
  compiler = null,
  onTikzProgress = null,
  liveReload = false
} = {}) {
  const targetOutDir = outDir ?? paths.distRoot
  const model = loadSiteModel(paths)
  const validation = validateSiteModel(model)
  if (validation.errors.length) {
    throw new Error(`内容校验未通过：\n${validation.errors.map((e) => `- ${e}`).join('\n')}`)
  }

  const tikzDir = path.join(paths.cacheRoot, 'tikz')
  const allTikz = new Map()
  const referencedTikzHashes = new Set()
  for (const article of model.publishedArticles) {
    for (const [hash, block] of extractAllTikzBlocks(article.body, article.relativeFile)) {
      if (!allTikz.has(hash)) allTikz.set(hash, block)
      referencedTikzHashes.add(hash)
    }
  }
  for (const draft of model.draftArticles) {
    for (const hash of extractAllTikzBlocks(draft.body, draft.relativeFile).keys()) {
      referencedTikzHashes.add(hash)
    }
  }
  for (const cat of model.categories) {
    if (!cat.body) continue
    for (const [hash, block] of extractAllTikzBlocks(cat.body, cat.id)) {
      if (!allTikz.has(hash)) allTikz.set(hash, block)
      referencedTikzHashes.add(hash)
    }
  }
  const tikzStats = await ensureTikzCache(tikzDir, allTikz, onTikzProgress, { keepHashes: referencedTikzHashes })

  const activeCompiler = compiler ?? await createCompiler({ tikzDir, enableHighlight: true })
  const cache = new BuildGraphCache(path.join(paths.cacheRoot, 'build-graph'))
  const resolveDep = createDepResolver(model, tikzDir, basePath)
  const lookupTarget = createTargetLookup(model)

  const compiledArticles = new Map()
  const compiledCategories = new Map()
  const activeTaskKeys = new Set()

  for (const article of model.publishedArticles) {
    const taskKey = `article:${article.id}`
    activeTaskKeys.add(taskKey)
    const { value } = cache.run(taskKey, resolveDep, (ctx) => {
      ctx.depend('compiler:version')
      ctx.depend('site:basePath')
      ctx.depend(`file:${foldPath(article.file)}`)
      const result = activeCompiler.compileDocument({
        markdown: article.body,
        sourceFile: article.file,
        siteRoot: paths.siteRoot,
        basePath,
        lookupTarget,
        trackDep: (key) => ctx.depend(key)
      })
      for (const hash of result.tikzHashes) ctx.depend(`tikz:${hash}`)
      return result
    })
    compiledArticles.set(article.id, value)
  }

  for (const cat of model.categories) {
    const taskKey = `category:${cat.id}`
    activeTaskKeys.add(taskKey)
    if (!cat.file || !cat.body) {
      compiledCategories.set(cat.id, { html: '', toc: [], tikzHashes: [], searchText: '', mathErrors: [] })
      continue
    }
    const { value } = cache.run(taskKey, resolveDep, (ctx) => {
      ctx.depend('compiler:version')
      ctx.depend('site:basePath')
      ctx.depend(`file:${foldPath(cat.file)}`)
      const result = activeCompiler.compileDocument({
        markdown: cat.body,
        sourceFile: cat.file,
        siteRoot: paths.siteRoot,
        basePath,
        lookupTarget,
        trackDep: (key) => ctx.depend(key)
      })
      for (const hash of result.tikzHashes) ctx.depend(`tikz:${hash}`)
      return result
    })
    compiledCategories.set(cat.id, value)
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
    if (writeIfChanged(full, html)) writtenHtmlCount += 1
  }

  const renderCtxBase = { model, basePath, liveReload }
  writeHtml('index.html', theme.renderHome(renderCtxBase))
  writeHtml(path.join('tags', 'index.html'), theme.renderTags(renderCtxBase))
  writeHtml('404.html', theme.renderNotFound(renderCtxBase))

  for (const cat of model.categories) {
    const relDir = path.join('categories', ...cat.ids)
    writeHtml(
      path.join(relDir, 'index.html'),
      theme.renderCategory({ ...renderCtxBase, category: cat, compiled: compiledCategories.get(cat.id) })
    )
    if (cat.dir && cat.introLayout === 'flat') {
      for (const copied of copyDirFiles(cat.dir, path.join(targetOutDir, relDir), { skipExtensions: ['.md'] })) {
        expectedFiles.add(foldPath(copied))
      }
    }
  }

  for (const article of model.publishedArticles) {
    const cat = model.categoriesByPath.get(article.categoryPath)
    const siblings = cat ? cat.articles : []
    const idx = siblings.findIndex((item) => item.id === article.id)
    const prev = idx > 0 ? siblings[idx - 1] : null
    const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null
    const relDir = path.join('articles', article.slug)

    writeHtml(
      path.join(relDir, 'index.html'),
      theme.renderArticle({
        ...renderCtxBase,
        article,
        category: cat,
        prev,
        next,
        compiled: compiledArticles.get(article.id)
      })
    )
    for (const copied of copyDirFiles(article.dir, path.join(targetOutDir, relDir), { skipExtensions: ['.md'] })) {
      expectedFiles.add(foldPath(copied))
    }
  }

  // 复制 public 静态资源、KaTeX 样式与字体、TikZ 字体及生成派生资产。
  for (const copied of copyDirFiles(paths.publicRoot, targetOutDir)) {
    expectedFiles.add(foldPath(copied))
  }

  const assetsDir = path.join(targetOutDir, 'assets')
  const katexDist = path.join(paths.siteRoot, 'node_modules', 'katex', 'dist')
  if (fs.existsSync(katexDist)) {
    const katexCssDest = path.join(assetsDir, 'katex', 'katex.min.css')
    writeIfChanged(katexCssDest, fs.readFileSync(path.join(katexDist, 'katex.min.css')))
    expectedFiles.add(foldPath(katexCssDest))
    for (const copied of copyDirFiles(path.join(katexDist, 'fonts'), path.join(assetsDir, 'katex', 'fonts'))) {
      expectedFiles.add(foldPath(copied))
    }
  }

  const bakomaDir = path.join(paths.siteRoot, 'node_modules', 'node-tikzjax', 'css', 'bakoma', 'ttf')
  for (const font of tikzStats.fontNames) {
    const src = path.join(bakomaDir, `${font}.ttf`)
    if (fs.existsSync(src)) {
      const dest = path.join(assetsDir, 'tikz-fonts', `${font}.ttf`)
      writeIfChanged(dest, fs.readFileSync(src))
      expectedFiles.add(foldPath(dest))
    }
  }

  const writeAsset = (rel, text) => {
    const dest = path.join(assetsDir, rel)
    writeIfChanged(dest, text)
    expectedFiles.add(foldPath(dest))
  }
  writeAsset('site-settings.css', buildSiteSettingsCss(model.site))
  writeAsset('tikz-fonts.css', buildTikzFontsCss(tikzStats.fontNames, basePath))
  writeAsset('search-index.json', buildSearchIndexJson(model, compiledArticles, compiledCategories, basePath))

  const extraAssets = theme.writeThemeAssets?.(assetsDir, { basePath }) ?? []
  for (const file of extraAssets) expectedFiles.add(foldPath(file))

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

function pruneStaleOutputs(rootDir, expectedFiles) {
  if (!fs.existsSync(rootDir)) return
  for (const file of walkFiles(rootDir)) {
    if (!expectedFiles.has(foldPath(file))) {
      fs.unlinkSync(file)
    }
  }
  const cleanEmptyDirs = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      const child = path.join(dir, entry.name)
      cleanEmptyDirs(child)
      if (fs.readdirSync(child).length === 0) fs.rmdirSync(child)
    }
  }
  cleanEmptyDirs(rootDir)
}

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
      liveReload: watch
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
