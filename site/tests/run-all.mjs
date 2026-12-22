/**
 * @fileoverview 自动化测试总入口：自动发现全库脚本语法检查、模块分层与无循环依赖校验，并依次运行各阶段单元测试与端到端测试。
 *
 * 保障功能：
 * - 自动扫描全库 `.mjs`/`.js` 脚本并执行 `node --check` 语法校验（不靠手工维护文件清单）；
 * - 自动静态核对四层单向依赖约束（第 1 层零本地依赖、第 2 层仅调第 1 层、第 3 层仅调第 1–2 层、未登记 `core/` 新文件必须显式分层）、
 *   同时识别静态导入与动态 `import()`（先剥离注释防误报）与全库零循环依赖；
 * - 自动核对 `cli/commands.mjs` 公开命令清单与 `docs/USER-GUIDE.md` 一致性（并拦住已废弃旧命令误写），
 *   以及 `README.md`、`docs/USER-GUIDE.md`、`docs/DEVELOPMENT.md` 中所有相对文件链接均真实存在；
 * - 依次运行阶段 1 至 8 全部单元测试与端到端测试套件，任一失败立即中断并返回非零退出码。
 *
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 */
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { posixPath, walkFiles } from '../core/fs-safe.mjs'

const SITE_ROOT = path.resolve(import.meta.dirname, '..')

// ============================================================================
// 1. 全库脚本语法检查与四层单向无环依赖校验
// 保障功能：拦截任意脚本语法错误、未登记 `core/` 模块、第 1 层同层依赖、底层反向引用上层、动态导入越界与任意循环导入。
// 最后修改：第 112 轮对话（2026-12-21 07:45）
// ============================================================================

const LAYER_RANK = new Map([
  ['core/fs-safe.mjs', 1],
  ['core/logger.mjs', 1],
  ['core/markdown-scan.mjs', 1],
  ['core/search-tokenizer.mjs', 1],
  ['core/build-graph.mjs', 2],
  ['core/model.mjs', 2],
  ['core/rewrite.mjs', 2],
  ['core/compiler.mjs', 3],
  ['core/taxonomy.mjs', 3],
  ['core/site.mjs', 3.5]
])

const STATIC_LOCAL_IMPORT_RE = /(?:import|export)\s+(?:[\s\S]*?\s+from\s+)?['"](\.[^'"]+)['"]/g
const DYNAMIC_LOCAL_IMPORT_RE = /\bimport\s*\(\s*['"](\.[^'"]+)['"]\s*\)/g

/**
 * 内部辅助：剥离 JavaScript 块注释与行注释（保留字符串字面量，防止注释里的示例 `import` 触发误报）。
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 */
function stripJsComments(source) {
  let out = ''
  let i = 0
  while (i < source.length) {
    const ch = source[i]
    const next = source[i + 1]
    if (ch === "'" || ch === '"' || ch === '`') {
      const quote = ch
      out += ch
      i += 1
      while (i < source.length) {
        const cur = source[i]
        out += cur
        i += 1
        if (cur === '\\' && i < source.length) {
          out += source[i]
          i += 1
        } else if (cur === quote) {
          break
        }
      }
      continue
    }
    if (ch === '/' && next === '/') {
      i += 2
      while (i < source.length && source[i] !== '\n') {
        i += 1
      }
      continue
    }
    if (ch === '/' && next === '*') {
      i += 2
      while (i < source.length && !(source[i] === '*' && source[i + 1] === '/')) {
        i += 1
      }
      i += 2
      continue
    }
    out += ch
    i += 1
  }
  return out
}

/**
 * 内部辅助：自动发现全库 `.mjs`/`.js` 脚本并逐一运行 `node --check` 语法校验。
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 */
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

/**
 * 内部辅助：返回单个源码文件的层级编号；未在 `LAYER_RANK` 中登记的 `core/` 文件返回 `null` 以便报错拦截。
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 */
function getModuleLayer(relPath) {
  if (LAYER_RANK.has(relPath)) {
    return LAYER_RANK.get(relPath)
  }
  if (relPath.startsWith('core/')) {
    return null
  }
  if (relPath.startsWith('theme/')) {
    return 4
  }
  if (relPath.startsWith('cli/') || relPath === 'blog.mjs') {
    return 5
  }
  return 5
}

