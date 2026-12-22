/**
 * @fileoverview 博客命令行统一入口与命令登记表（驱动命令路由、简称映射、帮助文案、写锁与运行日志编排）。
 *
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 *
 * 本模块位于依赖图第 4 层（最外层命令编排），作为固定边界的黑盒模块对外只暴露唯一接口 `runCli`：
 * - 所有写入型命令统一在 `withWriteLockAsync` 排他写锁保护下执行，防止多终端并发改坏文件；
 * - 所有写入、构建、本地服务与正式发布命令自动开启 `.cache/logs/` 运行日志（失败时提示日志路径，
 *   常驻 `server` 命令在服务运行期间保持日志打开并记录每次热更新与预览错误，退出时再关闭日志）；
 * - 所有纯只读命令（`find`、`list`、`drafts`、`check`、`help`、`preview`、`close` 与 `deploy --dry-run`）
 *   严格关闭日志写盘且不加写锁，保证零磁盘写入；
 * - 统一编排分类更新（`update` 与 `generate` 均汇报分类改动、占位旧目录清理与合并保留旧目录提醒）及多步撤销（`undo [步数]`）；
 * - 锁外后置提示（如 `new` 探测本机运行中的预览端口）在释放写锁后再执行，不拉长写锁占用时间。
 *
 * 隐藏在模块内部的实现细节（调用方不得直接依赖）：
 * - `COMMANDS` 登记表结构、兼容隐藏别名（如 `sync`）、帮助文本排版格式与终端引号辅助 `quoteForShell`；
 * - `deploy --dry-run` 参数解析（正确跳过 `-m`/`--message` 后面的提交说明值，避免误判）；
 * - 写锁与日志生命周期管理（`keepLoggerOpen`、`afterLock` 钩子）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { withWriteLockAsync } from '../core/fs-safe.mjs'
import { createCommandLogger } from '../core/logger.mjs'
import {
  createSitePaths,
  loadSiteModel,
  validateSiteConfig,
  validateSiteModel
} from '../core/model.mjs'
import { createCompiler } from '../core/compiler.mjs'
import { applyTaxonomyUpdate, undoTaxonomyUpdate } from '../core/taxonomy.mjs'
import { buildSite, startStaticPreviewServer } from '../core/site.mjs'
import { createTheme } from '../theme/templates.mjs'
import {
  closeBlogServers,
  DEFAULT_DEV_PORT,
  DEFAULT_PREVIEW_PORT,
  findRunningBlogServers,
  LAST_DEV_PORT,
  LAST_PREVIEW_PORT,
  selectPort
} from './server-control.mjs'
import { createNewArticle, groupArticle, publishArticle, renameArticle, searchArticles } from './articles.mjs'
import { runDeploy } from './deploy.mjs'

// ============================================================================
// 1. 内部命令行参数与格式化辅助
// 保障功能：精确识别 deploy --dry-run 标志（不被 `-m --dry-run` 误导）、按单条命令声明的带值选项识别 `--help`/`-h`（不被 `-m "-h"` 或 `-- -h` 误导）、
// 统一解析 `find`/`list` 的 `--` 与 `--drafts` 参数、终端参数引号格式化、命令查找、无参校验、帮助文本生成、文章列表打印与分类同步结果统一汇报。
// 最后修改：第 116 轮对话（2026-12-22 06:59）
// ============================================================================

/**
 * 内部辅助：按单条命令实际声明的 `valueOptions` 判断参数列表是否请求了帮助（跳过该命令带值选项后的参数值，
 * 并在遇到 `--` 分隔符后停止将后续参数当作开关）。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 */
function hasHelpFlag(cmd, rest) {
  const valueOptions = new Set(cmd.valueOptions ?? [])
  for (let i = 0; i < rest.length; i += 1) {
    const arg = rest[i]
    if (arg === '--') {
      break
    }
    if (valueOptions.has(arg)) {
      i += 1
      continue
    }
    if (arg === '--help' || arg === '-h') {
      return true
    }
  }
  return false
}

/**
 * 内部辅助：统一解析 `find` 与 `list` 命令的参数（正确处理 `--` 字面量分隔符与 `--drafts` 开关）。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 */
function parseSearchArgs(rest) {
  const sepIdx = rest.indexOf('--')
  const optionPart = sepIdx >= 0 ? rest.slice(0, sepIdx) : rest
  const literalPart = sepIdx >= 0 ? rest.slice(sepIdx + 1) : []
  const draftsOnly = optionPart.includes('--drafts')
  const keyword = [...optionPart.filter((arg) => arg !== '--drafts'), ...literalPart].join(' ').trim()
  return { keyword, draftsOnly }
}

