/**
 * @fileoverview 分类树同步规划、应用与多步撤销（`node blog.mjs u` 与 `node blog.mjs undo [数字]` 的核心实现）。
 *
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 *
 * 本模块位于依赖图第 3 层（仅调用第 1 层 `fs-safe.mjs`/`markdown-scan.mjs` 与第 2 层 `model.mjs`/`rewrite.mjs`，
 * 不横向依赖同层其他模块），作为固定边界的黑盒模块对外只暴露以下 2 个固定接口：
 * 1. `applyTaxonomyUpdate(paths, { dryRun = false } = {})`：
 *    统一应用 `category-tree.yml` 中的多步 `changes`（改名/移动/合并/删除）与文章新分类补建，
 *    同步更新全站受影响的 `.md` 文件与 `site.yml` 默认分类，仅返回精简的变更摘要 `{ changed, summary }`；
 *    `dryRun: true` 时严格只读零写盘，`dryRun: false` 时在排他写锁与失败回滚保护下落盘并记录多步撤销历史；
 * 2. `undoTaxonomyUpdate(paths, { steps = 1 } = {})`：
 *    连续撤销最近 1 至 10 步分类更新，仅返回精简的恢复计数 `{ undoneSteps, remainingSteps, restoredFiles, restoredCategoryDirs }`；
 *    落盘前先全量核对配置文件、全部改写文件与分类目录状态，存在手工修改冲突即拒绝覆盖。
 *
 * 本模块保障的全部核心功能：
 * - 统一多步变更求值模型（无论由工具改树还是作者先手改树再写多步 `changes`，均按顺序求值并校验最终路径存在）；
 * - 改名或移动父级与子级分类时，严格保持同级与下级子分类原有的先后顺序；
 * - 顺序推演并校验实际落盘目录状态，正确支持先改走旧名或删掉占位目录后再由另一分类复用该名称、多步互换、
 *   `rename+merge`、`rename+remove` 及 Linux 大小写主文件改名，同时防止合并后原地保留的非空目录与后续改名撞名；
 * - 删除分类前按全部原始被删路径拦截站内网址、普通相对路径 Markdown 链接、嵌套图片链接与双括号引用；
 *   拦住未写 `changes` 擅改树路径；清理空/占位旧目录并保护非空旧目录；
 * - 分类无变动时零写盘、完整保留 `category-tree.yml` 中的作者注释与 CRLF/LF 换行符；
 * - 多步撤销历史损坏时落盘前即报明确文件名错误，历史写入与占位目录删除均受严格逆序回滚保护，无静默空 `catch {}`。
 *
 * 隐藏在模块内部的实现细节（调用方不得直接依赖）：
 * - `category-tree.yml` 序列化头注释、多步顺序路径求值器、节点原父路径（`sourceParentPath`/`sourcePath`）排序映射与内部完整执行计划结构；
 * - 顺序虚拟目录状态机、物理落盘顺序校验、占位目录内容判定与 base64 内存快照、待删目录自动排除出正文改写；
 * - 多步撤销虚拟目录映射（跟踪真实磁盘目录名、真实主文件名与被删占位目录内容回填）以及 `.cache/taxonomy-undo-history.json`（兼容旧单步文件迁移）。
 */
import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'
import {
  FileTransaction,
  decodeLocalPath,
  detectEol,
  findCaseInsensitiveEntry,
  foldKey,
  foldPath,
  isPathInside,
  normalizeEol,
  posixPath,
  splitRouteSegments,
  stripBasePath,
  walkFiles,
  withWriteLock
} from './fs-safe.mjs'
import { collectAllMarkdownLinks } from './markdown-scan.mjs'
import {
  categoryRoute,
  flattenCategoryTree,
  loadSiteModel,
  validateCategoryId
} from './model.mjs'
import {
  findWikilinks,
  resolveWikilinkPath,
  rewriteLinksForMove,
  updateFrontmatterField
} from './rewrite.mjs'

// ============================================================================
// 1. 模块内部常量、占位内容判定与 YAML 序列化辅助
// 保障功能：复用第 1 层 `fs-safe.mjs` 跨平台目录项查找与路径解码，严格区分占位与作者手写分类目录
// （避免水平线 `---` 误删）、占位目录内存快照与恢复、保留原文件换行符的分类树序列化。
// 最后修改：第 112 轮对话（2026-12-21 07:25）
// ============================================================================

const UNDO_HISTORY_FILE = 'taxonomy-undo-history.json'
const LEGACY_UNDO_FILE = 'last-taxonomy-undo.json'
const MAX_UNDO_STEPS = 10
const TREE_HEADER = '# 三级分类树。数组中的先后顺序就是网页中的分类顺序。\n# 修改结构后，执行 node blog.mjs u。\n\n'
const FRONTMATTER_BLOCK_RE = /^(?:---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)|---\r?\n---(?:\r?\n|$))/
const EXTERNAL_SCHEME_RE = /^[a-z][a-z0-9+.-]*:/i

