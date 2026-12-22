/**
 * @fileoverview 底层文件系统安全操作、跨平台路径与网址段编解码工具、跨进程排他写锁、多文件内存回滚与通用文本/日期工具。
 *
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 *
 * 本模块位于依赖图第 1 层（零本地模块依赖），作为固定边界的黑盒模块向上层提供以下 4 组对外能力与接口：
 * 1. 文本换行符、本地日期时间与跨平台路径/网址段基础工具：`detectEol`、`normalizeEol`、`localDateString`、`localDateTimeString`、
 *    `posixPath`、`foldKey`、`foldPath`、`isPathInside`、`walkFiles`、`findCaseInsensitiveEntry`、
 *    `decodeLocalPath`、`splitRouteSegments`、`stripBasePath`；
 * 2. 单文件安全写入与跨平台改名：`writeFileAtomic`、`renameCaseSafe`（区分大小写文件系统上拒绝用仅大小写不同路径覆盖独立文件）；
 * 3. 进程存活检测与站点级排他写锁：`isPidAlive`、`getWriteLockDir`、`isWriteLocked`、`withWriteLock`、`withWriteLockAsync`；
 * 4. 多文件内存回滚事务：`FileTransaction`（改名前按真实文件标识核对，拒绝静默覆盖独立目标）。
 *
 * 隐藏在模块内部的实现细节（调用方不得直接依赖）：
 * - Windows 句柄短暂占用时的退避重试循环与同步/异步休眠机制；
 * - 临时文件后缀命名、仅大小写改名时的文件 inode 核对、临时中转路径命名与失败回退；
 * - 写锁目录内 `owner.json` 格式、唯一令牌核对、过期锁先移出再删除的抢占逻辑，以及
 *   `AsyncLocalStorage` 对同链嵌套重入与同进程并行异步互斥的区分；
 * - 事务每步回滚闭包的栈结构与分步清理逻辑。
 *
 * 跨模块调用约定：
 * - 所有接口只操作显式传入路径，不读取 `process.env`，不调用 `process.exit`；
 * - 同步写操作一律用 `withWriteLock`（回调不得返回 Promise），异步写操作一律用 `withWriteLockAsync`；
 * - `FileTransaction` 在内存中保存旧文件内容，仅适用于配置文件与 Markdown 文本改写。
 */
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { AsyncLocalStorage } from 'node:async_hooks'

// ============================================================================
// 模块内部常量与状态
// 保障功能：集中保存重试错误码、同进程写锁映射表、异步调用链令牌存储与 CommonMark 标点反转义正则。
// 最后修改：第 112 轮对话（2026-12-21 07:25）
// ============================================================================

const RETRYABLE_FS_CODES = new Set(['EPERM', 'EBUSY', 'EACCES'])
const COMMONMARK_PUNCT_ESCAPE_RE = /\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g
const activeProcessLocks = new Map() // key -> { token, lockDir }
const asyncLockStore = new AsyncLocalStorage() // Map<key, token>

/**
 * 内部同步休眠：仅用于同步文件重试与同步写锁轮询退避，不对外暴露。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function sleepMs(ms) {
  if (!Number.isFinite(ms) || ms <= 0) return
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, Math.floor(ms))
}

/**
 * 内部异步休眠：用于异步写锁排队等待，避免阻塞事件循环。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function delayAsync(ms) {
  return new Promise((resolve) => setTimeout(resolve, Math.max(0, Math.floor(ms))))
}

// ============================================================================
// 1. 文本换行符、本地日期时间与跨平台路径/网址段基础工具
// 保障功能：全站唯一实现换行符检测归一化、本地日期时间格式化、正斜杠路径转换、忽略大小写折叠键、
// 目录越界判定、不跳过 `[` 的递归遍历、忽略大小写磁盘项查找、CommonMark 标点反转义本地路径解码、
// 按 `/` 逐段 URL 解码以及部署前缀剥离，杜绝上层各模块各自重复实现导致编解码或路径口径不一致。
// 最后修改：第 112 轮对话（2026-12-21 07:25）
// ============================================================================

/**
 * 检测文本当前使用的换行符风格（含任意 `\r\n` 即视为 Windows CRLF，否则为 LF）。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * @param {string} text 原始文本内容。
 * @returns {'\r\n' | '\n'} 检测到的换行符。
 */
export function detectEol(text) {
  return String(text ?? '').includes('\r\n') ? '\r\n' : '\n'
}

