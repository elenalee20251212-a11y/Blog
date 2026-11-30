import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { SITE_ROOT } from './markdown-utils.mjs'

function collectMjs(dir, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', 'dist', 'cache', '.cache', '.temp'].includes(entry.name)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) collectMjs(full, out)
    else if (entry.isFile() && entry.name.endsWith('.mjs')) out.push(full)
  }
  return out
}

const targets = [
  path.join(SITE_ROOT, 'blog.mjs'),
  ...collectMjs(path.join(SITE_ROOT, 'scripts')),
  ...collectMjs(path.join(SITE_ROOT, 'content', '.vitepress')),
  ...collectMjs(path.join(SITE_ROOT, 'content', 'articles', '[__article_page]')),
  ...collectMjs(path.join(SITE_ROOT, 'content', 'categories', '[__category_path]'))
].filter((file) => fs.existsSync(file)).sort()

const result = spawnSync(process.execPath, ['--check', ...targets], { cwd: SITE_ROOT, stdio: 'inherit' })
if (result.status !== 0) process.exit(result.status ?? 1)
console.log(`Syntax check passed: ${targets.length} module(s).`)
