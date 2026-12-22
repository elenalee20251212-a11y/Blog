/**
 * @fileoverview 阶段 7 黑盒回归测试（覆盖只读本地预览与 `/Blog/` 前缀、多目录端口隔离、跨站关闭拦截、
 * `deploy` 严格只读 `--dry-run`、合并冲突/分支/远端/范围外暂存拦截、未推送提交只读复核续推与 `--skip-taxonomy`）。
 *
 * 保障覆盖的全部场景：
 * - 本地开发预览遇到文章新分类时仅在内存中临时展示，绝不改写 `category-tree.yml`，并发出提示事件；
 * - 静态预览支持 `/Blog/` 前缀（`/` 302 跳转、`/Blog/` 200、`.mjs` 返回 `text/javascript` + `no-store`、未知路径 404）；
 * - 跨站 `Origin` 调用 `POST /__blog_close` 返回 `403 Forbidden`，服务不被关闭；
 * - 两个独立项目目录并存运行时，`closeBlogServers({ siteRoot: siteA })` 仅关闭 A，绝不误关 B；
 * - 完整 Git 沙盒仓库 + 本地 bare 远端测试 `runDeploy`：
 *   1) `--dry-run` 后 `git status` 与 `.cache/tikz/` 零改动；
 *   2) 存在 `UU` 合并冲突时立即拦住；
 *   3) 错误分支与远端不符拦住，末尾 `.git` 差异兼容通过；
 *   4) 暂存区夹带 `site/` 与 `.github/workflows/` 外文件时立即拦住；
 *   5) 正式发布仅暂存提交 `site/` 与 `.github/workflows/`，不动仓库根目录无关文件；
 *   6) 已有未推送本地提交时先过只读核对再直接续推（缺 TikZ 缓存时拦截，缓存完备时免重编直接续推）；
 * - `node blog.mjs g --production --skip-taxonomy` 跳过分类写盘，不改 `category-tree.yml`。
 *
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import YAML from 'yaml'
import { runSubprocessLogged } from '../core/logger.mjs'
import { createSitePaths, loadSiteModel, validateSiteModel } from '../core/model.mjs'
import { buildSite, startStaticPreviewServer } from '../core/site.mjs'
import { createTheme } from '../theme/templates.mjs'
import { closeBlogServers, findRunningBlogServers, probeBlogServer } from '../cli/server-control.mjs'
import { runDeploy } from '../cli/deploy.mjs'
import { runCli } from '../cli/commands.mjs'

const SITE_ROOT = path.resolve(import.meta.dirname, '..')
const sandbox = path.join(SITE_ROOT, '.cache', `test-deploy-server-${process.pid}-${Date.now()}`)

/**
 * 辅助函数：在测试沙盒中同步执行 Git 命令（仅测试夹具初始化用）。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function gitSync(cwd, args) {
  const res = spawnSync('git', args, { cwd, encoding: 'utf8' })
  if (res.status !== 0) {
    throw new Error(`测试夹具 git ${args.join(' ')} 失败：${res.stderr || res.stdout}`)
  }
  return res.stdout.trim()
}

/**
 * 辅助函数：初始化带 GitHub Pages 部署配置的最小合法站点。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function setupSite(siteDir, { repository = 'https://github.com/example/blog', branch = 'main', basePath = '/Blog/' } = {}) {
  const paths = createSitePaths(siteDir)
  fs.mkdirSync(paths.articleRoot, { recursive: true })
  fs.mkdirSync(paths.categoryRoot, { recursive: true })
  fs.mkdirSync(paths.publicRoot, { recursive: true })

  fs.writeFileSync(
    paths.siteConfigPath,
    YAML.stringify({
      title: 'Stage 7 Test',
      description: 'desc',
      typography: { contentSize: { mobile: 15, desktop: 18 }, homeSize: { mobile: 16, desktop: 18 } },
      content: { defaultCategory: 'math/alg/s1' },
      deploy: {
        repository,
        branch,
        basePath,
        siteUrl: `https://example.github.io${basePath}`
      }
    }),
    'utf8'
  )

  fs.writeFileSync(
    paths.treeConfigPath,
    YAML.stringify({
      changes: [],
      tree: [
        {
          id: 'math',
          title: '数学',
          children: [
            {
              id: 'alg',
              title: '代数',
              children: [{ id: 's1', title: '系列一' }]
            }
          ]
        }
      ]
    }),
    'utf8'
  )

  const artDir = path.join(paths.articleRoot, 'Hello Note')
  fs.mkdirSync(artDir, { recursive: true })
  fs.writeFileSync(
    path.join(artDir, 'Hello Note.md'),
    '---\ntitle: 测试文章\ndate: 2026-12-22\ncategory: math/alg/s1\n---\n\n正文内容。\n',
    'utf8'
  )
  return paths
}

try {
  fs.mkdirSync(sandbox, { recursive: true })

  // ============================================================================
  // 1. 严格只读本地预览（内存虚拟分类不写盘）、`/Blog/` 静态服务、`.mjs` 响应头、跨站关闭拦截与多目录端口隔离
  // 保障功能：验证预览绝不修改 `category-tree.yml`、`/Blog/` 静态预览全 200、`Origin` 拦截 403、双项目目录互不误关。
  // 最后修改：第 115 轮对话（2026-12-22 05:37）
  // ============================================================================
  const siteA = setupSite(path.join(sandbox, 'site-a'))
  const siteB = setupSite(path.join(sandbox, 'site-b'))

  // 在 siteA 放入一篇使用未登记新分类 math/alg/virtual-cat 的文章，验证只读预览仅内存补建且绝不改写 category-tree.yml
  const vDir = path.join(siteA.articleRoot, 'Virtual Cat Note')
  fs.mkdirSync(vDir, { recursive: true })
  fs.writeFileSync(
    path.join(vDir, 'Virtual Cat Note.md'),
    '---\ntitle: 内存新分类测试\ndate: 2026-12-22\ncategory: math/alg/virtual-cat\n---\n\n新分类正文。\n',
    'utf8'
  )
  const treeBeforePreview = fs.readFileSync(siteA.treeConfigPath, 'utf8')
  const virtualEvents = []
  let closeCallbackCount = 0

  const serverA = await startStaticPreviewServer({
    paths: siteA,
    port: 0,
    theme: createTheme(),
    watch: true,
    onEvent: (ev) => {
      if (ev.type === 'virtual-categories') {
        virtualEvents.push(ev.categories)
      }
    },
    onClose: () => {
      closeCallbackCount += 1
    }
  })
  const serverB = await startStaticPreviewServer({
    paths: siteB,
    port: 0,
    theme: createTheme(),
    watch: true
  })
  const portA = serverA.port
  const portB = serverB.port

  try {
    assert.equal(fs.readFileSync(siteA.treeConfigPath, 'utf8'), treeBeforePreview, '本地预览遇到新分类绝不能改写 category-tree.yml')
    assert.deepEqual(virtualEvents, [['math/alg/virtual-cat']], '本地预览必须上报内存临时补建的新分类提示')
    const virtualCatPage = await fetch(`http://127.0.0.1:${portA}/categories/math/alg/virtual-cat/`)
    assert.equal(virtualCatPage.status, 200, '内存临时补建的新分类页在本地预览中应可正常访问')

    // 跨站 Origin 尝试关闭服务必须返回 403 且服务继续存活
    const evilClose = await fetch(`http://127.0.0.1:${portA}/__blog_close`, {
      method: 'POST',
      headers: { Origin: 'https://evil.example.com' }
    })
    assert.equal(evilClose.status, 403, '跨站 Origin 发起关闭请求必须返回 403 Forbidden')
    assert.equal(await probeBlogServer(portA, { siteRoot: siteA.siteRoot }), true, '被拒关闭请求后服务 A 必须仍在线')

    // 多目录隔离：关闭 siteA 只关 portA，绝不误关 siteB（portB）
    const foundA = await findRunningBlogServers({ siteRoot: siteA.siteRoot, ports: [portA, portB] })
    const foundB = await findRunningBlogServers({ siteRoot: siteB.siteRoot, ports: [portA, portB] })
    assert.deepEqual(foundA, [portA], '按 siteRoot 查找只能命中自身项目目录的端口')
    assert.deepEqual(foundB, [portB])

    const closedA = await closeBlogServers({ siteRoot: siteA.siteRoot, ports: [portA, portB] })
    assert.deepEqual(closedA, [portA], 'closeBlogServers({ siteRoot: siteA }) 只允许关闭 siteA')
    await new Promise((r) => setTimeout(r, 120))
    assert.equal(await probeBlogServer(portA, { siteRoot: siteA.siteRoot }), false, 'siteA 应已关闭')
    assert.equal(await probeBlogServer(portB, { siteRoot: siteB.siteRoot }), true, 'siteB 必须继续在线，绝不能被跨目录误关')
    assert.equal(closeCallbackCount, 1, '通过 /__blog_close 停服也必须触发 onClose 回调以关闭运行日志')
  } finally {
    await serverA.close()
    await serverB.close()
  }

  // `/Blog/` 前缀静态预览与 `.mjs` 响应头测试
  const prodDist = path.join(sandbox, 'prod-dist-test')
  await buildSite({ paths: siteB, outDir: prodDist, basePath: '/Blog/', theme: createTheme() })
  fs.writeFileSync(path.join(prodDist, 'assets', 'mod-probe.mjs'), 'export const ok = 1\n', 'utf8')
  const prodServer = await startStaticPreviewServer({
    paths: siteB,
    outDir: prodDist,
    port: 0,
    basePath: '/Blog/',
    theme: createTheme(),
    watch: false
  })
  const prodPort = prodServer.port
  try {
    const redir = await fetch(`http://127.0.0.1:${prodPort}/`, { redirect: 'manual' })
    assert.equal(redir.status, 302)
    assert.equal(redir.headers.get('location'), '/Blog/')
    const home = await fetch(`http://127.0.0.1:${prodPort}/Blog/`)
    assert.equal(home.status, 200)
    const mjsRes = await fetch(`http://127.0.0.1:${prodPort}/Blog/assets/mod-probe.mjs`)
    assert.equal(mjsRes.status, 200)
    assert.match(mjsRes.headers.get('content-type') ?? '', /text\/javascript/)
    assert.equal(mjsRes.headers.get('cache-control'), 'no-store')
    const miss = await fetch(`http://127.0.0.1:${prodPort}/other/path`)
    assert.equal(miss.status, 404)

    // 同目录不同 basePath 探测必须区分 `/` 与 `/Blog/`，避免 `preview --production` 误复用根路径端口
    assert.equal(await probeBlogServer(prodPort, { siteRoot: siteB.siteRoot, basePath: '/Blog/' }), true)
    assert.equal(await probeBlogServer(prodPort, { siteRoot: siteB.siteRoot, basePath: '/' }), false)
  } finally {
    await prodServer.close()
  }

  // 内存新分类不得把自身节点名重复的非法路径（如 dup/dup/leaf）注入分类树，应交由文章校验精准报错
  const badVirtualSite = setupSite(path.join(sandbox, 'bad-virtual-site'))
  const dupDir = path.join(badVirtualSite.articleRoot, 'Dup Path Note')
  fs.mkdirSync(dupDir, { recursive: true })
  fs.writeFileSync(
    path.join(dupDir, 'Dup Path Note.md'),
    '---\ntitle: 重复段分类路径\ndate: 2026-12-22\ncategory: dup/dup/leaf\n---\n\n内容。\n',
    'utf8'
  )
  const badModel = loadSiteModel(badVirtualSite, { allowVirtualCategories: true })
  const badCheck = validateSiteModel(badModel)
  assert.ok(
    badCheck.errors.some((e) => e.includes('Dup Path Note') && e.includes('dup/dup/leaf')),
    `自身段名冲突的非法分类路径应由文章校验报错，实际：${badCheck.errors.join('; ')}`
  )

  // ============================================================================
  // 2. `cli/deploy.mjs` 全套 Git 沙盒与远端验证
  // 保障功能：覆盖真正只读 `--dry-run`、合并冲突拦截、分支/远端核对（兼容 `.git` 后缀）、
  // 范围外暂存拦截、限定范围暂存提交，以及已有未推送提交先只读核对再续推。
  // 最后修改：第 115 轮对话（2026-12-22 05:37）
  // ============================================================================
  const repoRoot = path.join(sandbox, 'deploy-repo')
  const bareRemote = path.join(sandbox, 'origin-bare.git')
  fs.mkdirSync(repoRoot, { recursive: true })
  fs.mkdirSync(bareRemote, { recursive: true })

  gitSync(bareRemote, ['init', '--bare'])
  gitSync(repoRoot, ['init', '-b', 'main'])
  gitSync(repoRoot, ['config', 'user.name', 'Test Author'])
  gitSync(repoRoot, ['config', 'user.email', 'test@example.com'])

  // 写入 .gitignore（模拟真实仓库忽略 dist/ 与 build-graph/）
  fs.writeFileSync(path.join(repoRoot, '.gitignore'), 'site/dist/\nsite/.cache/build-graph/\nsite/.cache/preview-dist/\nsite/.cache/logs/\nsite/.cache/.write-lock/\n', 'utf8')
  const deployPaths = setupSite(path.join(repoRoot, 'site'), {
    repository: 'https://github.com/example/blog',
    branch: 'main',
    basePath: '/Blog/'
  })
  // 在文章里放一张 TikZ（尚未生成 .cache/tikz/*.svg），用于验证 --dry-run 不动 .cache/tikz/
  fs.appendFileSync(
    path.join(deployPaths.articleRoot, 'Hello Note', 'Hello Note.md'),
    '\n```tikz\n\\begin{tikzcd}\nA \\arrow[r] & B\n\\end{tikzcd}\n```\n',
    'utf8'
  )

  gitSync(repoRoot, ['add', '.gitignore', 'site'])
  gitSync(repoRoot, ['commit', '-m', 'Initial commit'])
  // 故意用带 `.git` 后缀的 origin（site.yml 中不含 `.git`）验证末尾 `.git` 兼容
  gitSync(repoRoot, ['remote', 'add', 'origin', 'https://github.com/example/blog.git'])

  // 2a. `--dry-run` 严格只读：不能修改 git status，也不能在 .cache/tikz/ 写入任何 SVG
  fs.writeFileSync(
    path.join(deployPaths.articleRoot, 'Hello Note', 'Hello Note.md'),
    fs.readFileSync(path.join(deployPaths.articleRoot, 'Hello Note', 'Hello Note.md'), 'utf8').replace('正文内容。', '演练改动。'),
    'utf8'
  )
  const statusBeforeDry = gitSync(repoRoot, ['status', '--porcelain=v1'])
  const dryRes = await runDeploy(deployPaths, { dryRun: true })
  assert.equal(dryRes.dryRun, true)
  assert.equal(dryRes.pushed, false)
  assert.equal(gitSync(repoRoot, ['status', '--porcelain=v1']), statusBeforeDry, '--dry-run 结束后 git status 必须一字未变')
  assert.equal(fs.existsSync(path.join(deployPaths.cacheRoot, 'tikz')), false, '--dry-run 绝不能创建或修改 .cache/tikz/')

  // 2b. 错误分支拦截
  gitSync(repoRoot, ['checkout', '-b', 'feature-x'])
  await assert.rejects(() => runDeploy(deployPaths, { dryRun: true }), /当前位于分支 feature-x/)
  gitSync(repoRoot, ['checkout', 'main'])

  // 2c. 远端地址不符拦截
  gitSync(repoRoot, ['remote', 'set-url', 'origin', 'https://github.com/other/wrong.git'])
  await assert.rejects(() => runDeploy(deployPaths, { dryRun: true }), /origin 当前指向/)
  gitSync(repoRoot, ['remote', 'set-url', 'origin', 'https://github.com/example/blog.git'])

  // 2d. 暂存区夹带范围外文件拦截
  fs.writeFileSync(path.join(repoRoot, 'outside-secret.txt'), 'not blog\n', 'utf8')
  gitSync(repoRoot, ['add', 'outside-secret.txt'])
  await assert.rejects(() => runDeploy(deployPaths, { dryRun: true }), /暂存区包含博客发布范围/)
  gitSync(repoRoot, ['reset', 'HEAD', 'outside-secret.txt'])

  // 2e. 真实 Git 合并冲突（UU）拦截
  gitSync(repoRoot, ['checkout', '--', 'site/content/articles/Hello Note/Hello Note.md'])
  gitSync(repoRoot, ['checkout', '-b', 'conflict-branch'])
  fs.writeFileSync(path.join(repoRoot, 'site', 'conflict.txt'), 'from branch\n', 'utf8')
  gitSync(repoRoot, ['add', 'site/conflict.txt'])
  gitSync(repoRoot, ['commit', '-m', 'branch change'])
  gitSync(repoRoot, ['checkout', 'main'])
  fs.writeFileSync(path.join(repoRoot, 'site', 'conflict.txt'), 'from main\n', 'utf8')
  gitSync(repoRoot, ['add', 'site/conflict.txt'])
  gitSync(repoRoot, ['commit', '-m', 'main change'])
  const mergeRes = spawnSync('git', ['merge', 'conflict-branch'], { cwd: repoRoot, encoding: 'utf8' })
  assert.notEqual(mergeRes.status, 0, '测试夹具必须成功制造出真实合并冲突')
  await assert.rejects(() => runDeploy(deployPaths, { dryRun: true }), /尚未解决的 Git 合并冲突/)
  gitSync(repoRoot, ['merge', '--abort'])
  gitSync(repoRoot, ['branch', '-D', 'conflict-branch'])

  // 2f. 未推送本地提交续推路径：缺少 TikZ 缓存时必须先拦住；补齐后免重编直接续推！
  // 记录真实 push 命令参数，其余全部 git 子命令（status/diff/add/commit/log/remote）均真实运行在沙盒仓库上。
  const recordedPushes = []
  const sandboxGitExec = async (cmd, args, opts) => {
    if (args.includes('push')) {
      recordedPushes.push({ cwd: opts.cwd, args })
      const headSha = gitSync(repoRoot, ['rev-parse', 'HEAD'])
      gitSync(repoRoot, ['update-ref', 'refs/remotes/origin/main', headSha])
      return { status: 0, signal: null, stdout: 'mock-push-ok\n', stderr: '' }
    }
    return runSubprocessLogged(cmd, args, opts)
  }

  // 当前 main 有本地提交但未推到 origin/main，且 Hello Note 含 TikZ 但缺缓存 -> 应被只读检查拦住！
  await assert.rejects(() => runDeploy(deployPaths, { dryRun: false, execGit: sandboxGitExec }), /尚未生成本地缓存/)
  assert.equal(recordedPushes.length, 0, '缺少 TikZ 缓存时绝不能触发 git push')

  // 去掉该 TikZ 块并提交一次，使工作区在发布范围内无改动但存在未推送提交，验证只读核对通过后直接续推且不提交 outside-secret.txt
  fs.writeFileSync(
    path.join(deployPaths.articleRoot, 'Hello Note', 'Hello Note.md'),
    '---\ntitle: 测试文章\ndate: 2026-12-22\ncategory: math/alg/s1\n---\n\n纯文字正文。\n',
    'utf8'
  )
  gitSync(repoRoot, ['add', 'site/content/articles/Hello Note/Hello Note.md'])
  gitSync(repoRoot, ['commit', '-m', 'Remove tikz for fast-path test'])
  const fastPushRes = await runDeploy(deployPaths, { dryRun: false, execGit: sandboxGitExec })
  assert.equal(fastPushRes.pushed, true)
  assert.equal(fastPushRes.fastPathResumed, true, '工作区无博客变动但有未推送提交时应走只读复核直接续推路径')
  assert.equal(recordedPushes.length, 1)
  assert.deepEqual(recordedPushes[0].args.slice(-4), ['push', '-u', 'origin', 'HEAD:main'])

  // 2g. 有新博客变动时正式发布：只暂存提交 site/ 与 .github/workflows/，不碰 outside-secret.txt
  fs.appendFileSync(path.join(deployPaths.articleRoot, 'Hello Note', 'Hello Note.md'), '\n新增一段。\n', 'utf8')
  const normalPushRes = await runDeploy(deployPaths, { message: 'Normal scoped deploy', dryRun: false, execGit: sandboxGitExec })
  assert.equal(normalPushRes.pushed, true)
  assert.equal(normalPushRes.fastPathResumed, false)
  assert.equal(recordedPushes.length, 2)
  const committedFiles = gitSync(repoRoot, ['show', '--name-only', '--pretty=format:', 'HEAD'])
  assert.ok(!committedFiles.includes('outside-secret.txt'), '正式发布绝不能把仓库外未追踪文件 outside-secret.txt 顺带提交')
  assert.ok(committedFiles.includes('site/content/articles/Hello Note/Hello Note.md'))

  // ============================================================================
  // 3. `generate --production --skip-taxonomy` 不改写 `category-tree.yml`
  // 保障功能：确认线上 GitHub Actions 调用参数不会在 CI 过程中改写分类树文件。
  // 最后修改：第 115 轮对话（2026-12-22 05:37）
  // ============================================================================
  const skipTaxPaths = setupSite(path.join(sandbox, 'skip-tax-site'))
  fs.writeFileSync(
    skipTaxPaths.treeConfigPath,
    '# 保留头部注释\n' + fs.readFileSync(skipTaxPaths.treeConfigPath, 'utf8'),
    'utf8'
  )
  const treeBeforeSkip = fs.readFileSync(skipTaxPaths.treeConfigPath, 'utf8')
  await runCli(['generate', '--production', '--skip-taxonomy'], { siteRoot: skipTaxPaths.siteRoot })
  assert.equal(fs.readFileSync(skipTaxPaths.treeConfigPath, 'utf8'), treeBeforeSkip, '加 --skip-taxonomy 构建不得改写 category-tree.yml')
  assert.ok(fs.existsSync(path.join(skipTaxPaths.distRoot, 'index.html')))

  console.log('Stage 7 preview (read-only virtual category, /Blog/, .mjs, Origin guard, siteRoot isolation), deploy (read-only dry-run, conflict/branch/remote/staged guards, scoped commit, fast-path resume) & --skip-taxonomy tests passed.')
} finally {
  fs.rmSync(sandbox, { recursive: true, force: true })
}