/**
 * 将文本中的所有换行符统一转换为指定换行符，用于改写文件时保持原文件换行风格不变。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * @param {string} text 待转换文本。
 * @param {string} [eol='\n'] 目标换行符。
 * @returns {string} 统一换行符后的文本。
 */
export function normalizeEol(text, eol = '\n') {
  return String(text ?? '').replace(/\r\n|\r|\n/g, eol)
}

/**
 * 返回本地时区的 `YYYY-MM-DD` 日期字符串。
 * Why: `Date.toISOString()` 使用 UTC，在东八区 00:00–07:59 新建文章会写成昨天的日期。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * @param {Date} [date=new Date()] 日期对象。
 * @returns {string} 本地日期字符串。
 */
export function localDateString(date = new Date()) {
  const year = String(date.getFullYear())
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * 返回本地时区的 `YYYY-MM-DD HH:mm:ss` 日期时间字符串，供日志与默认提交说明使用。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * @param {Date} [date=new Date()] 日期对象。
 * @returns {string} 本地日期时间字符串。
 */
export function localDateTimeString(date = new Date()) {
  const hh = String(date.getHours()).padStart(2, '0')
  const mm = String(date.getMinutes()).padStart(2, '0')
  const ss = String(date.getSeconds()).padStart(2, '0')
  return `${localDateString(date)} ${hh}:${mm}:${ss}`
}

/**
 * 将路径中的所有反斜杠统一转换为正斜杠（在 Windows 与 Linux 上行为一致）。
 * 最后修改：第 112 轮对话（2026-12-21 07:25）
 *
 * @param {string} value 路径字符串。
 * @returns {string} 正斜杠路径。
 */
export function posixPath(value) {
  return String(value ?? '').replace(/\\/g, '/')
}

/**
 * 返回与系统语言环境无关的小写归一化键，用于全站忽略大小写的唯一性判定。
 * 最后修改：第 112 轮对话（2026-12-21 07:25）
 *
 * @param {string} value 原始标识。
 * @returns {string} 小写键。
 */
export function foldKey(value) {
  return String(value ?? '').toLocaleLowerCase('en-US')
}

/**
 * 将路径解析为绝对路径并统一折叠为小写键（用于跨大小写路径索引）。
 * 最后修改：第 112 轮对话（2026-12-21 07:25）
 *
 * @param {string} value 文件或目录路径。
 * @returns {string} 归一化后的绝对路径键。
 */
export function foldPath(value) {
  return foldKey(path.resolve(value))
}

/**
 * 判断目标路径是否严格位于指定目录内部（或与该目录相同），用于拦截 `..` 路径越界；
 * 不会把目录内以 `..` 开头的合法文件名（如 `..note.md`）误判为越界。
 * 最后修改：第 112 轮对话（2026-12-21 07:25）
 *
 * @param {string} directory 边界目录。
 * @param {string} target 待校验路径。
 * @returns {boolean} 在目录内返回 true，越界返回 false。
 */
export function isPathInside(directory, target) {
  const relative = path.relative(path.resolve(directory), path.resolve(target))
  return relative === '' || (relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative))
}

/**
 * 递归列出目录下的全部普通文件路径（按字典序排序），支持忽略指定目录名。
 * 不跳过名称含 `[` 的目录，避免漏复制作者附件子目录。
 * 最后修改：第 112 轮对话（2026-12-21 07:25）
 *
 * @param {string} root 起始目录。
 * @param {{ ignoreDirs?: string[] }} [options] 忽略目录名列表。
 * @returns {string[]} 排序后的文件绝对路径列表。
 */
export function walkFiles(root, { ignoreDirs = [] } = {}) {
  const files = []
  if (!fs.existsSync(root)) {
    return files
  }
  const ignored = new Set(ignoreDirs)
  const visit = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const full = path.join(directory, entry.name)
      if (entry.isDirectory()) {
        if (ignored.has(entry.name)) {
          continue
        }
        visit(full)
      } else if (entry.isFile()) {
        files.push(full)
      }
    }
  }
  visit(root)
  files.sort((a, b) => a.localeCompare(b))
  return files
}

/**
 * 在父目录中查找与指定名称忽略大小写重名的磁盘条目（跨 Windows 与 Linux 一致）。
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 *
 * @param {string} parentDir 父目录路径。
 * @param {string} name 目标条目名称。
 * @returns {{ name: string, fullPath: string } | null} 命中条目，未找到返回 null。
 */
