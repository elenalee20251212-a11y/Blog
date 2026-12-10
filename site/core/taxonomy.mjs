import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'
import {
  categoryRoute,
  flattenCategoryTree,
  foldPath,
  loadSiteModel,
  posixPath,
  validateCategoryId
} from './model.mjs'
import { renameCaseSafe, rewriteLinksForMove, updateFrontmatterField, writeFileAtomic } from './rewrite.mjs'

const UNDO_FILE_NAME = 'last-taxonomy-undo.json'
const TREE_HEADER = '# 三级分类树。数组中的先后顺序就是网页中的分类顺序。\n# 修改结构后，执行 node blog.mjs u。\n\n'

export function serializeCategoryTree(tree, changes = []) {
  return TREE_HEADER + YAML.stringify({ changes, tree }, { lineWidth: 0 })
}

function parseOperation(raw, index) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error(`changes 的第 ${index + 1} 项格式错误。`)
  }
  const kinds = ['rename', 'move', 'merge', 'remove'].filter((kind) => raw[kind] !== undefined)
  if (kinds.length !== 1) {
    throw new Error(`changes 的第 ${index + 1} 项必须且只能包含 rename、move、merge、remove 之一。`)
  }
  const value = raw[kinds[0]]
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`changes 的第 ${index + 1} 项缺少完整参数。`)
  }
  return { kind: kinds[0], value }
}

function remapSubtreePath(nodesByPath, fromPath, toPath) {
  const affected = [...nodesByPath.values()]
    .filter((node) => node.path === fromPath || node.path.startsWith(`${fromPath}/`))
    .sort((a, b) => a.depth - b.depth)
  if (!affected.length) throw new Error(`找不到分类：${fromPath}`)
  for (const node of affected) nodesByPath.delete(node.path)
  for (const node of affected) {
    const nextPath = toPath + node.path.slice(fromPath.length)
    if (nodesByPath.has(nextPath)) throw new Error(`分类操作产生了重复路径：${nextPath}`)
    const parts = nextPath.split('/')
    node.path = nextPath
    node.id = parts.at(-1)
    node.parentPath = parts.slice(0, -1).join('/')
    node.depth = parts.length
    nodesByPath.set(nextPath, node)
  }
}

