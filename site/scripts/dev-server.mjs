import net from 'node:net'

export const BLOG_SERVER_ID = 'elena-blog-dev-server-v1'
export const DEFAULT_DEV_PORT = 5173
export const LAST_DEV_PORT = 5193
export const DEFAULT_PREVIEW_PORT = 4173
export const LAST_PREVIEW_PORT = 4193

export async function probeBlogServer(port, timeout = 500) {
  try {
    const response = await fetch(`http://127.0.0.1:${port}/__blog_status`, {
      signal: AbortSignal.timeout(timeout)
    })
    if (!response.ok) return false
    const status = await response.json()
    return status?.id === BLOG_SERVER_ID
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

export function registerBlogLifecycleMiddleware(server, { onRefresh } = {}) {
  server.middlewares.use('/__blog_status', (request, response, next) => {
    if (request.method !== 'GET') return next()
    response.statusCode = 200
    response.setHeader('Content-Type', 'application/json; charset=utf-8')
    response.end(JSON.stringify({ id: BLOG_SERVER_ID }))
  })
  server.middlewares.use('/__blog_close', (request, response, next) => {
    if (request.method !== 'POST') return next()
    response.statusCode = 202
    response.end()
    setTimeout(() => server.close(), 50)
  })
  if (typeof onRefresh === 'function') {
    server.middlewares.use('/__blog_refresh', (request, response, next) => {
      if (request.method !== 'POST') return next()
      response.statusCode = 204
      response.end()
      onRefresh()
    })
  }
}

export async function selectDevServer() {
  for (let port = DEFAULT_DEV_PORT; port <= LAST_DEV_PORT; port += 1) {
    if (await probeBlogServer(port)) return { state: 'running', port }
    if (await isPortAvailable(port)) return { state: 'available', port }
  }
  return { state: 'unavailable' }
}

export async function selectPreviewServer() {
  for (let port = DEFAULT_PREVIEW_PORT; port <= LAST_PREVIEW_PORT; port += 1) {
    if (await probeBlogServer(port)) return { state: 'running', port }
    if (await isPortAvailable(port)) return { state: 'available', port }
  }
  return { state: 'unavailable' }
}

function portRange(start, end) {
  return Array.from({ length: end - start + 1 }, (_, index) => start + index)
}

export async function notifyBlogDevServer() {
  const ports = portRange(DEFAULT_DEV_PORT, LAST_DEV_PORT)
  const matches = await Promise.all(ports.map(async (port) => (await probeBlogServer(port, 200) ? port : null)))
  const activePort = matches.find(Boolean)
  if (!activePort) return
  try {
    await fetch(`http://127.0.0.1:${activePort}/__blog_refresh`, {
      method: 'POST',
      signal: AbortSignal.timeout(1500)
    })
  } catch {}
}

export async function closeBlogServers() {
  const ports = [
    ...portRange(DEFAULT_PREVIEW_PORT, LAST_PREVIEW_PORT),
    ...portRange(DEFAULT_DEV_PORT, LAST_DEV_PORT)
  ]
  const results = await Promise.all(ports.map(async (port) => {
    if (!await probeBlogServer(port, 200)) return null
    try {
      const response = await fetch(`http://127.0.0.1:${port}/__blog_close`, {
        method: 'POST',
        signal: AbortSignal.timeout(1500)
      })
      return response.ok ? port : null
    } catch {
      return null
    }
  }))
  return results.filter(Boolean)
}
