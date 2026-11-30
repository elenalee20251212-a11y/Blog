import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import {
  closeBlogServers,
  DEFAULT_DEV_PORT,
  DEFAULT_PREVIEW_PORT,
  LAST_DEV_PORT,
  LAST_PREVIEW_PORT,
  selectDevServer,
  selectPreviewServer
} from './scripts/dev-server.mjs'

const ROOT = path.dirname(fileURLToPath(import.meta.url))
const CONTENT_COMMAND = path.join(ROOT, 'scripts', 'blog.mjs')
const CATEGORY_COMMAND = path.join(ROOT, 'scripts', 'categories.mjs')
const DEPLOY_COMMAND = path.join(ROOT, 'scripts', 'deploy.mjs')

const ALIASES = {
  s: 'server',
  g: 'generate',
  d: 'deploy',
  n: 'new',
  f: 'find',
  ls: 'list',
  u: 'update',
  sync: 'update',
  h: 'help'
}

const HELP = {
  server: `用法：
  node blog.mjs server   （简称：node blog.mjs s）

结果：自动同步分类与文章并启动本地预览（默认 http://127.0.0.1:5173/，冲突时顺延至 5193）。保存文件自动刷新。`,
  close: `用法：
  node blog.mjs close

结果：停止由本项目启动的本地预览或静态预览服务，不影响其他程序。`,
  generate: `用法：
  node blog.mjs generate （简称：node blog.mjs g）

结果：自动同步并生成静态网站到 content/.vitepress/dist。`,
  deploy: `用法：
  node blog.mjs deploy [-m <提交说明>] [--dry-run]   （简称：node blog.mjs d）

结果：按 site.yml 生成正式版网站，校验通过后提交并推送到 GitHub；GitHub Actions 随后自动发布。`,
  new: `用法：
  node blog.mjs new [本地分组/]<文章文件名>           （简称：node blog.mjs n ...）
  node blog.mjs new draft [本地分组/]<文章文件名>

结果：新建文章文件夹及同名 Markdown（默认归入待分类）。带 draft 时自动写入 draft: true，仅本地可见，不发布到公开网页。本地分组目录仅用于方便本地归档，不影响网页分类和文章网址。`,
  find: `用法：
  node blog.mjs find <关键词>                         （简称：node blog.mjs f <关键词>）

结果：按中文标题、英文文件名、标签、分类名称或文件路径快速检索文章并打印磁盘位置。`,
  list: `用法：
  node blog.mjs list [关键词] [--drafts]              （简称：node blog.mjs ls ...）

结果：按分类列出全部文章（或仅草稿）的中文标题、文件名和磁盘路径。`,
  group: `用法：
  node blog.mjs group <文章文件名> <本地分组路径>
  node blog.mjs group <文章文件名> .

结果：把完整文章文件夹（含图片与附件）移动到 content/articles/<本地分组路径>/ 下，自动修正受影响的相对引用，保持文章网址 /articles/<文章文件名>/ 与网页分类完全不变。目标填 . 表示移回根目录。`,
  drafts: `用法：
  node blog.mjs drafts

结果：列出全部标记了 draft: true 的草稿文章及其路径。`,
  publish: `用法：
  node blog.mjs publish <文章文件名>

结果：去掉文章中的 draft: true 标记，使其在下次预览或生成时公开显示。`,
  rename: `用法：
  node blog.mjs rename <原文章文件名> <新文章文件名>

结果：在当前本地分组内同步修改文章文件夹、Markdown 文件名、articleId、网址和所有站内引用。`,
  remove: `用法：
  node blog.mjs remove <文章文件名> [--yes]

结果：先检查站内反向引用，确认后把完整文章文件夹移入项目回收区 .trash。`,
  restore: `用法：
  node blog.mjs restore article

结果：列出回收区中的文章，并把选中文章恢复到原先的本地分组路径。`,
  trash: `用法：
  node blog.mjs trash

结果：列出项目回收区 .trash 中的文章。`,
  update: `用法：
  node blog.mjs update   （简称：node blog.mjs u；兼容旧名：sync）

结果：读取 category-tree.yml 与全部文章文件夹，应用分类结构改动和文章 category 变化并报告明细。server / generate / deploy 均已自动包含此步骤。`,
  undo: `用法：
  node blog.mjs undo

结果：撤销最近一次成功同步造成的分类结构或文章归属修改。`,
  preview: `用法：
  node blog.mjs preview

结果：预览最近一次 generate 生成的静态网站（默认 http://127.0.0.1:4173/）。`,
  check: `用法：
  node blog.mjs check

结果：只读检查脚本语法、公式渲染、MPE 兼容、内容结构与本地资源，不修改项目文件。`,
  clean: `用法：
  node blog.mjs clean

结果：清理 VitePress 构建缓存与内容索引缓存，保留文章、附件与 TikZ SVG 缓存。`
}

