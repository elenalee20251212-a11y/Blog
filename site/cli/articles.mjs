import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'
import {
  articleRoute,
  foldKey,
  foldPath,
  isPathInside,
  loadSiteModel,
  normalizeGroupPath,
  posixPath,
  validateArticleName,
  walkFiles
} from '../core/model.mjs'
import { removeFrontmatterField, renameCaseSafe, rewriteLinksForMove, writeFileAtomic } from '../core/rewrite.mjs'

function todayDate() {
  return new Date().toISOString().slice(0, 10)
}

export function quoteForShell(value) {
  return /\s/.test(value) ? `"${value}"` : value
}

function parseArticleTarget(rawTarget) {
  const cleaned = String(rawTarget ?? '').trim().replaceAll('\\', '/').replace(/^\/+|\/+$/g, '')
  if (!cleaned) throw new Error('缺少文章文件名。')
  const parts = cleaned.split('/').filter(Boolean)
  const id = parts.at(-1) ?? ''
  const nameError = validateArticleName(id)
  if (nameError) throw new Error(nameError)
  const group = normalizeGroupPath(parts.slice(0, -1).join('/'))
  return { id, group }
}

function ensureGroupingDir(articleRoot, group) {
  if (!group) return articleRoot
  let cursor = articleRoot
  for (const segment of group.split('/')) {
    cursor = path.join(cursor, segment)
    const bundleFile = path.join(cursor, `${segment}.md`)
    if (fs.existsSync(bundleFile)) {
      throw new Error(`分组路径经过现有文章文件夹 ${segment}，不能在文章文件夹内部新建文章。`)
    }
  }
  if (!isPathInside(articleRoot, cursor)) {
    throw new Error(`分组路径越出文章根目录：${group}`)
  }
  return cursor
}

function ensureArticleIdAvailable(model, id, excludedId = '') {
  const folded = foldKey(id)
  const conflict = model.articles.find((item) => item.id !== excludedId && foldKey(item.id) === folded)
  if (conflict) {
    throw new Error(`文章文件名与现有文章冲突：${id} 与 ${conflict.id}（不能重复或仅大小写不同）。`)
  }
}

export function createNewArticle(paths, rawTarget, { draft = false } = {}) {
  const model = loadSiteModel(paths)
  const { id, group } = parseArticleTarget(rawTarget)
  ensureArticleIdAvailable(model, id)

  const defaultCat = model.site.content.defaultCategory
  const catNode = model.categoriesByPath.get(defaultCat)
  if (!catNode || catNode.depth !== 3) {
    throw new Error(`site.yml 中的默认分类无效（必须指向第三级分类）：${defaultCat || '空'}`)
  }

  const parentDir = ensureGroupingDir(paths.articleRoot, group)
  const articleDir = path.join(parentDir, id)
  const articleFile = path.join(articleDir, `${id}.md`)
  if (fs.existsSync(articleDir)) {
    throw new Error(`目标目录已存在：${posixPath(path.relative(paths.siteRoot, articleDir))}`)
  }

  const frontmatter = {
    title: id,
    date: todayDate(),
    category: defaultCat,
    ...(draft ? { draft: true } : {})
  }
  const content = `---\n${YAML.stringify(frontmatter).trim()}\n---\n\n`
  fs.mkdirSync(articleDir, { recursive: true })
  writeFileAtomic(articleFile, content, 'utf8')

  return {
    id,
    draft,
    file: articleFile,
    relativeFile: posixPath(path.relative(paths.siteRoot, articleFile)),
    route: articleRoute(id)
  }
}

function collectBundleMoveMaps(oldDir, newDir, renamedMain = null) {
  const movedFiles = new Map()
  const sourceMoves = new Map()
  for (const newFile of walkFiles(newDir)) {
    if (renamedMain && foldPath(newFile) === foldPath(renamedMain.newFile)) {
      movedFiles.set(foldPath(renamedMain.oldFile), renamedMain.newFile)
      sourceMoves.set(foldPath(renamedMain.newFile), renamedMain.oldFile)
      continue
    }
    const rel = path.relative(newDir, newFile)
    const oldFile = path.join(oldDir, rel)
    movedFiles.set(foldPath(oldFile), newFile)
    sourceMoves.set(foldPath(newFile), oldFile)
  }
  return { movedFiles, sourceMoves }
}

function rewriteAllMarkdownLinks(paths, { movedFiles, sourceMoves, routeReplacements = [] }) {
  let changedFiles = 0
  const allMd = walkFiles(paths.contentRoot).filter((file) => file.endsWith('.md'))
  for (const file of allMd) {
    const before = fs.readFileSync(file, 'utf8')
    const previousSource = sourceMoves.get(foldPath(file)) ?? file
    const after = rewriteLinksForMove(before, {
      oldSourceFile: previousSource,
      newSourceFile: file,
      movedFiles,
      routeReplacements,
      siteRoot: paths.siteRoot
    })
    if (after !== before) {
      writeFileAtomic(file, after, 'utf8')
      changedFiles += 1
    }
  }
  return changedFiles
}

