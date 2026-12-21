/**
 * @fileoverview 文章日常维护命令核心实现（新建文章/草稿、重命名、移动本地分组、取消草稿公开与文章搜索）。
 *
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 *
 * 本模块位于依赖图第 4 层（调用 `core/fs-safe.mjs`、`core/model.mjs`、`core/rewrite.mjs`），
 * 作为固定边界的黑盒模块对外提供以下 5 个高内聚的文章业务接口：
 * 1. `createNewArticle`：在写锁与事务回滚保护下新建空文章或草稿（使用本地日期、拦重名与 `slug` 冲突及跨平台分组目录大小写碰撞）；
 * 2. `renameArticle`：在写锁与事务回滚保护下重命名文章文件夹与主文件（先拦截目录内同名辅助 `.md` 覆盖风险），
 *    并同步改写全站所有 `.md`（含辅助 `.md`、相对链接与 `/Blog/` 链接）；
 * 3. `groupArticle`：在写锁与事务回滚保护下移动文章到本地分组目录（不改网址和分类），并同步重算全站引用；
 * 4. `publishArticle`：在写锁与事务回滚保护下无损移除 `draft: true`（保留原文件注释与换行符）；
 * 5. `searchArticles`：只读按关键词和草稿范围筛选并排序文章列表。
 *
 * 隐藏在模块内部的实现细节（调用方不得直接依赖）：
 * - 目标路径解析、跨 Windows/Linux 一致的中间分组目录与同级条目大小写碰撞检测；
 * - 禁止在现有文章文件夹内部建文、禁止对重名损坏状态盲目改写、禁止改名覆盖文章文件夹内既有辅助 `.md`；
 * - 忽略大小写的全站 `id` 与自定义 `slug` 双重冲突检测；
 * - 文章文件夹及其中全部文件的移动前后映射表收集、全站 `.md` 扫描改写与 `FileTransaction` 失败倒序回滚。
 */
import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'
import { FileTransaction, localDateString, withWriteLock } from '../core/fs-safe.mjs'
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
import { removeFrontmatterField, rewriteLinksForMove } from '../core/rewrite.mjs'

// ============================================================================
// 1. 路径解析、重名与 slug 冲突拦截以及内部移动映射辅助
// 保障功能：校验文章路径合法性、跨 Windows/Linux 拦截中间分组目录大小写碰撞与现有文章目录嵌套、
// 拦截重名损坏状态、阻止改名覆盖文章文件夹内同名辅助 `.md`、检查全站 `id` 与 `slug` 双重冲突。
// 最后修改：第 107 轮对话（2026-12-18 03:06）
// ============================================================================

