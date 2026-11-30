import {
  getContentStore,
  isMainArticleFile,
  isMainCategoryFile,
  resetContentStore
} from './content-store.mjs'
import {
  ARTICLE_ROOT,
  CACHE_ROOT,
  CATEGORY_ROOT,
  categorySummary,
  CONTENT_ROOT,
  foldPath,
  isPathInsideDirectory,
  posixPath,
  rebaseMarkdownResources,
  searchableTextFromBody,
  SITE_CONFIG_PATH,
  SITE_ROOT,
  SLUG_ID_RE,
  transformMarkdownOutsideCode,
  TREE_CONFIG_PATH
} from './markdown-utils.mjs'

export {
  ARTICLE_ROOT,
  CACHE_ROOT,
  CATEGORY_ROOT,
  categorySummary,
  CONTENT_ROOT,
  foldPath,
  getContentStore,
  isMainArticleFile,
  isMainCategoryFile,
  isPathInsideDirectory,
  posixPath,
  rebaseMarkdownResources,
  resetContentStore,
  searchableTextFromBody,
  SITE_CONFIG_PATH,
  SITE_ROOT,
  SLUG_ID_RE,
  transformMarkdownOutsideCode,
  TREE_CONFIG_PATH
}

export function readSite() {
  return getContentStore().readSite()
}

export function validateSiteDeploy(site, { required = false } = {}) {
  const errors = []
  const deploy = site?.deploy
  if (!deploy || typeof deploy !== 'object') {
    if (required) errors.push('site.yml 缺少 deploy 配置区块。')
    return { errors, deploy: null }
  }
  const repository = String(deploy.repository ?? '').trim()
  const branch = String(deploy.branch ?? 'main').trim()
  const basePath = String(deploy.basePath ?? '/').trim()
  const siteUrl = String(deploy.siteUrl ?? '').trim()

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
    errors.push('site.yml 中缺少 deploy.siteUrl。')
  } else {
    try {
      new URL(siteUrl)
    } catch {
      errors.push('site.yml 中的 deploy.siteUrl 不是完整网址。')
    }
  }
  return { errors, deploy: { repository, branch, basePath, siteUrl } }
}

export function parseDeploymentConfig() {
  const { errors, deploy } = validateSiteDeploy(readSite(), { required: true })
  if (errors.length) throw new Error(errors[0])
  return deploy
}

export function readCategoryDefinitions({ refresh = false, persist = true } = {}) {
  const store = getContentStore({ refresh, persist })
  return {
    definitions: store.categories,
    byPath: store.categoriesByPath,
    roots: store.categoryRoots
  }
}

export function readAllArticles({ includeDrafts = false, refresh = false, persist = true } = {}) {
  const store = getContentStore({ refresh, persist })
  return includeDrafts ? store.articles : store.publishedArticles
}

export function categoryRoute(categoryPath) {
  return `/categories/${categoryPath}/`
}

function articleCompare(a, b) {
  const aOrder = Number.isFinite(a.order) ? a.order : Number.MAX_SAFE_INTEGER
  const bOrder = Number.isFinite(b.order) ? b.order : Number.MAX_SAFE_INTEGER
  return aOrder - bOrder || a.date.localeCompare(b.date) || a.title.localeCompare(b.title, 'zh-CN')
}

export function buildCatalogData({ refresh = true, persist = true } = {}) {
  const store = getContentStore({ refresh, persist })
  const site = store.readSite()
  const taxonomy = {
    definitions: store.categories,
    byPath: store.categoriesByPath,
    roots: store.categoryRoots
  }
  const articlesByCategory = new Map()

  const articles = store.publishedArticles.map((article) => {
    const categoryPath = String(article.frontmatter.category ?? '')
    const category = taxonomy.byPath.get(categoryPath)
    if (!category || category.depth !== 3) {
      throw new Error(`文章 ${article.id} 的 category 必须指向现有的第三级分类：${categoryPath || '空'}`)
    }
    const item = {
      id: article.id,
      title: String(article.frontmatter.title ?? article.id),
      date: article.date,
      order: Number(article.frontmatter.order),
      tags: Array.isArray(article.frontmatter.tags)
        ? article.frontmatter.tags.map(String)
        : article.frontmatter.tags
          ? [String(article.frontmatter.tags)]
          : [],
      route: `/articles/${article.id}/`,
      categoryPath,
      categoryRoute: categoryRoute(categoryPath),
      categoryNote: String(article.frontmatter.categoryNote ?? ''),
      lineage: category.ids.map((_, index) => {
        const pathAtDepth = category.ids.slice(0, index + 1).join('/')
        const node = taxonomy.byPath.get(pathAtDepth)
        return { id: node?.id ?? category.ids[index], title: node?.title ?? category.ids[index] }
      })
    }
    const list = articlesByCategory.get(categoryPath) ?? []
    list.push(item)
    articlesByCategory.set(categoryPath, list)
    return item
  })

  for (const list of articlesByCategory.values()) list.sort(articleCompare)

  const categories = []
  function flatten(category) {
    const route = categoryRoute(category.path)
    const categoryArticles = articlesByCategory.get(category.path) ?? []
    categories.push({
      id: category.id,
      title: category.title,
      note: category.note,
      order: category.order,
      path: category.path,
      route,
      lineage: category.ids.map((_, index) => {
        const pathAtDepth = category.ids.slice(0, index + 1).join('/')
        const node = taxonomy.byPath.get(pathAtDepth)
        return { id: node?.id ?? category.ids[index], title: node?.title ?? category.ids[index] }
      }),
      childRoutes: category.children.map((child) => categoryRoute(child.path)),
      articleIds: categoryArticles.map((article) => article.id),
      articleNotes: Object.fromEntries(
        categoryArticles.filter((article) => article.categoryNote).map((article) => [article.id, article.categoryNote])
      )
    })
    for (const child of category.children) flatten(child)
  }
  for (const root of taxonomy.roots) flatten(root)

  return {
    site,
    categories,
    articles: [...articles].sort((a, b) => b.date.localeCompare(a.date) || articleCompare(a, b))
  }
}
