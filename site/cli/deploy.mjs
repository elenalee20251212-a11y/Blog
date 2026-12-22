/**
 * @fileoverview 博客一键上传到 GitHub Pages 的发布流水线与严格只读 `--dry-run` 检查（依赖图第 4 层）。
 *
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 *
 * 本模块作为固定边界的黑盒模块对外只暴露唯一接口 `runDeploy`：
 * - 所有 `git` 子进程改用第 1 层 `runSubprocessLogged` 异步执行，实时输出到终端并按行完整写入 `.cache/logs/`；
 * - 发布前严格拦截未解决的 Git 合并冲突（`UU`/`AA`/`DD`/`AU`/`UA`/`DU`/`UD`）、错误分支或分离头指针、
 *   不匹配的远程仓库地址（忽略末尾 `/` 与 `.git` 差异）以及暂存区中夹带的 `site/` 与 `.github/workflows/` 范围外文件；
 * - `--dry-run` 严格只读：不跑分类写盘、不改 `dist/`、不改 `.cache/tikz/`、不添加远端，只做全量内容校验、Linux 大小写核对与 TikZ 缓存完备只读检查；
 * - 仅暂存 `site/` 与 `.github/workflows/` 范围内的变动，绝不把仓库外其他文件顺带提交；
 * - 若发布范围内没有新文件变动但已有上次尚未推送的本地提交，先跑只读内容校验与 TikZ 缓存完备检查，通过后直接续推免重编全站。
 *
 * 隐藏在模块内部的实现细节（调用方不得直接依赖）：
 * - Git porcelain 状态解析、冲突状态码判定、仓库地址 `.git` 归一化、暂存区范围守卫与只读 TikZ 缓存核对逻辑。
 */
import fs from 'node:fs'
import path from 'node:path'
import { foldPath, localDateString } from '../core/fs-safe.mjs'
import { runSubprocessLogged } from '../core/logger.mjs'
import { loadSiteModel, validateSiteConfig, validateSiteModel } from '../core/model.mjs'
import { extractAllTikzBlocks } from '../core/compiler.mjs'
import { applyTaxonomyUpdate } from '../core/taxonomy.mjs'
import { buildSite } from '../core/site.mjs'
import { createTheme } from '../theme/templates.mjs'

// ============================================================================
// 1. 常量与 Git 子进程/状态解析辅助
// 保障功能：通过 `runSubprocessLogged` 统一执行 Git 命令并留痕日志，识别合并冲突、路径范围与提交变动分组。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

const MAX_SHOWN_PER_GROUP = 15
const MERGE_CONFLICT_CODES = new Set(['UU', 'AA', 'DD', 'AU', 'UA', 'DU', 'UD'])