/**
 * 内部辅助：解析 `deploy` 参数列表，判断是否存在真正的 `--dry-run` 开关（跳过 `-m`/`--message` 的值参数）。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function parseDeployArgs(rest) {
  let message = ''
  let dryRun = false
  for (let i = 0; i < rest.length; i += 1) {
    const arg = rest[i]
    if (arg === '--dry-run') {
      dryRun = true
    } else if (arg === '-m' || arg === '--message') {
      message = rest[i + 1] ?? ''
      if (!message) {
        throw new Error(`${arg} 后面缺少提交说明。`)
      }
      i += 1
    } else {
      throw new Error(`deploy 不识别参数：${arg}`)
    }
  }
  return { message, dryRun }
}

/**
 * 内部辅助：在不抛错的前提下判断 `deploy` 命令行参数是否请求了 `--dry-run`（跳过 `-m`/`--message` 后的值）。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function isDeployDryRunInvocation(rest) {
  for (let i = 0; i < rest.length; i += 1) {
    const arg = rest[i]
    if (arg === '-m' || arg === '--message') {
      i += 1
      continue
    }
    if (arg === '--dry-run') {
      return true
    }
  }
  return false
}

/**
 * 内部辅助：若参数包含空白字符，自动包裹双引号以便用户在命令行中直接复制执行。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function quoteForShell(value) {
  return /\s/.test(value) ? `"${value}"` : value
}

/**
 * 内部辅助：按命令名或简称查找命令登记项。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function findCommand(name) {
  return COMMAND_MAP.get(name) ?? null
}

/**
 * 内部辅助：拦截不接受额外参数的命令，避免静默忽略用户误输入的参数。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function assertNoArgs(name, rest) {
  if (rest.length) {
    throw new Error(`命令 ${name} 不接受额外参数：${rest.join(' ')}`)
  }
}

/**
 * 内部辅助：按分组生成总帮助文本（隐藏仅作向后兼容的旧别名）。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function formatGeneralHelp() {
  const groups = ['高频日常', '文章与分类维护', '构建与检查', '帮助']
  const lines = ['博客命令（在 site 目录下执行，括号内为简称）']
  for (const group of groups) {
    lines.push(`\n${group}：`)
    for (const cmd of COMMANDS.filter((c) => c.group === group)) {
      const aliasText = cmd.aliases.length ? ` (${cmd.aliases.join(' / ')})` : ''
      const label = `  node blog.mjs ${cmd.name}${aliasText}`.padEnd(36, ' ')
      lines.push(`${label}${cmd.summary}`)
    }
  }
  return lines.join('\n')
}

/**
 * 内部辅助：加载模型并按分类分组打印检索到的文章或草稿列表（严格只读）。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function printArticleList(paths, keyword, draftsOnly) {
  const model = loadSiteModel(paths)
  const matches = searchArticles(model, keyword, { draftsOnly })
  if (!matches.length) {
    console.log(keyword ? `没有找到匹配「${keyword}」的文章。` : (draftsOnly ? '目前没有草稿。' : '目前没有文章。'))
    return
  }
  const title = keyword
    ? `匹配「${keyword}」的文章（共 ${matches.length} 篇）：`
    : `${draftsOnly ? '草稿' : '全部'}文章（共 ${matches.length} 篇）：`
  console.log(title)
  let currentCat = ''
  for (const item of matches) {
    if (item.categoryTitle !== currentCat) {
      currentCat = item.categoryTitle
      console.log(`\n[${currentCat}]`)
    }
    const badge = item.draft ? ' [草稿]' : ''
    console.log(`  - ${item.title}${badge}  (${item.id})`)
    console.log(`    ${item.relativeFile}`)
  }
}

/**
 * 内部辅助：统一向终端与运行日志输出分类同步的改动摘要与合并保留旧目录提醒（供 `update` 与 `generate` 共用）。
 * 最后修改：第 108 轮对话（2026-12-18 04:05）
 */
function reportTaxonomySyncResult({ changed, summary }, logger, { quietWhenUnchanged = false } = {}) {
  if (!changed) {
    logger?.info('taxonomy update: no changes')
    if (!quietWhenUnchanged) {
      console.log('分类同步完成：分类结构与文章的分类归属没有变化，没有修改文件。')
    }
    return
  }
  logger?.info(
    `taxonomy update applied: changes=${summary.changesCount} added=${summary.addedCategories.length}`
    + ` dirRenames=${summary.renamedCategoryDirs.length} removedDirs=${summary.removedCategoryIds.length}`
    + ` preservedDirs=${summary.preservedCategoryDirs.length} fileWrites=${summary.updatedFileCount}`
  )
  console.log('分类同步完成：')
  if (summary.changesCount) {
    console.log(`  - 已执行 ${summary.changesCount} 项分类树结构操作并清空 changes`)
  }
  if (summary.addedCategories.length) {
    console.log(`  - 已按文章归属补建分类：${summary.addedCategories.join('、')}`)
  }
  if (summary.renamedCategoryDirs.length) {
    console.log(`  - 已重命名分类介绍目录：${summary.renamedCategoryDirs.map((r) => `${r.fromId} → ${r.toId}`).join('、')}`)
  }
  if (summary.removedCategoryIds.length) {
    console.log(`  - 已清理空/占位旧分类目录：${summary.removedCategoryIds.join('、')}`)
  }
  if (summary.updatedFileCount) {
    console.log(`  - 已更新 ${summary.updatedFileCount} 个 Markdown 文件的分类字段或链接`)
  }
  if (summary.defaultChanged) {
    console.log(`  - 默认分类已更新为：${summary.nextDefaultCategory}`)
  }
  for (const kept of summary.preservedCategoryDirs) {
    const warnMsg = `已合并的旧分类 ${kept.fromId} 在 ${kept.relativeDir} 中保留了原有正文或附件，请按需手动合并到 ${kept.intoId} 后再删除旧目录。`
    logger?.warn(warnMsg)
    console.warn(`注意：${warnMsg}`)
  }
}