export function renameArticle(paths, oldId, newId) {
  const model = loadSiteModel(paths)
  const article = model.articlesById.get(oldId)
  if (!article) throw new Error(`找不到文章：${oldId}`)
  const nameError = validateArticleName(newId)
  if (nameError) throw new Error(nameError)
  if (oldId === newId) throw new Error('新文章文件名与原名相同。')
  ensureArticleIdAvailable(model, newId, oldId)

  const oldDir = article.dir
  const newDir = path.join(path.dirname(oldDir), newId)
  if (fs.existsSync(newDir) && foldPath(oldDir) !== foldPath(newDir)) {
    throw new Error(`目标目录已存在：${posixPath(path.relative(paths.siteRoot, newDir))}`)
  }

  renameCaseSafe(oldDir, newDir)
  const oldMainAfterDirMove = path.join(newDir, `${oldId}.md`)
  const newMain = path.join(newDir, `${newId}.md`)
  renameCaseSafe(oldMainAfterDirMove, newMain)

  const { movedFiles, sourceMoves } = collectBundleMoveMaps(oldDir, newDir, {
    oldFile: article.file,
    newFile: newMain
  })
  const hasExplicitSlug = Boolean(String(article.frontmatter?.slug ?? '').trim())
  const routeReplacements = hasExplicitSlug
    ? []
    : [{ from: articleRoute(oldId), to: articleRoute(newId) }]

  const updatedLinks = rewriteAllMarkdownLinks(paths, { movedFiles, sourceMoves, routeReplacements })
  return {
    oldId,
    newId,
    relativeFile: posixPath(path.relative(paths.siteRoot, newMain)),
    route: hasExplicitSlug ? article.route : articleRoute(newId),
    updatedLinks
  }
}

export function groupArticle(paths, id, rawGroup) {
  const model = loadSiteModel(paths)
  const article = model.articlesById.get(id)
  if (!article) throw new Error(`找不到文章：${id}`)
  const group = normalizeGroupPath(rawGroup)
  const targetParent = ensureGroupingDir(paths.articleRoot, group)
  const newDir = path.join(targetParent, id)
  if (foldPath(article.dir) === foldPath(newDir)) {
    return { id, unchanged: true, relativeFile: article.relativeFile, route: article.route, updatedLinks: 0 }
  }
  if (fs.existsSync(newDir)) {
    throw new Error(`目标目录已存在：${posixPath(path.relative(paths.siteRoot, newDir))}`)
  }

  renameCaseSafe(article.dir, newDir)
  const newMain = path.join(newDir, `${id}.md`)
  const { movedFiles, sourceMoves } = collectBundleMoveMaps(article.dir, newDir)
  const updatedLinks = rewriteAllMarkdownLinks(paths, { movedFiles, sourceMoves })
  return {
    id,
    unchanged: false,
    relativeFile: posixPath(path.relative(paths.siteRoot, newMain)),
    route: article.route,
    updatedLinks
  }
}

export function publishArticle(paths, id) {
  const model = loadSiteModel(paths)
  const article = model.articlesById.get(id)
  if (!article) throw new Error(`找不到文章：${id}`)
  if (!article.draft) {
    return { id: article.id, alreadyPublished: true, relativeFile: article.relativeFile, route: article.route }
  }
  const nextRaw = removeFrontmatterField(article.raw, 'draft')
  writeFileAtomic(article.file, nextRaw, 'utf8')
  return { id: article.id, alreadyPublished: false, relativeFile: article.relativeFile, route: article.route }
}

export function searchArticles(model, keyword = '', { draftsOnly = false } = {}) {
  const needle = foldKey(String(keyword ?? '').trim())
  const list = draftsOnly ? model.draftArticles : model.articles
  return list
    .filter((article) => {
      if (!needle) return true
      const cat = model.categoriesByPath.get(article.categoryPath)
      const lineageTitles = cat ? cat.lineage.map((item) => item.title) : []
      const haystack = foldKey([
        article.title,
        article.id,
        article.slug,
        article.group,
        article.relativeFile,
        article.categoryPath,
        ...lineageTitles,
        ...article.tags
      ].join(' '))
      return haystack.includes(needle)
    })
    .map((article) => {
      const cat = model.categoriesByPath.get(article.categoryPath)
      return {
        id: article.id,
        title: article.title,
        draft: article.draft,
        categoryPath: article.categoryPath,
        categoryTitle: cat ? cat.lineage.map((i) => i.title).join(' / ') : '未分类',
        relativeFile: article.relativeFile,
        route: article.route
      }
    })
    .sort((a, b) => a.categoryPath.localeCompare(b.categoryPath) || a.title.localeCompare(b.title, 'zh-CN'))
}
