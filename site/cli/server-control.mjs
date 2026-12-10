import net from 'node:net'
import { BLOG_SERVER_ID } from '../core/site.mjs'

export const DEFAULT_DEV_PORT = 5173
export const LAST_DEV_PORT = 5193
export const DEFAULT_PREVIEW_PORT = 4173
export const LAST_PREVIEW_PORT = 4193

function portRange(start, end) {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
}

export async function probeBlogServer(port, timeoutMs = 250) {
  try {
    const res = await fetch(`http://127.0.0.1:${port}/__blog_status`, {
      signal: AbortSignal.timeout(timeoutMs)
    })
    if (!res.ok) return false
    const data = await res.json()
    return data?.id === BLOG_SERVER_ID
  } catch {
    return false
  }
}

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

export async function selectPort(startPort, endPort) {
  const ports = portRange(startPort, endPort)
  const running = await Promise.all(ports.map(async (port) => (await probeBlogServer(port) ? port : null)))
  const active = running.find(Boolean)
  if (active) return { state: 'running', port: active }

  for (const port of ports) {
    if (await isPortAvailable(port)) return { state: 'available', port }
  }
  return { state: 'unavailable', port: null }
}

export async function findRunningBlogServers() {
  const ports = [
    ...portRange(DEFAULT_DEV_PORT, LAST_DEV_PORT),
    ...portRange(DEFAULT_PREVIEW_PORT, LAST_PREVIEW_PORT)
  ]
  const hits = await Promise.all(ports.map(async (port) => (await probeBlogServer(port) ? port : null)))
  return hits.filter(Boolean)
}

export async function closeBlogServers() {
  const activePorts = await findRunningBlogServers()
  const closed = await Promise.all(activePorts.map(async (port) => {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/__blog_close`, {
        method: 'POST',
        signal: AbortSignal.timeout(1500)
      })
      return res.ok ? port : null
    } catch {
      return null
    }
  }))
  return closed.filter(Boolean)
}
