import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { loadSiteModel, validateSiteConfig } from '../core/model.mjs'
import { applyTaxonomyUpdate } from '../core/taxonomy.mjs'
import { buildSite } from '../core/site.mjs'
import { createTheme } from '../theme/templates.mjs'

const MAX_SHOWN_PER_GROUP = 15

function runGit(projectRoot, args, { capture = true, allowFailure = false } = {}) {
  const result = spawnSync('git', ['-c', 'core.quotepath=false', ...args], {
    cwd: projectRoot,
    encoding: 'utf8',
    stdio: capture ? ['ignore', 'pipe', 'pipe'] : 'inherit'
  })
  if (result.error) throw new Error(`git 无法启动：${result.error.message}`)
  if (result.status !== 0 && !allowFailure) {
    const detail = capture ? (result.stderr || result.stdout || '').trim() : ''
    throw new Error(detail || `git ${args[0]} 执行失败。`)
  }
  return result
}

function unquoteGitPath(raw) {
  const value = raw.trim()
  if (value.startsWith('"') && value.endsWith('"')) {
    try {
      return JSON.parse(value)
    } catch {
      return value.slice(1, -1)
    }
  }
  return value
}

function actionLabel(code) {
  if (code === 'A' || code === '?') return '新增'
  if (code === 'M') return '修改'
  if (code === 'D') return '删除'
  if (code === 'R') return '重命名'
  return '变动'
}

function parsePorcelainStatus(stdout) {
  if (!stdout) return []
  const items = []
  for (const line of stdout.split(/\r?\n/)) {
    if (line.length < 4) continue
    const x = line[0]
    const y = line[1]
    const rest = line.slice(3)
    const code = x === '?' || y === '?' ? '?' : (x !== ' ' ? x : y)
    if (code === 'R' && rest.includes(' -> ')) {
      const [from, to] = rest.split(' -> ')
      items.push({ code: 'R', fromPath: unquoteGitPath(from), path: unquoteGitPath(to) })
    } else {
      items.push({ code, path: unquoteGitPath(rest) })
    }
  }
  return items
}