export function findCaseInsensitiveEntry(parentDir, name) {
  if (!fs.existsSync(parentDir)) {
    return null
  }
  const folded = foldKey(name)
  for (const entry of fs.readdirSync(parentDir)) {
    if (foldKey(entry) === folded) {
      return { name: entry, fullPath: path.join(parentDir, entry) }
    }
  }
  return null
}

/**
 * 按 CommonMark 规则反转义本地链接路径中的反斜杠标点（如 `foo\(1\).png` -> `foo(1).png`）并安全解码百分号编码。
 * 最后修改：第 112 轮对话（2026-12-21 07:25）
 *
 * @param {string} rawPath 原始本地路径字符串。
 * @returns {string} 反转义并解码后的路径。
 */
export function decodeLocalPath(rawPath) {
  const unescaped = String(rawPath ?? '').replace(COMMONMARK_PUNCT_ESCAPE_RE, '$1')
  try {
    return decodeURIComponent(unescaped)
  } catch {
    return unescaped
  }
}

/**
 * 将站内网址路径按 `/` 拆分为逐段 `decodeURIComponent` 解码后的数组（与 `encodeURIComponent` 逐段编码严格互逆，
 * 避免 `decodeURI` 遗漏 `%2B`/`%26`/`%23` 导致二次编码或匹配失败，同时防止 `%2F` 跨段误匹配）。
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 *
 * @param {string} routePath 站内路径（不含查询串和锚点）。
 * @returns {string[]} 逐段解码后的路径段数组。
 */
export function splitRouteSegments(routePath) {
  const trimmed = String(routePath ?? '').replace(/^\/+|\/+$/g, '')
  if (!trimmed) {
    return []
  }
  return trimmed.split('/').map((seg) => {
    try {
      return decodeURIComponent(seg)
    } catch {
      return seg
    }
  })
}

/**
 * 剥离网址开头的站点子路径前缀（如 `/Blog/`），同时正确处理不带末尾斜杠的精确匹配（如 `/Blog` -> `/`）。
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 *
 * @param {string} urlPath 原始请求或链接路径。
 * @param {string} [basePath='/'] 站点子路径前缀。
 * @returns {string} 去掉前缀后的站内路径。
 */
export function stripBasePath(urlPath, basePath = '/') {
  const raw = String(urlPath ?? '')
  const normalizedBase = basePath === '/' ? '' : String(basePath).replace(/\/+$/, '')
  if (!normalizedBase) {
    return raw
  }
  if (raw === normalizedBase) {
    return '/'
  }
  if (raw.startsWith(`${normalizedBase}/`)) {
    return raw.slice(normalizedBase.length)
  }
  return raw
}

// ============================================================================
// 2. 单文件安全写入与跨平台改名
// 保障功能：Windows 句柄短暂占用退避重试、先写临时文件再替换原文件、仅大小写改名经临时路径中转并在
// 区分大小写文件系统上通过真实文件标识（dev + ino）阻止静默覆盖独立文件。
// 最后修改：第 112 轮对话（2026-12-21 07:25）
// ============================================================================

/**
 * 内部文件系统重试包装：遇到 Windows 短暂句柄占用（EPERM/EBUSY/EACCES）时退避重试。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function retryFsOp(fn, { attempts = 12, delayMs = 100 } = {}) {
  if (!Number.isInteger(attempts) || attempts < 1) {
    throw new RangeError(`重试次数 attempts 必须是正整数，实际收到：${attempts}`)
  }
  let lastError = null
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      return fn()
    } catch (error) {
      lastError = error
      if (!RETRYABLE_FS_CODES.has(error?.code)) throw error
      if (attempt + 1 < attempts) sleepMs(delayMs)
    }
  }
  throw lastError
}

/**
 * 内部带重试改名：隐藏 Windows 杀毒软件或文件监听短暂占住句柄的重试细节。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function renameWithRetry(source, target, options = {}) {
  retryFsOp(() => fs.renameSync(source, target), options)
}

/**
 * 内部带重试删文件：忽略 ENOENT。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function unlinkWithRetry(filePath, options = {}) {
  retryFsOp(() => {
    try {
      fs.unlinkSync(filePath)
    } catch (error) {
      if (error?.code === 'ENOENT') return
      throw error
    }
  }, options)
}

/**
 * 内部带重试删空目录：忽略 ENOENT。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function rmdirWithRetry(dirPath, options = {}) {
  retryFsOp(() => {
    try {
      fs.rmdirSync(dirPath)
    } catch (error) {
      if (error?.code === 'ENOENT') return
      throw error
    }
  }, options)
}

/**
 * 内部带重试递归删目录：用于写锁目录释放与过期锁清理。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function removeDirWithRetry(dirPath, options = {}) {
  retryFsOp(() => {
    fs.rmSync(dirPath, { recursive: true, force: true })
  }, options)
}

/**
 * 先写入同目录随机后缀的临时文件再改名替换目标文件，确保写入中途出错不写残原文件。
 * 若写入或替换失败，会尽力删除临时文件并保留原始错误，绝不用清理失败覆盖真正原因。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * @param {string} filePath 目标文件路径（父目录不存在时自动创建）。
 * @param {string | Buffer} content 要写入的字符串或 Buffer；传入 undefined/null 或其他非预期类型时直接抛 TypeError。
 * @param {BufferEncoding} [encoding='utf8'] 文本编码（content 为 Buffer 时忽略）。
 */