// ============================================================================
// 2. 唯一命令登记表（驱动路由、简称、帮助文案、带值选项、写锁策略与日志开关）
// 保障功能：写锁与运行日志按命令读写属性统一声明，所有写入/服务命令均完整记录并在退出时关闭运行日志，
// 纯只读命令严格零写盘；`deploy` 声明 `-m`/`--message` 带值选项；`find`/`list` 共用 `--` 参数解析；
// `new` 锁外探测真实预览端口；`update`/`generate` 汇报分类同步结果；`undo` 支持 `undo [数字]`。
// 最后修改：第 116 轮对话（2026-12-22 06:59）
// ============================================================================

const COMMANDS = [
  {
    name: 'server',
    aliases: ['s'],
    group: '高频日常',
    writeLock: false,
    log: true,
    keepLoggerOpen: true,
    summary: '启动只读本地预览（保存文件秒级增量刷新）',
    usage: 'node blog.mjs server   （简称：node blog.mjs s）\n\n结果：在 http://127.0.0.1:5173/ 启动本地预览服务，保存文章后自动增量重编并刷新浏览器；绝不在后台修改你的源文件。',
    /**
     * 启动本地只读热更新预览服务，并把每次构建、虚拟分类提示与预览错误实时记入运行日志直到服务停止。
     * 最后修改：第 116 轮对话（2026-12-22 06:59）
     */
    async run({ paths, rest, logger }) {
      assertNoArgs('server', rest)
      const selection = await selectPort(DEFAULT_DEV_PORT, LAST_DEV_PORT, { siteRoot: paths.siteRoot })
      if (selection.state === 'running') {
        const msg = `本地预览已经在运行：http://127.0.0.1:${selection.port}/`
        logger?.info(msg)
        logger?.close({ ok: true })
        console.log(msg)
        return
      }
      if (selection.state === 'unavailable') {
        throw new Error(`${DEFAULT_DEV_PORT} 至 ${LAST_DEV_PORT} 端口均被占用。`)
      }
      let loggerClosed = false
      const closeLoggerOnce = () => {
        if (!loggerClosed) {
          loggerClosed = true
          logger?.close({ ok: true })
        }
      }
      const handle = await startStaticPreviewServer({
        paths,
        port: selection.port,
        theme: createTheme(),
        watch: true,
        logger,
        onClose: closeLoggerOnce,
        onEvent(event) {
          if (event.type === 'built') {
            const { hits, misses } = event.stats.cacheStats
            const tikzFailed = event.stats.tikzStats?.failed ?? []
            if (event.reason === 'startup') {
              const msg = `本地预览已启动：http://127.0.0.1:${selection.port}/ （构建耗时 ${event.ms} ms，复用缓存 ${hits} 篇，编译 ${misses} 篇）`
              logger?.info(msg)
              console.log(msg)
              console.log('按 Ctrl+C 或在另一终端运行 node blog.mjs close 即可停止服务。')
            } else {
              const msg = `[热更新] 检测到 ${event.reason}，增量重编 ${misses} 篇（${event.ms} ms），已通知浏览器刷新。`
              logger?.info(msg)
              console.log(msg)
            }
            for (const item of tikzFailed) {
              const warnMsg = `[TikZ 警告] 交换图渲染失败（已在页面显示占位框）：${item.sourceFile || item.hash} -> ${item.error}`
              logger?.warn(warnMsg)
              console.warn(warnMsg)
            }
          } else if (event.type === 'virtual-categories') {
            const msg = `提示：预览中检测到文章使用了尚未写入 category-tree.yml 的新分类（${event.categories.join('、')}），当前仅在内存中临时展示；请运行 node blog.mjs u 同步保存。`
            logger?.warn(msg)
            console.warn(msg)
          } else if (event.type === 'error') {
            const msg = `[预览错误] ${event.error.message}`
            logger?.error(msg)
            console.error(msg)
          }
        }
      })
      const shutdown = async () => {
        logger?.info('收到停止信号，正在关闭本地预览服务。')
        await handle.close()
        closeLoggerOnce()
        process.exit(0)
      }
      process.once('SIGINT', () => {
        void shutdown()
      })
      process.once('SIGTERM', () => {
        void shutdown()
      })
    }
  },
  {
    name: 'deploy',
    aliases: ['d'],
    group: '高频日常',
    valueOptions: ['-m', '--message'],
    writeLock: (rest) => !isDeployDryRunInvocation(rest),
    log: (rest) => !isDeployDryRunInvocation(rest),
    summary: '更新分类、增量生成正式版并上传到 GitHub Pages',
    usage: 'node blog.mjs deploy [-m <提交说明>] [--dry-run]   （简称：node blog.mjs d）\n\n结果：先检查仓库并列出待发布变动，再自动同步分类归属、增量生成正式版网站并提交推送。加 --dry-run 只验证不提交不上传。',
    /**
     * 解析参数并执行部署或纯演练检查，向部署流程透传运行日志记录器。
     * 最后修改：第 107 轮对话（2026-12-18 03:06）
     */
    async run({ paths, rest, logger }) {
      const { message, dryRun } = parseDeployArgs(rest)
      logger?.info(`deploy start: dryRun=${dryRun} message=${message || '(default)'}`)
      await runDeploy(paths, { message, dryRun, logger })
      logger?.info('deploy completed')
    }
  },
  {
    name: 'new',
    aliases: ['n'],
    group: '高频日常',
    writeLock: true,
    log: true,
    summary: '新建空文章占位（默认归入待分类；加 draft 建草稿）',
    usage: 'node blog.mjs new [本地分组/]<文章文件名>         （简称：node blog.mjs n ...）\nnode blog.mjs new draft [本地分组/]<文章文件名>\n\n结果：建立文章文件夹及同名 Markdown（允许大小写、空格和中文，含空格请加引号），默认归入待分类。',
    /**
     * 在写锁内建立新文章或草稿并记入运行日志（网络端口探测留到锁外 `afterLock` 执行）。
     * 最后修改：第 107 轮对话（2026-12-18 03:06）
     */
    async run({ paths, rest, logger }) {
      let draft = false
      let target = rest[0]
      if (rest[0] === 'draft') {
        draft = true
        target = rest[1]
        if (rest.length !== 2) {
          throw new Error('用法：node blog.mjs new draft [本地分组/]<文章文件名>')
        }
      } else if (rest.length !== 1) {
        throw new Error('用法：node blog.mjs new [本地分组/]<文章文件名>（文件名含空格时请用引号包裹）')
      }
      const created = createNewArticle(paths, target, { draft })
      logger?.info(`created ${draft ? 'draft' : 'article'}: ${created.relativeFile} route=${created.route}`)
      console.log(`${draft ? '草稿' : '文章'}已建立：${created.relativeFile}`)
      if (draft) {
        console.log('已标记 draft: true，不会出现在公开网页或搜索中；删掉该行即可公开。')
      }
      return created
    },
    /**
     * 写锁释放后再探测运行中的预览端口，准确提示本地网址而不拉长写锁占用时间。
     * 最后修改：第 107 轮对话（2026-12-18 03:06）
     */
    async afterLock({ paths, result }) {
      if (!result || result.draft) {
        return
      }
      const running = await findRunningBlogServers({ siteRoot: paths.siteRoot })
      const devPort = running.find((p) => p >= DEFAULT_DEV_PORT && p <= LAST_DEV_PORT)
      if (devPort) {
        console.log(`本地预览网址：http://127.0.0.1:${devPort}${result.route}`)
      } else {
        console.log(`文章网址：${result.route}（运行 node blog.mjs s 启动本地预览后即可查看）`)
      }
    }
  },
  {
    name: 'find',
    aliases: ['f'],
    group: '高频日常',
    writeLock: false,
    log: false,
    summary: '按标题、文件名、标签、分类或路径搜索文章',
    usage: 'node blog.mjs find <关键词>   （简称：node blog.mjs f <关键词>）',
    /**
     * 只读按关键词搜索文章（支持在 `--` 后传入以 `-` 开头的关键词，如 `find -- -h`）。
     * 最后修改：第 116 轮对话（2026-12-22 06:59）
     */
    async run({ paths, rest }) {
      const { keyword, draftsOnly } = parseSearchArgs(rest)
      if (!keyword && !draftsOnly) {
        throw new Error('请填写要搜索的关键词。')
      }
      printArticleList(paths, keyword, draftsOnly)
    }
  },
  {
    name: 'list',
    aliases: ['ls'],
    group: '高频日常',
    writeLock: false,
    log: false,
    summary: '按分类列出全部文章（加 --drafts 只列草稿）',
    usage: 'node blog.mjs list [关键词] [--drafts]   （简称：node blog.mjs ls ...）',
    /**
     * 只读按分类列出全部或匹配文章（与 `find` 共用 `--` 与 `--drafts` 参数解析）。
     * 最后修改：第 116 轮对话（2026-12-22 06:59）
     */
    async run({ paths, rest }) {
      const { keyword, draftsOnly } = parseSearchArgs(rest)
      printArticleList(paths, keyword, draftsOnly)
    }
  },
  {
    name: 'drafts',
    aliases: [],
    group: '高频日常',
    writeLock: false,
    log: false,
    summary: '列出全部草稿文章（等价于 list --drafts）',
    usage: 'node blog.mjs drafts',
    /**
     * 只读列出全部草稿文章。
     * 最后修改：第 107 轮对话（2026-12-18 03:06）
     */
    async run({ paths, rest }) {
      assertNoArgs('drafts', rest)
      printArticleList(paths, '', true)
    }
  },
  {
    name: 'publish',
    aliases: [],
    group: '文章与分类维护',
    writeLock: true,
    log: true,
    summary: '去掉草稿的 draft: true 标记，使其在公开网页中显示',
    usage: 'node blog.mjs publish <文章文件名>',
    /**
     * 取消草稿标记并把结果记入运行日志。
     * 最后修改：第 107 轮对话（2026-12-18 03:06）
     */
    async run({ paths, rest, logger }) {
      if (rest.length !== 1) {
        throw new Error('用法：node blog.mjs publish <文章文件名>')
      }
      const res = publishArticle(paths, rest[0])
      if (res.alreadyPublished) {
        logger?.info(`publish noop (already public): ${res.id}`)
        console.log(`文章 ${quoteForShell(res.id)} 已经是公开状态，无需修改。`)
        return
      }
      logger?.info(`published article: ${res.relativeFile} route=${res.route}`)
      console.log(`已取消草稿标记并公开文章：${res.relativeFile}`)
      console.log(`文章网址：${res.route}`)
    }
  },
  {
    name: 'update',
    aliases: ['u'],
    hiddenAliases: ['sync'],
    group: '文章与分类维护',
    writeLock: true,
    log: true,
    summary: '统一同步分类树改动与文章归属变化并汇报结果',
    usage: 'node blog.mjs update   （简称：node blog.mjs u）\n\n结果：应用 category-tree.yml 中的改名/移动/合并/删除，同步文章归属与站内引用，并为文章里的新分类自动补建树节点。',
    /**
     * 执行分类同步并将变更摘要、清理占位目录及保留旧目录提醒输出到终端和运行日志。
     * 最后修改：第 108 轮对话（2026-12-18 04:05）
     */
    async run({ paths, rest, logger }) {
      assertNoArgs('update', rest)
      const result = applyTaxonomyUpdate(paths)
      reportTaxonomySyncResult(result, logger, { quietWhenUnchanged: false })
    }
  },
  {
    name: 'undo',
    aliases: [],
    group: '文章与分类维护',
    writeLock: true,
    log: true,
    summary: '撤销最近一次或最近 N 次分类结构或归属更新',
    usage: 'node blog.mjs undo [步数]\n\n结果：默认撤销最近 1 次 node blog.mjs u 的改动，也可传入正整数（如 node blog.mjs undo 3）连续撤销多步；若期间文件或分类目录被手工改动则拒绝覆盖。',
    /**
     * 解析可选撤销步数并执行多步分类撤销，将恢复统计记入运行日志。
     * 最后修改：第 108 轮对话（2026-12-18 03:54）
     */
    async run({ paths, rest, logger }) {
      if (rest.length > 1) {
        throw new Error('用法：node blog.mjs undo [步数]（步数为正整数，默认 1）')
      }
      let steps = 1
      if (rest.length === 1) {
        if (!/^[1-9]\d*$/.test(rest[0])) {
          throw new Error(`undo 的步数必须是正整数，实际收到：${rest[0]}`)
        }
        steps = Number(rest[0])
      }
      const res = undoTaxonomyUpdate(paths, { steps })
      logger?.info(`taxonomy undo: steps=${res.undoneSteps} restoredFiles=${res.restoredFiles} restoredCategoryDirs=${res.restoredCategoryDirs} remaining=${res.remainingSteps}`)
      console.log(
        `已撤销最近 ${res.undoneSteps} 次分类更新（恢复 ${res.restoredFiles} 个文件、${res.restoredCategoryDirs} 个分类目录；`
        + `剩余可撤销 ${res.remainingSteps} 步）。`
      )
    }
  },
  {
    name: 'rename',
    aliases: [],
    group: '文章与分类维护',
    writeLock: true,
    log: true,
    summary: '重命名文章文件夹与主文件并同步全部站内引用',
    usage: 'node blog.mjs rename <原文章文件名> <新文章文件名>',
    /**
     * 重命名文章并把结果与同步引用数量记入运行日志。
     * 最后修改：第 107 轮对话（2026-12-18 03:06）
     */
    async run({ paths, rest, logger }) {
      if (rest.length !== 2) {
        throw new Error('用法：node blog.mjs rename <原文章文件名> <新文章文件名>')
      }
      const res = renameArticle(paths, rest[0], rest[1])
      logger?.info(`renamed article: ${res.oldId} -> ${res.newId} file=${res.relativeFile} updatedLinks=${res.updatedLinks}`)
      console.log(`文章已重命名：${res.oldId} → ${res.newId}`)
      console.log(`文件位置：${res.relativeFile}`)
      console.log(`文章网址：${res.route}`)
      console.log(`已自动更新 ${res.updatedLinks} 个包含相关引用的 Markdown 文件。`)
    }
  },
  {
    name: 'group',
    aliases: [],
    group: '文章与分类维护',
    writeLock: true,
    log: true,
    summary: '移动文章到本地分组目录（不改网址和分类，自动重算引用）',
    usage: 'node blog.mjs group <文章文件名> <本地分组路径|.>',
    /**
     * 移动文章到本地分组并把结果与重算引用数量记入运行日志。
     * 最后修改：第 107 轮对话（2026-12-18 03:06）
     */
    async run({ paths, rest, logger }) {
      if (rest.length !== 2) {
        throw new Error('用法：node blog.mjs group <文章文件名> <本地分组路径|.>')
      }
      const res = groupArticle(paths, rest[0], rest[1])
      if (res.unchanged) {
        logger?.info(`group noop: ${res.id} already at ${res.relativeFile}`)
        console.log(`文章 ${quoteForShell(res.id)} 已经在目标位置：${res.relativeFile}`)
        return
      }
      logger?.info(`grouped article: ${res.id} -> ${res.relativeFile} updatedLinks=${res.updatedLinks}`)
      console.log(`文章已移动到本地分组：${res.relativeFile}`)
      console.log(`网页网址保持不变：${res.route}`)
      console.log(`已自动更新 ${res.updatedLinks} 个 Markdown 文件中的相对引用。`)
    }
  },
  {
    name: 'generate',
    aliases: ['g'],
    group: '构建与检查',
    writeLock: true,
    log: true,
    summary: '增量生成静态网站到 dist/（加 --production 使用正式部署路径）',
    usage: 'node blog.mjs generate [--production] [--skip-taxonomy]   （简称：node blog.mjs g）\n\n结果：默认先同步分类，再按依赖增量编译并输出纯静态网站到 site/dist/；加 --skip-taxonomy 时跳过分类写盘（供线上 CI 使用）。',
    /**
     * 按需同步分类（如有改动立刻向终端与日志汇报）并增量构建静态站点，将统计结果写入运行日志。
     * 最后修改：第 116 轮对话（2026-12-22 06:59）
     */
    async run({ paths, rest, logger }) {
      const production = rest.includes('--production')
      const skipTaxonomy = rest.includes('--skip-taxonomy')
      const extra = rest.filter((arg) => arg !== '--production' && arg !== '--skip-taxonomy')
      if (extra.length) {
        throw new Error(`generate 不识别参数：${extra.join(' ')}`)
      }

      if (!skipTaxonomy) {
        const taxSync = applyTaxonomyUpdate(paths)
        reportTaxonomySyncResult(taxSync, logger, { quietWhenUnchanged: true })
      }
      const model = loadSiteModel(paths)
      let basePath = '/'
      let siteUrl = ''
      if (production) {
        const errors = validateSiteConfig(model.site, paths, { requireDeploy: true })
        if (errors.length) {
          throw new Error(errors.join('\n'))
        }
        basePath = model.site.deploy.basePath
        siteUrl = model.site.deploy.siteUrl
      }

      const t0 = performance.now()
      const res = await buildSite({
        paths,
        basePath,
        siteUrl,
        theme: createTheme(),
        strictTikz: production,
        logger
      })
      for (const item of res.tikzStats.failed ?? []) {
        const warnMsg = `警告：TikZ 交换图渲染失败（本地生成已显示占位框，正式发布将拦截）：${item.sourceFile || item.hash} -> ${item.error}`
        logger?.warn(warnMsg)
        console.warn(warnMsg)
      }
      const sec = ((performance.now() - t0) / 1000).toFixed(2)
      const summary =
        `静态网站生成完成（${sec} 秒，输出至 dist/，网站路径 ${basePath}）：`
        + `${res.model.categories.length} 个分类，${res.model.publishedArticles.length} 篇已发布文章`
        + `（复用缓存 ${res.cacheStats.hits} 篇，本次编译 ${res.cacheStats.misses} 篇；TikZ 共 ${res.tikzStats.total} 张，新渲染 ${res.tikzStats.rendered} 张）。`
      logger?.info(summary)
      console.log(summary)
    }
  },
  {
    name: 'preview',
    aliases: [],
    group: '构建与检查',
    writeLock: false,
    log: false,
    summary: '静态预览最近一次 generate 生成的 dist/（加 --production 模拟线上路径前缀）',
    usage: 'node blog.mjs preview [--production]',
    /**
     * 严格只读启动静态构建产物预览服务（支持 `--production` 使用 `site.yml` 中的部署路径前缀）。
     * 最后修改：第 116 轮对话（2026-12-22 06:59）
     */
    async run({ paths, rest }) {
      const production = rest.includes('--production')
      const extra = rest.filter((arg) => arg !== '--production')
      if (extra.length) {
        throw new Error(`preview 不识别参数：${extra.join(' ')}`)
      }
      if (!fs.existsSync(paths.distRoot)) {
        throw new Error('找不到 dist/，请先执行 node blog.mjs g 生成静态网站。')
      }
      let basePath = '/'
      if (production) {
        const model = loadSiteModel(paths)
        const errors = validateSiteConfig(model.site, paths, { requireDeploy: true })
        if (errors.length) {
          throw new Error(errors.join('\n'))
        }
        basePath = model.site.deploy.basePath
      }
      const selection = await selectPort(DEFAULT_PREVIEW_PORT, LAST_PREVIEW_PORT, { siteRoot: paths.siteRoot, basePath })
      if (selection.state === 'running') {
        console.log(`静态预览已经在运行：http://127.0.0.1:${selection.port}${basePath}`)
        return
      }
      if (selection.state === 'unavailable') {
        throw new Error(`${DEFAULT_PREVIEW_PORT} 至 ${LAST_PREVIEW_PORT} 端口均被占用。`)
      }
      const handle = await startStaticPreviewServer({
        paths,
        outDir: paths.distRoot,
        port: selection.port,
        basePath,
        theme: createTheme(),
        watch: false
      })
      console.log(`静态网站预览已启动：http://127.0.0.1:${selection.port}${handle.basePath}`)
      const shutdown = async () => {
        await handle.close()
        process.exit(0)
      }
      process.once('SIGINT', () => {
        void shutdown()
      })
      process.once('SIGTERM', () => {
        void shutdown()
      })
    }
  },
  {
    name: 'close',
    aliases: [],
    group: '构建与检查',
    writeLock: false,
    log: false,
    summary: '停止由本项目启动的本地预览服务',
    usage: 'node blog.mjs close',
    /**
     * 仅停止运行中属于当前项目目录的本地预览服务。
     * 最后修改：第 116 轮对话（2026-12-22 06:59）
     */
    async run({ paths, rest }) {
      assertNoArgs('close', rest)
      const closed = await closeBlogServers({ siteRoot: paths.siteRoot })
      if (!closed.length) {
        console.log('本项目没有正在运行的本地预览服务。')
        return
      }
      console.log(`已停止本地预览服务：${closed.map((p) => `http://127.0.0.1:${p}/`).join('、')}`)
    }
  },
  {
    name: 'check',
    aliases: [],
    group: '构建与检查',
    writeLock: false,
    log: false,
    summary: '只读检查全部文章结构、配置、本地资源与数学公式',
    usage: 'node blog.mjs check [--math]\n\n结果：严格只读检查站点配置、分类树与文章结构；加 --math 时同时扫描所有文章中的 KaTeX 公式错误。',
    /**
     * 严格只读执行三级内容检查与可选公式扫描。
     * 最后修改：第 107 轮对话（2026-12-18 03:06）
     */
    async run({ paths, rest }) {
      const checkMath = rest.includes('--math')
      const extra = rest.filter((arg) => arg !== '--math')
      if (extra.length) {
        throw new Error(`check 不识别参数：${extra.join(' ')}`)
      }

      const model = loadSiteModel(paths)
      const { errors, warnings } = validateSiteModel(model)
      for (const w of warnings) {
        console.warn(`警告：${w}`)
      }
      if (errors.length) {
        for (const e of errors) {
          console.error(`错误：${e}`)
        }
        throw new Error(`内容检查发现 ${errors.length} 个错误。`)
      }
      const draftNote = model.draftArticles.length ? `，${model.draftArticles.length} 篇草稿` : ''
      console.log(`内容检查通过：${model.categories.length} 个分类，${model.publishedArticles.length} 篇已发布文章${draftNote}，${warnings.length} 条警告。`)

      if (checkMath) {
        const compiler = await createCompiler({ tikzDir: path.join(paths.cacheRoot, 'tikz'), enableHighlight: false })
        const mathIssues = []
        for (const article of model.articles) {
          const compiled = compiler.compileDocument({
            markdown: article.body,
            title: article.title,
            sourceFile: article.file,
            siteRoot: paths.siteRoot,
            skipTikzSvg: true
          })
          for (const issue of compiled.mathErrors) {
            mathIssues.push(`${article.id}: ${issue.error}`)
          }
        }
        if (mathIssues.length) {
          for (const line of mathIssues) {
            console.warn(`公式提示：${line}`)
          }
          console.log(`公式扫描完成：共发现 ${mathIssues.length} 处 KaTeX 解析异常（不阻止站点构建）。`)
        } else {
          console.log(`公式扫描通过：全部 ${model.articles.length} 篇文章无 KaTeX 报错。`)
        }
      }
    }
  },
  {
    name: 'clean',
    aliases: [],
    group: '构建与检查',
    writeLock: true,
    log: true,
    summary: '清理构建产物与增量编译缓存（保留文章、附件与 TikZ 缓存）',
    usage: 'node blog.mjs clean',
    /**
     * 清理派生构建与编译缓存并把清理清单记入运行日志（不动文章、附件与 TikZ 缓存）。
     * 最后修改：第 107 轮对话（2026-12-18 03:06）
     */
    async run({ paths, rest, logger }) {
      assertNoArgs('clean', rest)
      const running = await findRunningBlogServers({ siteRoot: paths.siteRoot })
      if (running.length) {
        throw new Error(`本地预览仍在运行（http://127.0.0.1:${running[0]}/），请先执行 node blog.mjs close 再清理。`)
      }
      const targets = [
        paths.distRoot,
        path.join(paths.cacheRoot, 'build-graph'),
        path.join(paths.cacheRoot, 'preview-dist'),
        path.join(paths.cacheRoot, 'visual-check')
      ]
      for (const target of targets) {
        if (!fs.existsSync(target)) {
          continue
        }
        fs.rmSync(target, { recursive: true, force: true })
        const rel = path.relative(paths.siteRoot, target)
        logger?.info(`cleaned: ${rel}`)
        console.log(`已清理：${rel}`)
      }
      console.log('文章、图片、分类文件和 TikZ 缓存均未修改。')
    }
  },
  {
    name: 'help',
    aliases: ['h'],
    group: '帮助',
    writeLock: false,
    log: false,
    summary: '查看全部命令或某条命令的详细说明',
    usage: 'node blog.mjs help [命令名称]   （简称：node blog.mjs h [命令名称]）',
    /**
     * 只读打印总帮助或单条命令帮助。
     * 最后修改：第 107 轮对话（2026-12-18 03:06）
     */
    async run({ rest }) {
      if (rest.length > 1) {
        throw new Error('help 后面最多填写一个命令名称。')
      }
      if (rest[0]) {
        const cmd = findCommand(rest[0])
        if (!cmd) {
          throw new Error(`没有名为 ${rest[0]} 的命令。`)
        }
        console.log(cmd.usage)
      } else {
        console.log(formatGeneralHelp())
      }
    }
  }
]

const COMMAND_MAP = new Map()
for (const cmd of COMMANDS) {
  COMMAND_MAP.set(cmd.name, cmd)
  for (const alias of cmd.aliases) {
    COMMAND_MAP.set(alias, cmd)
  }
  for (const alias of cmd.hiddenAliases ?? []) {
    COMMAND_MAP.set(alias, cmd)
  }
}

// ============================================================================
// 3. CLI 统一执行入口（写锁、日志生命周期与锁外后置回调编排）
// 保障功能：按命令声明自动分配排他写锁与运行日志，失败时打印日志路径，
// 常驻服务（keepLoggerOpen）保持日志打开直至退出，纯只读命令与帮助请求零写盘，跳过带值选项后的 `-h`/`--help` 误判。
// 最后修改：第 112 轮对话（2026-12-21 07:25）
// ============================================================================

/**
 * 内部辅助：解析命令的布尔或动态开关属性。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function resolveCommandFlag(flag, rest) {
  return typeof flag === 'function' ? Boolean(flag(rest)) : Boolean(flag)
}

/**
 * 博客命令行统一主入口：解析命令名、按读写属性分配排他写锁与运行日志、执行目标命令及可选锁外后置动作。
 *
 * 副作用说明：写入/构建/服务/部署命令会在 `<siteRoot>/.cache/logs/` 下写入运行日志（写入类命令同时持有排他写锁）；
 * 只读命令与 `--help` 不写盘、不创建 `.cache/logs/`；跳过带值选项（如 `deploy -m "-h"`）与 `--` 之后的帮助标志误判。
 * 最后修改：第 112 轮对话（2026-12-21 07:25）
 *
 * @param {string[]} argv 命令行参数数组（不含 `node blog.mjs`）。
 * @param {{ siteRoot?: string }} [options] 可选站点根目录（测试沙盒用）。
 * @returns {Promise<void>}
 * @throws {Error} 未知命令、参数错误、等待写锁超时或目标命令执行失败时抛错。
 */
export async function runCli(argv, { siteRoot } = {}) {
  const paths = createSitePaths(siteRoot)
  const rawName = argv[0]
  const rest = argv.slice(1)

  if (!rawName || rawName === '--help' || rawName === '-h') {
    console.log(formatGeneralHelp())
    return
  }
  const cmd = findCommand(rawName)
  if (!cmd) {
    throw new Error(`不认识命令 ${rawName}。运行 node blog.mjs help 查看全部命令。`)
  }
  if (hasHelpFlag(cmd, rest)) {
    console.log(cmd.usage)
    return
  }

  const useLock = resolveCommandFlag(cmd.writeLock, rest)
  const useLog = resolveCommandFlag(cmd.log, rest)
  const logger = createCommandLogger({
    siteRoot: paths.siteRoot,
    command: cmd.name,
    args: rest,
    enabled: useLog
  })

  const execute = () => cmd.run({ paths, rest, logger })
  let result
  try {
    result = useLock ? await withWriteLockAsync(paths.siteRoot, execute) : await execute()
    if (typeof cmd.afterLock === 'function') {
      await cmd.afterLock({ paths, rest, logger, result })
    }
    if (!cmd.keepLoggerOpen) {
      logger.close({ ok: true })
    }
  } catch (error) {
    logger.close({ ok: false, error })
    if (logger.logFile) {
      const relLog = path.relative(paths.siteRoot, logger.logFile)
      console.error(`详细运行日志已保存至：${relLog}`)
    }
    throw error
  }
}