/**
 * 内部辅助：异步运行单条 Git 命令，按需流式输出到终端并完整写入运行日志。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
async function runGit(projectRoot, args, { streamToConsole = false, allowFailure = false, logger = null, execGit = null } = {}) {
  const runner = typeof execGit === 'function' ? execGit : runSubprocessLogged
  const res = await runner(
    'git',
    ['-c', 'core.quotepath=false', ...args],
    {
      cwd: projectRoot,
      logger,
      streamToConsole,
      label: `git:${args[0] ?? 'cmd'}`
    }
  )
  if (res.status !== 0 && !allowFailure) {
    const detail = (res.stderr || res.stdout || '').trim()
    throw new Error(detail || `git ${args[0] ?? ''} 执行失败。`)
  }
  return res
}

/**
 * 内部辅助：剥离 Git 输出路径外层可能带有的双引号与转义。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function unquoteGitPath(raw) {
  const value = String(raw ?? '').trim()
  if (value.startsWith('"') && value.endsWith('"')) {
    try {
      return JSON.parse(value)
    } catch {
      return value.slice(1, -1)
    }
  }
  return value
}

/**
 * 内部辅助：判断仓库相对路径是否属于允许随博客一起提交的范围（`site/` 或 `.github/workflows/`）。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function isInDeployScope(repoRelPath) {
  const normalized = String(repoRelPath ?? '').replace(/\\/g, '/').replace(/^\.\//, '')
  return normalized === 'site'
    || normalized.startsWith('site/')
    || normalized === '.github/workflows'
    || normalized.startsWith('.github/workflows/')
}

/**
 * 内部辅助：规范化远程仓库地址以便比对（去首尾空白、去末尾 `/` 与大小写无关的 `.git` 后缀）。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function normalizeRepositoryUrl(url) {
  return String(url ?? '').trim().replace(/\/+$/, '').replace(/\.git$/i, '').toLowerCase()
}

/**
 * 内部辅助：将 Git 状态码转为中文动作说明。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function actionLabel(code) {
  if (code === 'A' || code === '?') {
    return '新增'
  }
  if (code === 'M') {
    return '修改'
  }
  if (code === 'D') {
    return '删除'
  }
  if (code === 'R') {
    return '重命名'
  }
  return '变动'
}

/**
 * 内部辅助：解析 `git status --porcelain=v1 -uall` 输出，保留原始双字符状态码以识别合并冲突。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function parsePorcelainStatus(stdout) {
  if (!stdout) {
    return []
  }
  const items = []
  for (const line of stdout.split(/\r?\n/)) {
    if (line.length < 4) {
      continue
    }
    const xy = line.slice(0, 2)
    const x = xy[0]
    const y = xy[1]
    const rest = line.slice(3)
    const conflict = MERGE_CONFLICT_CODES.has(xy)
    const code = x === '?' || y === '?' ? '?' : (x !== ' ' ? x : y)
    if (code === 'R' && rest.includes(' -> ')) {
      const [from, to] = rest.split(' -> ')
      items.push({ xy, conflict, code: 'R', fromPath: unquoteGitPath(from), path: unquoteGitPath(to) })
    } else {
      items.push({ xy, conflict, code, path: unquoteGitPath(rest) })
    }
  }
  return items
}

/**
 * 内部辅助：解析 `git diff --cached --name-status -M` 输出。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function parseNameStatus(stdout) {
  if (!stdout) {
    return []
  }
  const items = []
  for (const line of stdout.split(/\r?\n/)) {
    if (!line.trim()) {
      continue
    }
    const parts = line.split('\t')
    const code = (parts[0] ?? 'M')[0]
    if ((code === 'R' || code === 'C') && parts.length >= 3) {
      items.push({ code: 'R', fromPath: unquoteGitPath(parts[1]), path: unquoteGitPath(parts[2]) })
    } else if (parts[1]) {
      items.push({ code, path: unquoteGitPath(parts[1]) })
    }
  }
  return items
}

/**
 * 内部辅助：将文件变动清单按“文章与附件 / 分类配置与分类页 / 站点配置、脚本与文档”分组，便于用户一眼核对。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function classifyChanges(paths, items) {
  let articlesByRel = new Map()
  try {
    const model = loadSiteModel(paths)
    articlesByRel = new Map(model.articles.map((article) => [article.relativeFile, article]))
  } catch {
    // 模型尚未通过校验时退回按路径显示，具体错误在后续校验阶段输出。
  }

  const articles = []
  const categories = []
  const others = []

  for (const item of items) {
    const action = actionLabel(item.code)
    if (item.path.startsWith('site/content/articles/')) {
      const siteRel = item.path.slice('site/'.length)
      const matched = articlesByRel.get(siteRel)
      if (matched) {
        const badge = matched.draft ? ' [草稿]' : ''
        const label = `${matched.title}${badge} (${matched.id})`
        if (item.code === 'R' && item.fromPath) {
          articles.push(`${action}  ${path.posix.basename(item.fromPath, '.md')} → ${label}`)
        } else {
          articles.push(`${action}  ${label}`)
        }
        continue
      }
      const inner = item.path.slice('site/content/articles/'.length)
      const parts = inner.split('/')
      const fileName = parts.at(-1) ?? ''
      const parentName = parts.at(-2) ?? ''
      if (fileName === `${parentName}.md` && parentName) {
        articles.push(`${action}  ${parentName}`)
      } else {
        articles.push(`${action}  文章附件 ${inner}`)
      }
      continue
    }
    if (item.path === 'site/category-tree.yml' || item.path.startsWith('site/content/categories/')) {
      const label = item.path === 'site/category-tree.yml'
        ? 'category-tree.yml'
        : item.path.slice('site/content/categories/'.length)
      categories.push(`${action}  ${label}`)
      continue
    }
    others.push(`${action}  ${item.path}`)
  }
  return { articles, categories, others }
}

/**
 * 内部辅助：按分组打印待发布的文件变化清单。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function printChangeSummary(paths, heading, items) {
  const { articles, categories, others } = classifyChanges(paths, items)
  console.log(heading)
  for (const [label, list] of [
    ['文章与附件', articles],
    ['分类配置与分类页', categories],
    ['站点配置、脚本与文档', others]
  ]) {
    if (!list.length) {
      continue
    }
    console.log(`  ${label}（${list.length} 项）：`)
    for (const entry of list.slice(0, MAX_SHOWN_PER_GROUP)) {
      console.log(`    - ${entry}`)
    }
    if (list.length > MAX_SHOWN_PER_GROUP) {
      console.log(`    - 另有 ${list.length - MAX_SHOWN_PER_GROUP} 项未逐条显示`)
    }
  }
}

/**
 * 内部辅助：生成本地时区默认提交说明。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function defaultCommitMessage() {
  const now = new Date()
  const hh = String(now.getHours()).padStart(2, '0')
  const mi = String(now.getMinutes()).padStart(2, '0')
  const ss = String(now.getSeconds()).padStart(2, '0')
  return `Update blog: ${localDateString(now)} ${hh}:${mi}:${ss}`
}

// ============================================================================
// 2. 仓库前检（合并冲突、分支、远端、暂存区范围）与只读 TikZ 缓存完备检查
// 保障功能：在改任何文件前一次性拦截仓库结构异常、合并冲突、分支错位、远端不符与暂存区夹带越界文件；
// 为 `--dry-run` 与“仅续推未推送提交”提供严格零写盘的 TikZ 缓存完备核对。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

/**
 * 内部辅助：查询本地尚未推送到 `origin/<branch>` 的提交摘要。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
async function getUnpushedCommits(projectRoot, branch, logger) {
  const head = await runGit(projectRoot, ['rev-parse', '--verify', 'HEAD'], { allowFailure: true, logger })
  if (head.status !== 0) {
    return { hasRemoteBranch: false, commits: [] }
  }
  const remoteRef = `refs/remotes/origin/${branch}`
  const hasRemote = (await runGit(projectRoot, ['show-ref', '--verify', '--quiet', remoteRef], { allowFailure: true, logger })).status === 0
  if (!hasRemote) {
    const out = ((await runGit(projectRoot, ['log', '--oneline', '-n', '10', 'HEAD'], { allowFailure: true, logger })).stdout ?? '').trim()
    return { hasRemoteBranch: false, commits: out ? out.split(/\r?\n/) : [] }
  }
  const out = ((await runGit(projectRoot, ['log', '--oneline', `${remoteRef}..HEAD`], { allowFailure: true, logger })).stdout ?? '').trim()
  return { hasRemoteBranch: true, commits: out ? out.split(/\r?\n/) : [] }
}

/**
 * 内部辅助：严格只读校验 Git 仓库根目录、当前分支、远程仓库地址（兼容末尾 `.git`）与暂存区范围守卫；
 * 绝不在此阶段修改 `.git/config`，仅返回是否需要在正式推送前补建 `origin`。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 */