export function writeFileAtomic(filePath, content, encoding = 'utf8') {
  if (typeof content !== 'string' && !Buffer.isBuffer(content)) {
    throw new TypeError(`writeFileAtomic 的 content 必须是 string 或 Buffer，实际收到：${typeof content}`)
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  const suffix = `${process.pid}.${Date.now()}.${crypto.randomBytes(4).toString('hex')}`
  const tempPath = `${filePath}.${suffix}.tmp`
  try {
    if (Buffer.isBuffer(content)) {
      fs.writeFileSync(tempPath, content)
    } else {
      fs.writeFileSync(tempPath, content, encoding)
    }
    renameWithRetry(tempPath, filePath)
  } catch (error) {
    try {
      unlinkWithRetry(tempPath, { attempts: 3, delayMs: 20 })
    } catch {
      // Why: 清理临时文件自身出错时绝不能覆盖真正的写入/改名异常。
    }
    throw error
  }
}

/**
 * 内部辅助：判断两个已存在的路径是否指向底层同一个文件或目录（按 dev 与 ino 精确比对）。
 * Why: 在 Windows/macOS 大小写不敏感文件系统上，`Foo.md` 与 `foo.md` 指向同一文件；
 * 但在 Linux 区分大小写文件系统上，两者可能是两个独立文件，不能绕过防覆盖保护。
 * 最后修改：第 112 轮对话（2026-12-21 07:25）
 */
function isSameExistingPath(from, to) {
  if (!fs.existsSync(from) || !fs.existsSync(to)) {
    return false
  }
  const statFrom = fs.lstatSync(from, { bigint: true })
  const statTo = fs.lstatSync(to, { bigint: true })
  return statFrom.dev === statTo.dev && statFrom.ino === statTo.ino
}

/**
 * 跨平台安全改名（带 Windows 短暂占用退避重试）：当源路径与目标路径仅大小写不同且指向同一文件时，
 * 自动经由临时名称分两步改名；若在区分大小写文件系统上目标已是另一独立文件，立即报错拒绝静默覆盖。
 * Why: 在 Windows/macOS 默认大小写不敏感文件系统上，直接 `rename('Foo', 'foo')` 往往不改变磁盘真实大小写。
 * 若第二步改名失败且退回原名也失败，会抛出同时包含原错误和临时路径的明确异常，绝不静默遗留未知中间态。
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 *
 * @param {string} oldPath 原文件或目录路径。
 * @param {string} newPath 新文件或目录路径。
 * @param {{ attempts?: number, delayMs?: number }} [options] 重试次数（必须为正整数）与间隔毫秒数。
 */
export function renameCaseSafe(oldPath, newPath, options = {}) {
  const from = path.resolve(oldPath)
  const to = path.resolve(newPath)
  if (from === to) {
    return
  }
  if (from.toLowerCase() === to.toLowerCase()) {
    if (fs.existsSync(to)) {
      if (!isSameExistingPath(from, to)) {
        throw new Error(`目标路径已存在（与源路径为不同文件），禁止直接覆盖改名：${to}`)
      }
      const tempPath = `${from}.case-tmp.${process.pid}.${Date.now()}.${crypto.randomBytes(3).toString('hex')}`
      renameWithRetry(from, tempPath, options)
      try {
        renameWithRetry(tempPath, to, options)
      } catch (error) {
        try {
          if (fs.existsSync(tempPath) && !fs.existsSync(from)) {
            renameWithRetry(tempPath, from, options)
          }
        } catch (restoreError) {
          throw new Error(
            `改名失败（${error?.message || String(error)}），且退回原路径失败（${restoreError?.message || String(restoreError)}）；`
            + `原文件目前停留在临时路径：${tempPath}`
          )
        }
        throw error
      }
      return
    }
  }
  renameWithRetry(from, to, options)
}

// ============================================================================
// 3. 进程存活检测与站点级跨进程排他写锁
// 保障功能：进程存活判定、同调用链安全重入、同进程并行异步互斥、跨进程目录排他锁与过期锁安全接管。
// 最后修改：第 112 轮对话（2026-12-21 07:25）
// ============================================================================

/**
 * 检查指定操作系统进程号当前是否仍然存活。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * @param {number} pid 进程号。
 * @returns {boolean} 进程存活返回 true，已退出或非法进程号返回 false。
 */
export function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false
  try {
    process.kill(pid, 0)
    return true
  } catch (error) {
    // Why: EPERM 表示目标进程存在但当前权限不足以向其发信号，不能误判为已退出。
    return error?.code === 'EPERM'
  }
}

