import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import MiniSearch from 'minisearch'
import { defineConfig } from 'vitepress'
import {
  ARTICLE_ROOT,
  buildCatalogData,
  CATEGORY_ROOT,
  getContentStore,
  isMainArticleFile,
  isMainCategoryFile,
  isPathInsideDirectory,
  readSite,
  SITE_CONFIG_PATH,
  SITE_ROOT,
  TREE_CONFIG_PATH
} from '../../scripts/site-lib.mjs'
import { isTikzFenceInfo, preserveTikzFenceInfo, renderAllTikz, tikzCacheKey } from '../../scripts/render-tikz.mjs'
import { renderSiteSettings } from '../../scripts/render-site-settings.mjs'
import { DEFAULT_DEV_PORT, registerBlogLifecycleMiddleware } from '../../scripts/dev-server.mjs'
import { markdownPreviewEnhancedMath } from './markdown-mpe-math.mjs'
import {
  markdownPreviewEnhancedCore,
  markdownPreviewEnhancedHeadingText,
  markdownPreviewEnhancedSlugify
} from './markdown-mpe-core.mjs'
import { internalReferences } from './markdown-internal-references.mjs'

const virtualCatalog = 'virtual:blog-catalog'
const resolvedVirtualCatalog = `\0${virtualCatalog}`
const resolvedSearchIndex = '\0blog-search-index-root'
const ARTICLE_ROUTES_FILE = path.join(ARTICLE_ROOT, '[__article_page]', 'version.mjs')
const CATEGORY_ROUTES_FILE = path.join(CATEGORY_ROOT, '[__category_path]', 'version.mjs')
const ARTICLE_PATHS_FILE = path.join(ARTICLE_ROOT, '[__article_page]', 'index.paths.mjs')
const CATEGORY_PATHS_FILE = path.join(CATEGORY_ROOT, '[__category_path]', 'index.paths.mjs')
const site = readSite()
const requestedDevPort = Number(process.env.BLOG_DEV_PORT)
const devPort = Number.isInteger(requestedDevPort) && requestedDevPort > 0 && requestedDevPort < 65536
  ? requestedDevPort
  : DEFAULT_DEV_PORT
const brand = site.brand ?? {}
const brandMark = typeof brand.mark === 'string' ? brand.mark : ''
renderSiteSettings({ quiet: true })

function buildThemeSidebar(catalog = buildCatalogData({ refresh: true })) {
  const categoriesByRoute = new Map(catalog.categories.map((category) => [category.route, category]))
  const articlesById = new Map(catalog.articles.map((article) => [article.id, article]))

  function categoryItem(category) {
    const children = category.childRoutes
      .map((route) => categoriesByRoute.get(route))
      .filter(Boolean)
      .map(categoryItem)
    const articles = category.articleIds
      .map((id) => articlesById.get(id))
      .filter(Boolean)
      .map((article) => ({ text: article.title, link: article.route }))
    const items = [...children, ...articles]
    return {
      text: category.title,
      link: category.route,
      ...(items.length ? { collapsed: category.lineage.length > 1, items } : {})
    }
  }

  return catalog.categories
    .filter((category) => category.lineage.length === 1)
    .map((root) => ({ ...categoryItem(root), collapsed: true }))
}

function isNamedContentSource(file) {
  return isMainArticleFile(file) || isMainCategoryFile(file)
}

function tokenizeSearchText(value) {
  const tokens = []
  const segments = String(value).toLowerCase().match(/[a-z0-9]+|[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]+/gu) ?? []
  for (const segment of segments) {
    if (!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(segment)) {
      tokens.push(segment)
      continue
    }
    const chars = [...segment]
    if (chars.length === 1) tokens.push(segment)
    else for (let index = 0; index < chars.length - 1; index += 1) tokens.push(chars.slice(index, index + 2).join(''))
  }
  return tokens
}

