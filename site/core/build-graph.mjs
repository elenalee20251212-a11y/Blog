import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

export const BUILD_CACHE_VERSION = '2026-12-09-v2'

export function sha256(content) {
  return crypto.createHash('sha256').update(content).digest('hex').slice(0, 20)
}

export function hashFileContent(filePath) {
  if (!fs.existsSync(filePath)) return 'missing'
  return sha256(fs.readFileSync(filePath))
}

function writeJsonAtomic(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  const tempPath = `${filePath}.${process.pid}.${Date.now()}.tmp`
  try {
    fs.writeFileSync(tempPath, JSON.stringify(data), 'utf8')
    fs.renameSync(tempPath, filePath)
  } catch (error) {
    try {
      fs.unlinkSync(tempPath)
    } catch (unlinkError) {
      if (unlinkError?.code !== 'ENOENT') throw unlinkError
    }
    throw error
  }
}

// 统一的依赖跟踪增量缓存：
// - index.json 仅保存每个任务的依赖哈希表和载荷文件名（体积极小，加载只需几毫秒）；
// - 每个任务的编译产物单独存于 tasks/<id>.json，修改 1 篇文章只需重写这 1 个小文件。
export class BuildGraphCache {
  constructor(cacheDir) {
    this.cacheDir = cacheDir
    this.indexFile = path.join(cacheDir, 'index.json')
    this.tasksDir = path.join(cacheDir, 'tasks')
    this.entries = new Map()
    this.memoryValues = new Map()
    this.dirtyIndex = false
    this.stats = { hits: 0, misses: 0 }
    this._loadIndex()
  }

  _loadIndex() {
    if (!fs.existsSync(this.indexFile)) return
    try {
      const parsed = JSON.parse(fs.readFileSync(this.indexFile, 'utf8'))
      if (parsed?.version !== BUILD_CACHE_VERSION || !parsed.entries || typeof parsed.entries !== 'object') {
        return
      }
      for (const [key, entry] of Object.entries(parsed.entries)) {
        if (entry && typeof entry === 'object' && entry.deps && entry.payloadFile) {
          this.entries.set(key, entry)
        }
      }
    } catch {
      this.entries.clear()
    }
  }

  _payloadPath(payloadFile) {
    return path.join(this.tasksDir, payloadFile)
  }

  _readValue(taskKey, entry) {
    if (this.memoryValues.has(taskKey)) return this.memoryValues.get(taskKey)
    const file = this._payloadPath(entry.payloadFile)
    if (!fs.existsSync(file)) return undefined
    try {
      const value = JSON.parse(fs.readFileSync(file, 'utf8'))
      this.memoryValues.set(taskKey, value)
      return value
    } catch {
      return undefined
    }
  }

  isUpToDate(taskKey, resolveDepHash) {
    const entry = this.entries.get(taskKey)
    if (!entry) return false
    for (const [depKey, savedHash] of Object.entries(entry.deps)) {
      if (resolveDepHash(depKey) !== savedHash) return false
    }
    return true
  }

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
          recordedDeps[depKey] = resolveDepHash(depKey)
        }
        return recordedDeps[depKey]
      }
    }

    const value = compute(ctx)
    const payloadFile = `${sha256(taskKey)}.json`
    writeJsonAtomic(this._payloadPath(payloadFile), value)
    this.entries.set(taskKey, { deps: recordedDeps, payloadFile })
    this.memoryValues.set(taskKey, value)
    this.dirtyIndex = true
    this.stats.misses += 1
    return { value, hit: false }
  }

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
    if (fs.existsSync(this.tasksDir)) {
      for (const file of fs.readdirSync(this.tasksDir)) {
        if (!keepPayloads.has(file)) {
          try {
            fs.unlinkSync(path.join(this.tasksDir, file))
          } catch (error) {
            if (error?.code !== 'ENOENT') throw error
          }
        }
      }
    }
  }

  save() {
    if (!this.dirtyIndex) return
    writeJsonAtomic(this.indexFile, {
      version: BUILD_CACHE_VERSION,
      entries: Object.fromEntries(this.entries)
    })
    this.dirtyIndex = false
  }
}
