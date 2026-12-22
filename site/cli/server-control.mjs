/**
 * @fileoverview 本地预览服务的端口探测、多项目目录隔离与安全关闭控制（依赖图第 4 层）。
 *
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 *
 * 本模块作为固定边界的黑盒模块对外暴露 4 个端口范围常量与 4 个控制接口：
 * - `DEFAULT_DEV_PORT` / `LAST_DEV_PORT` / `DEFAULT_PREVIEW_PORT` / `LAST_PREVIEW_PORT`；
 * - `probeBlogServer`：探测指定端口是否运行着本博客（及同一 `siteRoot` 目录）的预览服务；
 * - `selectPort`：在端口范围内优先复用同一项目的运行中端口，否则挑选首个可用端口；
 * - `findRunningBlogServers`：查找本机运行中属于本项目的全部预览服务端口；
 * - `closeBlogServers`：仅向属于本项目的预览服务发送受控关闭请求，绝不误关其他项目目录的服务。
 *
 * 隐藏在模块内部的实现细节（调用方不得直接依赖）：
 * - `/__blog_status` 的 JSON 身份校验字段、`siteRoot` 折叠比对、TCP 端口可用性探针与 `/__blog_close` 请求头。
 */
import net from 'node:net'
import { foldPath } from '../core/fs-safe.mjs'
import { BLOG_SERVER_ID } from '../core/site.mjs'

// ============================================================================
// 1. 端口范围常量与底层探针
// 保障功能：区分开发热更新与静态预览端口区间，严格核对服务身份与项目目录防止跨目录误识别。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

export const DEFAULT_DEV_PORT = 5173
export const LAST_DEV_PORT = 5193
export const DEFAULT_PREVIEW_PORT = 4173
export const LAST_PREVIEW_PORT = 4193

/**
 * 内部辅助：生成闭区间 `[start, end]` 的端口数组。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function portRange(start, end) {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
}

/**
 * 内部辅助：检测 `127.0.0.1:port` 当前是否空闲可监听。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function isPortAvailable(port) {
  return new Promise((resolve) => {
    const server = net.createServer()
    server.unref()
    server.once('error', () => resolve(false))
    server.listen({ host: '127.0.0.1', port }, () => {
      server.close(() => resolve(true))
    })
  })
}

// ============================================================================
// 2. 服务发现、端口选择与目录隔离关闭接口
// 保障功能：当传入 `siteRoot` 或 `basePath` 时，只匹配来自同一项目目录（及相同部署前缀）的预览服务，跨目录与跨前缀并存互不干扰。
// 最后修改：第 116 轮对话（2026-12-22 06:59）
// ============================================================================

/**
 * 内部辅助：规范化站点路径前缀（确保以 `/` 开头与结尾），用于比较静态预览服务的部署前缀是否一致。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 */
function normalizeBasePrefix(basePath) {
  const trimmed = String(basePath ?? '/').replace(/^\/+|\/+$/g, '')
  return trimmed ? `/${trimmed}/` : '/'
}

/**
 * 探测指定端口是否运行着本博客服务；若传入 `siteRoot` 或 `basePath`，同时核对服务返回的目录与路径前缀一致。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 *
 * @param {number} port 待探测端口。
 * @param {number | { timeoutMs?: number, siteRoot?: string | null, basePath?: string | null }} [options=250] 超时毫秒数或选项对象。
 * @returns {Promise<boolean>} 是否为匹配本项目的运行中博客服务。
 */
export async function probeBlogServer(port, options = 250) {
  const timeoutMs = typeof options === 'number' ? options : (options?.timeoutMs ?? 250)
  const expectedRoot = typeof options === 'object' && options?.siteRoot ? foldPath(options.siteRoot) : null
  const expectedBase = typeof options === 'object' && options?.basePath ? normalizeBasePrefix(options.basePath) : null
  try {
    const res = await fetch(`http://127.0.0.1:${port}/__blog_status`, {
      signal: AbortSignal.timeout(timeoutMs)
    })
    if (!res.ok) {
      return false
    }
    const data = await res.json()
    if (data?.id !== BLOG_SERVER_ID) {
      return false
    }
    if (expectedRoot && (!data?.siteRoot || foldPath(data.siteRoot) !== expectedRoot)) {
      return false
    }
    if (expectedBase && normalizeBasePrefix(data?.basePath ?? '/') !== expectedBase) {
      return false
    }
    return true
  } catch {
    return false
  }
}

/**
 * 在 `[startPort, endPort]` 范围内查找属于同一项目（及可选相同 `basePath`）的已有服务或首个空闲端口。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 *
 * @param {number} startPort 起始端口。
 * @param {number} endPort 结束端口。
 * @param {{ siteRoot?: string | null, basePath?: string | null }} [options] 可选项目目录与部署前缀过滤。
 * @returns {Promise<{ state: 'running' | 'available' | 'unavailable', port: number | null }>}
 */
export async function selectPort(startPort, endPort, { siteRoot = null, basePath = null } = {}) {
  const ports = portRange(startPort, endPort)
  const running = await Promise.all(
    ports.map(async (port) => ((await probeBlogServer(port, { siteRoot, basePath })) ? port : null))
  )
  const active = running.find(Boolean)
  if (active) {
    return { state: 'running', port: active }
  }

  for (const port of ports) {
    if (await isPortAvailable(port)) {
      return { state: 'available', port }
    }
  }
  return { state: 'unavailable', port: null }
}

/**
 * 扫描开发与静态预览端口范围，返回所有属于当前项目的运行中端口列表。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 *
 * @param {{ siteRoot?: string | null, ports?: number[] }} [options]
 * @returns {Promise<number[]>}
 */
export async function findRunningBlogServers({ siteRoot = null, ports = null } = {}) {
  const targets = Array.isArray(ports)
    ? ports
    : [
        ...portRange(DEFAULT_DEV_PORT, LAST_DEV_PORT),
        ...portRange(DEFAULT_PREVIEW_PORT, LAST_PREVIEW_PORT)
      ]
  const hits = await Promise.all(
    targets.map(async (port) => ((await probeBlogServer(port, { siteRoot })) ? port : null))
  )
  return hits.filter(Boolean)
}

/**
 * 向所有属于当前项目的预览服务发送受控关闭请求，并返回成功关闭的端口列表。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 *
 * @param {{ siteRoot?: string | null, ports?: number[] }} [options]
 * @returns {Promise<number[]>}
 */
export async function closeBlogServers({ siteRoot = null, ports = null } = {}) {
  const activePorts = await findRunningBlogServers({ siteRoot, ports })
  const closed = await Promise.all(activePorts.map(async (port) => {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/__blog_close`, {
        method: 'POST',
        headers: { Origin: `http://127.0.0.1:${port}` },
        signal: AbortSignal.timeout(1500)
      })
      return res.ok ? port : null
    } catch {
      return null
    }
  }))
  return closed.filter(Boolean)
}