/**
 * 内部辅助：生成按站点根目录归一化的内存锁表键（Windows 大小写不敏感路径统一转小写）。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function lockKeyForRoot(siteRoot) {
  const resolved = path.resolve(siteRoot)
  return process.platform === 'win32' ? resolved.toLowerCase() : resolved
}

/**
 * 返回指定站点目录对应的写锁目录路径（作为全站唯一路径定义，避免调用方手拼路径）。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * @param {string} siteRoot 站点根目录（`site/`）。
 * @returns {string} 写锁目录绝对路径。
 */
export function getWriteLockDir(siteRoot) {
  return path.join(path.resolve(siteRoot), '.cache', 'write-lock')
}

/**
 * 内部辅助：读取锁目录内的持有者元数据 `owner.json`。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function readLockOwner(lockDir) {
  const ownerFile = path.join(lockDir, 'owner.json')
  try {
    const parsed = JSON.parse(fs.readFileSync(ownerFile, 'utf8'))
    if (parsed && Number.isInteger(parsed.pid) && parsed.pid > 0) return parsed
  } catch {
    return null
  }
  return null
}

/**
 * 内部辅助：安全接管并清理已过期或所属进程已退出的旧锁目录。
 * Why: 两个进程同时发现旧锁进程已死时，若直接 rmSync 再 mkdirSync，后执行的进程会删掉前者刚建好的新锁。
 * 先把主锁目录改名为本进程专属临时名再删除，确保只有一个进程成功接管清理。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function tryClaimAndRemoveStaleLock(lockDir) {
  const staleDir = `${lockDir}.stale.${process.pid}.${Date.now()}.${crypto.randomBytes(3).toString('hex')}`
  try {
    fs.renameSync(lockDir, staleDir)
  } catch {
    return false
  }
  try {
    removeDirWithRetry(staleDir, { attempts: 4, delayMs: 25 })
  } catch {
    // 已被移出主锁路径，不影响后续抢锁。
  }
  return true
}

/**
 * 非阻塞检查指定站点当前是否有活进程持有写锁（供开发预览监听器遇写锁时延后重编使用）。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * @param {string} siteRoot 站点根目录。
 * @param {{ initGraceMs?: number, pidAliveCheck?: (pid: number) => boolean }} [options] 检测选项。
 * @returns {boolean} 存在有效写锁时返回 true。
 */
export function isWriteLocked(siteRoot, { initGraceMs = 2000, pidAliveCheck = isPidAlive } = {}) {
  const key = lockKeyForRoot(siteRoot)
  if (activeProcessLocks.has(key)) return true
  const lockDir = getWriteLockDir(siteRoot)
  if (!fs.existsSync(lockDir)) return false
  const owner = readLockOwner(lockDir)
  if (owner) return pidAliveCheck(owner.pid)
  try {
    const stat = fs.statSync(lockDir)
    return Date.now() - stat.mtimeMs < initGraceMs
  } catch {
    return false
  }
}

