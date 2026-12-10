import fs from 'node:fs'
import path from 'node:path'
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
import { createNewArticle, groupArticle, publishArticle, quoteForShell, renameArticle, searchArticles } from './articles.mjs'
import { runDeploy } from './deploy.mjs'

// 唯一命令登记表：同时驱动命令路由、简称映射与帮助文案生成。
const COMMANDS = [
  {
    name: 'server',
    aliases: ['s'],
    group: '高频日常',
    summary: '启动只读本地预览（保存文件秒级增量刷新）',
    usage: 'node blog.mjs server   （简称：node blog.mjs s）\n\n结果：在 http://127.0.0.1:5173/ 启动本地预览服务，保存文章后自动增量重编并刷新浏览器；绝不在后台修改你的源文件。',
    async run({ paths, rest }) {
      assertNoArgs('server', rest)
      const selection = await selectPort(DEFAULT_DEV_PORT, LAST_DEV_PORT)
      if (selection.state === 'running') {
        console.log(`本地预览已经在运行：http://127.0.0.1:${selection.port}/`)
        return
      }
      if (selection.state === 'unavailable') {
        throw new Error(`${DEFAULT_DEV_PORT} 至 ${LAST_DEV_PORT} 端口均被占用。`)
      }
      const handle = await startStaticPreviewServer({
        paths,
        port: selection.port,
        theme: createTheme(),
        watch: true,
        onEvent(event) {
          if (event.type === 'built') {
            const { hits, misses } = event.stats.cacheStats
            if (event.reason === 'startup') {
              console.log(`本地预览已启动：http://127.0.0.1:${selection.port}/ （构建耗时 ${event.ms} ms，复用缓存 ${hits} 篇，编译 ${misses} 篇）`)
              console.log('按 Ctrl+C 或在另一终端运行 node blog.mjs close 即可停止服务。')
            } else {
              console.log(`[热更新] 检测到 ${event.reason}，增量重编 ${misses} 篇（${event.ms} ms），已通知浏览器刷新。`)
            }
          } else if (event.type === 'error') {
            console.error(`[预览错误] ${event.error.message}`)
          }
        }
      })
      const shutdown = () => {
        handle.close()
        process.exit(0)
      }
      process.once('SIGINT', shutdown)
      process.once('SIGTERM', shutdown)
    }
  },
  {
    name: 'deploy',
    aliases: ['d'],
    group: '高频日常',
    summary: '更新分类、增量生成正式版并上传到 GitHub Pages',
    usage: 'node blog.mjs deploy [-m <提交说明>] [--dry-run]   （简称：node blog.mjs d）\n\n结果：先检查仓库并列出待发布变动，再自动同步分类归属、增量生成正式版网站并提交推送。加 --dry-run 只验证不提交不上传。',
    async run({ paths, rest }) {
      let message = ''
      let dryRun = false
      for (let i = 0; i < rest.length; i += 1) {
        const arg = rest[i]
        if (arg === '--dry-run') dryRun = true
        else if (arg === '-m' || arg === '--message') {
          message = rest[i + 1] ?? ''
          if (!message) throw new Error(`${arg} 后面缺少提交说明。`)
          i += 1
        } else {
          throw new Error(`deploy 不识别参数：${arg}`)
        }
      }
      await runDeploy(paths, { message, dryRun })
    }
  },
  {
    name: 'new',
    aliases: ['n'],
    group: '高频日常',
    summary: '新建空文章占位（默认归入待分类；加 draft 建草稿）',
    usage: 'node blog.mjs new [本地分组/]<文章文件名>         （简称：node blog.mjs n ...）\nnode blog.mjs new draft [本地分组/]<文章文件名>\n\n结果：建立文章文件夹及同名 Markdown（允许大小写、空格和中文，含空格请加引号），默认归入待分类。',
    async run({ paths, rest }) {
      let draft = false
      let target = rest[0]
      if (rest[0] === 'draft') {
        draft = true
        target = rest[1]
        if (rest.length !== 2) throw new Error('用法：node blog.mjs new draft [本地分组/]<文章文件名>')
      } else if (rest.length !== 1) {
        throw new Error('用法：node blog.mjs new [本地分组/]<文章文件名>（文件名含空格时请用引号包裹）')
      }
      const created = createNewArticle(paths, target, { draft })
      console.log(`${draft ? '草稿' : '文章'}已建立：${created.relativeFile}`)
      console.log(draft
        ? '已标记 draft: true，不会出现在公开网页或搜索中；删掉该行即可公开。'
        : `本地网址：http://127.0.0.1:${DEFAULT_DEV_PORT}${created.route}`)
    }
  },
  {
    name: 'find',
    aliases: ['f'],
    group: '高频日常',
    summary: '按标题、文件名、标签、分类或路径搜索文章',
    usage: 'node blog.mjs find <关键词>   （简称：node blog.mjs f <关键词>）',
    async run({ paths, rest }) {
      const draftsOnly = rest.includes('--drafts')
      const keyword = rest.filter((arg) => arg !== '--drafts').join(' ').trim()
      if (!keyword && !draftsOnly) throw new Error('请填写要搜索的关键词。')
      printArticleList(paths, keyword, draftsOnly)
    }
  },
  {
    name: 'list',
    aliases: ['ls'],
    group: '高频日常',
    summary: '按分类列出全部文章（加 --drafts 只列草稿）',
    usage: 'node blog.mjs list [关键词] [--drafts]   （简称：node blog.mjs ls ...）',
    async run({ paths, rest }) {
      const draftsOnly = rest.includes('--drafts')
      const keyword = rest.filter((arg) => arg !== '--drafts').join(' ').trim()
      printArticleList(paths, keyword, draftsOnly)
    }
  },
  {
    name: 'drafts',
    aliases: [],
    group: '高频日常',
    summary: '列出全部草稿文章（等价于 list --drafts）',
    usage: 'node blog.mjs drafts',
    async run({ paths, rest }) {
      assertNoArgs('drafts', rest)
      printArticleList(paths, '', true)
    }
  },
  {
    name: 'publish',
    aliases: [],
    group: '文章与分类维护',
    summary: '去掉草稿的 draft: true 标记，使其在公开网页中显示',
    usage: 'node blog.mjs publish <文章文件名>',
    async run({ paths, rest }) {
      if (rest.length !== 1) throw new Error('用法：node blog.mjs publish <文章文件名>')
      const res = publishArticle(paths, rest[0])
      if (res.alreadyPublished) {
        console.log(`文章 ${quoteForShell(res.id)} 已经是公开状态，无需修改。`)
        return
      }
      console.log(`已取消草稿标记并公开文章：${res.relativeFile}`)
      console.log(`文章网址：${res.route}`)
    }
  },
  {
    name: 'update',
    aliases: ['u', 'sync'],
    group: '文章与分类维护',
    summary: '统一同步分类树改动与文章归属变化并汇报结果',
    usage: 'node blog.mjs update   （简称：node blog.mjs u；兼容旧名：sync）\n\n结果：应用 category-tree.yml 中的改名/移动/合并/删除，同步文章归属与站内引用，并为文章里的新分类自动补建树节点。',
    async run({ paths, rest }) {
      assertNoArgs('update', rest)
      const { changed, plan } = applyTaxonomyUpdate(paths)
      if (!changed) {
        console.log('分类同步完成：分类结构与文章的分类归属没有变化，没有修改文件。')
        return
      }
      console.log('分类同步完成：')
      if (plan.changesCount) console.log(`  - 已执行 ${plan.changesCount} 项分类树结构操作并清空 changes`)
      if (plan.addedPathsFromArticles.length) console.log(`  - 已按文章归属补建分类：${plan.addedPathsFromArticles.join('、')}`)
      if (plan.categoryDirRenames.length) {
        console.log(`  - 已重命名分类介绍目录：${plan.categoryDirRenames.map((r) => `${r.fromId} → ${r.toId}`).join('、')}`)
      }
      if (plan.articleFileWrites.length) console.log(`  - 已更新 ${plan.articleFileWrites.length} 篇文章的分类字段或链接`)
      if (plan.defaultChanged) console.log(`  - 默认分类已更新为：${plan.nextDefaultCategory}`)
    }
  },
  {
    name: 'undo',
    aliases: [],
    group: '文章与分类维护',
    summary: '撤销最近一次分类结构或归属更新',
    usage: 'node blog.mjs undo\n\n结果：恢复最近一次 node blog.mjs u 改动前的分类树与文章分类字段（若期间被手工改动则拒绝覆盖）。',
    async run({ paths, rest }) {
      assertNoArgs('undo', rest)
      const res = undoTaxonomyUpdate(paths)
      console.log(`已撤销最近一次分类更新（恢复 ${res.restoredArticles} 篇文章、${res.restoredCategoryDirs} 个分类目录）。`)
    }
  },
  {
    name: 'rename',
    aliases: [],
    group: '文章与分类维护',
    summary: '重命名文章文件夹与主文件并同步全部站内引用',
    usage: 'node blog.mjs rename <原文章文件名> <新文章文件名>',
    async run({ paths, rest }) {
      if (rest.length !== 2) throw new Error('用法：node blog.mjs rename <原文章文件名> <新文章文件名>')
      const res = renameArticle(paths, rest[0], rest[1])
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
    summary: '移动文章到本地分组目录（不改网址和分类，自动重算引用）',
    usage: 'node blog.mjs group <文章文件名> <本地分组路径|.>',
    async run({ paths, rest }) {
      if (rest.length !== 2) throw new Error('用法：node blog.mjs group <文章文件名> <本地分组路径|.>')
      const res = groupArticle(paths, rest[0], rest[1])
      if (res.unchanged) {
        console.log(`文章 ${quoteForShell(res.id)} 已经在目标位置：${res.relativeFile}`)
        return
      }
      console.log(`文章已移动到本地分组：${res.relativeFile}`)
      console.log(`网页网址保持不变：${res.route}`)
      console.log(`已自动更新 ${res.updatedLinks} 个 Markdown 文件中的相对引用。`)
    }
  },
  {
    name: 'generate',
    aliases: ['g'],
    group: '构建与检查',
    summary: '增量生成静态网站到 dist/（加 --production 使用正式部署路径）',
    usage: 'node blog.mjs generate [--production]   （简称：node blog.mjs g）\n\n结果：先同步分类，再按依赖增量编译并输出纯静态网站到 site/dist/。',
    async run({ paths, rest }) {
      const production = rest.includes('--production')
      const extra = rest.filter((arg) => arg !== '--production')
      if (extra.length) throw new Error(`generate 不识别参数：${extra.join(' ')}`)

      applyTaxonomyUpdate(paths)
      const model = loadSiteModel(paths)
      let basePath = '/'
      let siteUrl = ''
      if (production) {
        const errors = validateSiteConfig(model.site, paths, { requireDeploy: true })
        if (errors.length) throw new Error(errors[0])
        basePath = model.site.deploy.basePath
        siteUrl = model.site.deploy.siteUrl
      }

      const t0 = performance.now()
      const res = await buildSite({
        paths,
        basePath,
        siteUrl,
        theme: createTheme()
      })
      const sec = ((performance.now() - t0) / 1000).toFixed(2)
      console.log(
        `静态网站生成完成（${sec} 秒，输出至 dist/，网站路径 ${basePath}）：`
        + `${res.model.categories.length} 个分类，${res.model.publishedArticles.length} 篇已发布文章`
        + `（复用缓存 ${res.cacheStats.hits} 篇，本次编译 ${res.cacheStats.misses} 篇；TikZ 共 ${res.tikzStats.total} 张，新渲染 ${res.tikzStats.rendered} 张）。`
      )
    }
  },
  {
    name: 'preview',
    aliases: [],
    group: '构建与检查',
    summary: '静态预览最近一次 generate 生成的 dist/',
    usage: 'node blog.mjs preview',
    async run({ paths, rest }) {
      assertNoArgs('preview', rest)
      if (!fs.existsSync(paths.distRoot)) {
        throw new Error('找不到 dist/，请先执行 node blog.mjs g 生成静态网站。')
      }
      const selection = await selectPort(DEFAULT_PREVIEW_PORT, LAST_PREVIEW_PORT)
      if (selection.state === 'running') {
        console.log(`静态预览已经在运行：http://127.0.0.1:${selection.port}/`)
        return
      }
      if (selection.state === 'unavailable') {
        throw new Error(`${DEFAULT_PREVIEW_PORT} 至 ${LAST_PREVIEW_PORT} 端口均被占用。`)
      }
      const handle = await startStaticPreviewServer({
        paths,
        outDir: paths.distRoot,
        port: selection.port,
        theme: createTheme(),
        watch: false
      })
      console.log(`静态网站预览已启动：http://127.0.0.1:${selection.port}/`)
      const shutdown = () => {
        handle.close()
        process.exit(0)
      }
      process.once('SIGINT', shutdown)
      process.once('SIGTERM', shutdown)
    }
  },
  {
    name: 'close',
    aliases: [],
    group: '构建与检查',
    summary: '停止由本项目启动的本地预览服务',
    usage: 'node blog.mjs close',
    async run({ rest }) {
      assertNoArgs('close', rest)
      const closed = await closeBlogServers()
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
    summary: '只读体检全部文章结构、配置、本地资源与数学公式',
    usage: 'node blog.mjs check [--math]\n\n结果：严格只读检查站点配置、分类树与文章结构；加 --math 时同时扫描所有文章中的 KaTeX 公式错误。',
    async run({ paths, rest }) {
      const checkMath = rest.includes('--math')
      const extra = rest.filter((arg) => arg !== '--math')
      if (extra.length) throw new Error(`check 不识别参数：${extra.join(' ')}`)

      const model = loadSiteModel(paths)
      const { errors, warnings } = validateSiteModel(model)
      for (const w of warnings) console.warn(`警告：${w}`)
      if (errors.length) {
        for (const e of errors) console.error(`错误：${e}`)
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
            sourceFile: article.file,
            siteRoot: paths.siteRoot,
            skipTikzSvg: true
          })
          for (const issue of compiled.mathErrors) {
            mathIssues.push(`${article.id}: ${issue.error}`)
          }
        }
        if (mathIssues.length) {
          for (const line of mathIssues) console.warn(`公式提示：${line}`)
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
    summary: '清理构建产物与增量编译缓存（保留文章、附件与 TikZ 缓存）',
    usage: 'node blog.mjs clean',
    async run({ paths, rest }) {
      assertNoArgs('clean', rest)
      const running = await findRunningBlogServers()
      if (running.length) {
        throw new Error(`本地预览仍在运行（http://127.0.0.1:${running[0]}/），请先执行 node blog.mjs close 再清理。`)
      }
      const targets = [
        paths.distRoot,
        path.join(paths.cacheRoot, 'build-graph'),
        path.join(paths.cacheRoot, 'preview-dist')
      ]
      for (const target of targets) {
        if (!fs.existsSync(target)) continue
        fs.rmSync(target, { recursive: true, force: true })
        console.log(`已清理：${path.relative(paths.siteRoot, target)}`)
      }
      console.log('文章、图片、分类文件和 TikZ 缓存均未修改。')
    }
  },
  {
    name: 'help',
    aliases: ['h'],
    group: '帮助',
    summary: '查看全部命令或某条命令的详细说明',
    usage: 'node blog.mjs help [命令名称]   （简称：node blog.mjs h [命令名称]）',
    async run({ rest }) {
      if (rest.length > 1) throw new Error('help 后面最多填写一个命令名称。')
      if (rest[0]) {
        const cmd = findCommand(rest[0])
        if (!cmd) throw new Error(`没有名为 ${rest[0]} 的命令。`)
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
  for (const alias of cmd.aliases) COMMAND_MAP.set(alias, cmd)
}

function findCommand(name) {
  return COMMAND_MAP.get(name) ?? null
}

function assertNoArgs(name, rest) {
  if (rest.length) throw new Error(`命令 ${name} 不接受额外参数：${rest.join(' ')}`)
}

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
  if (rest.includes('--help') || rest.includes('-h')) {
    console.log(cmd.usage)
    return
  }
  await cmd.run({ paths, rest })
}
