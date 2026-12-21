/**
 * @fileoverview 命令与外部子进程（如 git、xelatex）的运行日志记录与自动清理。
 *
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * 本模块仅依赖第 1 层 `fs-safe.mjs` 的本地时间格式化函数，作为固定边界的黑盒模块提供以下 4 个对外接口：
 * 1. `getLogsDir`：返回站点运行日志目录唯一路径（`<siteRoot>/.cache/logs`）；
 * 2. `pruneOldLogs`：按数量上限淘汰最旧 `.log` 文件，保护当前活跃日志与非 `.log` 文件；
 * 3. `createCommandLogger`：创建命令日志记录器（`enabled: false` 时返回零写盘空记录器，`enabled: true` 缺 `siteRoot` 时报错）；
 * 4. `runSubprocessLogged`：异步运行外部子进程，同时实时输出到终端并按行完整写入日志。
 *
 * 隐藏在模块内部的实现细节（调用方不得直接依赖）：
 * - 日志文件名中的时间戳、单调递增防重序号、标签清洗规则与 PID 拼装格式；
 * - 磁盘写盘异常（如运行期间 `.cache/logs/` 被删或磁盘写满）时的单次建目录重试与 stderr 降级策略；
 * - 子进程 `stdout`/`stderr` 分片流的行缓冲切分与防重复结算状态机。
 */
import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { localDateTimeString } from './fs-safe.mjs'

// ============================================================================
// 1. 模块内部常量与文件名辅助（最后修改：第 103 轮对话，2026-12-17 07:35）
// ============================================================================

const DEFAULT_MAX_LOG_FILES = 30
let logSequence = 0

/**
 * 内部辅助：生成适合作为日志文件名前缀的本地时间戳（精确到毫秒）。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function timestampForFile(date = new Date()) {
  const base = localDateTimeString(date).replace(/[-:]/g, '').replace(' ', '-')
  const ms = String(date.getMilliseconds()).padStart(3, '0')
  return `${base}-${ms}`
}

/**
 * 内部辅助：把命令名称清洗为安全的 ASCII 文件名片段。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function sanitizeTag(value) {
  return String(value || 'run').replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || 'run'
}

// ============================================================================
// 2. 日志目录与旧日志清理（最后修改：第 103 轮对话，2026-12-17 07:35）
// ============================================================================

/**
 * 返回指定站点的运行日志目录路径（`<siteRoot>/.cache/logs`）。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * @param {string} siteRoot 站点根目录。
 * @returns {string} 日志目录绝对路径。
 */
export function getLogsDir(siteRoot) {
  return path.join(path.resolve(siteRoot), '.cache', 'logs')
}

/**
 * 清理日志目录中超出数量上限的最旧 `.log` 文件（按 ASCII 文件名升序与修改时间升序淘汰）。
 * 非 `.log` 文件与显式排除的活跃日志文件（`excludeFile`）不会被删除。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * @param {string} logsDir 日志目录路径。
 * @param {number} [maxFiles=30] 最多保留的日志文件份数（须为正整数）。
 * @param {{ excludeFile?: string | null }} [options] 清理选项。
 * @returns {number} 实际成功删除的旧日志数量。
 */
export function pruneOldLogs(logsDir, maxFiles = DEFAULT_MAX_LOG_FILES, { excludeFile = null } = {}) {
  if (!fs.existsSync(logsDir) || !Number.isInteger(maxFiles) || maxFiles < 1) return 0
  const excludedResolved = excludeFile ? path.resolve(excludeFile) : null
  const files = fs.readdirSync(logsDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.log'))
    .map((entry) => {
      const full = path.resolve(logsDir, entry.name)
      let mtimeMs = 0
      try {
        mtimeMs = fs.statSync(full).mtimeMs
      } catch {
        mtimeMs = 0
      }
      return { name: entry.name, full, mtimeMs }
    })
    // Why: 使用与系统语言环境无关的码点顺序排序，保证跨平台淘汰顺序完全确定。
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : a.mtimeMs - b.mtimeMs))

  let remaining = files.length
  let removed = 0
  for (const item of files) {
    if (remaining <= maxFiles) break
    if (excludedResolved && item.full === excludedResolved) continue
    try {
      fs.unlinkSync(item.full)
      removed += 1
      remaining -= 1
    } catch (error) {
      if (error?.code === 'ENOENT') {
        remaining -= 1
      }
      // Why: 其他进程占用旧日志（如 EBUSY/EPERM）时跳过该文件，不误计入 removed 也不中断主流程。
    }
  }
  return removed
}

// ============================================================================
// 3. 命令日志记录器与外部子进程日志执行（最后修改：第 103 轮对话，2026-12-17 07:35）
// ============================================================================

/**
 * 创建单次命令执行的日志记录器。
 *
 * - 当 `enabled` 为 false 时返回不执行任何磁盘操作的空日志器（确保纯只读命令零写盘）；
 * - 当 `enabled` 为 true 但未提供 `siteRoot` 时直接抛错，不静默退化；
 * - 文件名包含单调递增序号，同一毫秒内连续创建多个日志器也不会撞名。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * @param {{ siteRoot?: string, command?: string, args?: string[], enabled?: boolean, maxFiles?: number }} [options]
 * @returns {{
 *   enabled: boolean,
 *   logFile: string | null,
 *   info: (message: string) => void,
 *   warn: (message: string) => void,
 *   error: (message: string) => void,
 *   subprocess: (label: string, text: string) => void,
 *   close: (status?: { ok?: boolean, error?: unknown }) => void
 * }}
 */
