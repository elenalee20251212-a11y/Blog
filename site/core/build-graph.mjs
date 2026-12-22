/**
 * @fileoverview 按依赖跟踪的持久化增量编译缓存（BuildGraphCache）。
 *
 * 最后修改：第 112 轮对话（2026-12-21 07:25）
 *
 * 本模块位于依赖图第 2 层（仅依赖第 1 层 `fs-safe.mjs`），作为固定边界的黑盒模块提供以下 4 个对外接口：
 * 1. `BUILD_CACHE_VERSION`：当前缓存索引格式版本号（结构调整时递增自动触发重建）；
 * 2. `sha256`：计算字符串或二进制内容的 20 位十六进制摘要；
 * 3. `hashFileContent`：计算单个文件内容摘要（文件不存在时返回 `'missing'`）；
 * 4. `BuildGraphCache`：按依赖哈希判断缓存有效、拆分读写单任务结果、清理过期任务文件、支持只读模式零写盘。
 *
 * 隐藏在模块内部的实现细节（调用方不得直接依赖）：
 * - `<cacheDir>/index.json` 与 `<cacheDir>/tasks/<hash>.json` 的磁盘文件布局；
 * - 索引条目字段类型校验与防路径穿越过滤（损坏或畸形条目自动丢弃重建，绝不产生虚假命中或崩溃）；
 * - 通过 `fs-safe.mjs` 先写临时文件再替换原文件的安全写盘细节。
 *
 * 跨模块调用约定：
 * - 默认持久化模式（`persist: true`）下，`run()` 未命中时会立刻把任务结果写入 `<cacheDir>/tasks/`；
 *   需要纯只读运行时必须在构造时传入 `{ persist: false }`；
 * - 严格保留调用方登记的依赖键原始大小写，不做小写折叠；
 * - `compute(ctx)` 返回值必须可被 `JSON.stringify` 序列化（不得返回 `undefined`）。
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { writeFileAtomic } from './fs-safe.mjs'

// ============================================================================
// 1. 缓存版本号与内容哈希工具
// 保障功能：提供缓存格式版本号自动失效机制、字符串/二进制 20 位 SHA-256 摘要与缺失文件安全哈希返回。
// 最后修改：第 112 轮对话（2026-12-21 07:25）
// ============================================================================

/**
 * 当前缓存索引格式版本号；调整缓存结构时递增即可自动触发全量重建。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
export const BUILD_CACHE_VERSION = '2026-12-09-v2'

const SAFE_PAYLOAD_FILE_RE = /^[a-f0-9]+\.json$/

/**
 * 计算字符串或二进制内容的 20 位 SHA-256 十六进制摘要。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * @param {string | Buffer} content 待计算内容。
 * @returns {string} 20 位十六进制哈希。
 */
export function sha256(content) {
  return crypto.createHash('sha256').update(content).digest('hex').slice(0, 20)
}

/**
 * 读取指定文件并计算 20 位内容哈希；文件不存在（ENOENT）时返回 `'missing'`，其他读取异常原样抛出。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * @param {string} filePath 文件路径。
 * @returns {string} 20 位内容哈希或 `'missing'`。
 */
export function hashFileContent(filePath) {
  try {
    return sha256(fs.readFileSync(filePath))
  } catch (error) {
    if (error?.code === 'ENOENT') return 'missing'
    throw error
  }
}

// ============================================================================
// 2. 索引校验与 JSON 安全写盘辅助
// 保障功能：严格校验索引项结构与十六进制任务文件名（防路径穿越与损坏项假命中），通过临时文件替换落盘 JSON。
// 最后修改：第 112 轮对话（2026-12-21 07:25）
// ============================================================================