function simulateChanges(initialNodes, changes, existingArticlePaths = new Set()) {
  const nodes = new Map(initialNodes.map((node) => [node.path, {
    path: node.path,
    parentPath: node.parentPath,
    id: node.id,
    title: node.title,
    depth: node.depth,
    sourcePath: node.path,
    sourceId: node.id
  }]))
  const merges = new Map()
  const removedSources = new Set()
  const routeReplacements = []
  const directRewrites = new Map()

  const ensureSourceNode = (sourcePath, expectedDepth = null) => {
    if (nodes.has(sourcePath)) return { node: nodes.get(sourcePath), inTree: true }
    const parts = sourcePath.split('/')
    if (expectedDepth !== null && parts.length !== expectedDepth) return null
    if (parts.length < 1 || parts.length > 3) return null
    // 当作者已先把 tree 改成目标结构、再在 changes 中声明旧路径时，允许以旧路径作为来源映射文章与附件。
    const synthetic = {
      path: sourcePath,
      parentPath: parts.slice(0, -1).join('/'),
      id: parts.at(-1),
      title: parts.at(-1),
      depth: parts.length,
      sourcePath,
      sourceId: parts.at(-1)
    }
    return { node: synthetic, inTree: false }
  }

  changes.forEach((raw, index) => {
    const { kind, value } = parseOperation(raw, index)
    if (kind === 'rename') {
      const from = String(value.from ?? '').trim()
      const to = String(value.to ?? '').trim()
      const found = ensureSourceNode(from)
      if (!found) throw new Error(`第 ${index + 1} 项找不到要改名的分类：${from}`)
      const toParts = to.split('/')
      if (toParts.length !== found.node.depth || toParts.some((id) => validateCategoryId(id))) {
        throw new Error(`改名目标必须是同层级的有效分类路径：${to}`)
      }
      if (path.posix.dirname(from) !== path.posix.dirname(to)) {
        throw new Error(`rename 只修改本级标识；更换上级分类请使用 move：${from}`)
      }
      routeReplacements.push({ from: categoryRoute(from), to: categoryRoute(to) })
      if (found.inTree) {
        if (nodes.has(to)) throw new Error(`改名目标已经存在：${to}`)
        remapSubtreePath(nodes, from, to)
      } else {
        if (!nodes.has(to)) throw new Error(`第 ${index + 1} 项的改名目标不在分类树中：${to}`)
        directRewrites.set(from, to)
      }
      return
    }
    if (kind === 'move') {
      const category = String(value.category ?? '').trim()
      const under = String(value.under ?? '').trim()
      const found = ensureSourceNode(category)
      const parent = nodes.get(under)
      if (!found) throw new Error(`第 ${index + 1} 项找不到要移动的分类：${category}`)
      if (!parent || parent.depth !== found.node.depth - 1) {
        throw new Error(`新的上级分类层级不正确：${under}`)
      }
      if (under === category || under.startsWith(`${category}/`)) {
        throw new Error('分类不能移入自己的下级。')
      }
      const to = `${under}/${found.node.id}`
      routeReplacements.push({ from: categoryRoute(category), to: categoryRoute(to) })
      if (found.inTree) {
        if (nodes.has(to)) throw new Error(`移动目标已经存在：${to}`)
        remapSubtreePath(nodes, category, to)
      } else {
        if (!nodes.has(to)) throw new Error(`第 ${index + 1} 项的移动目标不在分类树中：${to}`)
        directRewrites.set(category, to)
      }
      return
    }
    if (kind === 'merge') {
      const from = String(value.from ?? '').trim()
      const into = String(value.into ?? '').trim()
      const found = ensureSourceNode(from, 3)
      const target = nodes.get(into) ?? ensureSourceNode(into, 3)?.node
      if (!found || found.node.depth !== 3) throw new Error(`只能合并第三级分类：${from}`)
      if (!target || target.depth !== 3) throw new Error(`合并目标必须是第三级分类：${into}`)
      if (from === into) throw new Error('分类不能合并到自身。')
      if (found.inTree) nodes.delete(from)
      merges.set(found.node.sourcePath, target.sourcePath)
      routeReplacements.push({ from: categoryRoute(from), to: categoryRoute(into) })
      return
    }
    const category = String(value.category ?? '').trim()
    const found = ensureSourceNode(category)
    if (!found) throw new Error(`第 ${index + 1} 项找不到要删除的分类：${category}`)
    if (found.inTree) {
      for (const node of [...nodes.values()].filter((item) => item.path === category || item.path.startsWith(`${category}/`))) {
        nodes.delete(node.path)
        removedSources.add(node.sourcePath)
      }
    } else {
      removedSources.add(category)
      for (const artPath of existingArticlePaths) {
        if (artPath === category || artPath.startsWith(`${category}/`)) {
          removedSources.add(artPath)
        }
      }
    }
  })

  // 沿合并链（例如 A -> B -> C）与前置改名/移动映射求每个原始分类的最终去向。
  const finalBySource = new Map([...nodes.values()].map((node) => [node.sourcePath, node]))
  const finalPathBySource = new Map([...nodes.values()].map((node) => [node.sourcePath, node.path]))
  for (const [oldPrefix, newPrefix] of directRewrites) {
    finalPathBySource.set(oldPrefix, newPrefix)
    const oldParts = oldPrefix.split('/')
    const newParts = newPrefix.split('/')
    if (oldParts.at(-1) !== newParts.at(-1)) {
      finalBySource.set(oldPrefix, { sourceId: oldParts.at(-1), id: newParts.at(-1), path: newPrefix })
    }
    for (const artPath of existingArticlePaths) {
      if (artPath.startsWith(`${oldPrefix}/`)) {
        finalPathBySource.set(artPath, newPrefix + artPath.slice(oldPrefix.length))
      }
    }
  }
  for (const sourcePath of merges.keys()) {
    let cursor = sourcePath
    const visited = new Set()
    while (merges.has(cursor)) {
      if (visited.has(cursor)) throw new Error(`分类合并存在循环：${sourcePath}`)
      visited.add(cursor)
      cursor = merges.get(cursor)
    }
    if (finalPathBySource.has(cursor)) {
      finalPathBySource.set(sourcePath, finalPathBySource.get(cursor))
    } else if (removedSources.has(cursor)) {
      removedSources.add(sourcePath)
    } else {
      throw new Error(`合并目标不存在：${cursor}`)
    }
  }

  return { nodes, finalBySource, finalPathBySource, removedSources, routeReplacements }
}