async function ensureGitRepository(projectRoot, deploy, { dryRun, logger }) {
  const root = await runGit(projectRoot, ['rev-parse', '--show-toplevel'], { allowFailure: true, logger })
  if (root.status !== 0) {
    throw new Error(`项目目录不是 Git 仓库：${projectRoot}`)
  }
  if (foldPath((root.stdout ?? '').trim()) !== foldPath(projectRoot)) {
    throw new Error(`Git 仓库根目录与预期不符：${(root.stdout ?? '').trim()}`)
  }

  // 检查当前分支必须与 site.yml 中的 deploy.branch 一致（拦截错分支或分离头指针）
  const branchRes = await runGit(projectRoot, ['symbolic-ref', '--short', 'HEAD'], { allowFailure: true, logger })
  if (branchRes.status !== 0) {
    throw new Error(`当前 Git 仓库处于分离头指针状态（detached HEAD），请先切换到 ${deploy.branch} 分支再发布。`)
  }
  const currentBranch = (branchRes.stdout ?? '').trim()
  if (currentBranch !== deploy.branch) {
    throw new Error(`当前位于分支 ${currentBranch}，但 site.yml 配置的发布分支为 ${deploy.branch}；请切换分支后再发布。`)
  }

  // 检查远端 origin 地址（忽略末尾斜杠与 .git 后缀差异）；尚未设置 origin 时延后到全部校验通过且准备推送时再写入
  const remote = await runGit(projectRoot, ['remote', 'get-url', 'origin'], { allowFailure: true, logger })
  let needsAddOrigin = false
  if (remote.status === 0) {
    const currentRaw = (remote.stdout ?? '').trim()
    if (normalizeRepositoryUrl(currentRaw) !== normalizeRepositoryUrl(deploy.repository)) {
      throw new Error(`origin 当前指向 ${currentRaw}，与 site.yml 中的 ${deploy.repository} 不同；命令已停止。`)
    }
  } else {
    needsAddOrigin = true
    if (dryRun) {
      console.log(`首次正式上传时会建立远程仓库 origin：${deploy.repository}`)
    }
  }

  // 检查暂存区是否已经夹带了 site/ 与 .github/workflows/ 之外的文件
  const stagedNamesRes = await runGit(projectRoot, ['diff', '--cached', '--name-only'], { allowFailure: true, logger })
  const outOfScopeStaged = (stagedNamesRes.stdout ?? '')
    .split(/\r?\n/)
    .map((line) => unquoteGitPath(line))
    .filter((file) => file && !isInDeployScope(file))
  if (outOfScopeStaged.length > 0) {
    throw new Error(
      '检测到 Git 暂存区包含博客发布范围（site/ 与 .github/workflows/）之外的文件，已阻止提交：\n'
      + outOfScopeStaged.map((file) => `- ${file}`).join('\n')
      + '\n请先执行 git reset 清理无关暂存后再发布。'
    )
  }

  return { needsAddOrigin }
}