/**
 * 内部辅助：解析用户输入的 `[本地分组/]<文章文件名>` 为 `{ id, group }` 并校验每段合法性。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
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

/**
 * 内部辅助：检查父目录中是否存在与指定名称忽略大小写重名的已有条目（跨 Windows/Linux 一致拦截）。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function findCaseInsensitiveEntry(parentDir, name) {
  if (!fs.existsSync(parentDir)) return null
  const folded = foldKey(name)
  for (const entry of fs.readdirSync(parentDir)) {
    if (foldKey(entry) === folded) {
      return { name: entry, fullPath: path.join(parentDir, entry) }
    }
  }
  return null
}

/**
 * 内部辅助：逐级检查目标本地分组目录合法性：
 * 1. 不得经过任何现有文章文件夹内部；
 * 2. 若某一级分组目录在磁盘上已存在但大小写不同（如已有 `Course` 却传入 `course`）或被普通文件占用，立即报错，
 *    避免在 Linux 上建出仅大小写不同的双份分组目录导致同步到 Windows 时碰撞。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function ensureGroupingDir(model, articleRoot, group) {
  if (!group) return articleRoot
  const articleDirSet = new Set(model.articles.map((item) => foldPath(item.dir)))
  let cursor = articleRoot
  for (const segment of group.split('/')) {
    const existing = findCaseInsensitiveEntry(cursor, segment)
    const nextCursor = path.join(cursor, segment)
    if (existing) {
      if (existing.name !== segment) {
        throw new Error(
          `分组目录与磁盘现有目录仅大小写不同（Linux/Windows 会冲突）：`
          + `输入了 ${segment}，现有目录为 ${existing.name}`
        )
      }
      if (!fs.statSync(existing.fullPath).isDirectory()) {
        throw new Error(`分组路径被普通文件占用：${existing.name}`)
      }
    }
    const bundleFile = path.join(nextCursor, `${segment}.md`)
    if (articleDirSet.has(foldPath(nextCursor)) || fs.existsSync(bundleFile)) {
      throw new Error(`分组路径经过现有文章文件夹 ${segment}，不能在文章文件夹内部新建或移入文章。`)
    }
    cursor = nextCursor
  }
  if (!isPathInside(articleRoot, cursor)) {
    throw new Error(`分组路径越出文章根目录：${group}`)
  }
  return cursor
}

/**
 * 内部辅助：按精确 ID 查找唯一文章；若仓库中存在忽略大小写重名文章，拒绝盲目操作并报出冲突路径。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function resolveUniqueArticle(model, id) {
  const folded = foldKey(id)
  const sameFolded = model.articles.filter((item) => foldKey(item.id) === folded)
  if (sameFolded.length > 1) {
    throw new Error(
      `发现多篇重名或仅大小写不同的文章（${sameFolded.map((item) => item.relativeFile).join(' 与 ')}），`
      + '请先手工解决重名冲突后再执行文章管理命令。'
    )
  }
  const exact = sameFolded.find((item) => item.id === id)
  if (!exact) {
    throw new Error(`找不到文章：${id}`)
  }
  return exact
}

/**
 * 内部辅助：校验新文章名称在全站范围内既不与任何现有文章 `id` 冲突，也不与任何现有文章自定义 `slug` 冲突（忽略大小写）。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function ensureArticleIdentityAvailable(model, candidateId, excludedArticle = null) {
  const folded = foldKey(candidateId)
  for (const item of model.articles) {
    if (excludedArticle && item.file === excludedArticle.file) continue
    if (foldKey(item.id) === folded) {
      throw new Error(`文章文件名与现有文章冲突：${candidateId} 与 ${item.id}（不能重复或仅大小写不同）。`)
    }
    if (foldKey(item.slug) === folded) {
      throw new Error(`文章文件名与现有文章的自定义 slug 网址冲突：${candidateId} 与 ${item.id}（slug: ${item.slug}）。`)
    }
  }
}

/**
 * 内部辅助：构建文章文件夹及其中全部文件移动或改名后的“旧绝对路径 -> 新绝对路径”与反向映射表（使用普通绝对路径键）。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function collectArticleFilesMoveMaps(oldDir, newDir, renamedMain = null) {
  const movedFiles = new Map()
  const sourceMoves = new Map()
  for (const newFile of walkFiles(newDir)) {
    if (renamedMain && foldPath(newFile) === foldPath(renamedMain.newFile)) {
      movedFiles.set(renamedMain.oldFile, renamedMain.newFile)
      sourceMoves.set(foldPath(renamedMain.newFile), renamedMain.oldFile)
      continue
    }
    const rel = path.relative(newDir, newFile)
    const oldFile = path.join(oldDir, rel)
    movedFiles.set(oldFile, newFile)
    sourceMoves.set(foldPath(newFile), oldFile)
  }
  return { movedFiles, sourceMoves }
}

/**
 * 内部辅助：在事务保护下扫描全站所有 `.md` 文件（含主文、辅助 `appendix.md` 与分类介绍）并重写受影响的站内引用。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function rewriteAllMarkdownLinksInTx(tx, paths, { movedFiles, sourceMoves, routeReplacements = [], basePath = '' }) {
  let changedFiles = 0
  const allMd = walkFiles(paths.contentRoot).filter((file) => /\.md$/i.test(file))
  for (const file of allMd) {
    const before = fs.readFileSync(file, 'utf8')
    const previousSource = sourceMoves.get(foldPath(file)) ?? file
    const after = rewriteLinksForMove(before, {
      oldSourceFile: previousSource,
      newSourceFile: file,
      movedFiles,
      routeReplacements,
      siteRoot: paths.siteRoot,
      basePath
    })
    if (after !== before) {
      tx.writeFile(file, after, 'utf8')
      changedFiles += 1
    }
  }
  return changedFiles
}

// ============================================================================
// 2. 文章新建、改名、移分组与公开（全部在写锁与事务回滚保护下执行）
// 保障功能：本地时区建文、防重名与 slug 冲突、防止改名覆盖目录内同名辅助 `.md`、
// 改名/移分组同步全站引用（含辅助 `.md`、相对链接与 `/Blog/`）、任意步骤失败自动倒序恢复磁盘原状。
// 最后修改：第 107 轮对话（2026-12-18 03:06）
// ============================================================================

/**
 * 在写锁与事务保护下新建空文章或草稿，默认归入 `site.yml` 指定的第三级默认分类，日期使用本地时区。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 *
 * @param {ReturnType<import('../core/model.mjs').createSitePaths>} paths 站点路径集合。
 * @param {string} rawTarget `[本地分组/]<文章文件名>`。
 * @param {{ draft?: boolean }} [options] 为 true 时写入 `draft: true`。
 * @returns {{ id: string, draft: boolean, file: string, relativeFile: string, route: string }}
 * @throws {Error} 名称非法、与现有文章 id/slug 冲突、默认分类无效、分组大小写冲突或目标目录已存在时抛错。
 */