/**
 * 内部辅助：执行单次抢占磁盘排他锁目录的尝试，并在遇到已死进程锁或超过宽限期的空锁时尝试清理。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function tryAcquireDiskLockOnce(resolvedRoot, key, lockDir, { initGraceMs, pidAliveCheck }) {
  try {
    fs.mkdirSync(lockDir)
    const token = `${process.pid}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`
    try {
      const owner = {
        pid: process.pid,
        token,
        startedAt: new Date().toISOString(),
        siteRoot: resolvedRoot
      }
      fs.writeFileSync(path.join(lockDir, 'owner.json'), JSON.stringify(owner), 'utf8')
    } catch (writeError) {
      // Why: 目录已建但 owner.json 写失败时立刻清掉空目录，避免把其他进程挡满 initGraceMs。
      try {
        removeDirWithRetry(lockDir, { attempts: 3, delayMs: 20 })
      } catch {
        // 保留原始写锁失败异常。
      }
      throw writeError
    }
    activeProcessLocks.set(key, { token, lockDir })
    return { acquired: true, handle: { key, lockDir, token, reentrant: false, released: false }, owner: null, cleanedStale: false }
  } catch (error) {
    if (error?.code !== 'EEXIST') throw error

    const owner = readLockOwner(lockDir)
    if (owner) {
      if (!pidAliveCheck(owner.pid)) {
        const cleanedStale = tryClaimAndRemoveStaleLock(lockDir)
        return { acquired: false, handle: null, owner, cleanedStale }
      }
      return { acquired: false, handle: null, owner, cleanedStale: false }
    }

    let ageMs = 0
    try {
      ageMs = Date.now() - fs.statSync(lockDir).mtimeMs
    } catch (statError) {
      // Why: 锁目录若刚好被释放返回 ENOENT，视为已清除可重试；其他错误（如 EACCES）必须走超时与休眠，防止 100% CPU 死循环。
      return { acquired: false, handle: null, owner: null, cleanedStale: statError?.code === 'ENOENT' }
    }
    if (ageMs >= initGraceMs) {
      const cleanedStale = tryClaimAndRemoveStaleLock(lockDir)
      return { acquired: false, handle: null, owner: null, cleanedStale }
    }
    return { acquired: false, handle: null, owner: null, cleanedStale: false }
  }
}

/**
 * 内部辅助：构造人类可读的等待写锁超时错误信息。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function buildLockTimeoutError(owner, lockDir) {
  const holder = owner?.pid ? `（持有进程号 ${owner.pid}）` : '（正在初始化或目录被占用）'
  return new Error(`另一个博客写入操作仍在运行${holder}，等待写锁超时，请稍后重试。锁目录：${lockDir}`)
}

/**
 * 内部实现：同步获取写锁句柄（不对外导出，避免外部调用方漏调用释放或伪造句柄）。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function acquireWriteLock(
  siteRoot,
  { waitMs = 5000, pollMs = 100, initGraceMs = 2000, pidAliveCheck = isPidAlive } = {}
) {
  const resolvedRoot = path.resolve(siteRoot)
  const key = lockKeyForRoot(resolvedRoot)
  const lockDir = getWriteLockDir(resolvedRoot)

  const ctxTokens = asyncLockStore.getStore()
  const active = activeProcessLocks.get(key)
  if (active) {
    if (ctxTokens?.get(key) === active.token) {
      return { key, lockDir, token: active.token, reentrant: true, released: false }
    }
    throw new Error(`同一进程中已有另一项异步写入任务持有写锁，无法通过同步写锁等待（请改用 withWriteLockAsync）。锁目录：${lockDir}`)
  }

  fs.mkdirSync(path.dirname(lockDir), { recursive: true })
  const deadline = Date.now() + Math.max(0, waitMs)

  while (true) {
    const attempt = tryAcquireDiskLockOnce(resolvedRoot, key, lockDir, { initGraceMs, pidAliveCheck })
    if (attempt.acquired) return attempt.handle
    if (Date.now() >= deadline) throw buildLockTimeoutError(attempt.owner, lockDir)
    if (!attempt.cleanedStale) sleepMs(pollMs)
  }
}

/**
 * 内部实现：释放写锁句柄，严格核对进程号与唯一令牌后带重试删除锁目录，防止误删其他进程新建的空锁目录。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
function releaseWriteLock(handle) {
  if (!handle || handle.released) return
  handle.released = true
  if (handle.reentrant) return

  const active = activeProcessLocks.get(handle.key)
  if (!active || active.token !== handle.token) return

  const owner = readLockOwner(handle.lockDir)
  // Why: 仅当 owner.json 明确属于本进程且 token 一致时才删除；若 !owner，可能是外部清锁后其他进程刚建好的空锁目录。
  if (owner && owner.pid === process.pid && owner.token === handle.token) {
    try {
      removeDirWithRetry(handle.lockDir, { attempts: 12, delayMs: 50 })
    } catch (error) {
      if (error?.code !== 'ENOENT') {
        activeProcessLocks.delete(handle.key)
        throw new Error(`释放写锁失败（${error?.message || String(error)}），请检查是否被其他程序占用后手动清理：${handle.lockDir}`)
      }
    }
  }
  activeProcessLocks.delete(handle.key)
}

/**
 * 在同步排他写锁保护下执行同步回调；回调内嵌套调用 `withWriteLock` 自动识别为同链重入，
 * 正常返回或抛错均保证释放写锁。若回调返回 Promise，直接抛 TypeError 提示改用 `withWriteLockAsync`。
 * 若同一进程已有独立异步任务持锁，直接报错防止同步死锁。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 *
 * @template T
 * @param {string} siteRoot 站点根目录。
 * @param {() => T} fn 同步回调函数。
 * @param {{ waitMs?: number, pollMs?: number, initGraceMs?: number, pidAliveCheck?: (pid: number) => boolean }} [options]
 * @returns {T} 回调返回值。
 */