/**
 * 内部辅助：严格只读扫描所有已发布文章与分类（含递归嵌入的非草稿 `.md`）中的 TikZ 交换图，
 * 核对 `.cache/tikz/*.svg` 是否全部存在，绝不渲染也不修改磁盘。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function inspectTikzCacheReadOnly(paths, model) {
  const tikzDir = path.join(paths.cacheRoot, 'tikz')
  const lookupTarget = (targetFile, { includeDrafts = false } = {}) => {
    const key = foldPath(targetFile)
    const art = model.articlesByFile.get(key)
    if (art) {
      if (!art.published && !includeDrafts) {
        return null
      }
      return { kind: 'article', route: art.route, body: art.body, draft: art.draft }
    }
    const cat = model.categoriesByFile.get(key)
    if (cat) {
      return { kind: 'category', route: cat.route, body: cat.body, draft: false }
    }
    return null
  }
  const lookupAssetOwner = (absAsset) => {
    for (const art of model.articles) {
      const rel = path.relative(art.dir, absAsset)
      if (!rel.startsWith('..') && !path.isAbsolute(rel)) {
        return { kind: 'article', dir: art.dir, file: art.file, route: art.route, draft: art.draft }
      }
    }
    return null
  }

  const allBlocks = new Map()
  for (const article of model.publishedArticles) {
    const found = extractAllTikzBlocks(article.body, article.file, {
      siteRoot: paths.siteRoot,
      recursive: true,
      sourceIsDraft: false,
      lookupTarget,
      lookupAssetOwner
    })
    for (const [hash, block] of found) {
      if (!allBlocks.has(hash)) {
        allBlocks.set(hash, block)
      }
    }
  }
  for (const cat of model.categories) {
    if (!cat.body) {
      continue
    }
    const found = extractAllTikzBlocks(cat.body, cat.file || cat.id, {
      siteRoot: paths.siteRoot,
      recursive: Boolean(cat.file),
      sourceIsDraft: false,
      lookupTarget,
      lookupAssetOwner
    })
    for (const [hash, block] of found) {
      if (!allBlocks.has(hash)) {
        allBlocks.set(hash, block)
      }
    }
  }

  const missing = []
  for (const [hash, block] of allBlocks) {
    if (!fs.existsSync(path.join(tikzDir, `${hash}.svg`))) {
      missing.push({ hash, sourceFile: block.sourceFile })
    }
  }
  return { total: allBlocks.size, missing }
}

// ============================================================================
// 3. 发布主入口（正式发布与严格只读 `--dry-run`）
// 保障功能：串联仓库前检、合并冲突拦截、只读演练、已有未推送提交只读复核续推、
// 分类同步、正式增量构建、限定范围暂存提交与推送。
// 最后修改：第 116 轮对话（2026-12-22 06:59）
// ============================================================================

/**
 * 执行博客发布或严格只读演练检查。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 *
 * @param {ReturnType<typeof import('../core/model.mjs').createSitePaths>} paths 站点路径集合。
 * @param {{ message?: string, dryRun?: boolean, logger?: object | null }} [options]
 * @returns {Promise<{ pushed: boolean, dryRun: boolean, fastPathResumed?: boolean, commit?: string }>}
 */