export function createNewArticle(paths, rawTarget, { draft = false } = {}) {
  return withWriteLock(paths.siteRoot, () => {
    const model = loadSiteModel(paths)
    const { id, group } = parseArticleTarget(rawTarget)
    ensureArticleIdentityAvailable(model, id)

    const defaultCat = model.site.content.defaultCategory
    const catNode = model.categoriesByPath.get(defaultCat)
    if (!catNode || catNode.depth !== 3) {
      throw new Error(`site.yml 中的默认分类无效（必须指向第三级分类）：${defaultCat || '空'}`)
    }

    const parentDir = ensureGroupingDir(model, paths.articleRoot, group)
    const articleDir = path.join(parentDir, id)
    const articleFile = path.join(articleDir, `${id}.md`)
    const existingSibling = findCaseInsensitiveEntry(parentDir, id)
    if (existingSibling) {
      throw new Error(`目标目录已存在（或仅大小写不同）：${posixPath(path.relative(paths.siteRoot, existingSibling.fullPath))}`)
    }

    const frontmatter = {
      title: id,
      date: localDateString(),
      category: defaultCat,
      ...(draft ? { draft: true } : {})
    }
    const content = `---\n${YAML.stringify(frontmatter).trim()}\n---\n\n`
    const tx = new FileTransaction()
    try {
      tx.mkdir(articleDir)
      tx.writeFile(articleFile, content, 'utf8')
    } catch (error) {
      tx.rollback()
      throw error
    }

    return {
      id,
      draft,
      file: articleFile,
      relativeFile: posixPath(path.relative(paths.siteRoot, articleFile)),
      route: articleRoute(id)
    }
  })
}

/**
 * 在写锁与多文件回滚事务保护下重命名文章文件夹与主 Markdown 文件，并同步更新全站全部相关引用。
 * 写盘前先拦截文章文件夹内已有同名辅助 `.md`（防止覆盖销毁用户文件）；若中途任意一步写盘失败，自动倒序恢复原状。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 *
 * @param {ReturnType<import('../core/model.mjs').createSitePaths>} paths 站点路径集合。
 * @param {string} oldId 原文章文件名。
 * @param {string} newId 新文章文件名。
 * @returns {{ oldId: string, newId: string, relativeFile: string, route: string, updatedLinks: number }}
 * @throws {Error} 找不到原文章、存在重名损坏、新名称非法、与现有文章 id/slug 冲突或目录内存在同名辅助文件时抛错。
 */
export function renameArticle(paths, oldId, newId) {
  return withWriteLock(paths.siteRoot, () => {
    const model = loadSiteModel(paths)
    const article = resolveUniqueArticle(model, oldId)
    const nameError = validateArticleName(newId)
    if (nameError) throw new Error(nameError)
    if (oldId === newId) throw new Error('新文章文件名与原名相同。')
    ensureArticleIdentityAvailable(model, newId, article)

    const oldDir = article.dir
    const parentDir = path.dirname(oldDir)
    const newDir = path.join(parentDir, newId)
    const existingSibling = findCaseInsensitiveEntry(parentDir, newId)
    if (existingSibling && foldPath(existingSibling.fullPath) !== foldPath(oldDir)) {
      throw new Error(`目标目录已存在（或仅大小写不同）：${posixPath(path.relative(paths.siteRoot, existingSibling.fullPath))}`)
    }

    // Why: 若文章文件夹内已存在与新主文件名同名（或仅大小写不同）的其他辅助文件（如 B.md），
    // 直接把 A.md 改名为 B.md 会永久覆盖销毁该辅助文件，必须在任何落盘前拦截。
    const conflictingInnerFile = findCaseInsensitiveEntry(oldDir, `${newId}.md`)
    if (conflictingInnerFile && foldPath(conflictingInnerFile.fullPath) !== foldPath(article.file)) {
      throw new Error(
        `文章文件夹内已存在同名文件 ${conflictingInnerFile.name}，无法将主文件重命名为 ${newId}.md（避免覆盖现有文件）。`
      )
    }

    const oldMainAfterDirMove = path.join(newDir, `${oldId}.md`)
    const newMain = path.join(newDir, `${newId}.md`)
    const hasExplicitSlug = Boolean(String(article.frontmatter?.slug ?? '').trim())
    const routeReplacements = hasExplicitSlug
      ? []
      : [{ from: articleRoute(oldId), to: articleRoute(newId) }]
    const basePath = model.site.deploy?.basePath ?? ''

    const tx = new FileTransaction()
    let updatedLinks = 0
    try {
      tx.rename(oldDir, newDir)
      tx.rename(oldMainAfterDirMove, newMain)
      const { movedFiles, sourceMoves } = collectArticleFilesMoveMaps(oldDir, newDir, {
        oldFile: article.file,
        newFile: newMain
      })
      updatedLinks = rewriteAllMarkdownLinksInTx(tx, paths, {
        movedFiles,
        sourceMoves,
        routeReplacements,
        basePath
      })
    } catch (error) {
      tx.rollback()
      throw error
    }

    return {
      oldId,
      newId,
      relativeFile: posixPath(path.relative(paths.siteRoot, newMain)),
      route: hasExplicitSlug ? article.route : articleRoute(newId),
      updatedLinks
    }
  })
}