export function createCommandLogger({
  siteRoot,
  command = 'run',
  args = [],
  enabled = true,
  maxFiles = DEFAULT_MAX_LOG_FILES
} = {}) {
  if (!enabled) {
    return {
      enabled: false,
      logFile: null,
      info() {},
      warn() {},
      error() {},
      subprocess() {},
      close() {}
    }
  }
  if (!siteRoot) {
    throw new Error('开启运行日志时必须提供有效的 siteRoot 路径。')
  }

  const logsDir = getLogsDir(siteRoot)
  fs.mkdirSync(logsDir, { recursive: true })
  logSequence += 1
  const seq = String(logSequence).padStart(4, '0')
  const logFile = path.join(logsDir, `${timestampForFile()}-${seq}-${sanitizeTag(command)}-${process.pid}.log`)

  let writeDisabled = false
  const safeAppendRaw = (lineText) => {
    if (writeDisabled) return
    try {
      fs.appendFileSync(logFile, lineText, 'utf8')
    } catch (error) {
      // Why: 运行期间 .cache/logs/ 可能被外部删除；尝试重建目录一次，若仍失败则停写日志并告警，绝不崩主进程。
      if (error?.code === 'ENOENT') {
        try {
          fs.mkdirSync(logsDir, { recursive: true })
          fs.appendFileSync(logFile, lineText, 'utf8')
          return
        } catch {
          // 落入下方降级分支。
        }
      }
      writeDisabled = true
      try {
        process.stderr.write(`[日志写入失败，已停写本次日志] ${error?.message || String(error)}\n`)
      } catch {
        // 忽略 stderr 自身关闭时的写入错误。
      }
    }
  }

  const append = (level, text) => {
    const body = String(text ?? '')
    const lines = body.endsWith('\n') ? body : `${body}\n`
    safeAppendRaw(`[${localDateTimeString()}] [${level}] ${lines}`)
  }

  append('START', `command=${command} args=${JSON.stringify(args)} cwd=${process.cwd()}`)
  pruneOldLogs(logsDir, maxFiles, { excludeFile: logFile })

  return {
    enabled: true,
    logFile,
    info(message) {
      append('INFO', message)
    },
    warn(message) {
      append('WARN', message)
    },
    error(message) {
      append('ERROR', message)
    },
    subprocess(label, text) {
      const content = String(text ?? '')
      if (!content) return
      safeAppendRaw(`[${localDateTimeString()}] [${label}] ${content.endsWith('\n') ? content : `${content}\n`}`)
    },
    close({ ok = true, error = null } = {}) {
      if (ok) {
        append('END', 'status=ok')
      } else {
        const detail = error instanceof Error ? (error.stack || error.message) : String(error ?? 'unknown error')
        append('END', `status=failed error=${detail}`)
      }
      pruneOldLogs(logsDir, maxFiles, { excludeFile: logFile })
    }
  }
}

/**
 * 异步运行外部子进程（如 git、xelatex），实时输出到终端并按行完整写入日志文件。
 * Why: `spawnSync` 设为 `stdio: 'inherit'` 时拿不到 `stdout`/`stderr` 文本，无法落盘排障日志；
 * 按行缓冲再加时间戳可避免同一行被管道分片后在日志里截成多段。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * @param {string} command 可执行命令名或路径。
 * @param {string[]} [args=[]] 参数数组。
 * @param {{ cwd?: string, env?: NodeJS.ProcessEnv, logger?: ReturnType<typeof createCommandLogger> | null, streamToConsole?: boolean, label?: string }} [options]
 * @returns {Promise<{ status: number, signal: NodeJS.Signals | null, stdout: string, stderr: string }>}
 */
export function runSubprocessLogged(command, args = [], {
  cwd,
  env = process.env,
  logger = null,
  streamToConsole = true,
  label = command
} = {}) {
  const safeArgs = Array.isArray(args) ? args : []
  return new Promise((resolve, reject) => {
    logger?.info(`exec: ${command} ${safeArgs.join(' ')}`)
    const child = spawn(command, safeArgs, {
      cwd,
      env,
      stdio: ['ignore', 'pipe', 'pipe']
    })

    let stdout = ''
    let stderr = ''
    let outLineBuf = ''
    let errLineBuf = ''
    let settled = false

    const flushLines = (streamLabel, buffer, incoming, flushAll = false) => {
      const combined = buffer + incoming
      const parts = combined.split(/\r?\n/)
      const remainder = flushAll ? '' : parts.pop()
      for (const line of parts) {
        if (line.length > 0) logger?.subprocess(streamLabel, line)
      }
      if (flushAll && remainder.length > 0) {
        logger?.subprocess(streamLabel, remainder)
      }
      return remainder
    }

    child.stdout.setEncoding('utf8')
    child.stderr.setEncoding('utf8')

    child.stdout.on('data', (chunk) => {
      stdout += chunk
      if (streamToConsole) process.stdout.write(chunk)
      outLineBuf = flushLines(`${label}:stdout`, outLineBuf, chunk, false)
    })

    child.stderr.on('data', (chunk) => {
      stderr += chunk
      if (streamToConsole) process.stderr.write(chunk)
      errLineBuf = flushLines(`${label}:stderr`, errLineBuf, chunk, false)
    })

    child.on('error', (error) => {
      if (settled) return
      settled = true
      logger?.error(`${label} spawn failed: ${error.message}`)
      reject(error)
    })

    child.on('close', (code, signal) => {
      if (settled) return
      settled = true
      outLineBuf = flushLines(`${label}:stdout`, outLineBuf, '', true)
      errLineBuf = flushLines(`${label}:stderr`, errLineBuf, '', true)
      logger?.info(`${label} exited: code=${code} signal=${signal ?? 'none'}`)
      resolve({ status: code ?? (signal ? 1 : 0), signal, stdout, stderr })
    })
  })
}