function generalHelp() {
  return `博客命令（均在 site 目录下执行，括号内为简称）

高频日常：
  node blog.mjs server (s)                     启动本地预览（含自动同步）
  node blog.mjs deploy (d)                     生成并发布到 GitHub Pages
  node blog.mjs new (n) [分组/]<文件名>         新建文章（加 draft 建立草稿）
  node blog.mjs find (f) <关键词>               按标题/分类/标签/路径找文章
  node blog.mjs list (ls) [关键词] [--drafts]   按分类列出文章与磁盘路径

文章整理：
  node blog.mjs group <文件名> <分组目录|.>     调整本地分组目录（不改网址和分类）
  node blog.mjs rename <原名> <新名>            重命名文章并同步站内引用
  node blog.mjs drafts / publish <文件名>       查看草稿 / 去掉 draft: true 发布
  node blog.mjs remove <文件名> [--yes]         移入回收区 .trash
  node blog.mjs restore article / trash         从回收区恢复 / 查看回收区

分类与构建：
  node blog.mjs update (u / sync)               单独同步分类树与文章归属
  node blog.mjs undo                            撤销最近一次分类修改
  node blog.mjs generate (g) / preview          生成静态站 / 预览生成结果
  node blog.mjs close / check / clean           停本地服务 / 只读检查 / 清缓存

帮助：
  node blog.mjs help [命令]                     （简称：node blog.mjs h [命令]）`
}

function failUsage(command, message) {
  if (message) console.error(`错误：${message}\n`)
  console.error(HELP[command] ?? generalHelp())
  process.exitCode = 1
}

function noArguments(command, values) {
  if (values.length) {
    failUsage(command, `命令 ${command} 不接受其他内容。`)
    return false
  }
  return true
}

function removableArguments(command, values) {
  if (!values[0]) {
    failUsage(command, '缺少文章文件名。')
    return false
  }
  if (values.length > 2 || (values[1] && values[1] !== '--yes')) {
    failUsage(command, '文件名后只能省略内容，或填写可选的 --yes。')
    return false
  }
  return true
}

function runNode(script, args) {
  return run(process.execPath, [script, ...args], false)
}

function runNpm(script, extraEnvironment = {}) {
  const executable = process.platform === 'win32' ? 'npm.cmd' : 'npm'
  return run(executable, ['run', script], process.platform === 'win32', extraEnvironment)
}

function run(executable, args, shell, extraEnvironment = {}) {
  const child = spawn(executable, args, {
    cwd: ROOT,
    stdio: 'inherit',
    shell,
    env: { ...process.env, ...extraEnvironment }
  })
  child.on('error', (error) => {
    console.error(`命令无法启动：${error.message}`)
    process.exitCode = 1
  })
  child.on('exit', (code, signal) => {
    if (signal) process.exitCode = 1
    else process.exitCode = code ?? 1
  })
}

async function startServer() {
  const selection = await selectDevServer()
  if (selection.state === 'running') {
    console.log(`本地网站已经在运行：http://127.0.0.1:${selection.port}/`)
    return
  }
  if (selection.state === 'unavailable') {
    failUsage('server', `${DEFAULT_DEV_PORT} 至 ${LAST_DEV_PORT} 端口均已被其他程序占用。`)
    return
  }
  if (selection.port !== DEFAULT_DEV_PORT) {
    console.log(`${DEFAULT_DEV_PORT} 端口已被其他程序占用，本地网站将使用 http://127.0.0.1:${selection.port}/`)
  }
  runNpm('dev', { BLOG_DEV_PORT: String(selection.port) })
}