function buildTreeFromNodes(nodesMap, originalOrderTree) {
  const byParent = new Map()
  for (const node of nodesMap.values()) {
    const list = byParent.get(node.parentPath) ?? []
    list.push(node)
    byParent.set(node.parentPath, list)
  }
  const rankMap = new Map()
  const collectRanks = (items, parentPath = '') => {
    (items ?? []).forEach((item, index) => {
      const p = parentPath ? `${parentPath}/${item.id}` : item.id
      rankMap.set(p, index)
      if (item.children) collectRanks(item.children, p)
    })
  }
  collectRanks(originalOrderTree)

  const build = (parentPath = '') => (byParent.get(parentPath) ?? [])
    .sort((a, b) => (rankMap.get(a.path) ?? 9999) - (rankMap.get(b.path) ?? 9999) || a.title.localeCompare(b.title, 'zh-CN'))
    .map((node) => ({
      id: node.id,
      title: node.title,
      ...(node.depth < 3 ? { children: build(node.path) } : {})
    }))
  return build()
}

function ensureTreePath(tree, categoryPath) {
  const parts = categoryPath.split('/')
  let level = tree
  let added = false
  parts.forEach((id, depthIndex) => {
    let node = level.find((item) => item.id === id)
    if (!node) {
      node = depthIndex < 2 ? { id, title: id, children: [] } : { id, title: id }
      level.push(node)
      added = true
    }
    if (depthIndex < 2) {
      node.children ??= []
      level = node.children
    }
  })
  return added
}