export async function runDeploy(paths, { message = '', dryRun = false, logger = null, execGit = null } = {}) {
  const projectRoot = path.dirname(paths.siteRoot)
  const initialModel = loadSiteModel(paths)
  const configErrors = validateSiteConfig(initialModel.site, paths, { requireDeploy: true })
  if (configErrors.length) {
    throw new Error(configErrors.join('\n'))
  }
  const deploy = initialModel.site.deploy

  const repoInfo = await ensureGitRepository(projectRoot, deploy, { dryRun, logger })

  const allStatusItems = parsePorcelainStatus(
    (await runGit(projectRoot, ['status', '--porcelain=v1', '-uall'], { logger })).stdout ?? ''
  )
  const conflicts = allStatusItems.filter((item) => item.conflict)
  if (conflicts.length > 0) {
    throw new Error(
      '检测到尚未解决的 Git 合并冲突，已停止发布：\n'
      + conflicts.map((item) => `- [${item.xy}] ${item.path}`).join('\n')
      + '\n请先手动解决冲突并完成合并后再运行发布命令。'
    )
  }

  const pendingInScope = allStatusItems.filter((item) => isInDeployScope(item.path))
  const pendingOutOfScope = allStatusItems.filter((item) => !isInDeployScope(item.path))
  if (pendingOutOfScope.length > 0) {
    console.log(`提示：工作区另有 ${pendingOutOfScope.length} 项位于博客发布范围之外的变动，本次不会暂存或提交它们。`)
  }

  const unpushed = await getUnpushedCommits(projectRoot, deploy.branch, logger)
  if (pendingInScope.length > 0) {
    printChangeSummary(paths, `检测到 ${pendingInScope.length} 项待发布的文件变化：`, pendingInScope)
  } else if (unpushed.commits.length > 0) {
    console.log(`博客目录没有未提交变化，但有 ${unpushed.commits.length} 个尚未推送的本地提交：`)
    for (const line of unpushed.commits.slice(0, 10)) {
      console.log(`  - ${line}`)
    }
  } else {
    console.log('当前没有未提交的博客变化，也没有尚未推送的本地提交。')
  }

  // 严格只读演练：零磁盘改动（不动 category-tree.yml、dist/、.cache/tikz/ 与 Git 状态）
  if (dryRun) {
    const validation = validateSiteModel(initialModel)
    if (validation.errors.length > 0) {
      throw new Error(`内容校验未通过：\n${validation.errors.map((e) => `- ${e}`).join('\n')}`)
    }
    const tikzAudit = inspectTikzCacheReadOnly(paths, initialModel)
    console.log(
      `\n只读验证通过：${initialModel.categories.length} 个分类，${initialModel.publishedArticles.length} 篇已发布文章，`
      + `${validation.warnings.length} 条警告；TikZ 交换图共 ${tikzAudit.total} 张，其中尚待正式发布时渲染 ${tikzAudit.missing.length} 张。`
    )
    console.log('演练完成：未修改任何磁盘文件、分类配置、TikZ 缓存或 Git 状态，也没有上传。')
    console.log(`目标仓库：${deploy.repository}`)
    console.log(`目标分支：${deploy.branch}`)
    console.log(`网页地址：${deploy.siteUrl}`)
    return { pushed: false, dryRun: true }
  }

  if (pendingInScope.length === 0 && unpushed.commits.length === 0) {
    console.log('\n远程分支已经是最新内容，无需重新构建和上传。')
    console.log('如只需本地只读验证，可运行：node blog.mjs d --dry-run')
    return { pushed: false, dryRun: false }
  }

  // 已有未推送本地提交且工作区无新变化：先做只读内容校验与 TikZ 缓存完备核对，通过后直接续推免重编
  if (pendingInScope.length === 0 && unpushed.commits.length > 0) {
    const validation = validateSiteModel(initialModel)
    if (validation.errors.length > 0) {
      throw new Error(`推送前只读检查未通过：\n${validation.errors.map((e) => `- ${e}`).join('\n')}`)
    }
    const tikzAudit = inspectTikzCacheReadOnly(paths, initialModel)
    if (tikzAudit.missing.length > 0) {
      throw new Error(
        `检测到 ${tikzAudit.missing.length} 张 TikZ 交换图尚未生成本地缓存，无法直接续推（线上 Linux 无 xelatex）：\n`
        + tikzAudit.missing.slice(0, 10).map((item) => `- ${item.hash}.svg (${item.sourceFile})`).join('\n')
        + '\n请先运行 node blog.mjs g --production 补齐缓存并重新运行 node blog.mjs d。'
      )
    }
    console.log('\n只读核对通过（内容与 TikZ 缓存完整），直接继续推送上次尚未上传的本地提交……')
    if (repoInfo.needsAddOrigin) {
      await runGit(projectRoot, ['remote', 'add', 'origin', deploy.repository], { streamToConsole: true, logger })
    }
    await runGit(projectRoot, ['push', '-u', 'origin', `HEAD:${deploy.branch}`], { streamToConsole: true, logger, execGit })
    const commit = ((await runGit(projectRoot, ['rev-parse', '--short', 'HEAD'], { logger })).stdout ?? '').trim()
    const repoWebUrl = deploy.repository.replace(/\.git$/i, '')
    console.log('\n续推完成。')
    console.log(`提交：${commit}`)
    console.log(`仓库：${repoWebUrl}`)
    console.log(`分支：${deploy.branch}`)
    console.log(`发布进度：${repoWebUrl}/actions`)
    console.log(`网页地址：${deploy.siteUrl}`)
    return { pushed: true, dryRun: false, fastPathResumed: true, commit }
  }

  // 正常发布流程：同步分类 -> 正式增量构建（严格校验 TikZ 与运行依赖）-> 限定范围暂存提交 -> 推送
  const taxResult = applyTaxonomyUpdate(paths)
  if (taxResult.changed) {
    console.log(`分类同步完成：更新了 ${taxResult.summary.updatedFileCount} 个 Markdown 文件的分类归属或引用。`)
  } else {
    console.log('分类同步完成：分类结构与文章的分类归属没有变化，没有修改分类文件。')
  }

  console.log(`\n开始增量生成 GitHub Pages 正式版网站（网站路径 ${deploy.basePath}）……`)
  const t0 = performance.now()
  const build = await buildSite({
    paths,
    basePath: deploy.basePath,
    siteUrl: deploy.siteUrl,
    theme: createTheme(),
    strictTikz: true,
    logger
  })
  const sec = ((performance.now() - t0) / 1000).toFixed(2)
  console.log(
    `构建完成（${sec} 秒）：${build.model.categories.length} 个分类，${build.model.publishedArticles.length} 篇已发布文章`
    + `（复用缓存 ${build.cacheStats.hits} 篇，本次编译 ${build.cacheStats.misses} 篇；TikZ 共 ${build.tikzStats.total} 张，新渲染 ${build.tikzStats.rendered} 张）。`
  )
  if (build.validation.warnings.length) {
    console.log(`提示：内容校验有 ${build.validation.warnings.length} 条警告（可运行 node blog.mjs check 查看详情）。`)
  }

  const stagePaths = ['site', '.github/workflows'].filter((rel) => fs.existsSync(path.join(projectRoot, rel)))
  await runGit(projectRoot, ['add', '-A', '--', ...stagePaths], { streamToConsole: true, logger })

  const staged = parseNameStatus(
    (await runGit(projectRoot, ['diff', '--cached', '--name-status', '-M'], { logger })).stdout ?? ''
  )
  if (staged.length > 0) {
    printChangeSummary(paths, `\n即将提交并推送以下 ${staged.length} 项变化：`, staged)
    await runGit(projectRoot, ['commit', '-m', message || defaultCommitMessage()], { streamToConsole: true, logger })
  } else {
    console.log('\n没有新的文件变化；即将推送尚未上传的本地提交。')
  }

  if (repoInfo.needsAddOrigin) {
    await runGit(projectRoot, ['remote', 'add', 'origin', deploy.repository], { streamToConsole: true, logger })
  }
  await runGit(projectRoot, ['push', '-u', 'origin', `HEAD:${deploy.branch}`], { streamToConsole: true, logger, execGit })
  const commit = ((await runGit(projectRoot, ['rev-parse', '--short', 'HEAD'], { logger })).stdout ?? '').trim()
  const repoWebUrl = deploy.repository.replace(/\.git$/i, '')

  console.log('\n上传完成。')
  console.log(`提交：${commit}`)
  console.log(`仓库：${repoWebUrl}`)
  console.log(`分支：${deploy.branch}`)
  console.log(`发布进度：${repoWebUrl}/actions`)
  console.log(`网页地址：${deploy.siteUrl}`)
  return { pushed: true, dryRun: false, fastPathResumed: false, commit }
}
