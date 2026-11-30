import fs from 'node:fs'
import path from 'node:path'
import { CONTENT_STORE_CACHE_PATH } from './content-store.mjs'
import {
  DEFAULT_DEV_PORT,
  DEFAULT_PREVIEW_PORT,
  LAST_DEV_PORT,
  LAST_PREVIEW_PORT,
  probeBlogServer
} from './dev-server.mjs'
import { CONTENT_ROOT, SITE_ROOT } from './site-lib.mjs'

const generatedPaths = [
  path.join(CONTENT_ROOT, '.vitepress', 'dist'),
  path.join(CONTENT_ROOT, '.vitepress', 'cache'),
  CONTENT_STORE_CACHE_PATH
]

const serverPorts = [
  ...Array.from({ length: LAST_DEV_PORT - DEFAULT_DEV_PORT + 1 }, (_, i) => DEFAULT_DEV_PORT + i),
  ...Array.from({ length: LAST_PREVIEW_PORT - DEFAULT_PREVIEW_PORT + 1 }, (_, i) => DEFAULT_PREVIEW_PORT + i)
]
for (const port of serverPorts) {
  if (await probeBlogServer(port, 300)) {
    console.error(`本项目本地网站仍在运行（http://127.0.0.1:${port}/）。先执行 node blog.mjs close 或在运行窗口按 Ctrl+C 停止后，再清理。`)
    process.exit(1)
  }
}

for (const target of generatedPaths) {
  if (!fs.existsSync(target)) continue
  fs.rmSync(target, { recursive: true, force: true })
  console.log(`已清理：${path.relative(SITE_ROOT, target)}`)
}

console.log('文章、图片、分类文件和 TikZ 缓存均未修改。')
