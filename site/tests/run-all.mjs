import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { walkFiles } from '../core/model.mjs'

const SITE_ROOT = path.resolve(import.meta.dirname, '..')

function runSyntaxCheck() {
  const targets = [
    path.join(SITE_ROOT, 'blog.mjs'),
    ...walkFiles(path.join(SITE_ROOT, 'core')),
    ...walkFiles(path.join(SITE_ROOT, 'theme')),
    ...walkFiles(path.join(SITE_ROOT, 'cli')),
    ...walkFiles(path.join(SITE_ROOT, 'tests'))
  ].filter((file) => /\.(?:mjs|js)$/.test(file))

  for (const file of targets) {
    const res = spawnSync(process.execPath, ['--check', file], { cwd: SITE_ROOT, encoding: 'utf8' })
    if (res.status !== 0) {
      throw new Error(`语法检查失败：${path.relative(SITE_ROOT, file)}\n${res.stderr || res.stdout}`)
    }
  }
  console.log(`语法检查通过：共 ${targets.length} 个脚本模块。`)
}

function runTestFile(relPath) {
  const full = path.join(SITE_ROOT, relPath)
  const res = spawnSync(process.execPath, [full], { cwd: SITE_ROOT, stdio: 'inherit' })
  if (res.status !== 0) {
    throw new Error(`测试失败：${relPath}（退出码 ${res.status}）`)
  }
}

runSyntaxCheck()
runTestFile('tests/core.test.mjs')
runTestFile('tests/cli-e2e.test.mjs')
console.log('\n全部程序自动化测试通过。')