export function planTaxonomyUpdate(model) {
  const rawTreeDoc = YAML.parse(fs.readFileSync(model.paths.treeConfigPath, 'utf8')) ?? {}
  const changes = Array.isArray(rawTreeDoc.changes) ? rawTreeDoc.changes : []
  const existingArticlePaths = new Set(model.articles.map((article) => article.categoryPath).filter(Boolean))
  const simulation = simulateChanges(model.categories, changes, existingArticlePaths)
  const nextTree = changes.length ? buildTreeFromNodes(simulation.nodes, rawTreeDoc.tree ?? []) : structuredClone(rawTreeDoc.tree ?? [])
  const desired = flattenCategoryTree(nextTree)

  const articleCategoryUpdates = []
  const addedPathsFromArticles = []
  const movedFiles = new Map()
  const categoryDirRenames = []

  for (const [, simNode] of simulation.finalBySource) {
    if (simNode.sourceId !== simNode.id) {
      const oldDir = path.join(model.paths.categoryRoot, simNode.sourceId)
      const newDir = path.join(model.paths.categoryRoot, simNode.id)
      if (fs.existsSync(oldDir)) {
        categoryDirRenames.push({
          fromId: simNode.sourceId,
          toId: simNode.id,
          oldDir,
          newDir
        })
        movedFiles.set(
          foldPath(path.join(oldDir, `${simNode.sourceId}.md`)),
          path.join(newDir, `${simNode.id}.md`)
        )
      }
    }
  }

  for (const article of model.articles) {
    const currentCat = article.categoryPath
    if (!currentCat) throw new Error(`文章 ${article.id} 缺少 category。`)
    const parts = currentCat.split('/')
    if (parts.length !== 3 || parts.some((id) => validateCategoryId(id))) {
      throw new Error(`文章 ${article.id} 的 category 必须是有效的三级分类路径：${currentCat}`)
    }

    if (simulation.finalPathBySource.has(currentCat)) {
      const nextCat = simulation.finalPathBySource.get(currentCat)
      if (nextCat !== currentCat) {
        articleCategoryUpdates.push({ article, from: currentCat, to: nextCat })
      }
      continue
    }

    if (simulation.removedSources.has(currentCat)) {
      throw new Error(`分类 ${currentCat} 仍包含文章 ${article.id}；请先修改文章分类或使用 merge。`)
    }

    if (!desired.byPath.has(currentCat)) {
      if (ensureTreePath(nextTree, currentCat)) {
        addedPathsFromArticles.push(currentCat)
      }
    }
  }

  // 重新校验补齐新分类后的完整三级树，确保无重名 ID。
  const finalTaxonomy = flattenCategoryTree(nextTree)
  const currentDefault = model.site.content.defaultCategory
  if (simulation.removedSources.has(currentDefault) && !simulation.finalPathBySource.has(currentDefault)) {
    throw new Error(`不能删除当前默认分类：${currentDefault}`)
  }
  const nextDefaultCategory = simulation.finalPathBySource.get(currentDefault) ?? currentDefault
  const defaultNode = finalTaxonomy.byPath.get(nextDefaultCategory)
  if (!defaultNode || defaultNode.depth !== 3) {
    throw new Error(`修改后的默认分类无效：${nextDefaultCategory}`)
  }

  // 校验所有文章与分类介绍正文中的分类链接改写计划。
  const categoryUpdateByFile = new Map(
    articleCategoryUpdates.map((item) => [foldPath(item.article.file), item])
  )
  const articleFileWrites = []
  for (const article of model.articles) {
    const catUpdate = categoryUpdateByFile.get(foldPath(article.file))
    let nextRaw = article.raw
    if (catUpdate) {
      nextRaw = updateFrontmatterField(nextRaw, 'category', catUpdate.to)
    }
    if (simulation.routeReplacements.length || movedFiles.size) {
      nextRaw = rewriteLinksForMove(nextRaw, {
        oldSourceFile: article.file,
        newSourceFile: article.file,
        movedFiles,
        routeReplacements: simulation.routeReplacements,
        siteRoot: model.paths.siteRoot
      })
    }
    if (nextRaw !== article.raw) {
      articleFileWrites.push({
        article,
        beforeCategory: article.categoryPath,
        afterCategory: catUpdate?.to ?? article.categoryPath,
        beforeRaw: article.raw,
        afterRaw: nextRaw
      })
    }
  }

  const categoryFileWrites = []
  if (simulation.routeReplacements.length || movedFiles.size) {
    for (const node of model.categories) {
      if (!node.file || !fs.existsSync(node.file)) continue
      const beforeRaw = fs.readFileSync(node.file, 'utf8')
      const targetFile = movedFiles.get(foldPath(node.file)) ?? node.file
      const afterRaw = rewriteLinksForMove(beforeRaw, {
        oldSourceFile: node.file,
        newSourceFile: targetFile,
        movedFiles,
        routeReplacements: simulation.routeReplacements,
        siteRoot: model.paths.siteRoot
      })
      if (afterRaw !== beforeRaw) {
        categoryFileWrites.push({
          file: targetFile,
          relativeFile: posixPath(path.relative(model.paths.siteRoot, targetFile)),
          beforeRaw,
          afterRaw
        })
      }
    }
  }

  const nextTreeText = serializeCategoryTree(nextTree, [])
  const currentTreeText = fs.readFileSync(model.paths.treeConfigPath, 'utf8')
  const treeChanged = changes.length > 0 || addedPathsFromArticles.length > 0 || nextTreeText !== currentTreeText
  const defaultChanged = nextDefaultCategory !== currentDefault
  const hasChanges = treeChanged
    || defaultChanged
    || articleFileWrites.length > 0
    || categoryFileWrites.length > 0
    || categoryDirRenames.length > 0

  return {
    hasChanges,
    changesCount: changes.length,
    nextTree,
    nextTreeText,
    currentTreeText,
    currentDefault,
    nextDefaultCategory,
    defaultChanged,
    addedPathsFromArticles,
    articleCategoryUpdates,
    articleFileWrites,
    categoryFileWrites,
    categoryDirRenames
  }
}