/**
 * 内部辅助：序列化 `category-tree.yml` 并统一到目标换行符风格。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
function serializeCategoryTree(tree, changes = [], eol = '\n') {
  return normalizeEol(TREE_HEADER + YAML.stringify({ changes, tree }, { lineWidth: 0 }), eol)
}

/**
 * 内部辅助：判断分类介绍目录是否仅为空目录或默认占位 `.md`（不含作者手写正文或额外附件）。
 * Why: 仅剥离严格独占行首尾的 YAML frontmatter（先去 BOM），避免把正文里的水平分隔线 `---` 误当成 frontmatter 删掉。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
function isPlaceholderCategoryDir(dirPath, categoryId) {
  if (!fs.existsSync(dirPath)) return true
  const files = walkFiles(dirPath)
  if (files.length === 0) return true
  if (files.length > 1) return false
  const onlyFile = files[0]
  if (foldPath(onlyFile) !== foldPath(path.join(dirPath, `${categoryId}.md`))) return false
  const raw = fs.readFileSync(onlyFile, 'utf8').replace(/^\uFEFF/, '')
  const stripped = raw
    .replace(FRONTMATTER_BLOCK_RE, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^\s*#\s+[^\r\n]+/gm, '')
    .replace(/^\s*\.\s*$/gm, '')
    .trim()
  return stripped.length === 0
}

/**
 * 内部辅助：将占位分类目录的全部文件打成 base64 内存快照，供失败回滚与 `undo` 完整还原。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
function snapshotCategoryDir(dirPath) {
  const files = []
  if (!fs.existsSync(dirPath)) return files
  for (const full of walkFiles(dirPath)) {
    files.push({
      relPath: posixPath(path.relative(dirPath, full)),
      contentBase64: fs.readFileSync(full).toString('base64')
    })
  }
  return files
}

/**
 * 内部辅助：按快照重建被清理的分类目录及其文件。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
function restoreCategoryDirSnapshot(dirPath, files = []) {
  fs.mkdirSync(dirPath, { recursive: true })
  for (const item of files) {
    const target = path.join(dirPath, ...item.relPath.split('/'))
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, Buffer.from(item.contentBase64, 'base64'))
  }
}

// ============================================================================
// 2. 统一多步变更求值模型与按原有先后顺序重建分类树
// 保障功能：消除旧版 `inTree` 双分支割裂，无论由工具改树还是先手改树再写多步 `changes`，
// 均按同一顺序变换链算出路径最终去向并校验结果存在性；父级与子级分类改名或移动后，
// 严格保持同级与下级全部子分类原有的先后顺序。
// 最后修改：第 112 轮对话（2026-12-21 07:25）
// ============================================================================

/**
 * 内部辅助：解析并校验单条 `changes` 操作项。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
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

/**
 * 内部辅助：在树节点映射中整体迁移某棵子树路径并检测目标路径冲突。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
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

/**
 * 内部辅助：沿全部已记录的操作序列，计算任意原始分类路径的最终状态（`{ path, removed, touched }`）。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
function evaluateCategoryPath(origPath, operations) {
  let current = origPath
  let removed = false
  let touched = false

  for (const op of operations) {
    if (removed) break
    if (op.kind === 'rename' || op.kind === 'move') {
      if (current === op.from || current.startsWith(`${op.from}/`)) {
        current = op.to + current.slice(op.from.length)
        touched = true
      }
    } else if (op.kind === 'merge') {
      if (current === op.from) {
        current = op.into
        touched = true
      }
    } else if (op.kind === 'remove') {
      if (current === op.category || current.startsWith(`${op.category}/`)) {
        removed = true
        touched = true
      }
    }
  }

  return { path: current, removed, touched }
}

/**
 * 内部辅助：推演全部 `changes` 操作，产出更新后的树节点表、统一顺序操作列表、
 * 按时间排列的 `routeReplacements` 以及显式删除记录。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
function simulateChanges(initialNodes, changes) {
  const nodes = new Map(initialNodes.map((node) => [node.path, {
    path: node.path,
    parentPath: node.parentPath,
    id: node.id,
    title: node.title,
    depth: node.depth,
    sourcePath: node.path,
    sourceParentPath: node.parentPath,
    sourceId: node.id
  }]))

  const operations = []
  const routeReplacements = []
  const explicitRemovedPaths = [] // { path, id }

  changes.forEach((raw, index) => {
    const { kind, value } = parseOperation(raw, index)

    if (kind === 'rename') {
      const from = String(value.from ?? '').trim()
      const to = String(value.to ?? '').trim()
      const fromParts = from.split('/').filter(Boolean)
      const toParts = to.split('/').filter(Boolean)
      if (!from || fromParts.length < 1 || fromParts.length > 3) {
        throw new Error(`第 ${index + 1} 项要改名的分类路径无效：${from}`)
      }
      if (toParts.length !== fromParts.length || toParts.some((id) => validateCategoryId(id))) {
        throw new Error(`改名目标必须是同层级的有效分类路径：${to}`)
      }
      if (from === to) {
        throw new Error(`第 ${index + 1} 项的改名目标与原路径相同：${from}`)
      }
      if (path.posix.dirname(from) !== path.posix.dirname(to)) {
        throw new Error(`rename 只修改本级标识；更换上级分类请使用 move：${from}`)
      }
      if (nodes.has(from)) {
        if (nodes.has(to)) throw new Error(`改名目标已经存在：${to}`)
        remapSubtreePath(nodes, from, to)
      }
      operations.push({ kind: 'rename', from, to, fromId: fromParts.at(-1), toId: toParts.at(-1) })
      routeReplacements.push({ from: categoryRoute(from), to: categoryRoute(to) })
      return
    }

    if (kind === 'move') {
      const category = String(value.category ?? '').trim()
      const under = String(value.under ?? '').trim()
      const catParts = category.split('/').filter(Boolean)
      const underParts = under.split('/').filter(Boolean)
      if (!category || catParts.length < 2 || catParts.length > 3) {
        throw new Error(`第 ${index + 1} 项要移动的分类路径无效（仅支持移动第 2 或第 3 级分类）：${category}`)
      }
      if (!under || underParts.length !== catParts.length - 1 || underParts.some((id) => validateCategoryId(id))) {
        throw new Error(`新的上级分类层级不正确：${under}`)
      }
      if (under === category || under.startsWith(`${category}/`)) {
        throw new Error('分类不能移入自己的下级。')
      }
      const to = `${under}/${catParts.at(-1)}`
      if (nodes.has(category)) {
        const parent = nodes.get(under)
        if (!parent || parent.depth !== catParts.length - 1) {
          throw new Error(`新的上级分类不存在或层级不正确：${under}`)
        }
        if (nodes.has(to)) throw new Error(`移动目标已经存在：${to}`)
        remapSubtreePath(nodes, category, to)
      }
      operations.push({ kind: 'move', from: category, to })
      routeReplacements.push({ from: categoryRoute(category), to: categoryRoute(to) })
      return
    }

    if (kind === 'merge') {
      const from = String(value.from ?? '').trim()
      const into = String(value.into ?? '').trim()
      const fromParts = from.split('/').filter(Boolean)
      const intoParts = into.split('/').filter(Boolean)
      if (fromParts.length !== 3) throw new Error(`只能合并第三级分类：${from}`)
      if (intoParts.length !== 3 || intoParts.some((id) => validateCategoryId(id))) {
        throw new Error(`合并目标必须是第三级分类：${into}`)
      }
      if (from === into) throw new Error('分类不能合并到自身。')
      if (nodes.has(from)) {
        if (!nodes.has(into)) throw new Error(`合并目标不在当前分类树中：${into}`)
        nodes.delete(from)
      }
      operations.push({ kind: 'merge', from, into, fromId: fromParts.at(-1), intoId: intoParts.at(-1) })
      routeReplacements.push({ from: categoryRoute(from), to: categoryRoute(into) })
      return
    }

    const category = String(value.category ?? '').trim()
    const catParts = category.split('/').filter(Boolean)
    if (!category || catParts.length < 1 || catParts.length > 3) {
      throw new Error(`第 ${index + 1} 项要删除的分类路径无效：${category}`)
    }
    const removedSubtreeIds = []
    if (nodes.has(category)) {
      for (const node of [...nodes.values()].filter((item) => item.path === category || item.path.startsWith(`${category}/`))) {
        nodes.delete(node.path)
        explicitRemovedPaths.push({ path: node.path, id: node.id })
        removedSubtreeIds.push(node.id)
      }
    } else {
      explicitRemovedPaths.push({ path: category, id: catParts.at(-1) })
      removedSubtreeIds.push(catParts.at(-1))
    }
    operations.push({ kind: 'remove', category, removedSubtreeIds })
  })

  // 串联校验：确保每条非删除操作的最终去向在最终分类树中真实存在，防止手改树填错 changes 产出悬空路径。
  for (let i = 0; i < operations.length; i += 1) {
    const op = operations[i]
    if (op.kind === 'remove') continue
    const startTarget = op.kind === 'merge' ? op.into : op.to
    const finalState = evaluateCategoryPath(startTarget, operations.slice(i + 1))
    if (!finalState.removed && !nodes.has(finalState.path)) {
      throw new Error(`changes 第 ${i + 1} 项的最终目标分类不在分类树中：${finalState.path}`)
    }
  }

  return {
    nodes,
    operations,
    routeReplacements,
    explicitRemovedPaths
  }
}

/**
 * 内部辅助：由推演后的节点映射重建三级树数组。
 * Why: 传入父节点的原路径 `parentSourcePath`，使父级分类改名或移动后，其下级全部子分类仍能凭
 * `node.sourceParentPath === parentSourcePath` 命中原位置 `rankMap.get(node.sourcePath)`，绝不打乱排序。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
function buildTreeFromNodes(nodesMap, originalOrderTree) {
  const byParent = new Map()
  for (const node of nodesMap.values()) {
    const list = byParent.get(node.parentPath) ?? []
    list.push(node)
    byParent.set(node.parentPath, list)
  }

  const rankMap = new Map()
  const collectRanks = (items, parentPath = '') => {
    ;(items ?? []).forEach((item, index) => {
      const p = parentPath ? `${parentPath}/${item.id}` : item.id
      rankMap.set(p, index)
      if (item.children) collectRanks(item.children, p)
    })
  }
  collectRanks(originalOrderTree)

  const getRank = (node, parentSourcePath) => {
    if (node.sourceParentPath === parentSourcePath && rankMap.has(node.sourcePath)) {
      return rankMap.get(node.sourcePath)
    }
    if (rankMap.has(node.path)) {
      return rankMap.get(node.path)
    }
    return 9999
  }

  const build = (parentPath = '', parentSourcePath = '') => (byParent.get(parentPath) ?? [])
    .sort((a, b) => getRank(a, parentSourcePath) - getRank(b, parentSourcePath) || a.title.localeCompare(b.title, 'zh-CN'))
    .map((node) => ({
      id: node.id,
      title: node.title,
      ...(node.depth < 3 ? { children: build(node.path, node.sourcePath) } : {})
    }))
  return build('', '')
}

/**
 * 内部辅助：按文章新声明的三级分类路径在树中补齐尚不存在的节点。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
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

// ============================================================================
// 3. 顺序虚拟分类目录推演、引用拦截与完整分类同步规划
// 保障功能：
// - 按全部原始被删分类路径（含先改名/移动再删除的原始路径与子路径）扫描全站正文，拦截站内网址（含 `+`/`&`/`#`）、
//   普通相对路径 Markdown 链接、嵌套图片链接与双括号引用；
// - 用顺序虚拟目录状态机与物理落盘顺序预演校验，精确处理先改走旧名或删占位再复用、三步互换、`rename+merge`、
//   `rename+remove` 及 Linux 大小写主文件，同时拦住非空合并保留目录被后续改名撞名；
// - 待删除的占位分类目录自动排除出正文改写集合，杜绝写入后即删导致 undo 冲突；
// - 拦截未写 `changes` 擅改树路径；无实际改动绝不改写 `category-tree.yml`。
// 最后修改：第 112 轮对话（2026-12-21 07:45）
// ============================================================================

/**
 * 内部辅助：汇总全部最终被删除的分类路径（含原始分类树中经先改名/移动后再被删除的全部父子路径）。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
function collectAllRemovedCategoryPaths(modelCategories, simulation) {
  const byPath = new Map()
  for (const node of modelCategories) {
    const evaluated = evaluateCategoryPath(node.path, simulation.operations)
    if (evaluated.removed) {
      byPath.set(node.path, { path: node.path, id: node.id })
    }
  }
  for (const item of simulation.explicitRemovedPaths) {
    if (!byPath.has(item.path)) byPath.set(item.path, item)
  }
  return [...byPath.values()]
}

/**
 * 内部辅助：检查全站正文是否仍存在指向即将被删除分类的站内网址（含 `+`/`&`/`#`）、普通相对路径 Markdown 链接、
 * 嵌套图片链接或双括号引用（自动排除被删分类自身目录内的文件）。
 * 最后修改：第 112 轮对话（2026-12-21 07:25）
 */