function buildSearchIndex() {
  const index = new MiniSearch({
    fields: ['title', 'titles', 'text'],
    storeFields: ['title', 'titles'],
    tokenize: tokenizeSearchText
  })
  const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/')
  const route = (value) => `${base}${value}`.replace(/\/{2,}/g, '/')
  const store = getContentStore({ refresh: true })

  for (const category of store.categories) {
    const lineage = category.ids.map((_, depth) => store.getCategory(category.ids.slice(0, depth + 1).join('/'))?.title).filter(Boolean)
    index.add({
      id: route(`categories/${category.path}/`),
      title: category.title,
      titles: lineage.slice(0, -1),
      text: `${lineage.join(' ')} ${category.searchText}`.trim()
    })
  }
  for (const article of store.publishedArticles) {
    const category = store.getCategory(article.frontmatter.category)
    const lineage = category?.ids.map((_, depth) => store.getCategory(category.ids.slice(0, depth + 1).join('/'))?.title).filter(Boolean) ?? []
    const tags = Array.isArray(article.frontmatter.tags) ? article.frontmatter.tags : []
    index.add({
      id: route(`articles/${article.id}/`),
      title: article.frontmatter.title,
      titles: lineage,
      text: `${lineage.join(' ')} ${tags.join(' ')} ${article.searchText}`.trim()
    })
  }
  return JSON.stringify(index)
}

function searchIndexPlugin() {
  let server
  let refreshTimer

  function refresh() {
    clearTimeout(refreshTimer)
    refreshTimer = setTimeout(() => {
      const indexModule = server?.moduleGraph.getModuleById(resolvedSearchIndex)
      if (indexModule) server.moduleGraph.invalidateModule(indexModule)
      const requestPath = '/@localSearchIndex'
      server?.moduleGraph.onFileChange(requestPath)
      const rootModule = server?.moduleGraph.getModuleById(requestPath)
      if (!rootModule) return
      server.ws.send({
        type: 'update',
        updates: [{ acceptedPath: requestPath, path: requestPath, timestamp: Date.now(), type: 'js-update' }]
      })
    }, 180)
  }

  return {
    name: 'blog-search-index',
    enforce: 'pre',
    resolveId(id) {
      if (id === '@localSearchIndexroot' || id === '/@localSearchIndexroot') return resolvedSearchIndex
    },
    load(id) {
      if (id === resolvedSearchIndex) return `export default ${JSON.stringify(buildSearchIndex())}`
    },
    configureServer(currentServer) {
      server = currentServer
      currentServer.watcher.on('add', (file) => {
        if (isNamedContentSource(file)) refresh()
      })
      currentServer.watcher.on('unlink', (file) => {
        if (isNamedContentSource(file)) refresh()
      })
    },
    handleHotUpdate({ file }) {
      if (isNamedContentSource(file)) refresh()
    }
  }
}

