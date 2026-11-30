import fs from 'node:fs'
import path from 'node:path'
import {
  ARTICLE_ROOT,
  getContentStore,
  isPathInsideDirectory,
  SITE_CONFIG_PATH,
  SLUG_ID_RE,
  validateSiteDeploy
} from './site-lib.mjs'

const errors = []
const warnings = []

if (!fs.existsSync(SITE_CONFIG_PATH)) errors.push(`缺少站点配置：${SITE_CONFIG_PATH}`)
const store = getContentStore({ persist: false, refresh: true })
const site = store.readSite()
const taxonomy = {
  definitions: store.categories,
  byPath: store.categoriesByPath,
  roots: store.categoryRoots
}
const defaultCategoryPath = String(site.content?.defaultCategory ?? '')
const siblingOrders = new Map()
const categoryPathsIgnoringCase = new Map()
const articleIdsIgnoringCase = new Map()
const articles = store.articles
const publishedArticleIds = new Set(store.publishedArticles.map((article) => article.id))
const allArticleIds = new Set(articles.map((article) => article.id))

if (!defaultCategoryPath) {
  errors.push('site.yml 缺少 content.defaultCategory')
} else {
  const defaultCategory = taxonomy.byPath.get(defaultCategoryPath)
  if (!defaultCategory) errors.push(`content.defaultCategory 指向不存在的分类：${defaultCategoryPath}`)
  else if (defaultCategory.depth !== 3) errors.push(`content.defaultCategory 必须指向第三级分类：${defaultCategoryPath}`)
}

for (const category of taxonomy.definitions) {
  if (!category.id || !SLUG_ID_RE.test(category.id)) {
    errors.push(`分类目录名必须使用英文字母、数字和短横线：${category.path}`)
  }
  const foldedPath = category.path.toLocaleLowerCase('en-US')
  if (categoryPathsIgnoringCase.has(foldedPath)) errors.push(`分类路径不能只有大小写不同：${categoryPathsIgnoringCase.get(foldedPath)} 与 ${category.path}`)
  else categoryPathsIgnoringCase.set(foldedPath, category.path)
  if (category.depth < 1 || category.depth > 3) errors.push(`分类必须正好位于三级树内：${category.path}`)
  if (!category.title.trim()) errors.push(`分类缺少 title：${category.path}`)
  if (category.declaredPath !== category.path) {
    errors.push(`分类页 category 与目录不一致：${category.path}（当前为 ${category.declaredPath || '空'}）`)
  }
  if (!Number.isInteger(category.order) || category.order < 1) {
    errors.push(`分类 order 必须是正整数：${category.path}`)
  }
  if (category.parentPath && !taxonomy.byPath.has(category.parentPath)) {
    errors.push(`分类缺少父级页面：${category.path}`)
  }
  if (category.depth < 3 && category.children.length === 0) {
    errors.push(`一级、二级分类必须包含下级分类：${category.path}`)
  }
  if (category.depth === 3 && category.children.length > 0) {
    errors.push(`三级系列不能再包含下级分类：${category.path}`)
  }
  const siblingKey = category.parentPath
  const orders = siblingOrders.get(siblingKey) ?? new Map()
  if (orders.has(category.order)) {
    errors.push(`同级分类 order 重复：${orders.get(category.order)} 与 ${category.path}`)
  } else {
    orders.set(category.order, category.path)
  }
  siblingOrders.set(siblingKey, orders)
}

for (const malformed of store.malformedArticleDirs) {
  errors.push(`文章目录缺少同名 Markdown 文件：${malformed.relative}（现有 ${malformed.markdownFiles.join('、')}）`)
}

const categoryArticleCounts = new Map()
const articleOrdersByCategory = new Map()