/**
 * 内部辅助：静态扫描全库生产模块（`blog.mjs`、`core/`、`theme/`、`cli/`）的静态与动态本地导入关系，
 * 校验四层严格单向依赖（含禁止未登记 `core/` 模块漏网）且全局无循环依赖。
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 */
function runLayerDependencyCheck() {
  const prodFiles = [
    path.join(SITE_ROOT, 'blog.mjs'),
    ...walkFiles(path.join(SITE_ROOT, 'core')),
    ...walkFiles(path.join(SITE_ROOT, 'theme')),
    ...walkFiles(path.join(SITE_ROOT, 'cli'))
  ].filter((file) => /\.(?:mjs|js)$/.test(file))

  const graph = new Map()
  const violations = []

  for (const file of prodFiles) {
    const fromRel = posixPath(path.relative(SITE_ROOT, file))
    const fromLayer = getModuleLayer(fromRel)
    if (fromLayer === null) {
      violations.push(`未登记分层的核心模块：${fromRel}（请先在 tests/run-all.mjs 的 LAYER_RANK 中明确所属层级）`)
    }
    const stripped = stripJsComments(fs.readFileSync(file, 'utf8'))
    const deps = []

    const specifiers = []
    for (const re of [STATIC_LOCAL_IMPORT_RE, DYNAMIC_LOCAL_IMPORT_RE]) {
      re.lastIndex = 0
      let match
      while ((match = re.exec(stripped)) !== null) {
        specifiers.push(match[1])
      }
    }

    for (const specifier of specifiers) {
      const resolved = path.resolve(path.dirname(file), specifier)
      const toRel = posixPath(path.relative(SITE_ROOT, resolved))
      deps.push(toRel)

      const toLayer = getModuleLayer(toRel)
      if (fromLayer === null || toLayer === null) {
        continue
      }
      if (fromLayer === 1) {
        violations.push(`第 1 层模块 ${fromRel} 禁止导入任何本地模块（实际导入了 ${toRel}）`)
      } else if (fromLayer <= 3 && toLayer >= fromLayer) {
        violations.push(`分层越界：${fromRel}（第 ${fromLayer} 层）禁止导入同层或上层模块 ${toRel}（第 ${toLayer} 层）`)
      } else if (fromRel === 'core/site.mjs' && (toRel === 'core/taxonomy.mjs' || toLayer >= 4)) {
        violations.push(`分层越界：${fromRel} 禁止导入 ${toRel}`)
      } else if (fromRel.startsWith('theme/') && toLayer >= 5) {
        violations.push(`分层越界：${fromRel} 禁止导入上层入口或命令模块 ${toRel}`)
      }
    }
    graph.set(fromRel, deps)
  }

  // 深度优先搜索检测全库循环依赖
  const visiting = new Set()
  const visited = new Set()
  const stack = []
  const dfs = (node) => {
    visiting.add(node)
    stack.push(node)
    for (const next of graph.get(node) ?? []) {
      if (visiting.has(next)) {
        const cycleStart = stack.indexOf(next)
        violations.push(`发现循环依赖：${[...stack.slice(cycleStart), next].join(' -> ')}`)
      } else if (!visited.has(next) && graph.has(next)) {
        dfs(next)
      }
    }
    stack.pop()
    visiting.delete(node)
    visited.add(node)
  }
  for (const node of graph.keys()) {
    if (!visited.has(node)) {
      dfs(node)
    }
  }

  if (violations.length) {
    throw new Error(`模块分层或依赖检查失败（共 ${violations.length} 项）：\n${violations.map((v) => `- ${v}`).join('\n')}`)
  }
  console.log(`模块分层与无循环依赖检查通过：共校验 ${prodFiles.length} 个生产模块。`)
}

// ============================================================================
// 2. CLI 命令列表与文档一致性检查 + 文档相对文件链接存在性检查
// 保障功能：核对 `cli/commands.mjs` 中的全部公开命令均已记录在 `docs/USER-GUIDE.md` 且未残留已删除命令，
// 同时核对三份当前生效文档中所有 Markdown 相对路径链接指向的真实文件全部存在。
// 最后修改：第 116 轮对话（2026-12-22 06:59）
// ============================================================================

/**
 * 内部辅助：核对 `cli/commands.mjs` 的公开命令清单与 `docs/USER-GUIDE.md` 一致，且 `README.md`、`docs/USER-GUIDE.md`、`docs/DEVELOPMENT.md` 均无过期废弃命令残留。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 */