function catalogPlugin() {
  let restartTimer
  let catalogReloadTimer

  function reloadCatalog(server) {
    const nextCatalog = buildCatalogData({ refresh: true })
    // Keep VitePress live siteData (sidebar, title, description) in sync during dev
    // so adding/renaming articles or editing site.yml updates the left sidebar too.
    const siteData = server.config?.vitepress?.site
    if (siteData) {
      siteData.title = nextCatalog.site?.title || siteData.title
      siteData.description = nextCatalog.site?.description || siteData.description
      if (siteData.themeConfig) {
        siteData.themeConfig.sidebar = buildThemeSidebar(nextCatalog)
      }
      const siteDataMod = server.moduleGraph.getModuleById('/@siteData')
        ?? server.moduleGraph.getModuleById('\0/@siteData')
      if (siteDataMod) server.moduleGraph.invalidateModule(siteDataMod)
    }
    const module = server.moduleGraph.getModuleById(resolvedVirtualCatalog)
    if (module) server.moduleGraph.invalidateModule(module)
    server.ws.send({ type: 'full-reload', path: '*' })
  }

  function refreshDynamicRoutes(file, server, reload = false) {
    clearTimeout(restartTimer)
    restartTimer = setTimeout(() => {
      const now = new Date()
      const article = isPathInsideDirectory(ARTICLE_ROOT, file)
      const pathsFile = article ? ARTICLE_PATHS_FILE : CATEGORY_PATHS_FILE
      const dependencyFile = article ? ARTICLE_ROUTES_FILE : CATEGORY_ROUTES_FILE
      fs.utimesSync(pathsFile, now, now)
      setTimeout(() => {
        const dependencyTime = new Date()
        fs.utimesSync(dependencyFile, dependencyTime, dependencyTime)
      }, 60)
    }, 80)
    if (reload) {
      clearTimeout(catalogReloadTimer)
      catalogReloadTimer = setTimeout(() => reloadCatalog(server), 300)
    }
  }

  function syncContent() {
    const result = spawnSync(process.execPath, [path.join(SITE_ROOT, 'scripts', 'categories.mjs'), 'sync', '--quiet-unchanged'], {
      cwd: SITE_ROOT,
      encoding: 'utf8',
      env: { ...process.env, BLOG_SKIP_DEV_NOTIFICATION: '1' }
    })
    if (result.status !== 0) {
      const message = [result.stdout, result.stderr].filter(Boolean).join('\n').trim()
      throw new Error(message || '博客内容同步失败。')
    }
    const report = result.stdout.trim()
    if (report) console.log(`\n${report}`)
  }

  function entrySignature(store, file) {
    const article = store.getArticleByFile(file)
    if (article) {
      const { title, date, tags, articleId, category, order, categoryNote, draft } = article.frontmatter
      return {
        signature: JSON.stringify({ title, date, tags, articleId, category, order, categoryNote, draft: Boolean(draft) }),
        category: String(category ?? '')
      }
    }
    const category = store.getCategoryByFile(file)
    if (category) {
      return { signature: JSON.stringify({ frontmatter: category.frontmatter, hash: category.hash }), category: '' }
    }
    return null
  }

  async function renderMissingTikzForFile(store, file) {
    const entry = store.getArticleByFile(file) ?? store.getCategoryByFile(file)
    const tikzBlocks = entry?.tikzBlocks ?? []
    if (!tikzBlocks.length) return
    const tikzDir = path.join(SITE_ROOT, '.cache', 'tikz')
    if (tikzBlocks.some((block) => !fs.existsSync(path.join(tikzDir, `${block.hash}.svg`)))) {
      await renderAllTikz({ quiet: true })
    }
  }

  return {
    name: 'blog-catalog',
    enforce: 'pre',
    async handleHotUpdate(context) {
      const resolved = path.resolve(context.file)
      if (!isNamedContentSource(resolved)) return
      const store = getContentStore()
      const previous = entrySignature(store, resolved)
      store.refreshFile(resolved, { persist: true })
      const next = entrySignature(store, resolved)
      await renderMissingTikzForFile(store, resolved)
      if (isMainArticleFile(resolved) && previous?.category !== next?.category) {
        syncContent()
        store.refresh({ persist: true })
      }
      const metadataChanged = !previous || !next || next.signature !== previous.signature
      refreshDynamicRoutes(resolved, context.server, metadataChanged)
      if (metadataChanged) {
        return []
      }
    },
    resolveId(id) {
      if (id === virtualCatalog) return resolvedVirtualCatalog
    },
    load(id) {
      if (id === resolvedVirtualCatalog) {
        return `export default ${JSON.stringify(buildCatalogData({ refresh: true }))}`
      }
    },
    configureServer(server) {
      getContentStore({ refresh: true })
      server.watcher.add([SITE_CONFIG_PATH, TREE_CONFIG_PATH, ARTICLE_ROOT, CATEGORY_ROOT])
      registerBlogLifecycleMiddleware(server, {
        onRefresh() {
          clearTimeout(catalogReloadTimer)
          catalogReloadTimer = setTimeout(() => {
            getContentStore({ refresh: true })
            server.moduleGraph.invalidateAll()
            reloadCatalog(server)
          }, 120)
        }
      })
      server.watcher.on('change', async (file) => {
        const resolved = path.resolve(file)
        if (resolved === SITE_CONFIG_PATH) {
          renderSiteSettings({ quiet: true })
          reloadCatalog(server)
        } else if (resolved === TREE_CONFIG_PATH) {
          syncContent()
          getContentStore({ refresh: true })
          refreshDynamicRoutes(CATEGORY_ROOT, server, true)
        }
      })
      server.watcher.on('add', async (file) => {
        const resolved = path.resolve(file)
        if (!isNamedContentSource(resolved)) return
        const store = getContentStore()
        const existed = Boolean(store.getArticleByFile(resolved) ?? store.getCategoryByFile(resolved))
        if (isMainArticleFile(resolved)) syncContent()
        store.refresh({ persist: true })
        if (existed) return
        refreshDynamicRoutes(resolved, server, true)
      })
      server.watcher.on('unlink', async (file) => {
        const resolved = path.resolve(file)
        const store = getContentStore()
        const existed = Boolean(store.getArticleByFile(resolved) ?? store.getCategoryByFile(resolved))
        if (!existed) return
        if (isPathInsideDirectory(ARTICLE_ROOT, resolved)) syncContent()
        store.refresh({ persist: true })
        refreshDynamicRoutes(resolved, server, true)
      })
    }
  }
}