for (const article of articles) {
  const id = article.id
  const data = article.frontmatter
  const categoryPath = String(data.category ?? '')
  const category = taxonomy.byPath.get(categoryPath)

  if (!SLUG_ID_RE.test(id)) errors.push(`文章文件名必须使用英文字母、数字和短横线：${id}`)
  const foldedId = id.toLocaleLowerCase('en-US')
  if (articleIdsIgnoringCase.has(foldedId)) {
    errors.push(`文章文件名不能重复或只有大小写不同：${articleIdsIgnoringCase.get(foldedId)} 与 ${article.relativeFile}`)
  } else {
    articleIdsIgnoringCase.set(foldedId, article.relativeFile)
  }
  if (data.articleId !== id) errors.push(`文章 ${id} 的 articleId 必须与文件夹名一致`)
  if (!String(data.title ?? '').trim()) errors.push(`文章 ${id} 缺少 title`)
  if (data.draft !== undefined && typeof data.draft !== 'boolean') {
    errors.push(`文章 ${id} 的 draft 必须是布尔值 true 或 false`)
  }
  if (!categoryPath) errors.push(`文章 ${id} 缺少 category`)
  else if (!category) errors.push(`文章 ${id} 指向不存在的分类：${categoryPath}`)
  else if (category.depth !== 3) errors.push(`文章 ${id} 必须归入第三级分类：${categoryPath}`)
  else if (!article.draft) categoryArticleCounts.set(categoryPath, (categoryArticleCounts.get(categoryPath) ?? 0) + 1)

  if (data.order !== undefined) {
    if (!Number.isInteger(data.order) || data.order < 1) {
      errors.push(`文章 ${id} 的 order 必须是正整数`)
    } else if (categoryPath) {
      const orders = articleOrdersByCategory.get(categoryPath) ?? new Map()
      if (orders.has(data.order)) {
        errors.push(`同一系列的文章 order 重复：${orders.get(data.order)} 与 ${id}`)
      } else {
        orders.set(data.order, id)
      }
      articleOrdersByCategory.set(categoryPath, orders)
    }
  }

  for (const raw of article.localLinks) {
    let decoded = raw
    try { decoded = decodeURIComponent(raw) } catch {}
    const cleanTarget = decoded.split(/[?#]/)[0]
    if (!cleanTarget) continue
    const articleDirectory = path.dirname(article.file)
    const target = path.resolve(articleDirectory, cleanTarget)
    if (!isPathInsideDirectory(articleDirectory, target)) {
      errors.push(`文章 ${id} 的本地链接越出文章目录：${raw}`)
    } else if (!fs.existsSync(target) && !/\.md$/i.test(cleanTarget)) {
      warnings.push(`文章 ${id} 的本地资源不存在：${raw}`)
    }
  }
}

for (const article of articles) {
  for (const targetId of article.articleRouteIds) {
    if (!allArticleIds.has(targetId)) {
      errors.push(`文章 ${article.id} 链接到不存在的文章：${targetId}`)
    } else if (!article.draft && !publishedArticleIds.has(targetId)) {
      warnings.push(`文章 ${article.id} 链接到草稿文章：${targetId}`)
    }
  }
}
for (const category of taxonomy.definitions) {
  for (const targetId of category.articleRouteIds) {
    if (!allArticleIds.has(targetId)) {
      errors.push(`分类 ${category.path} 链接到不存在的文章：${targetId}`)
    }
  }
}

for (const category of taxonomy.definitions.filter((item) => item.depth === 3)) {
  if (category.path !== defaultCategoryPath && !categoryArticleCounts.has(category.path)) {
    warnings.push(`三级系列暂时没有已发布文章：${category.path}`)
  }
}

const brand = site.brand ?? {}
if (brand.image) {
  if (typeof brand.image !== 'string' || !brand.image.startsWith('/') || brand.image.includes('..')) {
    errors.push('brand.image 必须是 content/public 下以 / 开头的站内路径，且不能包含 ..')
  } else {
    const brandFile = path.join(path.dirname(ARTICLE_ROOT), 'public', brand.image.replace(/^\/+/, ''))
    if (!fs.existsSync(brandFile)) errors.push(`头像图片不存在：${brandFile}`)
  }
  if (!String(brand.imageAlt ?? '').trim()) errors.push('配置 brand.image 时必须填写 imageAlt')
}
if (brand.imageFit && !['contain', 'cover'].includes(brand.imageFit)) {
  errors.push('brand.imageFit 只能是 contain 或 cover')
}

for (const settingName of ['contentSize', 'homeSize']) {
  const fontSize = site.typography?.[settingName] ?? {}
  for (const key of ['mobile', 'desktop']) {
    const value = fontSize[key]
    if (!Number.isFinite(value) || value < 13 || value > 22) {
      errors.push(`typography.${settingName}.${key} 必须是 13 到 22 之间的数字`)
    }
  }
  if (Number.isFinite(fontSize.mobile) && Number.isFinite(fontSize.desktop) && fontSize.mobile > fontSize.desktop) {
    errors.push(`typography.${settingName}.mobile 不能大于 desktop`)
  }
}

for (const deployError of validateSiteDeploy(site, { required: false }).errors) {
  errors.push(deployError)
}

for (const warning of warnings) console.warn(`WARN: ${warning}`)
if (errors.length) {
  for (const error of errors) console.error(`ERROR: ${error}`)
  console.error(`\n内容检查失败：${errors.length} 个错误，${warnings.length} 个警告。`)
  process.exit(1)
}
const draftNote = store.draftArticles.length ? `，${store.draftArticles.length} 篇草稿` : ''
console.log(`内容检查通过：${taxonomy.definitions.length} 个分类，${store.publishedArticles.length} 篇已发布文章${draftNote}，${warnings.length} 个警告。`)
