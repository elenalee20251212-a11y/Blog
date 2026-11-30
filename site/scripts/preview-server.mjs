import path from 'node:path'
import { preview } from 'vite'
import { DEFAULT_PREVIEW_PORT, registerBlogLifecycleMiddleware } from './dev-server.mjs'
import { CONTENT_ROOT, SITE_ROOT } from './site-lib.mjs'

const DIST_ROOT = path.join(CONTENT_ROOT, '.vitepress', 'dist')
const requestedPort = Number(process.env.BLOG_PREVIEW_PORT)
const port = Number.isInteger(requestedPort) && requestedPort > 0 && requestedPort < 65536
  ? requestedPort
  : DEFAULT_PREVIEW_PORT

const lifecyclePlugin = {
  name: 'blog-preview-lifecycle',
  configurePreviewServer(server) {
    registerBlogLifecycleMiddleware(server)
  }
}

const server = await preview({
  root: SITE_ROOT,
  build: { outDir: DIST_ROOT },
  plugins: [lifecyclePlugin],
  preview: { host: '127.0.0.1', port, strictPort: true }
})

server.printUrls()
