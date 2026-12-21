/**
 * @fileoverview 自动化测试总入口：自动发现全库脚本语法检查并依次运行各阶段单元测试与端到端测试。
 *
 * 最后修改：第 106 轮对话（2026-12-18 02:37）
 */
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
    const detail = res.error
      ? res.error.message
      : (res.signal ? `信号 ${res.signal}` : `退出码 ${res.status}`)
    throw new Error(`测试失败：${relPath}（${detail}）`)
  }
}

runSyntaxCheck()
runTestFile('tests/fs-safe.test.mjs')
runTestFile('tests/model-scan.test.mjs')
runTestFile('tests/rewrite-articles.test.mjs')
runTestFile('tests/taxonomy.test.mjs')
runTestFile('tests/core.test.mjs')
runTestFile('tests/cli-e2e.test.mjs')
console.log('\n全部程序自动化测试通过。')