/**
 * 在写锁与多文件回滚事务保护下将文章文件夹移动到指定本地分组目录（网址与分类不变），并重算全站相对引用。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 *
 * @param {ReturnType<import('../core/model.mjs').createSitePaths>} paths 站点路径集合。
 * @param {string} id 文章文件名。
 * @param {string} rawGroup 目标本地分组相对路径（`.` 表示移回 `content/articles/` 根目录）。
 * @returns {{ id: string, unchanged: boolean, relativeFile: string, route: string, updatedLinks: number }}
 * @throws {Error} 找不到文章、分组路径非法、分组大小写碰撞或目标目录已存在时抛错。
 */
export function groupArticle(paths, id, rawGroup) {
  return withWriteLock(paths.siteRoot, () => {
    const model = loadSiteModel(paths)
    const article = resolveUniqueArticle(model, id)
    const group = normalizeGroupPath(rawGroup)
    const targetParent = ensureGroupingDir(model, paths.articleRoot, group)
    const newDir = path.join(targetParent, id)
    if (foldPath(article.dir) === foldPath(newDir)) {
      return { id, unchanged: true, relativeFile: article.relativeFile, route: article.route, updatedLinks: 0 }
    }
    const existingSibling = findCaseInsensitiveEntry(targetParent, id)
    if (existingSibling) {
      throw new Error(`目标目录已存在（或仅大小写不同）：${posixPath(path.relative(paths.siteRoot, existingSibling.fullPath))}`)
    }

    const newMain = path.join(newDir, `${id}.md`)
    const tx = new FileTransaction()
    let updatedLinks = 0
    try {
      tx.mkdir(targetParent)
      tx.rename(article.dir, newDir)
      const { movedFiles, sourceMoves } = collectArticleFilesMoveMaps(article.dir, newDir)
      updatedLinks = rewriteAllMarkdownLinksInTx(tx, paths, {
        movedFiles,
        sourceMoves,
        basePath: model.site.deploy?.basePath ?? ''
      })
    } catch (error) {
      tx.rollback()
      throw error
    }

    return {
      id,
      unchanged: false,
      relativeFile: posixPath(path.relative(paths.siteRoot, newMain)),
      route: article.route,
      updatedLinks
    }
  })
}

/**
 * 在写锁与事务保护下移除草稿文章的 `draft: true` 标记（保留原有注释与换行符），使其进入公开站点范围。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 *
 * @param {ReturnType<import('../core/model.mjs').createSitePaths>} paths 站点路径集合。
 * @param {string} id 文章文件名。
 * @returns {{ id: string, alreadyPublished: boolean, relativeFile: string, route: string }}
 * @throws {Error} 找不到文章或存在重名损坏时抛错。
 */
export function publishArticle(paths, id) {
  return withWriteLock(paths.siteRoot, () => {
    const model = loadSiteModel(paths)
    const article = resolveUniqueArticle(model, id)
    if (!article.draft) {
      return { id: article.id, alreadyPublished: true, relativeFile: article.relativeFile, route: article.route }
    }
    const nextRaw = removeFrontmatterField(article.raw, 'draft')
    const tx = new FileTransaction()
    try {
      tx.writeFile(article.file, nextRaw, 'utf8')
    } catch (error) {
      tx.rollback()
      throw error
    }
    return { id: article.id, alreadyPublished: false, relativeFile: article.relativeFile, route: article.route }
  })
}

// ============================================================================
// 3. 文章只读检索
// 保障功能：按标题、文件名、slug、分组、路径、分类名称与标签做忽略大小写检索，支持仅查草稿。
// 最后修改：第 107 轮对话（2026-12-18 03:06）
// ============================================================================

/**
 * 在已加载的站点模型中按关键词检索文章列表（严格只读）。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 *
 * @param {ReturnType<typeof loadSiteModel>} model 已加载的站点模型。
 * @param {string} [keyword=''] 检索关键词（空串返回全部）。
 * @param {{ draftsOnly?: boolean }} [options] 为 true 时仅检索草稿。
 * @returns {Array<{ id: string, title: string, draft: boolean, categoryPath: string, categoryTitle: string, relativeFile: string, route: string }>}
 */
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