function runCliDocsConsistencyCheck() {
  const commandsSrc = fs.readFileSync(path.join(SITE_ROOT, 'cli', 'commands.mjs'), 'utf8')
  const publicCommands = [...commandsSrc.matchAll(/^\s+name:\s*'([a-z0-9-]+)'/gm)].map((m) => m[1])
  if (publicCommands.length === 0) {
    throw new Error('未能从 cli/commands.mjs 提取到任何公开命令名。')
  }

  const guideText = fs.readFileSync(path.join(SITE_ROOT, 'docs', 'USER-GUIDE.md'), 'utf8')
  const readmeText = fs.readFileSync(path.join(SITE_ROOT, 'README.md'), 'utf8')
  const devText = fs.readFileSync(path.join(SITE_ROOT, 'docs', 'DEVELOPMENT.md'), 'utf8')
  const errors = []

  for (const cmdName of publicCommands) {
    const pattern = new RegExp(`node blog\\.mjs\\s+${cmdName}\\b`)
    if (!pattern.test(guideText)) {
      errors.push(`docs/USER-GUIDE.md 缺少公开命令说明：node blog.mjs ${cmdName}`)
    }
  }

  // 检查三份生效文档中写出的 `node blog.mjs <cmd>` 是否全部存在于合法命令/别名集合中
  const aliases = [...commandsSrc.matchAll(/^\s+aliases:\s*\[([^\]]*)\]/gm)]
    .flatMap((m) => [...m[1].matchAll(/'([a-z0-9-]+)'/g)].map((a) => a[1]))
  const validTokens = new Set([...publicCommands, ...aliases])

  for (const [docLabel, docText] of [
    ['README.md', readmeText],
    ['docs/USER-GUIDE.md', guideText],
    ['docs/DEVELOPMENT.md', devText]
  ]) {
    for (const match of docText.matchAll(/node blog\.mjs\s+([a-z][a-z0-9-]*)/g)) {
      const token = match[1]
      if (!validTokens.has(token)) {
        errors.push(`${docLabel} 中出现了不存在或已移除的命令：node blog.mjs ${token}`)
      }
    }
  }

  if (errors.length > 0) {
    throw new Error(`命令与文档一致性检查失败（共 ${errors.length} 项）：\n${errors.map((e) => `- ${e}`).join('\n')}`)
  }
  console.log(`命令与文档一致性检查通过：共核对 ${publicCommands.length} 条公开命令。`)
}

/**
 * 内部辅助：核对三份项目文档中的所有 Markdown 相对文件链接指向的磁盘文件均真实存在。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function runDocLinksExistenceCheck() {
  const docFiles = [
    path.join(SITE_ROOT, 'README.md'),
    path.join(SITE_ROOT, 'docs', 'USER-GUIDE.md'),
    path.join(SITE_ROOT, 'docs', 'DEVELOPMENT.md')
  ]
  const broken = []
  let checkedCount = 0

  for (const docFile of docFiles) {
    const text = fs.readFileSync(docFile, 'utf8')
    const relDoc = posixPath(path.relative(SITE_ROOT, docFile))
    for (const match of text.matchAll(/!?\[[^\]]*\]\(([^)\s]+)\)/g)) {
      const rawTarget = match[1]
      if (
        rawTarget.startsWith('http://')
        || rawTarget.startsWith('https://')
        || rawTarget.startsWith('mailto:')
        || rawTarget.startsWith('#')
        || rawTarget.includes('<')
      ) {
        continue
      }
      const cleanPath = decodeURIComponent(rawTarget.split(/[?#]/)[0])
      if (!cleanPath) {
        continue
      }
      checkedCount += 1
      const resolved = path.resolve(path.dirname(docFile), cleanPath)
      if (!fs.existsSync(resolved)) {
        broken.push(`${relDoc} -> ${rawTarget}（找不到文件 ${posixPath(path.relative(SITE_ROOT, resolved))}）`)
      }
    }
  }

  if (broken.length > 0) {
    throw new Error(`文档相对链接检查失败（共 ${broken.length} 处断链）：\n${broken.map((b) => `- ${b}`).join('\n')}`)
  }
  console.log(`文档相对路径链接检查通过：共校验 ${checkedCount} 条相对链接。`)
}

// ============================================================================
// 3. 顺序运行各阶段测试套件
// 保障功能：依次执行全部单元测试与端到端测试，任一套件失败立即中止并输出退出状态。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

/**
 * 内部辅助：在独立 Node 子进程中运行单个测试文件，非零退出即抛错中止。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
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
runLayerDependencyCheck()
runCliDocsConsistencyCheck()
runDocLinksExistenceCheck()
runTestFile('tests/fs-safe.test.mjs')
runTestFile('tests/model-scan.test.mjs')
runTestFile('tests/rewrite-articles.test.mjs')
runTestFile('tests/taxonomy.test.mjs')
runTestFile('tests/compiler-build.test.mjs')
runTestFile('tests/deploy-server.test.mjs')
runTestFile('tests/core.test.mjs')
runTestFile('tests/cli-e2e.test.mjs')
console.log('\n全部程序自动化测试通过。')