/**
 * 内部辅助：判断值是否为普通键值对象（排除 null 与数组）。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

/**
 * 内部辅助：校验单条缓存索引结构是否合法（`payloadFile` 须为安全十六进制文件名，`deps` 须为字符串映射）。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function isValidIndexEntry(entry) {
  if (!isPlainObject(entry)) return false
  if (typeof entry.payloadFile !== 'string' || !SAFE_PAYLOAD_FILE_RE.test(entry.payloadFile)) return false
  if (!isPlainObject(entry.deps)) return false
  for (const val of Object.values(entry.deps)) {
    if (typeof val !== 'string') return false
  }
  return true
}

/**
 * 内部辅助：序列化对象并经由 `writeFileAtomic` 先写临时文件再替换目标 JSON 文件。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function writeJsonAtomic(filePath, data) {
  const serialized = JSON.stringify(data)
  if (serialized === undefined) {
    throw new TypeError(`无法序列化缓存数据（结果为 undefined）：${filePath}`)
  }
  writeFileAtomic(filePath, serialized, 'utf8')
}

// ============================================================================
// 3. 持久化增量编译缓存图类
// 保障功能：保留依赖键原始大小写、按依赖哈希命中增量缓存、自动清理陈旧任务文件，并支持只读模式零写盘。
// 最后修改：第 112 轮对话（2026-12-21 07:25）
// ============================================================================

/**
 * 按依赖哈希跟踪单任务编译结果的持久化缓存图。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
export class BuildGraphCache {
  /**
   * 构造缓存图实例并加载既有合法索引（只读模式下不向磁盘写入任何文件）。
   * 最后修改：第 103 轮对话（2026-12-17 07:35）
   *
   * @param {string} cacheDir 缓存目录路径（通常为 `<siteRoot>/.cache/build-graph`）。
   * @param {{ persist?: boolean }} [options] 设为 `{ persist: false }` 时严格只读，不写任何文件。
   */
  constructor(cacheDir, { persist = true } = {}) {
    this.cacheDir = cacheDir
    this.persist = Boolean(persist)
    this.indexFile = path.join(cacheDir, 'index.json')
    this.tasksDir = path.join(cacheDir, 'tasks')
    this.entries = new Map()
    this.memoryValues = new Map()
    this.dirtyIndex = false
    this.stats = { hits: 0, misses: 0 }
    this._loadIndex()
  }

  /**
   * 内部方法：从 `<cacheDir>/index.json` 读取索引，版本号不符或格式损坏时直接丢弃。
   * 最后修改：第 103 轮对话（2026-12-17 07:35）
   */
  _loadIndex() {
    if (!fs.existsSync(this.indexFile)) return
    try {
      const parsed = JSON.parse(fs.readFileSync(this.indexFile, 'utf8'))
      if (parsed?.version !== BUILD_CACHE_VERSION || !isPlainObject(parsed.entries)) {
        return
      }
      for (const [key, entry] of Object.entries(parsed.entries)) {
        if (isValidIndexEntry(entry)) {
          this.entries.set(key, entry)
        }
      }
    } catch {
      this.entries.clear()
    }
  }

  /**
   * 内部方法：拼接单任务缓存载荷文件路径。
   * 最后修改：第 103 轮对话（2026-12-17 07:35）
   */
  _payloadPath(payloadFile) {
    return path.join(this.tasksDir, payloadFile)
  }

  /**
   * 内部方法：读取单任务已缓存结果，文件缺失或 JSON 损坏时返回 `undefined` 触发重算。
   * 最后修改：第 103 轮对话（2026-12-17 07:35）
   */
  _readValue(taskKey, entry) {
    if (this.memoryValues.has(taskKey)) return this.memoryValues.get(taskKey)
    const file = this._payloadPath(entry.payloadFile)
    try {
      const value = JSON.parse(fs.readFileSync(file, 'utf8'))
      this.memoryValues.set(taskKey, value)
      return value
    } catch {
      return undefined
    }
  }

  /**
   * 检查指定任务的全部已登记依赖哈希是否仍与当前解析结果一致。
   * 最后修改：第 103 轮对话（2026-12-17 07:35）
   *
   * @param {string} taskKey 任务唯一标识。
   * @param {(depKey: string) => string} resolveDepHash 实时获取某个依赖当前哈希的函数。
   * @returns {boolean} 所有依赖均未变化返回 true，否则返回 false。
   */
  isUpToDate(taskKey, resolveDepHash) {
    const entry = this.entries.get(taskKey)
    if (!entry) return false
    for (const [depKey, savedHash] of Object.entries(entry.deps)) {
      if (resolveDepHash(depKey) !== savedHash) return false
    }
    return true
  }

  /**
   * 执行或复用单个可缓存任务；若全部依赖未变且载荷完整则直接返回缓存，否则重新计算并记录新依赖。
   * 最后修改：第 103 轮对话（2026-12-17 07:35）
   *
   * @template T
   * @param {string} taskKey 任务唯一标识。
   * @param {(depKey: string) => string} resolveDepHash 实时获取依赖哈希的函数。
   * @param {(ctx: { depend: (depKey: string) => string }) => T} compute 缓存未命中时的计算函数（返回值不得为 undefined）。
   * @returns {{ value: T, hit: boolean }} 计算或缓存命中的结果及命中标记。
   */
  run(taskKey, resolveDepHash, compute) {
    if (this.isUpToDate(taskKey, resolveDepHash)) {
      const cached = this._readValue(taskKey, this.entries.get(taskKey))
      if (cached !== undefined) {
        this.stats.hits += 1
        return { value: cached, hit: true }
      }
    }

    const recordedDeps = {}
    const ctx = {
      depend(depKey) {
        if (!Object.hasOwn(recordedDeps, depKey)) {
          recordedDeps[depKey] = String(resolveDepHash(depKey))
        }
        return recordedDeps[depKey]
      }
    }

    const value = compute(ctx)
    if (value === undefined) {
      throw new TypeError(`BuildGraphCache.run("${taskKey}") 的 compute 返回值不能为 undefined。`)
    }
    const payloadFile = `${sha256(taskKey)}.json`
    if (this.persist) {
      writeJsonAtomic(this._payloadPath(payloadFile), value)
    }
    this.entries.set(taskKey, { deps: recordedDeps, payloadFile })
    this.memoryValues.set(taskKey, value)
    this.dirtyIndex = true
    this.stats.misses += 1
    return { value, hit: false }
  }

  /**
   * 清理不再活跃的旧任务索引及 `<cacheDir>/tasks/` 中对应的过期载荷文件（跳过非普通文件）。
   * 在只读模式（`persist: false`）下不执行磁盘删除。
   * 最后修改：第 103 轮对话（2026-12-17 07:35）
   *
   * @param {Iterable<string>} activeTaskKeys 本次构建仍然存在的活跃任务标识集合。
   */
  prune(activeTaskKeys) {
    const keep = activeTaskKeys instanceof Set ? activeTaskKeys : new Set(activeTaskKeys)
    const keepPayloads = new Set()
    for (const [key, entry] of [...this.entries.entries()]) {
      if (!keep.has(key)) {
        this.entries.delete(key)
        this.memoryValues.delete(key)
        this.dirtyIndex = true
      } else {
        keepPayloads.add(entry.payloadFile)
      }
    }
    if (!this.persist || !fs.existsSync(this.tasksDir)) return
    for (const entry of fs.readdirSync(this.tasksDir, { withFileTypes: true })) {
      if (!entry.isFile() || keepPayloads.has(entry.name)) continue
      try {
        fs.unlinkSync(path.join(this.tasksDir, entry.name))
      } catch (error) {
        if (error?.code !== 'ENOENT') throw error
      }
    }
  }

  /**
   * 将已变更的依赖索引写回 `<cacheDir>/index.json`；只读模式或无改动时不写盘。
   * 最后修改：第 103 轮对话（2026-12-17 07:35）
   */
  save() {
    if (!this.persist || !this.dirtyIndex) return
    writeJsonAtomic(this.indexFile, {
      version: BUILD_CACHE_VERSION,
      entries: Object.fromEntries(this.entries)
    })
    this.dirtyIndex = false
  }
}