export function withWriteLock(siteRoot, fn, options = {}) {
  const handle = acquireWriteLock(siteRoot, options)
  const parentMap = asyncLockStore.getStore()
  const nextMap = new Map(parentMap ?? [])
  nextMap.set(handle.key, handle.token)

  try {
    const result = asyncLockStore.run(nextMap, fn)
    if (result && typeof result.then === 'function') {
      throw new TypeError('withWriteLock 仅接受同步函数；异步写入请改用 withWriteLockAsync。')
    }
    return result
  } finally {
    releaseWriteLock(handle)
  }
}

/**
 * 在异步排他写锁保护下执行异步（或同步）回调。
 *
 * - 同一异步调用链内部的嵌套调用自动重入（不会自锁死）；
 * - 同一进程内两个并行的独立异步任务严格互斥排队，使用非阻塞定时等待不卡死事件循环；
 * - 跨进程竞争同样按目录排他锁与超时截止时间排队等待；
 * - 无论正常完成还是异常 reject，均保证释放写锁。
 * 最后修改：第 112 轮对话（2026-12-21 07:25）
 *
 * @template T
 * @param {string} siteRoot 站点根目录。
 * @param {() => Promise<T> | T} fn 异步或同步回调函数。
 * @param {{ waitMs?: number, pollMs?: number, initGraceMs?: number, pidAliveCheck?: (pid: number) => boolean }} [options]
 * @returns {Promise<T>} 回调最终结果。
 */
export async function withWriteLockAsync(
  siteRoot,
  fn,
  { waitMs = 5000, pollMs = 100, initGraceMs = 2000, pidAliveCheck = isPidAlive } = {}
) {
  const resolvedRoot = path.resolve(siteRoot)
  const key = lockKeyForRoot(resolvedRoot)
  const lockDir = getWriteLockDir(resolvedRoot)

  const ctxTokens = asyncLockStore.getStore()
  const currentActive = activeProcessLocks.get(key)
  if (currentActive && ctxTokens?.get(key) === currentActive.token) {
    return await fn()
  }

  fs.mkdirSync(path.dirname(lockDir), { recursive: true })
  const deadline = Date.now() + Math.max(0, waitMs)
  let handle = null

  while (!handle) {
    if (activeProcessLocks.has(key)) {
      if (Date.now() >= deadline) {
        throw buildLockTimeoutError({ pid: process.pid }, lockDir)
      }
      await delayAsync(pollMs)
      continue
    }

    const attempt = tryAcquireDiskLockOnce(resolvedRoot, key, lockDir, { initGraceMs, pidAliveCheck })
    if (attempt.acquired) {
      handle = attempt.handle
      break
    }
    if (Date.now() >= deadline) throw buildLockTimeoutError(attempt.owner, lockDir)
    if (!attempt.cleanedStale) await delayAsync(pollMs)
  }

  const nextMap = new Map(ctxTokens ?? [])
  nextMap.set(handle.key, handle.token)
  try {
    return await asyncLockStore.run(nextMap, () => Promise.resolve(fn()))
  } finally {
    releaseWriteLock(handle)
  }
}

// ============================================================================
// 4. 多文件内存回滚事务
// 保障功能：记录新建目录、覆写文件与改名操作的内存撤销栈，失败时按逆序尽力恢复全部已落盘改动并
// 拒绝在改名时静默覆盖已存在的独立文件。
// 最后修改：第 112 轮对话（2026-12-21 07:25）
// ============================================================================

/**
 * 轻量多文件内存回滚事务：在每次新建目录、写入文件或改名时记录恢复动作。
 *
 * 使用前提：
 * - 旧文件内容保存在内存中，仅适用于配置与 Markdown 等文本文件；
 * - `rename()` 拒绝直接覆盖已存在的不同路径目标（防止回滚无法恢复被覆盖内容）；
 * - 不支持删除既有文件（本博客无需事务性删除）；
 * - 若中途失败且回滚自身也出错，会继续尝试回滚其余步骤并汇总未恢复路径提示用 Git 恢复。
 * 最后修改：第 103 轮对话（2026-12-17 07:35）
 */
