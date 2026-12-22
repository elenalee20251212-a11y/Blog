/**
 * @fileoverview 独立静态站点 HTML 模板渲染器与主题静态资产输出（依赖图第 4 层）。
 *
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 *
 * 本模块作为固定边界的黑盒模块对外只暴露唯一接口 `createTheme`：
 * - 统一渲染首页、文章页、一至三级分类页、标签页与 404 页；
 * - 所有分类链接统一调用 `core/model.mjs` 的 `categoryRoute()` 生成，严禁手工拼接 `/categories/.../`；
 * - 文章主标题渲染编译器生成的 `compiled.titleHtml`（支持 `$...$` 公式），`<title>` 保持纯文本；
 * - 顶部路径栏使用清晰语义命名（`.top-path-bar`），移除首页被隐藏的无用副标题，
 *   并在 `960px–1199px` 无目录页面标记 `no-toc` 避免出现 44px 空白条、空分类树时自动回退首页结构区；
 * - 输出 `style.css`、`client.js` 与第 1 层共用分词器 `search-tokenizer.mjs`（缺失任一文件直接报错），
 *   浏览器端以标准 ES Module 加载 `client.js`。
 */
import fs from 'node:fs'
import path from 'node:path'
import { categoryRoute, withBasePath } from '../core/model.mjs'

// ============================================================================
// 1. 共享常量与基础组件渲染辅助
// 保障功能：HTML 转义、左侧分类树、顶部路径栏、右侧文章目录与整页骨架渲染。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

const THEME_DIR = import.meta.dirname
const TOKENIZER_SRC = path.resolve(THEME_DIR, '..', 'core', 'search-tokenizer.mjs')

const CARET_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>'
const SEARCH_SVG = '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.2" y2="16.2"></line></svg>'