function tikzFence(md) {
  preserveTikzFenceInfo(md)
  const fallback = md.renderer.rules.fence
  md.renderer.rules.fence = (tokens, index, options, env, self) => {
    const token = tokens[index]
    const rawInfo = token.meta?.tikzRawInfo ?? token.info
    if (!isTikzFenceInfo(rawInfo)) {
      return fallback(tokens, index, options, env, self)
    }
    // Markdown-it normalizes line endings before producing fence tokens.
    // tikzCacheKey 使用与预渲染器相同的规范化与围栏属性，保证 Windows
    // 本地检出和 GitHub 的 Linux 运行器指向同一个缓存图。
    const hash = tikzCacheKey(token.content, rawInfo)
    const file = path.join(SITE_ROOT, '.cache', 'tikz', `${hash}.svg`)
    if (!fs.existsSync(file)) {
      throw new Error(`TikZ cache missing for ${env.path ?? 'unknown page'}; run npm run tikz`)
    }
    const sourceSvg = fs.readFileSync(file, 'utf8')
    const naturalWidth = Number(sourceSvg.match(/<svg[^>]*\bwidth="([\d.]+)"/)?.[1] ?? 320)
    const viewBoxWidth = Number(sourceSvg.match(/<svg[^>]*\bviewBox="[^\s"]+\s+[^\s"]+\s+([\d.]+)/)?.[1] ?? naturalWidth)
    const mainFontSize = Math.max(
      10,
      ...[...sourceSvg.matchAll(/\bfont-size="([\d.]+)"/g)].map((match) => Number(match[1])).filter(Number.isFinite)
    )
    // node-tikzjax writes dimensions in SVG pixels while its TeX labels use
    // 10pt (or the explicit LaTeX size).  Express the diagram width in em so
    // its largest ordinary label is 1.1em, matching the visual size of a
    // normal displayed KaTeX formula at every configured article font size.
    const normalizedWidth = (viewBoxWidth / mainFontSize * 1.1).toFixed(3)
    const svg = sourceSvg.replace(
      '<svg ',
      `<svg class="tikz-svg" role="img" aria-label="交换图" style="--tikz-natural-width:${naturalWidth}px;--tikz-normalized-width:${normalizedWidth}em" `
    )
    return `<figure class="tikz-diagram">${svg}<figcaption>交换图</figcaption></figure>`
  }
}

const initialCatalog = buildCatalogData({ refresh: true })
const defaultCategoryNavLink = initialCatalog.categories.find((category) => category.lineage.length === 1)?.route ?? '/categories/mathematics/'

export default defineConfig({
  lang: 'zh-CN',
  title: site.title || "Elena's Blog",
  description: site.description || '数学笔记、编程记录与随笔',
  appearance: false,
  base: process.env.BASE_PATH || '/',
  cleanUrls: true,
  srcExclude: [
    'drafts/**',
    'articles/!(\\[__article_page\\])/**/*.md',
    'categories/!(\\[__category_path\\])/**/*.md'
  ],
  lastUpdated: true,
  sitemap: { hostname: process.env.SITE_HOSTNAME || site.deploy?.siteUrl || 'https://elenalee20251212-a11y.github.io/Blog/' },
  head: [
    ['meta', { name: 'theme-color', content: '#fcfbf7' }],
    ['meta', { name: 'color-scheme', content: 'light' }],
    ['style', {}, `:root{--site-brand-mark:${JSON.stringify(brandMark)}}`]
  ],
  markdown: {
    anchor: {
      slugify: markdownPreviewEnhancedSlugify,
      getTokensText: markdownPreviewEnhancedHeadingText
    },
    math: false,
    breaks: true,
    typographer: false,
    linkify: false,
    lineNumbers: false,
    image: { lazyLoading: true },
    config(md) {
      markdownPreviewEnhancedCore(md)
      markdownPreviewEnhancedMath(md)
      internalReferences(md)
      tikzFence(md)
    }
  },
  themeConfig: {
    logo: brand.image
      ? { src: brand.image, alt: brand.imageAlt || site.title || 'Site logo' }
      : false,
    nav: [
      { text: '首页', link: '/' },
      { text: '分类', link: defaultCategoryNavLink },
      { text: '标签', link: '/tags/' }
    ],
    sidebar: buildThemeSidebar(initialCatalog),
    outline: { level: [2, 4], label: '本文目录' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '全部分类',
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: { text: '最后更新于' },
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: { tokenize: tokenizeSearchText }
        },
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除查询条件',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    }
  },
  vite: {
    plugins: [searchIndexPlugin(), catalogPlugin()],
    server: { host: '127.0.0.1', port: devPort, strictPort: true },
    preview: { host: '127.0.0.1', port: 4173, strictPort: true }
  }
})