export class FileTransaction {
  /**
   * 初始化空回滚操作栈。
   * 最后修改：第 103 轮对话（2026-12-17 07:35）
   */
  constructor() {
    this.undoActions = []
  }

  /**
   * 递归创建目录，并仅将本次新创建的目录记入回滚栈（原有目录不会被删）。
   * 最后修改：第 103 轮对话（2026-12-17 07:35）
   *
   * @param {string} dirPath 目标目录路径。
   */
  mkdir(dirPath) {
    const target = path.resolve(dirPath)
    const missing = []
    let cursor = target
    while (!fs.existsSync(cursor)) {
      missing.push(cursor)
      const parent = path.dirname(cursor)
      if (parent === cursor) break
      cursor = parent
    }
    if (!missing.length) return
    fs.mkdirSync(target, { recursive: true })
    // Guide: 倒序记入新建目录，回滚时从最深层子目录开始逐级 rmdir，非空目录会被保留。
    for (let i = missing.length - 1; i >= 0; i -= 1) {
      const createdDir = missing[i]
      this.undoActions.push({
        label: createdDir,
        run() {
          if (fs.existsSync(createdDir) && fs.readdirSync(createdDir).length === 0) {
            rmdirWithRetry(createdDir)
          }
        }
      })
    }
  }

  /**
   * 写入文件并在内存中备份旧内容（若文件原不存在则回滚时删除该文件及新建空父目录）。
   * 最后修改：第 103 轮对话（2026-12-17 07:35）
   *
   * @param {string} filePath 文件路径。
   * @param {string | Buffer} content 新内容。
   * @param {BufferEncoding} [encoding='utf8'] 文本编码。
   */
  writeFile(filePath, content, encoding = 'utf8') {
    const target = path.resolve(filePath)
    const existed = fs.existsSync(target)
    const previous = existed ? fs.readFileSync(target) : null
    if (!existed) this.mkdir(path.dirname(target))
    writeFileAtomic(target, content, encoding)
    this.undoActions.push({
      label: target,
      run() {
        if (existed) {
          writeFileAtomic(target, previous)
        } else {
          unlinkWithRetry(target)
        }
      }
    })
  }

  /**
   * 改名文件或目录，回滚时改回原路径（支持仅大小写变更）。
   * 若目标路径已存在且并非同一底层文件的仅大小写变更（按 dev + ino 核对），立即抛错拒绝静默覆盖。
   * 最后修改：第 112 轮对话（2026-12-21 07:25）
   *
   * @param {string} oldPath 原路径。
   * @param {string} newPath 新路径。
   */
  rename(oldPath, newPath) {
    const from = path.resolve(oldPath)
    const to = path.resolve(newPath)
    if (from === to) {
      return
    }
    const caseOnly = from.toLowerCase() === to.toLowerCase()
    if (fs.existsSync(to) && !(caseOnly && isSameExistingPath(from, to))) {
      throw new Error(`目标路径已存在，禁止在事务中直接覆盖改名：${to}`)
    }
    renameCaseSafe(from, to)
    this.undoActions.push({
      label: `${to} -> ${from}`,
      run() {
        if (!fs.existsSync(to)) {
          if (!fs.existsSync(from)) {
            throw new Error(`回滚时找不到已改名的路径：${to}`)
          }
          return
        }
        renameCaseSafe(to, from)
      }
    })
  }

  /**
   * 按操作倒序恢复本次事务已落盘的全部改动；回滚过程中遇到任何异常都会继续尝试恢复其余项，
   * 最后统一抛出包含未恢复路径清单与 Git 恢复提示的错误。
   * 最后修改：第 103 轮对话（2026-12-17 07:35）
   */
  rollback() {
    const failures = []
    for (let i = this.undoActions.length - 1; i >= 0; i -= 1) {
      const action = this.undoActions[i]
      try {
        action.run()
      } catch (error) {
        failures.push(`${action.label}（${error?.message || String(error)}）`)
      }
    }
    this.undoActions.length = 0
    if (failures.length) {
      throw new Error(
        `操作失败且回滚未完全成功，以下路径可能未恢复原状：\n`
        + failures.map((item) => `- ${item}`).join('\n')
        + '\n请运行 git status 查看受影响文件，并按需使用 git restore 恢复。'
      )
    }
  }
}