function assertRemovedCategoriesNotReferenced(paths, removedEntries, allMdFiles, basePath) {
  if (!removedEntries.length) {
    return
  }
  const effectiveBase = basePath || '/'
  const removedRoutes = removedEntries.map((item) => ({
    ...item,
    routeSegs: splitRouteSegments(categoryRoute(item.path)),
    dirAbs: path.join(paths.categoryRoot, item.id)
  }))

  const references = []
  for (const file of allMdFiles) {
    const insideRemovedSelf = removedRoutes.some((r) => isPathInside(r.dirAbs, file))
    if (insideRemovedSelf) {
      continue
    }

    const raw = fs.readFileSync(file, 'utf8')
    const relFile = posixPath(path.relative(paths.siteRoot, file))

    for (const link of collectAllMarkdownLinks(raw)) {
      const target = link.target.split(/[?#]/)[0].trim()
      if (!target || EXTERNAL_SCHEME_RE.test(target)) {
        continue
      }
      if (target.startsWith('/')) {
        const stripped = stripBasePath(target, effectiveBase)
        const linkSegs = splitRouteSegments(stripped)
        for (const removed of removedRoutes) {
          if (
            linkSegs.length >= removed.routeSegs.length
            && removed.routeSegs.every((seg, idx) => linkSegs[idx] === seg)
          ) {
            references.push(`${relFile} 引用了将被删除的分类 ${removed.path}（${link.target}）`)
          }
        }
      } else {
        const resolved = path.resolve(path.dirname(file), decodeLocalPath(target))
        for (const removed of removedRoutes) {
          if (isPathInside(removed.dirAbs, resolved)) {
            references.push(`${relFile} 的相对链接指向将被删除的分类目录 ${removed.id}（${link.target}）`)
          }
        }
      }
    }

    for (const wiki of findWikilinks(raw)) {
      if (!wiki.target) continue
      const resolved = resolveWikilinkPath(wiki.target, file, paths.siteRoot)
      for (const removed of removedRoutes) {
        if (isPathInside(removed.dirAbs, resolved)) {
          references.push(`${relFile} 的双括号引用指向将被删除的分类目录 ${removed.id}（[[${wiki.content}]]）`)
        }
      }
    }
  }

  if (references.length) {
    throw new Error(
      `无法删除仍被正文引用的分类（请先修改相关链接或改用 merge）：\n${references.map((r) => `- ${r}`).join('\n')}`
    )
  }
}

/**
 * 内部辅助：按真实落盘顺序（先删占位目录，再按序执行目录改名，非空合并保留目录留在原磁盘目录）
 * 预演校验每一步目录操作，确保 `dryRun` 与实际写盘结果完全一致、绝不在落盘中途撞目录。
 * 最后修改：第 112 轮对话（2026-12-21 07:25）
 */
function verifyPhysicalDirectoryPlan(allOrigStates, categoryDirRenames) {
  const diskSlots = new Map() // foldedDiskId -> { origId, currentDiskId, status }
  for (const state of allOrigStates) {
    if (state.status === 'removed') {
      continue
    }
    diskSlots.set(foldKey(state.origId), {
      origId: state.origId,
      currentDiskId: state.origId,
      status: state.status
    })
  }

  for (const step of categoryDirRenames) {
    const fromKey = foldKey(step.fromId)
    const toKey = foldKey(step.toId)
    const moving = diskSlots.get(fromKey)
    if (!moving) {
      throw new Error(`规划校验失败：待改名分类目录不存在（${step.fromId} -> ${step.toId}）。`)
    }
    if (toKey !== fromKey && diskSlots.has(toKey)) {
      const occupier = diskSlots.get(toKey)
      if (occupier.status === 'preserved') {
        throw new Error(
          `分类目录 content/categories/${occupier.origId}/ 因含手写正文在合并时被保留在原处，`
          + `不能在同一批变更中将 ${step.fromId} 改名复用 ${step.toId}；请先移走该旧目录或分两步执行。`
        )
      }
      throw new Error(
        `分类目录改名目标已存在（或仅大小写不同）：${step.fromId} -> ${step.toId}（已有 ${occupier.currentDiskId}）`
      )
    }
    diskSlots.delete(fromKey)
    moving.currentDiskId = step.toId
    diskSlots.set(toKey, moving)
  }
}

/**
 * 内部辅助：按 `operations` 顺序在虚拟目录状态机上推演所有分类介绍目录的改名、清理与保留，
 * 并用真实落盘顺序预演校验每一步目录占用，确保先改走旧名或删占位再复用、多步互换、
 * `rename+merge`、`rename+remove` 及非空合并保留目录撞名拦截均与真实磁盘执行完全一致。
 * 最后修改：第 112 轮对话（2026-12-21 07:25）
 */
function simulateCategoryDirectories(paths, operations) {
  const virtualDirs = new Map() // foldedCurrentId -> state
  const allOrigStates = []

  if (fs.existsSync(paths.categoryRoot)) {
    for (const entry of fs.readdirSync(paths.categoryRoot, { withFileTypes: true })) {
      if (!entry.isDirectory()) {
        continue
      }
      const origDir = path.join(paths.categoryRoot, entry.name)
      const mainEntry = findCaseInsensitiveEntry(origDir, `${entry.name}.md`)
      const state = {
        origId: entry.name,
        origDir,
        origMainName: mainEntry && fs.statSync(mainEntry.fullPath).isFile() ? mainEntry.name : null,
        currentId: entry.name,
        status: 'active', // 'active' | 'removed' | 'preserved'
        preservedIntoId: null,
        files: walkFiles(origDir)
      }
      virtualDirs.set(foldKey(entry.name), state)
      allOrigStates.push(state)
    }
  }

  const rawRenameSteps = [] // { state, fromId, toId }

  for (let opIdx = 0; opIdx < operations.length; opIdx += 1) {
    const op = operations[opIdx]

    if (op.kind === 'rename' && op.fromId !== op.toId) {
      const fromKey = foldKey(op.fromId)
      const toKey = foldKey(op.toId)
      const state = virtualDirs.get(fromKey)
      if (!state || state.status !== 'active') {
        continue
      }

      const existingTarget = virtualDirs.get(toKey)
      if (existingTarget && existingTarget !== state) {
        if (existingTarget.status === 'preserved') {
          throw new Error(
            `分类目录 content/categories/${existingTarget.origId}/ 因含手写正文在合并时被保留在原处，`
            + `不能在同一批变更中将 ${op.fromId} 改名复用 ${op.toId}；请先移走该旧目录或分两步执行。`
          )
        }
        throw new Error(
          `分类目录改名目标已存在（或仅大小写不同）：${op.fromId} -> ${op.toId}（已有 ${existingTarget.currentId}）`
        )
      }
      // 核对目录内是否存在与目标主文件名同名（或仅大小写不同）的其他辅助文件
      const innerConflict = state.files.find((f) => {
        if (path.dirname(f) !== state.origDir) {
          return false
        }
        const base = path.basename(f)
        if (state.origMainName && base === state.origMainName) {
          return false
        }
        return foldKey(base) === foldKey(`${op.toId}.md`)
      })
      if (innerConflict) {
        throw new Error(
          `分类目录 ${state.origId} 内已存在文件 ${path.basename(innerConflict)}，无法将分类介绍主文件重命名为 ${op.toId}.md。`
        )
      }

      const prevId = state.currentId
      virtualDirs.delete(fromKey)
      state.currentId = op.toId
      virtualDirs.set(toKey, state)
      rawRenameSteps.push({ state, fromId: prevId, toId: op.toId })
      continue
    }

    if (op.kind === 'merge') {
      const fromKey = foldKey(op.fromId)
      const state = virtualDirs.get(fromKey)
      if (!state || state.status !== 'active') {
        continue
      }
      if (isPlaceholderCategoryDir(state.origDir, state.origId)) {
        virtualDirs.delete(fromKey)
        state.status = 'removed'
      } else {
        // 合并目标可能在后续步骤中又被改名，推演其最终分类 ID 供提示使用；
        // 非空目录保留在 origDir，不释放其真实磁盘位置（若先改过名，原位置由 verifyPhysicalDirectoryPlan 一并兜底校验）
        const finalInto = evaluateCategoryPath(op.into, operations.slice(opIdx + 1))
        state.status = 'preserved'
        state.preservedIntoId = finalInto.path.split('/').at(-1) || op.intoId
        virtualDirs.delete(fromKey)
        const origKey = foldKey(state.origId)
        if (!virtualDirs.has(origKey)) {
          state.currentId = state.origId
          virtualDirs.set(origKey, state)
        }
      }
      continue
    }

    if (op.kind === 'remove') {
      for (const id of op.removedSubtreeIds) {
        const key = foldKey(id)
        const state = virtualDirs.get(key)
        if (!state || state.status !== 'active') {
          continue
        }
        if (!isPlaceholderCategoryDir(state.origDir, state.origId)) {
          throw new Error(
            `分类 ${op.category} 的介绍目录 content/categories/${state.origId}/ 中仍有手写正文或附件，`
            + '请先移走或清空后再执行 remove 删除。'
          )
        }
        virtualDirs.delete(key)
        state.status = 'removed'
      }
    }
  }

  // 仅对最终仍为 active 的目录执行改名步骤（已 removed 或 preserved 的目录不执行无意义的中间改名）
  const categoryDirRenames = []
  for (const step of rawRenameSteps) {
    if (step.state.status !== 'active') {
      continue
    }
    categoryDirRenames.push({
      fromId: step.fromId,
      toId: step.toId,
      origMainName: step.state.origMainName,
      origId: step.state.origId
    })
  }

  // 按真实物理落盘顺序（先删占位目录，再依次改名，非空保留目录占住原位）做最终一致性核验
  verifyPhysicalDirectoryPlan(allOrigStates, categoryDirRenames)

  const movedFiles = new Map()
  const removedCategoryDirs = []
  const preservedCategoryDirs = []
  const removedDirSet = new Set()

  for (const state of allOrigStates) {
    if (state.status === 'removed') {
      removedDirSet.add(foldPath(state.origDir))
      removedCategoryDirs.push({
        id: state.origId,
        dir: state.origDir,
        files: snapshotCategoryDir(state.origDir)
      })
    } else if (state.status === 'preserved') {
      preservedCategoryDirs.push({
        fromId: state.origId,
        intoId: state.preservedIntoId,
        relativeDir: posixPath(path.relative(paths.siteRoot, state.origDir))
      })
    } else if (state.currentId !== state.origId) {
      const finalDir = path.join(paths.categoryRoot, state.currentId)
      for (const oldFile of state.files) {
        let newFile
        if (state.origMainName && foldPath(oldFile) === foldPath(path.join(state.origDir, state.origMainName))) {
          newFile = path.join(finalDir, `${state.currentId}.md`)
        } else {
          newFile = path.join(finalDir, path.relative(state.origDir, oldFile))
        }
        movedFiles.set(oldFile, newFile)
      }
    }
  }

  return {
    categoryDirRenames,
    movedFiles,
    removedCategoryDirs,
    removedDirSet,
    preservedCategoryDirs
  }
}

/**
 * 内部辅助：在不写盘的前提下完成全部前置安全检查（引用拦截、目录碰撞、未声明擅改树拦截、默认分类校验）
 * 并生成完整的内部执行计划与对外精简摘要。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
function planTaxonomyUpdate(model) {
  const currentTreeText = fs.readFileSync(model.paths.treeConfigPath, 'utf8')
  const treeEol = detectEol(currentTreeText)
  let rawTreeDoc
  try {
    rawTreeDoc = YAML.parse(currentTreeText) ?? {}
  } catch (error) {
    throw new Error(`解析 YAML 失败（category-tree.yml）：${error?.message || String(error)}`)
  }
  const changes = Array.isArray(rawTreeDoc.changes) ? rawTreeDoc.changes : []
  const simulation = simulateChanges(model.categories, changes)
  const nextTree = changes.length
    ? buildTreeFromNodes(simulation.nodes, rawTreeDoc.tree ?? [])
    : structuredClone(rawTreeDoc.tree ?? [])
  const desired = flattenCategoryTree(nextTree)
  const desiredByFoldedId = new Map(desired.nodes.map((node) => [foldKey(node.id), node]))
  const basePath = model.site.deploy?.basePath ?? ''
  const allMdFiles = walkFiles(model.paths.contentRoot).filter((file) => /\.md$/i.test(file))

  // 1. 汇总全部原始被删分类路径并拦截正文引用（含先改名/移动再删除的原始路径与子路径）
  const allRemovedOriginals = collectAllRemovedCategoryPaths(model.categories, simulation)
  assertRemovedCategoriesNotReferenced(model.paths, allRemovedOriginals, allMdFiles, basePath)

  // 2. 顺序虚拟推演分类目录改名、占位清理与非空保留
  const dirPlan = simulateCategoryDirectories(model.paths, simulation.operations)

  // 3. 计算每篇文章的最终分类，拦住删除含文分类、拦住未声明擅改树，或按新分类自动补树
  const articleCategoryUpdates = []
  const addedPathsFromArticles = []

  for (const article of model.articles) {
    const currentCat = article.categoryPath
    if (!currentCat) {
      if (!article.published) continue
      throw new Error(`文章 ${article.id} 缺少 category。`)
    }
    const parts = currentCat.split('/')
    if (parts.length !== 3 || parts.some((id) => validateCategoryId(id))) {
      if (!article.published) continue
      throw new Error(`文章 ${article.id} 的 category 必须是有效的三级分类路径：${currentCat}`)
    }

    const evaluated = evaluateCategoryPath(currentCat, simulation.operations)
    if (evaluated.removed) {
      throw new Error(`分类 ${currentCat} 仍包含文章 ${article.id}；请先修改文章分类或使用 merge。`)
    }

    if (evaluated.touched) {
      if (!desired.byPath.has(evaluated.path)) {
        throw new Error(`变更后的分类路径 ${evaluated.path} 不在分类树中（文章：${article.id}）。`)
      }
      if (evaluated.path !== currentCat) {
        articleCategoryUpdates.push({ article, from: currentCat, to: evaluated.path })
      }
      continue
    }

    if (!desired.byPath.has(currentCat)) {
      const leafId = parts[2]
      const movedNode = desiredByFoldedId.get(foldKey(leafId))
      if (movedNode && movedNode.path !== currentCat) {
        throw new Error(
          `检测到分类 ${leafId} 在 category-tree.yml 中的路径已变为 ${movedNode.path}（文章 ${article.id} 仍写着 ${currentCat}），`
          + '但未在 changes 中声明 move/rename 操作；请补写 changes 后再运行 node blog.mjs u。'
        )
      }
      const existingDiskCatDir = findCaseInsensitiveEntry(model.paths.categoryRoot, leafId)
      if (existingDiskCatDir && fs.statSync(existingDiskCatDir.fullPath).isDirectory()) {
        throw new Error(
          `分类 ${currentCat} 在 category-tree.yml 中已不存在，但磁盘仍存在分类目录 content/categories/${existingDiskCatDir.name}/`
          + `（且文章 ${article.id} 归属于此分类）；如需改名、合并或删除请写入 changes 后再运行 node blog.mjs u。`
        )
      }
      if (ensureTreePath(nextTree, currentCat)) {
        addedPathsFromArticles.push(currentCat)
      }
    }
  }

  // 4. 校验最终分类树与默认分类
  const finalTaxonomy = flattenCategoryTree(nextTree)
  const currentDefault = model.site.content.defaultCategory
  const evaluatedDefault = evaluateCategoryPath(currentDefault, simulation.operations)
  if (evaluatedDefault.removed) {
    throw new Error(`不能删除当前默认分类：${currentDefault}`)
  }
  const nextDefaultCategory = evaluatedDefault.path
  const defaultNode = finalTaxonomy.byPath.get(nextDefaultCategory)
  if (!defaultNode || defaultNode.depth !== 3) {
    throw new Error(`修改后的默认分类无效：${nextDefaultCategory}`)
  }

  // 5. 规划全站所有保留 `.md` 的改写（自动跳过即将删除的占位分类目录内文件，杜绝写入后被删破坏 undo）
  const categoryUpdateByFile = new Map(
    articleCategoryUpdates.map((item) => [foldPath(item.article.file), item])
  )
  const fileWrites = []

  for (const oldFile of allMdFiles) {
    const insideRemovedDir = [...dirPlan.removedDirSet].some((dirFolded) =>
      foldPath(oldFile).startsWith(`${dirFolded}${path.sep}`)
    )
    if (insideRemovedDir) continue

    const newFile = dirPlan.movedFiles.get(oldFile) ?? oldFile
    const catUpdate = categoryUpdateByFile.get(foldPath(oldFile))
    const beforeRaw = fs.readFileSync(oldFile, 'utf8')
    let afterRaw = beforeRaw
    if (catUpdate) {
      afterRaw = updateFrontmatterField(afterRaw, 'category', catUpdate.to)
    }
    if (simulation.routeReplacements.length || dirPlan.movedFiles.size) {
      afterRaw = rewriteLinksForMove(afterRaw, {
        oldSourceFile: oldFile,
        newSourceFile: newFile,
        movedFiles: dirPlan.movedFiles,
        routeReplacements: simulation.routeReplacements,
        siteRoot: model.paths.siteRoot,
        basePath
      })
    }
    if (afterRaw !== beforeRaw) {
      fileWrites.push({
        file: newFile,
        relativeFile: posixPath(path.relative(model.paths.siteRoot, newFile)),
        beforeRaw,
        afterRaw
      })
    }
  }

  // 6. 仅当 changes 非空或文章补建了新分类时才重写 category-tree.yml；无变动零写盘保注释
  const treeChanged = changes.length > 0 || addedPathsFromArticles.length > 0
  const nextTreeText = treeChanged ? serializeCategoryTree(nextTree, [], treeEol) : currentTreeText
  const defaultChanged = nextDefaultCategory !== currentDefault
  const hasChanges = treeChanged
    || defaultChanged
    || fileWrites.length > 0
    || dirPlan.categoryDirRenames.length > 0
    || dirPlan.removedCategoryDirs.length > 0

  const summary = {
    changesCount: changes.length,
    addedCategories: [...addedPathsFromArticles],
    renamedCategoryDirs: dirPlan.categoryDirRenames.map(({ fromId, toId }) => ({ fromId, toId })),
    removedCategoryIds: dirPlan.removedCategoryDirs.map(({ id }) => id),
    preservedCategoryDirs: dirPlan.preservedCategoryDirs.map((item) => ({ ...item })),
    updatedFileCount: fileWrites.length,
    defaultChanged,
    nextDefaultCategory
  }

  return {
    hasChanges,
    treeChanged,
    nextTreeText,
    currentTreeText,
    currentDefault,
    nextDefaultCategory,
    defaultChanged,
    fileWrites,
    categoryDirRenames: dirPlan.categoryDirRenames,
    removedCategoryDirs: dirPlan.removedCategoryDirs,
    summary
  }
}

// ============================================================================
// 4. 多步撤销历史读写、应用更新与多步 `undo [数字]` 执行（全流程受写锁与失败回滚保护）
// 保障功能：
// - 撤销历史读写先做 JSON 合法性与结构校验（损坏明确报缓存文件名，且在落盘前检查）；
// - 严格按“先清理占位目录 → 再改名 → 再写正文与历史栈”落盘，失败时按严格逆序先回滚事务再恢复占位目录快照且不静默吞错；
// - 多步 `undo [数字]` 虚拟跟踪真实磁盘目录名、实际主文件名并回填被删占位目录快照内容，完整支持 3+ 步连续改名、改名再改回原名以及“先改写后删除占位目录”的多步撤销；
// - 对外只暴露精简摘要返回值，绝不泄漏内部原文与 base64 快照。
// 最后修改：第 112 轮对话（2026-12-21 07:25）
// ============================================================================

/**
 * 内部辅助：读取并校验多步撤销历史栈（兼容读取旧单步文件，JSON 或格式损坏时抛出带文件名的清晰错误）。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
function readUndoStack(paths) {
  const historyFile = path.join(paths.cacheRoot, UNDO_HISTORY_FILE)
  if (fs.existsSync(historyFile)) {
    let parsed
    try {
      parsed = JSON.parse(fs.readFileSync(historyFile, 'utf8'))
    } catch (error) {
      throw new Error(`撤销历史文件已损坏（.cache/${UNDO_HISTORY_FILE}）：${error?.message || String(error)}。请检查或删除该缓存文件后重试。`)
    }
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.stack)) {
      throw new Error(`撤销历史文件格式异常（.cache/${UNDO_HISTORY_FILE}），缺少有效 stack 数组。请检查或删除该缓存文件后重试。`)
    }
    return parsed.stack
  }

  const legacyFile = path.join(paths.cacheRoot, LEGACY_UNDO_FILE)
  if (fs.existsSync(legacyFile)) {
    let legacy
    try {
      legacy = JSON.parse(fs.readFileSync(legacyFile, 'utf8'))
    } catch (error) {
      throw new Error(`旧版撤销历史文件已损坏（.cache/${LEGACY_UNDO_FILE}）：${error?.message || String(error)}。请检查或删除该缓存文件后重试。`)
    }
    if (!legacy || typeof legacy !== 'object' || Array.isArray(legacy)) {
      throw new Error(`旧版撤销历史文件格式异常（.cache/${LEGACY_UNDO_FILE}）。请检查或删除该缓存文件后重试。`)
    }
    const migratedFiles = [
      ...(Array.isArray(legacy.articles) ? legacy.articles : []),
      ...(Array.isArray(legacy.categoryFiles) ? legacy.categoryFiles : [])
    ]
    return [{ ...legacy, modifiedFiles: migratedFiles, removedCategoryDirs: [] }]
  }
  return []
}

/**
 * 内部辅助：通过事务写入更新后的撤销历史栈（确保写栈失败时能随业务文件一并回滚）。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
function writeUndoStackInTx(tx, paths, stack) {
  const historyFile = path.join(paths.cacheRoot, UNDO_HISTORY_FILE)
  const trimmed = stack.slice(-MAX_UNDO_STEPS)
  tx.writeFile(historyFile, JSON.stringify({ version: 1, stack: trimmed }, null, 2), 'utf8')
}

/**
 * 统一同步分类树改动与文章归属的公开入口。
 *
 * 行为说明：
 * - `dryRun: true` 时严格只读，不获取写锁、不写磁盘，仅返回 `{ changed, summary }`；
 * - `dryRun: false` 时在排他写锁与严格逆序回滚保护下应用全部改动（先清理占位旧目录，再执行目录改名与正文/配置写入）
 *   并压入撤销历史栈（最多保留 10 步），返回 `{ changed, summary }`。
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 *
 * @param {ReturnType<import('./model.mjs').createSitePaths>} paths 站点路径集合。
 * @param {{ dryRun?: boolean }} [options] 为 true 时仅规划不写盘。
 * @returns {{
 *   changed: boolean,
 *   summary: {
 *     changesCount: number,
 *     addedCategories: string[],
 *     renamedCategoryDirs: Array<{ fromId: string, toId: string }>,
 *     removedCategoryIds: string[],
 *     preservedCategoryDirs: Array<{ fromId: string, intoId: string, relativeDir: string }>,
 *     updatedFileCount: number,
 *     defaultChanged: boolean,
 *     nextDefaultCategory: string
 *   }
 * }}
 * @throws {Error} 配置/分类树非法、引用或目录冲突、未声明擅改树、撤销缓存损坏或写盘失败时抛错。
 */
export function applyTaxonomyUpdate(paths, { dryRun = false } = {}) {
  const runPlanAndApply = () => {
    const model = loadSiteModel(paths)
    const plan = planTaxonomyUpdate(model)
    if (!plan.hasChanges || dryRun) {
      return { changed: plan.hasChanges, summary: plan.summary }
    }

    // 落盘前先校验现有撤销历史文件可读，避免写完全部业务文件后才因历史文件损坏失败
    const existingStack = readUndoStack(paths)

    let previousSiteText = null
    let appliedSiteText = null
    if (plan.defaultChanged) {
      previousSiteText = fs.readFileSync(paths.siteConfigPath, 'utf8')
      const siteEol = detectEol(previousSiteText)
      const doc = YAML.parseDocument(previousSiteText)
      doc.setIn(['content', 'defaultCategory'], plan.nextDefaultCategory)
      appliedSiteText = normalizeEol(String(doc), siteEol)
    }

    const undoRecord = {
      createdAt: new Date().toISOString(),
      previousTreeText: plan.currentTreeText,
      appliedTreeText: plan.nextTreeText,
      treeChanged: plan.treeChanged,
      previousDefaultCategory: plan.defaultChanged ? plan.currentDefault : null,
      appliedDefaultCategory: plan.defaultChanged ? plan.nextDefaultCategory : null,
      previousSiteText,
      appliedSiteText,
      categoryDirRenames: plan.categoryDirRenames.map(({ fromId, toId }) => ({ fromId, toId })),
      removedCategoryDirs: plan.removedCategoryDirs.map(({ id, files }) => ({ id, files })),
      modifiedFiles: plan.fileWrites.map((item) => ({
        file: item.relativeFile,
        beforeRaw: item.beforeRaw,
        afterRaw: item.afterRaw
      }))
    }

    const tx = new FileTransaction()
    const deletedDirSnapshots = []
    try {
      // 阶段 A：先记快照再删除待清理占位目录（为同批中“先删占位再改名复用该名称”腾出目标目录位置）
      for (const removedDir of plan.removedCategoryDirs) {
        if (fs.existsSync(removedDir.dir)) {
          deletedDirSnapshots.push(removedDir)
          fs.rmSync(removedDir.dir, { recursive: true, force: true })
        }
      }

      // 阶段 B：再按序执行目录改名与主文件改名
      for (const item of plan.categoryDirRenames) {
        const curDirEntry = findCaseInsensitiveEntry(paths.categoryRoot, item.fromId)
        if (!curDirEntry) continue
        const fromDir = curDirEntry.fullPath
        const toDir = path.join(paths.categoryRoot, item.toId)
        tx.rename(fromDir, toDir)
        const curMain = findCaseInsensitiveEntry(toDir, `${item.fromId}.md`)
        if (curMain && fs.statSync(curMain.fullPath).isFile()) {
          tx.rename(curMain.fullPath, path.join(toDir, `${item.toId}.md`))
        }
      }

      // 阶段 C：写入全部改动的正文、site.yml、category-tree.yml 与撤销历史栈
      for (const write of plan.fileWrites) {
        tx.writeFile(write.file, write.afterRaw, 'utf8')
      }

      if (plan.defaultChanged && appliedSiteText !== null) {
        tx.writeFile(paths.siteConfigPath, appliedSiteText, 'utf8')
      }

      if (plan.treeChanged) {
        tx.writeFile(paths.treeConfigPath, plan.nextTreeText, 'utf8')
      }

      writeUndoStackInTx(tx, paths, [...existingStack, undoRecord])
    } catch (error) {
      const rollbackErrors = []
      // 严格按相反顺序回滚：先撤回阶段 C & B（恢复文件并把已改名目录移回原位），再恢复阶段 A 删除的占位目录；
      // Why: 若 tx.rollback() 未能把已改名到该位置的目录移回原处，绝不能用占位快照覆盖现有目录，防止破坏作者手写正文。
      try {
        tx.rollback()
      } catch (txErr) {
        rollbackErrors.push(txErr?.message || String(txErr))
      }
      for (const snap of deletedDirSnapshots.reverse()) {
        if (fs.existsSync(snap.dir)) {
          rollbackErrors.push(
            `占位目录 ${snap.id} 未恢复：原位置 ${snap.dir} 当前仍被占用，为避免覆盖现有正文已跳过恢复（请手动检查或使用 Git 恢复）`
          )
          continue
        }
        try {
          restoreCategoryDirSnapshot(snap.dir, snap.files)
        } catch (restoreErr) {
          rollbackErrors.push(`恢复占位目录 ${snap.id} 失败（${restoreErr?.message || String(restoreErr)}）`)
        }
      }
      if (rollbackErrors.length) {
        throw new Error(
          `分类更新失败（${error?.message || String(error)}），且回滚过程出现异常：\n`
          + rollbackErrors.map((e) => `- ${e}`).join('\n')
        )
      }
      throw error
    }

    const legacyFile = path.join(paths.cacheRoot, LEGACY_UNDO_FILE)
    if (fs.existsSync(legacyFile)) {
      try {
        fs.unlinkSync(legacyFile)
      } catch (unlinkErr) {
        if (unlinkErr?.code !== 'ENOENT') throw unlinkErr
      }
    }

    return { changed: true, summary: plan.summary }
  }

  return dryRun ? runPlanAndApply() : withWriteLock(paths.siteRoot, runPlanAndApply)
}

/**
 * 内部辅助：解析 YAML 中的 `tree` 字段并严格区分“解析成功”与“语法失败”，避免两份坏 YAML 误判相等。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
function parseTreeSignature(yamlText) {
  try {
    const parsed = YAML.parse(yamlText)
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.tree)) {
      return { ok: false, json: '' }
    }
    return { ok: true, json: JSON.stringify(parsed.tree) }
  } catch {
    return { ok: false, json: '' }
  }
}

/**
 * 内部辅助：在触碰磁盘前全量虚拟推演待连续撤销的 `recordsNewestFirst`，核对配置、正文文件与分类目录冲突。
 * Why: 每个虚拟目录状态持续记住它当前在磁盘上的真实目录名（`diskDirName`）和真实主文件名（`diskMainName`），
 * 并在模拟还原已删除占位目录时同步将快照内容回填进 `simFiles` 并清理旧目录别名，
 * 因此无论是 3 步以上连续改名（`s1->s1a->s1b->s1c` 后 `undo 3`）、改名后改回原名（`s1->s1a->s1` 后 `undo 2`），
 * 还是“第 1 步改写占位目录、第 2 步删除占位目录”后执行 `undo 2`，都能准确校验而不误报冲突。
 * 最后修改：第 112 轮对话（2026-12-21 07:25）
 */
function checkMultiStepUndoConflicts(paths, recordsNewestFirst) {
  const conflicts = []
  let simTreeText = fs.readFileSync(paths.treeConfigPath, 'utf8')
  let simSiteText = fs.readFileSync(paths.siteConfigPath, 'utf8')
  const simFiles = new Map() // simulated relativeFile -> string | null
  const diskAlias = new Map() // simulated relativeFile -> actual current disk relativeFile
  const catRelPrefix = posixPath(path.relative(paths.siteRoot, paths.categoryRoot))

  // foldedSimId -> { diskDirName: string | null, diskMainName: string | null }
  const simCatDirs = new Map()
  if (fs.existsSync(paths.categoryRoot)) {
    for (const entry of fs.readdirSync(paths.categoryRoot, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      const dirAbs = path.join(paths.categoryRoot, entry.name)
      const mainEntry = findCaseInsensitiveEntry(dirAbs, `${entry.name}.md`)
      simCatDirs.set(foldKey(entry.name), {
        diskDirName: entry.name,
        diskMainName: mainEntry && fs.statSync(mainEntry.fullPath).isFile() ? mainEntry.name : null
      })
    }
  }

  const readSimFile = (relFile) => {
    if (simFiles.has(relFile)) return simFiles.get(relFile)
    const diskRel = diskAlias.get(relFile) ?? relFile
    const abs = path.resolve(paths.siteRoot, diskRel)
    const content = fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : null
    simFiles.set(relFile, content)
    return content
  }

  const remapSimulatedCategoryDir = (toId, fromId, dirState) => {
    const toDirRel = `${catRelPrefix}/${toId}`
    const fromDirRel = `${catRelPrefix}/${fromId}`
    const toMainRel = `${toDirRel}/${toId}.md`
    const fromMainRel = `${fromDirRel}/${fromId}.md`

    for (const [key, val] of [...simFiles.entries()]) {
      if (key === toMainRel) {
        simFiles.delete(key)
        simFiles.set(fromMainRel, val)
      } else if (key.startsWith(`${toDirRel}/`)) {
        const suffix = key.slice(toDirRel.length)
        simFiles.delete(key)
        simFiles.set(`${fromDirRel}${suffix}`, val)
      }
    }

    for (const aliasKey of [...diskAlias.keys()]) {
      if (aliasKey.startsWith(`${toDirRel}/`)) {
        diskAlias.delete(aliasKey)
      }
    }

    if (dirState.diskDirName) {
      const diskDirAbs = path.join(paths.categoryRoot, dirState.diskDirName)
      if (fs.existsSync(diskDirAbs) && fs.statSync(diskDirAbs).isDirectory()) {
        for (const full of walkFiles(diskDirAbs)) {
          const relInDir = posixPath(path.relative(diskDirAbs, full))
          const diskRel = `${catRelPrefix}/${dirState.diskDirName}/${relInDir}`
          const isRealMain = dirState.diskMainName && foldKey(relInDir) === foldKey(dirState.diskMainName)
          const simFromRel = isRealMain ? fromMainRel : `${fromDirRel}/${relInDir}`
          diskAlias.set(simFromRel, diskRel)
        }
      }
    }
  }

  for (let stepIdx = 0; stepIdx < recordsNewestFirst.length; stepIdx += 1) {
    const rec = recordsNewestFirst[stepIdx]
    const stepLabel = recordsNewestFirst.length > 1 ? `（第 ${stepIdx + 1} 步）` : ''

    if (rec.appliedTreeText !== undefined) {
      let matchesTree = simTreeText === rec.appliedTreeText
      if (!matchesTree && stepIdx > 0) {
        const sigA = parseTreeSignature(simTreeText)
        const sigB = parseTreeSignature(rec.appliedTreeText)
        matchesTree = sigA.ok && sigB.ok && sigA.json === sigB.json
      }
      if (!matchesTree) {
        conflicts.push(`category-tree.yml${stepLabel}`)
      } else if (rec.previousTreeText !== undefined) {
        simTreeText = rec.previousTreeText
      }
    }

    if (rec.appliedSiteText !== null && rec.appliedSiteText !== undefined) {
      if (simSiteText !== rec.appliedSiteText) {
        conflicts.push(`site.yml${stepLabel}`)
      } else if (rec.previousSiteText !== null && rec.previousSiteText !== undefined) {
        simSiteText = rec.previousSiteText
      }
    }

    const modifiedFiles = rec.modifiedFiles ?? [...(rec.articles ?? []), ...(rec.categoryFiles ?? [])]
    for (const item of modifiedFiles) {
      const currentContent = readSimFile(item.file)
      if (currentContent === null || currentContent !== item.afterRaw) {
        conflicts.push(`${item.file}${stepLabel}`)
      } else {
        simFiles.set(item.file, item.beforeRaw)
      }
    }

    for (const rename of [...(rec.categoryDirRenames ?? [])].reverse()) {
      const toKey = foldKey(rename.toId)
      const fromKey = foldKey(rename.fromId)
      const dirState = simCatDirs.get(toKey)
      if (!dirState) {
        conflicts.push(`content/categories/${rename.toId}/ 已不存在${stepLabel}`)
        continue
      }
      if (fromKey !== toKey && simCatDirs.has(fromKey)) {
        conflicts.push(`content/categories/${rename.fromId}/ 已被新建目录占用${stepLabel}`)
        continue
      }
      if (fromKey !== toKey && dirState.diskDirName) {
        const diskDirAbs = path.join(paths.categoryRoot, dirState.diskDirName)
        const innerConflict = findCaseInsensitiveEntry(diskDirAbs, `${rename.fromId}.md`)
        const isTrackedMain = innerConflict && dirState.diskMainName && foldKey(innerConflict.name) === foldKey(dirState.diskMainName)
        if (innerConflict && !isTrackedMain) {
          conflicts.push(`content/categories/${dirState.diskDirName}/${innerConflict.name} 已被手工新建${stepLabel}`)
          continue
        }
      }
      remapSimulatedCategoryDir(rename.toId, rename.fromId, dirState)
      simCatDirs.delete(toKey)
      simCatDirs.set(fromKey, dirState)
    }

    for (const removed of rec.removedCategoryDirs ?? []) {
      const key = foldKey(removed.id)
      if (simCatDirs.has(key)) {
        conflicts.push(`content/categories/${removed.id}/ 已被新建目录占用${stepLabel}`)
      } else {
        simCatDirs.set(key, { diskDirName: null, diskMainName: null })
        const restoredDirPrefix = `${catRelPrefix}/${removed.id}/`
        for (const aliasKey of [...diskAlias.keys()]) {
          if (aliasKey.startsWith(restoredDirPrefix)) {
            diskAlias.delete(aliasKey)
          }
        }
        // 将快照里的占位目录文件内容回填进虚拟文件表，确保前序步骤若曾改写过该目录内文件能正常通过核对
        for (const f of removed.files ?? []) {
          const relFile = `${restoredDirPrefix}${f.relPath}`
          simFiles.set(relFile, Buffer.from(f.contentBase64, 'base64').toString('utf8'))
        }
      }
    }
  }

  return conflicts
}

/**
 * 撤销最近 `steps` 次分类更新（默认 1 步，最多支持历史栈中保存的 10 步）。
 * 落盘前先全量核对每一步涉及的配置文件、Markdown 文件与分类目录；发现任何手工修改冲突立刻报错且不改磁盘；
 * 执行过程受排他写锁与失败回滚保护，返回的恢复计数按唯一受影响文件/目录去重统计。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 *
 * @param {ReturnType<import('./model.mjs').createSitePaths>} paths 站点路径集合。
 * @param {{ steps?: number }} [options] 连续撤销步数（须为正整数）。
 * @returns {{ undoneSteps: number, remainingSteps: number, restoredFiles: number, restoredCategoryDirs: number }}
 * @throws {Error} 步数非法、无足够可撤销记录、历史文件损坏、检测到手工修改冲突或恢复写盘失败时抛错。
 */
export function undoTaxonomyUpdate(paths, { steps = 1 } = {}) {
  if (!Number.isInteger(steps) || steps < 1) {
    throw new RangeError(`撤销步数必须是正整数，实际收到：${steps}`)
  }

  return withWriteLock(paths.siteRoot, () => {
    const stack = readUndoStack(paths)
    if (stack.length === 0) {
      throw new Error('没有可以撤销的分类修改记录。')
    }
    if (steps > stack.length) {
      throw new Error(`当前最多可撤销 ${stack.length} 步，无法撤销 ${steps} 步。`)
    }

    const targetsNewestFirst = stack.slice(-steps).reverse()
    const conflicts = checkMultiStepUndoConflicts(paths, targetsNewestFirst)
    if (conflicts.length) {
      throw new Error(`上次分类更新后下列文件或目录又被修改，为避免覆盖新内容本次未撤销：${conflicts.join('、')}`)
    }

    const remaining = stack.slice(0, stack.length - steps)
    const tx = new FileTransaction()
    const restoredFileSet = new Set()
    const restoredDirSet = new Set()
    const historyFile = path.join(paths.cacheRoot, UNDO_HISTORY_FILE)

    try {
      for (const rec of targetsNewestFirst) {
        const modifiedFiles = rec.modifiedFiles ?? [...(rec.articles ?? []), ...(rec.categoryFiles ?? [])]
        for (const item of modifiedFiles) {
          const abs = path.resolve(paths.siteRoot, item.file)
          tx.writeFile(abs, item.beforeRaw, 'utf8')
          restoredFileSet.add(foldPath(abs))
        }

        for (const rename of [...(rec.categoryDirRenames ?? [])].reverse()) {
          const curDirEntry = findCaseInsensitiveEntry(paths.categoryRoot, rename.toId)
          if (curDirEntry && fs.existsSync(curDirEntry.fullPath)) {
            const curDir = curDirEntry.fullPath
            const origDir = path.join(paths.categoryRoot, rename.fromId)
            const curMain = findCaseInsensitiveEntry(curDir, `${rename.toId}.md`)
            if (curMain && fs.statSync(curMain.fullPath).isFile()) {
              tx.rename(curMain.fullPath, path.join(curDir, `${rename.fromId}.md`))
            }
            tx.rename(curDir, origDir)
            restoredDirSet.add(foldKey(rename.fromId))
          }
        }

        for (const removed of rec.removedCategoryDirs ?? []) {
          const targetDir = path.join(paths.categoryRoot, removed.id)
          tx.mkdir(targetDir)
          for (const f of removed.files ?? []) {
            const fileAbs = path.join(targetDir, ...f.relPath.split('/'))
            tx.writeFile(fileAbs, Buffer.from(f.contentBase64, 'base64'))
          }
          restoredDirSet.add(foldKey(removed.id))
        }

        if (rec.previousSiteText !== null && rec.previousSiteText !== undefined) {
          tx.writeFile(paths.siteConfigPath, rec.previousSiteText, 'utf8')
        } else if (rec.previousDefaultCategory) {
          const curSite = fs.readFileSync(paths.siteConfigPath, 'utf8')
          const doc = YAML.parseDocument(curSite)
          doc.setIn(['content', 'defaultCategory'], rec.previousDefaultCategory)
          tx.writeFile(paths.siteConfigPath, normalizeEol(String(doc), detectEol(curSite)), 'utf8')
        }

        if (rec.previousTreeText !== undefined) {
          tx.writeFile(paths.treeConfigPath, rec.previousTreeText, 'utf8')
        }
      }

      if (remaining.length > 0) {
        writeUndoStackInTx(tx, paths, remaining)
      }
    } catch (error) {
      tx.rollback()
      throw error
    }

    if (remaining.length === 0 && fs.existsSync(historyFile)) {
      fs.unlinkSync(historyFile)
    }
    const legacyFile = path.join(paths.cacheRoot, LEGACY_UNDO_FILE)
    if (fs.existsSync(legacyFile)) {
      fs.unlinkSync(legacyFile)
    }

    return {
      undoneSteps: steps,
      remainingSteps: remaining.length,
      restoredFiles: restoredFileSet.size,
      restoredCategoryDirs: restoredDirSet.size
    }
  })
}