/**
 * 内部辅助：转义 HTML 特殊字符，防止标题或配置文本破坏页面结构。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

/**
 * 内部辅助：渲染左侧常驻全站分类与文章树（自动展开当前页面所在整条父级链）。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function renderSidebarTree(roots, activeRoute, basePath) {
  const renderNode = (node, level) => {
    const childHtml = []
    let hasActiveDescendant = false

    for (const child of node.children) {
      const rendered = renderNode(child, level + 1)
      childHtml.push(rendered.html)
      if (rendered.active || rendered.hasActive) {
        hasActiveDescendant = true
      }
    }

    if (node.depth === 3) {
      for (const article of node.articles) {
        const isCurrent = article.route === activeRoute
        if (isCurrent) {
          hasActiveDescendant = true
        }
        childHtml.push(
          `<li class="sidebar-node level-3${isCurrent ? ' is-active' : ''}">`
          + `<div class="sidebar-row">`
          + `<a class="sidebar-link" href="${escapeHtml(withBasePath(article.route, basePath))}"${isCurrent ? ' aria-current="page"' : ''}>${escapeHtml(article.title)}</a>`
          + `</div></li>`
        )
      }
    }

    const isActive = node.route === activeRoute
    const hasChildren = childHtml.length > 0
    const collapsed = hasChildren && !isActive && !hasActiveDescendant
    const classes = [
      'sidebar-node',
      `level-${level}`,
      isActive ? 'is-active' : '',
      hasActiveDescendant ? 'has-active' : '',
      collapsed ? 'is-collapsed' : ''
    ].filter(Boolean).join(' ')

    const caret = hasChildren
      ? `<button type="button" class="sidebar-caret" aria-label="展开或收起${escapeHtml(node.title)}" aria-expanded="${!collapsed}">${CARET_SVG}</button>`
      : ''

    const html = `<li class="${classes}">`
      + `<div class="sidebar-row">`
      + `<a class="sidebar-link" href="${escapeHtml(withBasePath(node.route, basePath))}"${isActive ? ' aria-current="page"' : ''}>${escapeHtml(node.title)}</a>`
      + caret
      + `</div>`
      + (hasChildren ? `<ul class="sidebar-children">${childHtml.join('')}</ul>` : '')
      + `</li>`

    return { html, active: isActive, hasActive: hasActiveDescendant }
  }

  return roots
    .map((root) => `<section class="sidebar-group"><ul class="sidebar-list">${renderNode(root, 0).html}</ul></section>`)
    .join('')
}

/**
 * 内部辅助：渲染文章页与分类页正文上方的顶部路径栏。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function renderTopPathBar(items, basePath) {
  if (!items || items.length <= 1) {
    return ''
  }
  const parts = items.map((item, idx) => {
    const sep = idx ? '<span class="path-bar-separator" aria-hidden="true">/</span>' : ''
    if (idx < items.length - 1) {
      return `${sep}<a href="${escapeHtml(withBasePath(item.route, basePath))}">${escapeHtml(item.title)}</a>`
    }
    return `${sep}<span aria-current="page">${escapeHtml(item.title)}</span>`
  })
  return `<nav class="top-path-bar" aria-label="当前位置">${parts.join('')}</nav>`
}

/**
 * 内部辅助：渲染右侧或移动端弹层内的文章目录列表。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function renderOutlineList(toc, { withMarker = false } = {}) {
  if (!toc || !toc.length) {
    return ''
  }
  const items = toc.map((item) =>
    `<li class="outline-item level-${item.level}">`
    + `<a class="outline-link" href="#${encodeURIComponent(item.id)}">${item.html}</a>`
    + `</li>`
  ).join('')
  const marker = withMarker ? '<div class="outline-marker" aria-hidden="true"></div>' : ''
  return `<div class="doc-aside-outline">${marker}<div class="outline-title">本文目录</div><ul class="outline-list">${items}</ul></div>`
}

/**
 * 内部辅助：渲染全站统一的 HTML 页面骨架（含顶栏、三栏阅读区、搜索弹窗与 ES Module 前端脚本）。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function renderPageShell({
  model,
  basePath,
  liveReload,
  pageTitle,
  activeRoute,
  navActive,
  showSidebar = true,
  isHome = false,
  isWide = false,
  wrapInVpDoc = true,
  toc = [],
  docBefore = '',
  docBody = '',
  docAfter = ''
}) {
  const site = model.site
  const brand = site.brand ?? {}
  const defaultCategoryRoute = model.categoryRoots[0]?.route ?? '/#structure'
  const brandImage = String(brand.image ?? '').trim()
  const brandMarkup = brandImage
    ? `<img class="site-brand-logo" src="${escapeHtml(withBasePath(brandImage, basePath))}" alt="${escapeHtml(brand.imageAlt || site.title)}"><span>${escapeHtml(site.title)}</span>`
    : `<span class="site-brand-mark"></span><span>${escapeHtml(site.title)}</span>`

  const hasToc = toc.length > 0
  const desktopOutlineMarkup = hasToc ? renderOutlineList(toc, { withMarker: true }) : ''
  const mobileOutlineMarkup = hasToc ? renderOutlineList(toc, { withMarker: false }) : ''
  const bodySection = wrapInVpDoc
    ? `<div class="vp-doc">${docBody}</div>`
    : docBody

  const shellClasses = [
    'site-shell',
    isHome ? 'is-home-shell' : '',
    hasToc ? 'has-toc' : 'no-toc'
  ].filter(Boolean).join(' ')

  return `<!doctype html>
<html lang="zh-CN" data-base-path="${escapeHtml(basePath)}"${liveReload ? ' data-live-reload="true"' : ''}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#fcfbf7">
  <meta name="color-scheme" content="light">
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(site.description)}">
  ${brandImage ? `<link rel="icon" href="${escapeHtml(withBasePath(brandImage, basePath))}">` : ''}
  <link rel="stylesheet" href="${escapeHtml(withBasePath('assets/katex/katex.min.css', basePath))}">
  <link rel="stylesheet" href="${escapeHtml(withBasePath('assets/tikz-fonts.css', basePath))}">
  <link rel="stylesheet" href="${escapeHtml(withBasePath('assets/site-settings.css', basePath))}">
  <link rel="stylesheet" href="${escapeHtml(withBasePath('assets/style.css', basePath))}">
</head>
<body>
  <header class="site-header${showSidebar ? ' has-sidebar' : ''}">
    <div class="site-header-wrapper">
      <div class="site-header-container">
        <div class="site-header-title">
          <a class="site-brand" href="${escapeHtml(withBasePath('/', basePath))}">${brandMarkup}</a>
        </div>
        <div class="site-header-content">
          <div class="site-header-search">
            <button type="button" class="search-trigger" data-action="open-search" aria-label="搜索">
              <span class="search-trigger-left">${SEARCH_SVG}<span>搜索</span></span>
              <kbd>Ctrl K</kbd>
            </button>
          </div>
          <nav class="site-nav-links" aria-label="主导航">
            <a class="site-nav-link${navActive === 'home' ? ' active' : ''}" href="${escapeHtml(withBasePath('/', basePath))}">首页</a>
            <a class="site-nav-link${navActive === 'categories' ? ' active' : ''}" href="${escapeHtml(withBasePath(defaultCategoryRoute, basePath))}">分类</a>
            <a class="site-nav-link${navActive === 'tags' ? ' active' : ''}" href="${escapeHtml(withBasePath('/tags/', basePath))}">标签</a>
          </nav>
        </div>
      </div>
    </div>
  </header>

  <div class="${shellClasses}">
    ${showSidebar ? `
    <div class="mobile-local-nav">
      <button type="button" class="mobile-local-btn" data-action="toggle-sidebar">☰ 全部分类</button>
      ${hasToc ? '<button type="button" class="mobile-local-btn" data-action="toggle-outline">本文目录 ▾</button>' : '<span></span>'}
    </div>
    ${hasToc ? `<div class="mobile-outline-panel">${mobileOutlineMarkup}</div>` : ''}
    <div class="sidebar-backdrop"></div>
    <aside class="site-sidebar" aria-label="全部分类">${renderSidebarTree(model.categoryRoots, activeRoute, basePath)}</aside>
    ` : ''}

    <main class="site-main${isHome ? ' is-home' : ''}${showSidebar ? ' has-sidebar' : ''}${hasToc ? ' has-aside' : ''}">
      <div class="doc-layout${isHome ? ' is-home' : ''}">
        <div class="doc-content-container${isWide ? ' is-wide' : ''}">
          ${docBefore}
          ${bodySection}
          ${docAfter}
        </div>
        ${hasToc ? `<aside class="doc-aside" aria-label="本文目录">${desktopOutlineMarkup}</aside>` : ''}
      </div>
    </main>
  </div>

  <div class="search-modal" role="dialog" aria-modal="true" aria-label="站内搜索">
    <div class="search-dialog">
      <div class="search-input-row">
        <input class="search-input" type="search" placeholder="搜索文章、分类与标签……" autocomplete="off">
        <button type="button" class="search-close" data-action="close-search">Esc</button>
      </div>
      <div class="search-results"></div>
    </div>
  </div>

  <script src="${escapeHtml(withBasePath('assets/minisearch.js', basePath))}" defer></script>
  <script type="module" src="${escapeHtml(withBasePath('assets/client.js', basePath))}"></script>
</body>
</html>`
}

// ============================================================================
// 2. 主题工厂接口（渲染五类页面与输出主题静态资产）
// 保障功能：所有分类链接经 `categoryRoute()` 编码、文章主标题支持公式 HTML、
// 输出 `style.css`/`client.js`/`search-tokenizer.mjs` 且缺失时报错。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

/**
 * 创建完整静态博客主题渲染器实例。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
export function createTheme() {
  return {
    /**
     * 渲染首页（主视觉 + Structure 分类树 + Recent changes 最近更新）。
     * 最后修改：第 115 轮对话（2026-12-22 05:37）
     */
    renderHome({ model, basePath, liveReload }) {
      const site = model.site
      const brand = site.brand ?? {}
      const brandImage = String(brand.image ?? '').trim()
      const emblem = brandImage
        ? `<img class="home-emblem home-emblem-image" src="${escapeHtml(withBasePath(brandImage, basePath))}" alt="${escapeHtml(brand.imageAlt || site.title)}" style="object-fit:${escapeHtml(brand.imageFit || 'contain')}">`
        : (brand.mark ? `<div class="home-emblem" aria-hidden="true">${escapeHtml(brand.mark)}</div>` : '')

      const structureHtml = model.categoryRoots.map((root) => {
        const subjectsHtml = root.children.map((subject) => {
          const seriesHtml = subject.children.map((series) =>
            `<a href="${escapeHtml(withBasePath(series.route, basePath))}"><span>${escapeHtml(series.title)}</span><small>${series.totalArticleCount}</small></a>`
          ).join('')
          return `<section class="structure-subject">`
            + `<header><a href="${escapeHtml(withBasePath(subject.route, basePath))}">${escapeHtml(subject.title)}</a><small>${subject.totalArticleCount}</small></header>`
            + `<nav aria-label="${escapeHtml(subject.title)}的系列">${seriesHtml}</nav>`
            + `</section>`
        }).join('')

        return `<section class="structure-part">`
          + `<header class="structure-part-heading">`
          + `<div><a href="${escapeHtml(withBasePath(root.route, basePath))}">${escapeHtml(root.title)}</a>${root.summary ? `<p>${escapeHtml(root.summary)}</p>` : ''}</div>`
          + `<small>${root.totalArticleCount} 篇</small>`
          + `</header>`
          + `<div class="structure-subjects">${subjectsHtml}</div>`
          + `</section>`
      }).join('')

      const recentHtml = model.publishedArticles
        .filter((article) => article.date)
        .slice(0, 8)
        .map((article) => {
          const leafTitle = model.categoriesByPath.get(article.categoryPath)?.title ?? ''
          return `<li>`
            + `<time datetime="${escapeHtml(article.date)}">${escapeHtml(article.date)}</time>`
            + `<a href="${escapeHtml(withBasePath(article.route, basePath))}">${escapeHtml(article.title)}</a>`
            + `<span>${escapeHtml(leafTitle)}</span>`
            + `</li>`
        }).join('')

      const body = `<div class="home-shell">
        <section class="home-hero" aria-labelledby="home-title">
          ${emblem}
          <h1 id="home-title">${escapeHtml(site.title)}</h1>
          <span class="home-hero-rule" aria-hidden="true"></span>
          <p>${escapeHtml(site.description)}</p>
          <a class="home-down" href="#structure" aria-label="查看分类结构">↓</a>
        </section>
        <section id="structure" class="home-structure" aria-labelledby="structure-title">
          <header class="home-section-heading"><h2 id="structure-title">Structure</h2></header>
          ${structureHtml}
        </section>
        <section class="home-recent" aria-labelledby="recent-title">
          <header class="home-section-heading"><h2 id="recent-title">Recent changes</h2></header>
          <ol>${recentHtml}</ol>
        </section>
      </div>`

      return renderPageShell({
        model,
        basePath,
        liveReload,
        pageTitle: site.title,
        activeRoute: '/',
        navActive: 'home',
        showSidebar: false,
        isHome: true,
        isWide: true,
        wrapInVpDoc: false,
        docBody: body
      })
    },

    /**
     * 渲染单篇已发布文章页（支持主标题公式 HTML、顶部路径栏、标签、同系列上下篇与右侧目录）。
     * 最后修改：第 115 轮对话（2026-12-22 05:37）
     */
    renderArticle({ model, basePath, liveReload, article, category, prev, next, compiled }) {
      const pathItems = [
        { title: '首页', route: '/' },
        ...(category?.lineage ?? []).map((item) => ({ title: item.title, route: categoryRoute(item.path) })),
        { title: article.title, route: article.route }
      ]
      const tagsHtml = article.tags.length
        ? `<span class="article-tags">${article.tags.map((tag) => `<a href="${escapeHtml(withBasePath(`/tags/?tag=${encodeURIComponent(tag)}`, basePath))}">#${escapeHtml(tag)}</a>`).join('')}</span>`
        : ''
      const sep = article.date && article.tags.length ? '<span aria-hidden="true">/</span>' : ''
      const metaHtml = (article.date || article.tags.length)
        ? `<div class="article-meta">${article.date ? `<time datetime="${escapeHtml(article.date)}">${escapeHtml(article.date)}</time>` : ''}${sep}${tagsHtml}</div>`
        : ''

      const pagerHtml = (prev || next)
        ? `<nav class="doc-prev-next" aria-label="同系列前后篇">`
          + (prev ? `<a class="pager-link is-prev" href="${escapeHtml(withBasePath(prev.route, basePath))}"><span class="pager-desc">上一篇</span><span class="pager-title">${escapeHtml(prev.title)}</span></a>` : '')
          + (next ? `<a class="pager-link is-next" href="${escapeHtml(withBasePath(next.route, basePath))}"><span class="pager-desc">下一篇</span><span class="pager-title">${escapeHtml(next.title)}</span></a>` : '')
          + `</nav>`
        : ''

      const docBefore = `${renderTopPathBar(pathItems, basePath)}`
        + `<h1 class="article-title">${compiled?.titleHtml || escapeHtml(article.title)}</h1>`
        + metaHtml

      return renderPageShell({
        model,
        basePath,
        liveReload,
        pageTitle: `${article.title} | ${model.site.title}`,
        activeRoute: article.route,
        navActive: 'categories',
        showSidebar: true,
        toc: compiled.toc,
        docBefore,
        docBody: compiled.html,
        docAfter: pagerHtml
      })
    },

    /**
     * 渲染一至三级分类页（顶部路径栏使用 `categoryRoute()`，三级系列页支持文章清单与右侧目录）。
     * 最后修改：第 115 轮对话（2026-12-22 05:37）
     */
    renderCategory({ model, basePath, liveReload, category, compiled }) {
      const pathItems = [
        { title: '首页', route: '/' },
        ...category.lineage.map((item) => ({ title: item.title, route: categoryRoute(item.path) }))
      ]
      const label = category.depth === 1 ? '二级主题' : category.depth === 2 ? '三级系列' : '系列文章'
      const meta = category.children.length
        ? `${category.children.length} 个${category.depth === 1 ? '主题' : '系列'}`
        : `${category.articles.length} 篇文章`

      let listHtml = ''
      if (category.children.length) {
        const cards = category.children.map((child) => {
          const countText = child.children.length
            ? `${child.children.length}<small>系列</small> / ${child.totalArticleCount}<small>篇</small>`
            : `${child.totalArticleCount}<small>篇</small>`
          return `<a class="category-chapter" href="${escapeHtml(withBasePath(child.route, basePath))}">`
            + `<span class="category-chapter-copy"><strong>${escapeHtml(child.title)}</strong>${child.summary ? `<small>${escapeHtml(child.summary)}</small>` : ''}</span>`
            + `<span class="category-chapter-count">${countText}</span>`
            + `<span class="category-chapter-arrow" aria-hidden="true">→</span>`
            + `</a>`
        }).join('')
        listHtml = `<div class="category-chapters">${cards}</div>`
      } else if (category.articles.length) {
        const rows = category.articles.map((article) =>
          `<li>`
          + `<div class="category-article-copy">`
          + `<a href="${escapeHtml(withBasePath(article.route, basePath))}">${escapeHtml(article.title)}</a>`
          + (article.categoryNote ? `<span class="article-note">${escapeHtml(article.categoryNote)}</span>` : '')
          + `</div>`
          + (article.date ? `<time datetime="${escapeHtml(article.date)}">${escapeHtml(article.date)}</time>` : '')
          + `</li>`
        ).join('')
        listHtml = `<ol class="category-article-list">${rows}</ol>`
      }

      const categoryIndexHtml = `<section class="category-index" data-depth="${category.depth}" aria-labelledby="category-contents-title">`
        + `<header class="category-index-heading"><h2 id="category-contents-title">${label}</h2><span>${meta}</span></header>`
        + listHtml
        + `</section>`

      const baseToc = compiled?.toc ?? []
      const categoryToc = category.depth === 3
        ? [...baseToc, { id: 'category-contents-title', level: 2, html: escapeHtml(label) }]
        : baseToc

      return renderPageShell({
        model,
        basePath,
        liveReload,
        pageTitle: `${category.title} | ${model.site.title}`,
        activeRoute: category.route,
        navActive: 'categories',
        showSidebar: true,
        isWide: category.depth <= 2,
        toc: categoryToc,
        docBefore: renderTopPathBar(pathItems, basePath),
        docBody: `<h1 class="category-title">${escapeHtml(category.title)}</h1>${compiled?.html ?? ''}`,
        docAfter: categoryIndexHtml
      })
    },

    /**
     * 渲染全站标签筛选页。
     * 最后修改：第 115 轮对话（2026-12-22 05:37）
     */
    renderTags({ model, basePath, liveReload }) {
      const counts = new Map()
      for (const article of model.publishedArticles) {
        for (const tag of article.tags) {
          counts.set(tag, (counts.get(tag) ?? 0) + 1)
        }
      }
      const sortedTags = [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0], 'zh-CN'))
      const buttons = [
        `<button class="active" type="button" data-tag="">全部 <span>${model.publishedArticles.length}</span></button>`,
        ...sortedTags.map(([tag, count]) =>
          `<button type="button" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)} <span>${count}</span></button>`
        )
      ].join('')

      const rows = model.publishedArticles.map((article) =>
        `<li data-tags='${escapeHtml(JSON.stringify(article.tags))}'>`
        + `<a href="${escapeHtml(withBasePath(article.route, basePath))}">${escapeHtml(article.title)}</a>`
        + (article.date ? `<time datetime="${escapeHtml(article.date)}">${escapeHtml(article.date)}</time>` : '')
        + `</li>`
      ).join('')

      const docAfter = `<div class="tag-cloud" aria-label="标签筛选">${buttons}</div>`
        + `<p class="tag-result-summary">全部文章：${model.publishedArticles.length} 篇</p>`
        + `<ol class="article-list tag-results">${rows}</ol>`

      return renderPageShell({
        model,
        basePath,
        liveReload,
        pageTitle: `标签 | ${model.site.title}`,
        activeRoute: '/tags/',
        navActive: 'tags',
        showSidebar: true,
        isWide: true,
        docBody: '<h1>标签</h1><p>标签是分类树之外的横向索引；选择标签即可筛选文章。</p>',
        docAfter
      })
    },

    /**
     * 渲染 404 页面。
     * 最后修改：第 115 轮对话（2026-12-22 05:37）
     */
    renderNotFound({ model, basePath, liveReload }) {
      const contentHtml = `<h1>页面不存在</h1><p>找不到请求的页面。<a href="${escapeHtml(withBasePath('/', basePath))}">返回首页</a></p>`
      return renderPageShell({
        model,
        basePath,
        liveReload,
        pageTitle: `404 | ${model.site.title}`,
        activeRoute: '/404',
        navActive: '',
        showSidebar: true,
        docBody: contentHtml
      })
    },

    /**
     * 将主题样式、前端交互模块脚本与共用搜索分词模块输出到 `assets/` 目录（缺失任一文件立即报错）。
     * 最后修改：第 115 轮对话（2026-12-22 05:37）
     */
    writeThemeAssets(assetsDir) {
      fs.mkdirSync(assetsDir, { recursive: true })
      const files = [
        { src: path.join(THEME_DIR, 'style.css'), dest: path.join(assetsDir, 'style.css') },
        { src: path.join(THEME_DIR, 'client.js'), dest: path.join(assetsDir, 'client.js') },
        { src: TOKENIZER_SRC, dest: path.join(assetsDir, 'search-tokenizer.mjs') }
      ]
      const written = []
      for (const { src, dest } of files) {
        if (!fs.existsSync(src)) {
          throw new Error(`缺少必需的主题资产文件：${src}`)
        }
        const bytes = fs.readFileSync(src)
        if (!fs.existsSync(dest) || !fs.readFileSync(dest).equals(bytes)) {
          fs.writeFileSync(dest, bytes)
        }
        written.push(dest)
      }
      return written
    }
  }
}