function parseNameStatus(stdout) {
  if (!stdout) return []
  const items = []
  for (const line of stdout.split(/\r?\n/)) {
    if (!line.trim()) continue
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

function printChangeSummary(paths, heading, items) {
  const { articles, categories, others } = classifyChanges(paths, items)
  console.log(heading)
  for (const [label, list] of [
    ['文章与附件', articles],
    ['分类配置与分类页', categories],
    ['站点配置、脚本与文档', others]
  ]) {
    if (!list.length) continue
    console.log(`  ${label}（${list.length} 项）：`)
    for (const entry of list.slice(0, MAX_SHOWN_PER_GROUP)) console.log(`    - ${entry}`)
    if (list.length > MAX_SHOWN_PER_GROUP) {
      console.log(`    - 另有 ${list.length - MAX_SHOWN_PER_GROUP} 项未逐条显示`)
    }
  }
}

function getUnpushedCommits(projectRoot, branch) {
  const head = runGit(projectRoot, ['rev-parse', '--verify', 'HEAD'], { allowFailure: true })
  if (head.status !== 0) return { hasRemoteBranch: false, commits: [] }
  const remoteRef = `refs/remotes/origin/${branch}`
  const hasRemote = runGit(projectRoot, ['show-ref', '--verify', '--quiet', remoteRef], { allowFailure: true }).status === 0
  if (!hasRemote) {
    const out = (runGit(projectRoot, ['log', '--oneline', '-n', '5', 'HEAD'], { allowFailure: true }).stdout ?? '').trim()
    return { hasRemoteBranch: false, commits: out ? out.split(/\r?\n/) : [] }
  }
  const out = (runGit(projectRoot, ['log', '--oneline', `${remoteRef}..HEAD`], { allowFailure: true }).stdout ?? '').trim()
  return { hasRemoteBranch: true, commits: out ? out.split(/\r?\n/) : [] }
}

function defaultCommitMessage() {
  const parts = new Intl.DateTimeFormat('sv-SE', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false
  }).formatToParts(new Date())
  const v = Object.fromEntries(parts.map((p) => [p.type, p.value]))
  return `Update blog: ${v.year}-${v.month}-${v.day} ${v.hour}:${v.minute}:${v.second}`
}

function ensureGitRepository(projectRoot, deploy, dryRun) {
  const root = runGit(projectRoot, ['rev-parse', '--show-toplevel'], { allowFailure: true })
  if (root.status !== 0) throw new Error(`项目目录不是 Git 仓库：${projectRoot}`)
  if (path.resolve((root.stdout ?? '').trim()) !== path.resolve(projectRoot)) {
    throw new Error(`Git 仓库根目录与预期不符：${(root.stdout ?? '').trim()}`)
  }
  const remote = runGit(projectRoot, ['remote', 'get-url', 'origin'], { allowFailure: true })
  if (remote.status === 0) {
    const current = (remote.stdout ?? '').trim().replace(/\/$/, '')
    const expected = deploy.repository.replace(/\/$/, '')
    if (current !== expected) {
      throw new Error(`origin 当前指向 ${current}，与 site.yml 中的 ${expected} 不同；命令已停止。`)
    }
  } else if (dryRun) {
    console.log(`首次正式上传时会建立远程仓库 origin：${deploy.repository}`)
  } else {
    runGit(projectRoot, ['remote', 'add', 'origin', deploy.repository], { capture: false })
  }
}

export async function runDeploy(paths, { message = '', dryRun = false } = {}) {
  const projectRoot = path.dirname(paths.siteRoot)
  const initialModel = loadSiteModel(paths)
  const configErrors = validateSiteConfig(initialModel.site, paths, { requireDeploy: true })
  if (configErrors.length) throw new Error(configErrors[0])
  const deploy = initialModel.site.deploy

  ensureGitRepository(projectRoot, deploy, dryRun)

  const pendingBefore = parsePorcelainStatus(runGit(projectRoot, ['status', '--porcelain=v1', '-uall']).stdout ?? '')
  const unpushed = getUnpushedCommits(projectRoot, deploy.branch)
  if (pendingBefore.length) {
    printChangeSummary(paths, `检测到 ${pendingBefore.length} 项待发布的文件变化：`, pendingBefore)
  } else if (unpushed.commits.length) {
    console.log(`工作区没有未提交变化，但有 ${unpushed.commits.length} 个尚未推送的本地提交：`)
    for (const line of unpushed.commits.slice(0, 10)) console.log(`  - ${line}`)
  } else {
    console.log('当前没有未提交的文件变化，也没有尚未推送的本地提交。')
  }

  if (!dryRun && !pendingBefore.length && !unpushed.commits.length) {
    console.log('\n远程分支已经是最新内容，无需重新构建和上传。')
    console.log('如只需本地验证构建，可运行：node blog.mjs d --dry-run')
    return
  }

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
    theme: createTheme()
  })
  const sec = ((performance.now() - t0) / 1000).toFixed(2)
  console.log(
    `构建完成（${sec} 秒）：${build.model.categories.length} 个分类，${build.model.publishedArticles.length} 篇已发布文章`
    + `（复用缓存 ${build.cacheStats.hits} 篇，本次编译 ${build.cacheStats.misses} 篇；TikZ 共 ${build.tikzStats.total} 张，新渲染 ${build.tikzStats.rendered} 张）。`
  )
  if (build.validation.warnings.length) {
    console.log(`提示：内容校验有 ${build.validation.warnings.length} 条警告（可运行 node blog.mjs check 查看详情）。`)
  }

  if (dryRun) {
    const pendingAfter = parsePorcelainStatus(runGit(projectRoot, ['status', '--porcelain=v1', '-uall']).stdout ?? '')
    console.log('\n验证完成：没有修改 Git 状态，也没有上传。')
    console.log(`目标仓库：${deploy.repository}`)
    console.log(`目标分支：${deploy.branch}`)
    console.log(`网页地址：${deploy.siteUrl}`)
    if (pendingAfter.length) {
      printChangeSummary(paths, `正式上传时会提交并推送以下 ${pendingAfter.length} 项变化：`, pendingAfter)
    }
    return
  }

  runGit(projectRoot, ['add', '-A'], { capture: false })
  const staged = parseNameStatus(runGit(projectRoot, ['diff', '--cached', '--name-status', '-M']).stdout ?? '')
  if (staged.length) {
    printChangeSummary(paths, `\n即将提交并推送以下 ${staged.length} 项变化：`, staged)
    runGit(projectRoot, ['commit', '-m', message || defaultCommitMessage()], { capture: false })
  } else {
    console.log('\n没有新的文件变化；即将推送尚未上传的本地提交。')
  }

  runGit(projectRoot, ['push', '-u', 'origin', `HEAD:${deploy.branch}`], { capture: false })
  const commit = (runGit(projectRoot, ['rev-parse', '--short', 'HEAD']).stdout ?? '').trim()
  const repoWebUrl = deploy.repository.replace(/\.git$/i, '')

  console.log('\n上传完成。')
  console.log(`提交：${commit}`)
  console.log(`仓库：${repoWebUrl}`)
  console.log(`分支：${deploy.branch}`)
  console.log(`发布进度：${repoWebUrl}/actions`)
  console.log(`网页地址：${deploy.siteUrl}`)
}
