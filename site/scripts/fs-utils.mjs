import fs from 'node:fs'
import path from 'node:path'
import { SITE_ROOT } from './markdown-utils.mjs'

export const HISTORY_ROOT = path.join(SITE_ROOT, '.category-history')
export const WRITE_LOCK_PATH = path.join(HISTORY_ROOT, 'lock')

export function sleepMs(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms)
}

// Windows file handles (antivirus, Vite watcher, indexer) can linger briefly after
// close; retry transient EPERM/EBUSY/EACCES before failing an atomic move/rename.
export function renameWithRetry(source, target, { attempts = 12, delayMs = 100 } = {}) {
  let lastError = null
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      fs.renameSync(source, target)
      return
    } catch (error) {
      lastError = error
      if (!['EPERM', 'EBUSY', 'EACCES'].includes(error.code)) throw error
      sleepMs(delayMs)
    }
  }
  if (lastError) throw lastError
}

// Write to a sibling temporary file first and rename into place so a mid-write I/O
// failure (disk full, permission error, interrupted write) never truncates the target.
export function writeFileAtomic(filePath, content, encoding = 'utf8') {
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  const suffix = `${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2, 8)}`
  const tempPath = `${filePath}.${suffix}.tmp`
  try {
    if (Buffer.isBuffer(content)) fs.writeFileSync(tempPath, content)
    else fs.writeFileSync(tempPath, String(content), encoding)
    renameWithRetry(tempPath, filePath)
  } catch (error) {
    try { if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath) } catch {}
    throw error
  }
}

function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false
  try {
    process.kill(pid, 0)
    return true
  } catch {
    return false
  }
}

// Shared exclusive write lock across blog.mjs mutations and categories.mjs sync/undo.
// Waits briefly when another live command (e.g. dev watcher sync vs CLI group/rename)
// holds the lock so concurrent operations serialize instead of colliding on disk.
export function acquireWriteLock({ lockFile = WRITE_LOCK_PATH, waitMs = 6000, pollMs = 100 } = {}) {
  fs.mkdirSync(path.dirname(lockFile), { recursive: true })
  const deadline = Date.now() + waitMs
  while (true) {
    try {
      fs.writeFileSync(lockFile, String(process.pid), { flag: 'wx' })
      return lockFile
    } catch (error) {
      if (error.code !== 'EEXIST') throw error
      let holderPid = NaN
      try {
        holderPid = Number(fs.readFileSync(lockFile, 'utf8').trim())
      } catch {}
      if (!isPidAlive(holderPid)) {
        try { fs.unlinkSync(lockFile) } catch {}
        continue
      }
      if (Date.now() >= deadline) {
        throw new Error(`另一个博客写入操作仍在运行（进程 ${holderPid}），请稍后重试。`)
      }
      sleepMs(pollMs)
    }
  }
}

export function releaseWriteLock(lockFile = WRITE_LOCK_PATH) {
  try {
    if (fs.existsSync(lockFile)) {
      const holderPid = Number(fs.readFileSync(lockFile, 'utf8').trim())
      if (holderPid === process.pid) fs.unlinkSync(lockFile)
    }
  } catch {}
}

export function withWriteLock(fn, options = {}) {
  const lockFile = acquireWriteLock(options)
  try {
    return fn()
  } finally {
    releaseWriteLock(lockFile)
  }
}