async function closeServer() {
  const ports = await closeBlogServers()
  if (!ports.length) {
    console.log('本项目没有正在运行的网站服务。')
    return
  }
  console.log(`本项目的网站服务已停止：${ports.map((port) => `http://127.0.0.1:${port}/`).join('、')}`)
}

async function startPreview() {
  const selection = await selectPreviewServer()
  if (selection.state === 'running') {
    console.log(`静态网站预览已经在运行：http://127.0.0.1:${selection.port}/`)
    return
  }
  if (selection.state === 'unavailable') {
    failUsage('preview', `${DEFAULT_PREVIEW_PORT} 至 ${LAST_PREVIEW_PORT} 端口均已被其他程序占用。`)
    return
  }
  if (selection.port !== DEFAULT_PREVIEW_PORT) {
    console.log(`${DEFAULT_PREVIEW_PORT} 端口已被其他程序占用，静态网站预览将使用 http://127.0.0.1:${selection.port}/`)
  }
  runNpm('preview', { BLOG_PREVIEW_PORT: String(selection.port) })
}

const args = process.argv.slice(2)
const rawCommand = args[0]
const command = ALIASES[rawCommand] ?? rawCommand
const rest = args.slice(1)

if (!command || command === 'help' || command === '--help' || command === '-h') {
  const rawTopic = command === 'help' ? rest[0] : undefined
  const topic = rawTopic ? (ALIASES[rawTopic] ?? rawTopic) : undefined
  if (command === 'help' && rest.length > 1) failUsage('', 'help 后面最多填写一个操作名称。')
  else if (topic && !HELP[topic]) failUsage('', `没有名为 ${rawTopic} 的帮助主题。`)
  else console.log(topic ? HELP[topic] : generalHelp())
} else if (rest.includes('--help') || rest.includes('-h')) {
  if (!HELP[command]) failUsage('', `不认识命令 ${rawCommand}。`)
  else console.log(HELP[command])
} else if (command === 'new') {
  if (rest[0] === 'draft') {
    if (!rest[1]) failUsage('new', '缺少草稿文件名。')
    else if (rest.length !== 2) failUsage('new', '文件名后不能填写其他内容。')
    else runNode(CONTENT_COMMAND, ['draft', 'new', rest[1]])
  } else if (!rest[0]) {
    failUsage('new', '缺少文章文件名。')
  } else if (rest.length !== 1) {
    failUsage('new', '文章文件名后不能填写其他内容。')
  } else {
    runNode(CONTENT_COMMAND, ['article', 'new', rest[0]])
  }
} else if (command === 'find') {
  if (!rest.length) failUsage('find', '请填写要搜索的关键词（标题、文件名、标签、分类或路径）。')
  else runNode(CONTENT_COMMAND, ['find', ...rest])
} else if (command === 'list') {
  runNode(CONTENT_COMMAND, ['find', ...rest])
} else if (command === 'group') {
  if (!rest[0] || !rest[1]) failUsage('group', '需要文章文件名和目标本地分组路径（移回根目录填 .）。')
  else if (rest.length !== 2) failUsage('group', '目标路径后不能填写其他内容。')
  else runNode(CONTENT_COMMAND, ['article', 'group', rest[0], rest[1]])
} else if (command === 'drafts') {
  if (noArguments('drafts', rest)) runNode(CONTENT_COMMAND, ['draft', 'list'])
} else if (command === 'publish') {
  if (!rest[0]) failUsage('publish', '缺少文章文件名。')
  else if (rest.length !== 1) failUsage('publish', '文件名后不能填写其他内容。')
  else runNode(CONTENT_COMMAND, ['draft', 'publish', rest[0]])
} else if (command === 'rename') {
  if (!rest[0] || !rest[1]) failUsage('rename', '需要原文章文件名和新文章文件名。')
  else if (rest.length !== 2) failUsage('rename', '新文章文件名后不能填写其他内容。')
  else runNode(CONTENT_COMMAND, ['article', 'rename', ...rest])
} else if (command === 'remove') {
  if (removableArguments('remove', rest)) runNode(CONTENT_COMMAND, ['article', 'remove', ...rest])
} else if (command === 'restore') {
  if (rest[0] !== 'article') failUsage('restore', '用法：node blog.mjs restore article')
  else if (rest.length !== 1) failUsage('restore', '参数过多。')
  else runNode(CONTENT_COMMAND, ['restore', 'article'])
} else if (command === 'trash') {
  if (noArguments('trash', rest)) runNode(CONTENT_COMMAND, ['trash'])
} else if (command === 'update') {
  if (noArguments('update', rest)) runNode(CATEGORY_COMMAND, ['sync'])
} else if (command === 'undo') {
  if (noArguments('undo', rest)) runNode(CATEGORY_COMMAND, ['undo'])
} else if (command === 'server') {
  if (noArguments('server', rest)) await startServer()
} else if (command === 'close') {
  if (noArguments('close', rest)) await closeServer()
} else if (command === 'generate') {
  if (noArguments('generate', rest)) runNpm('build')
} else if (command === 'deploy') {
  runNode(DEPLOY_COMMAND, rest)
} else if (command === 'preview') {
  if (noArguments('preview', rest)) await startPreview()
} else if (command === 'check') {
  if (noArguments('check', rest)) runNpm('check')
} else if (command === 'clean') {
  if (noArguments('clean', rest)) runNpm('clean')
} else {
  failUsage('', `不认识命令 ${rawCommand}。`)
}