export function applyTaxonomyUpdate(paths) {
  const model = loadSiteModel(paths)
  const plan = planTaxonomyUpdate(model)
  if (!plan.hasChanges) {
    return { changed: false, plan }
  }

  let previousSiteText = null
  let appliedSiteText = null
  if (plan.defaultChanged) {
    previousSiteText = fs.readFileSync(paths.siteConfigPath, 'utf8')
    const doc = YAML.parseDocument(previousSiteText)
    doc.setIn(['content', 'defaultCategory'], plan.nextDefaultCategory)
    appliedSiteText = String(doc)
  }

  const undoRecord = {
    createdAt: new Date().toISOString(),
    previousTreeText: plan.currentTreeText,
    appliedTreeText: plan.nextTreeText,
    previousDefaultCategory: plan.defaultChanged ? plan.currentDefault : null,
    appliedDefaultCategory: plan.defaultChanged ? plan.nextDefaultCategory : null,
    previousSiteText,
    appliedSiteText,
    categoryDirRenames: plan.categoryDirRenames.map(({ fromId, toId }) => ({ fromId, toId })),
    categoryFiles: plan.categoryFileWrites.map((item) => ({
      file: item.relativeFile,
      beforeRaw: item.beforeRaw,
      afterRaw: item.afterRaw
    })),
    articles: plan.articleFileWrites.map((item) => ({
      file: item.article.relativeFile,
      beforeRaw: item.beforeRaw,
      afterRaw: item.afterRaw
    }))
  }

  for (const item of plan.categoryDirRenames) {
    renameCaseSafe(item.oldDir, item.newDir)
    const oldMd = path.join(item.newDir, `${item.fromId}.md`)
    const newMd = path.join(item.newDir, `${item.toId}.md`)
    if (fs.existsSync(oldMd)) renameCaseSafe(oldMd, newMd)
  }

  for (const write of plan.categoryFileWrites) {
    writeFileAtomic(write.file, write.afterRaw, 'utf8')
  }

  for (const write of plan.articleFileWrites) {
    writeFileAtomic(write.article.file, write.afterRaw, 'utf8')
  }

  if (plan.defaultChanged && appliedSiteText !== null) {
    writeFileAtomic(paths.siteConfigPath, appliedSiteText, 'utf8')
  }

  writeFileAtomic(paths.treeConfigPath, plan.nextTreeText, 'utf8')
  writeFileAtomic(
    path.join(paths.cacheRoot, UNDO_FILE_NAME),
    JSON.stringify(undoRecord, null, 2),
    'utf8'
  )

  return { changed: true, plan }
}

export function undoTaxonomyUpdate(paths) {
  const undoFile = path.join(paths.cacheRoot, UNDO_FILE_NAME)
  if (!fs.existsSync(undoFile)) {
    throw new Error('没有可以撤销的分类修改记录。')
  }
  const record = JSON.parse(fs.readFileSync(undoFile, 'utf8'))

  // 撤销前检查是否被手工再次修改，避免覆盖用户后来的编辑。
  const conflicts = []
  if (fs.readFileSync(paths.treeConfigPath, 'utf8') !== record.appliedTreeText) {
    conflicts.push('category-tree.yml')
  }
  if (record.appliedSiteText !== null && record.appliedSiteText !== undefined) {
    if (fs.readFileSync(paths.siteConfigPath, 'utf8') !== record.appliedSiteText) {
      conflicts.push('site.yml')
    }
  }
  for (const item of [...(record.articles ?? []), ...(record.categoryFiles ?? [])]) {
    const abs = path.resolve(paths.siteRoot, item.file)
    if (!fs.existsSync(abs) || fs.readFileSync(abs, 'utf8') !== item.afterRaw) {
      conflicts.push(item.file)
    }
  }
  if (conflicts.length) {
    throw new Error(`上次分类更新后下列文件又被修改，为避免覆盖新内容本次未撤销：${conflicts.join('、')}`)
  }

  for (const item of record.categoryFiles ?? []) {
    const abs = path.resolve(paths.siteRoot, item.file)
    writeFileAtomic(abs, item.beforeRaw, 'utf8')
  }

  for (const rename of [...(record.categoryDirRenames ?? [])].reverse()) {
    const curDir = path.join(paths.categoryRoot, rename.toId)
    const origDir = path.join(paths.categoryRoot, rename.fromId)
    if (fs.existsSync(curDir)) {
      const curMd = path.join(curDir, `${rename.toId}.md`)
      const origMd = path.join(curDir, `${rename.fromId}.md`)
      if (fs.existsSync(curMd)) renameCaseSafe(curMd, origMd)
      renameCaseSafe(curDir, origDir)
    }
  }

  for (const item of record.articles ?? []) {
    const abs = path.resolve(paths.siteRoot, item.file)
    writeFileAtomic(abs, item.beforeRaw, 'utf8')
  }

  if (record.previousSiteText) {
    writeFileAtomic(paths.siteConfigPath, record.previousSiteText, 'utf8')
  } else if (record.previousDefaultCategory) {
    const doc = YAML.parseDocument(fs.readFileSync(paths.siteConfigPath, 'utf8'))
    doc.setIn(['content', 'defaultCategory'], record.previousDefaultCategory)
    writeFileAtomic(paths.siteConfigPath, String(doc), 'utf8')
  }

  writeFileAtomic(paths.treeConfigPath, record.previousTreeText, 'utf8')
  fs.unlinkSync(undoFile)

  return {
    restoredArticles: (record.articles ?? []).length,
    restoredCategoryDirs: (record.categoryDirRenames ?? []).length
  }
}
