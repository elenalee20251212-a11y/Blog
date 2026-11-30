import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { parseArgs } from 'node:util'
import { createInterface } from 'node:readline/promises'
import matter from 'gray-matter'
import { notifyBlogDevServer } from './dev-server.mjs'
import {
  ARTICLE_ROOT,
  CATEGORY_ROOT,
  CONTENT_ROOT,
  foldPath,
  getContentStore,
  isPathInsideDirectory,
  posixPath,
  readAllArticles,
  readCategoryDefinitions,
  readSite,
  SITE_ROOT,
  SLUG_ID_RE
} from './site-lib.mjs'
import { transformMarkdownOutsideCode } from './markdown-utils.mjs'
import { rewriteReferencesForMove } from './internal-references.mjs'
import { renameWithRetry, sleepMs, withWriteLock, writeFileAtomic } from './fs-utils.mjs'

const ID_RE = SLUG_ID_RE
const WINDOWS_RESERVED_NAME_RE = /^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i
const CHECK_SCRIPT = path.join(SITE_ROOT, 'scripts', 'check-content.mjs')
const TRASH_ROOT = path.join(SITE_ROOT, '.trash')
const ARTICLE_ROUTES_FILE = path.join(ARTICLE_ROOT, '[__article_page]', 'version.mjs')
const CATEGORY_ROUTES_FILE = path.join(CATEGORY_ROOT, '[__category_path]', 'version.mjs')
const ARTICLE_PATHS_FILE = path.join(ARTICLE_ROOT, '[__article_page]', 'index.paths.mjs')
const CATEGORY_PATHS_FILE = path.join(CATEGORY_ROOT, '[__category_path]', 'index.paths.mjs')
const ARTICLE_TEMPLATE_FILE = path.join(SITE_ROOT, 'scaffolds', 'article.md')
const TRASH_META_FILE = '.trash-meta.json'
let pendingDevNotification = Promise.resolve()

function fail(message) {
  throw new Error(message)
}

function today() {
  return new Date().toISOString().slice(0, 10)
}

function yamlString(value) {
  return JSON.stringify(String(value))
}

function validateId(id, label = '名称') {
  if (!ID_RE.test(id)) fail(`${label}只能使用英文字母、数字和短横线：${id}`)
}

function normalizeGroupPath(rawGroup) {
  const cleaned = String(rawGroup ?? '').trim().replaceAll('\\', '/').replace(/^\/+|\/+$/g, '')
  if (!cleaned || cleaned === '.') return ''
  const parts = cleaned.split('/').filter(Boolean)
  for (const part of parts) {
    if (
      part === '.'
      || part === '..'
      || part.includes('[')
      || part.includes(']')
      || /[<>:"|?*]/.test(part)
      || /[. ]$/.test(part)
      || WINDOWS_RESERVED_NAME_RE.test(part)
    ) {
      fail(`本地分组目录名无效：${rawGroup}`)
    }
  }
  return parts.join('/')
}

function parseArticleTarget(rawTarget) {
  const normalized = String(rawTarget ?? '').trim().replaceAll('\\', '/').replace(/^\/+|\/+$/g, '')
  if (!normalized) fail('缺少文章文件名。')
  const parts = normalized.split('/').filter(Boolean)
  const id = parts.at(-1) ?? ''
  const group = normalizeGroupPath(parts.slice(0, -1).join('/'))
  validateId(id, '文章文件名')
  return { id, group }
}

function equalPathIgnoringCase(left, right) {
  return foldPath(left) === foldPath(right)
}

function conflictingId(items, id, excluded = '') {
  const folded = id.toLocaleLowerCase('en-US')
  return items.find((item) => item !== excluded && item.toLocaleLowerCase('en-US') === folded)
}

function ensureArticleIdAvailable(id, excluded = '') {
  const ids = readAllArticles({ includeDrafts: true, refresh: true }).map((article) => article.id)
  const conflict = conflictingId(ids, id, excluded)
  if (conflict) fail(`文章文件名与现有文章冲突：${id} 与 ${conflict}。项目不允许仅大小写不同的两个名称。`)
}

function collectMarkdown(root) {
  const result = []
  if (!fs.existsSync(root)) return result
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const file = path.join(root, entry.name)
    if (entry.isDirectory()) {
      if (entry.name.includes('[')) continue
      result.push(...collectMarkdown(file))
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      result.push(file)
    }
  }
  return result
}

function replaceSetting(source, key, value) {
  const match = source.match(/^(\uFEFF?)---\r?\n([\s\S]*?)\r?\n---/)
  if (!match) fail(`文件缺少开头设置区，无法修改 ${key}`)
  const bom = match[1]
  const line = `${key}: ${value}`
  const keyPattern = new RegExp(`^${key}:.*$`, 'm')
  const header = keyPattern.test(match[2])
    ? match[2].replace(keyPattern, () => line)
    : `${match[2]}\n${line}`
  return `${bom}---\n${header}\n---${source.slice(match[0].length)}`
}

function removeSetting(source, key) {
  const match = source.match(/^(\uFEFF?)---\r?\n([\s\S]*?)\r?\n---/)
  if (!match) return source
  const bom = match[1]
  const keyPattern = new RegExp(`^${key}:.*(?:\\r?\\n|$)`, 'm')
  const header = match[2].replace(keyPattern, '').replace(/\r?\n$/, '')
  return `${bom}---\n${header}\n---${source.slice(match[0].length)}`
}

class Transaction {
  constructor() {
    this.undo = []
    this.rolledBack = false
  }

  mkdir(directory) {
    const resolved = path.resolve(directory)
    if (fs.existsSync(resolved)) return
    const toCreate = []
    let cursor = resolved
    while (cursor && !fs.existsSync(cursor)) {
      toCreate.push(cursor)
      const parent = path.dirname(cursor)
      if (parent === cursor) break
      cursor = parent
    }
    for (const dir of toCreate.reverse()) {
      this.undo.push(() => {
        if (fs.existsSync(dir) && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir)
      })
      fs.mkdirSync(dir)
    }
  }

  write(file, content) {
    const existed = fs.existsSync(file)
    const before = existed ? fs.readFileSync(file) : null
    // 先登记回滚再原子写文件，确保写入中途失败时也能恢复原文件。
    this.undo.push(() => {
      if (existed) writeFileAtomic(file, before)
      else if (fs.existsSync(file)) fs.unlinkSync(file)
    })
    writeFileAtomic(file, content, 'utf8')
  }

  removeFile(file) {
    if (!fs.existsSync(file)) return
    const before = fs.readFileSync(file)
    this.undo.push(() => {
      writeFileAtomic(file, before)
    })
    fs.unlinkSync(file)
  }

  move(source, target) {
    this.mkdir(path.dirname(target))
    const caseOnly = source !== target && equalPathIgnoringCase(source, target)
    const temporary = caseOnly
      ? path.join(path.dirname(source), `.case-rename-${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2)}`)
      : ''
    this.undo.push(() => {
      if (caseOnly) {
        if (temporary && fs.existsSync(temporary) && !fs.existsSync(source)) {
          renameWithRetry(temporary, source)
          return
        }
        if (!fs.existsSync(target)) return
        const undoTemporary = `${temporary}-undo`
        renameWithRetry(target, undoTemporary)
        renameWithRetry(undoTemporary, source)
        return
      }
      if (fs.existsSync(target) && !fs.existsSync(source)) renameWithRetry(target, source)
    })
    if (caseOnly) renameWithRetry(source, temporary)
    const actualSource = temporary || source
    try {
      renameWithRetry(actualSource, target)
    } catch (error) {
      if (temporary && fs.existsSync(temporary) && !fs.existsSync(source)) {
        renameWithRetry(temporary, source)
      }
      throw error
    }
  }

  rollback() {
    if (this.rolledBack) return
    this.rolledBack = true
    const errors = []
    for (const action of [...this.undo].reverse()) {
      try {
        action()
      } catch (error) {
        errors.push(error instanceof Error ? error.message : String(error))
      }
    }
    this.undo = []
    if (errors.length) {
      throw new Error(`回滚过程中出现错误：${errors.join('；')}`)
    }
  }
}

function runContentCheck(transaction) {
  const result = spawnSync(process.execPath, [CHECK_SCRIPT], {
    cwd: SITE_ROOT,
    encoding: 'utf8',
    stdio: 'pipe'
  })
  if (result.status !== 0) {
    transaction.rollback()
    const details = [result.stdout, result.stderr].filter(Boolean).join('\n').trim()
    fail(`操作没有通过内容检查，已经恢复原文件。\n${details}`)
  }
  getContentStore({ refresh: true, persist: true })
  if (result.stderr.trim()) process.stderr.write(result.stderr)
  process.stdout.write(result.stdout)
  const now = new Date()
  for (const file of [ARTICLE_PATHS_FILE, CATEGORY_PATHS_FILE]) {
    if (fs.existsSync(file)) fs.utimesSync(file, now, now)
  }
  sleepMs(60)
  const dependencyTime = new Date()
  for (const file of [ARTICLE_ROUTES_FILE, CATEGORY_ROUTES_FILE]) {
    if (fs.existsSync(file)) fs.utimesSync(file, dependencyTime, dependencyTime)
  }
  if (process.env.BLOG_BATCH_MODE === '1') return
  pendingDevNotification = new Promise((resolve) => setTimeout(resolve, 350))
    .then(() => notifyBlogDevServer())
    .catch(() => null)
}

function collectFilesInDirectory(root) {
  const files = []
  if (!fs.existsSync(root)) return files
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const full = path.join(root, entry.name)
    if (entry.isDirectory()) files.push(...collectFilesInDirectory(full))
    else if (entry.isFile()) files.push(full)
  }
  return files
}

function buildBundleMoveMaps(oldDirectory, newDirectory, renamedMainFiles = null) {
  const movedTargetMap = new Map()
  const sourceMoves = new Map()
  for (const newFile of collectFilesInDirectory(newDirectory)) {
    let relative = path.relative(newDirectory, newFile)
    if (renamedMainFiles && foldPath(newFile) === foldPath(renamedMainFiles.newFile)) {
      movedTargetMap.set(foldPath(renamedMainFiles.oldFile), renamedMainFiles.newFile)
      sourceMoves.set(foldPath(renamedMainFiles.newFile), renamedMainFiles.oldFile)
      continue
    }
    const oldFile = path.join(oldDirectory, relative)
    movedTargetMap.set(foldPath(oldFile), newFile)
    sourceMoves.set(foldPath(newFile), oldFile)
  }
  return { movedTargetMap, sourceMoves }
}

function applyLinkReplacement(transaction, oldRoute, newRoute, movedTargetMap = new Map(), sourceMoves = new Map()) {
  let changed = 0
  for (const file of collectMarkdown(CONTENT_ROOT)) {
    const before = fs.readFileSync(file, 'utf8')
    let after = oldRoute && newRoute && oldRoute !== newRoute
      ? transformMarkdownOutsideCode(before, (chunk) => chunk.split(oldRoute).join(newRoute))
      : before
    const previousSource = sourceMoves.get(foldPath(file)) ?? file
    after = rewriteReferencesForMove(after, previousSource, file, movedTargetMap, SITE_ROOT)
    if (after !== before) {
      transaction.write(file, after)
      changed += 1
    }
  }
  return changed
}

function articleById(id) {
  const article = getContentStore({ refresh: true }).getArticle(id)
  if (!article) fail(`找不到文章：${id}`)
  return article
}

function categoryByPath(categoryPath) {
  const taxonomy = readCategoryDefinitions({ refresh: true })
  const category = taxonomy.byPath.get(categoryPath)
  if (!category) fail(`找不到分类：${categoryPath}`)
  return { category, taxonomy }
}

function defaultCategoryPath() {
  const categoryPath = String(readSite().content?.defaultCategory ?? '')
  if (!categoryPath) fail('site.yml 缺少 content.defaultCategory。')
  const { category } = categoryByPath(categoryPath)
  if (category.depth !== 3) fail('site.yml 中的 content.defaultCategory 必须指向第三级分类。')
  return categoryPath
}

function articleTemplate({ title, id, category, tags, date, draft = false }) {
  const tagBlock = tags.length ? `tags:\n${tags.map((tag) => `  - ${yamlString(tag)}`).join('\n')}\n` : ''
  let content = fs.readFileSync(ARTICLE_TEMPLATE_FILE, 'utf8')
    .replaceAll('{{title}}', () => yamlString(title))
    .replaceAll('{{date}}', () => date)
    .replaceAll('{{tags}}', () => tagBlock)
    .replaceAll('{{articleId}}', () => id)
    .replaceAll('{{category}}', () => category)
  if (draft) content = replaceSetting(content, 'draft', 'true')
  return content
}

function ensureGroupingDirectorySafe(group) {
  if (!group) return ARTICLE_ROOT
  let cursor = ARTICLE_ROOT
  for (const segment of group.split('/')) {
    cursor = path.join(cursor, segment)
    const bundleFile = path.join(cursor, `${segment}.md`)
    if (fs.existsSync(bundleFile)) {
      fail(`分组路径经过现有文章文件夹 ${segment}，不能在文章文件夹内部新建文章。`)
    }
  }
  if (!isPathInsideDirectory(ARTICLE_ROOT, cursor)) fail(`分组路径越出文章根目录：${group}`)
  return cursor
}

function createArticle({ title, id, group = '', category, tags = [], date = today(), draft = false }) {
  validateId(id, '文章文件名')
  ensureArticleIdAvailable(id)
  const { category: target } = categoryByPath(category)
  if (target.depth !== 3) fail('文章只能放入第三级分类。')
  const parentDirectory = ensureGroupingDirectorySafe(group)
  const directory = path.join(parentDirectory, id)
  const file = path.join(directory, `${id}.md`)
  if (fs.existsSync(directory)) fail(`目标目录已经存在：${posixPath(path.relative(SITE_ROOT, directory))}`)
  const transaction = new Transaction()
  try {
    transaction.mkdir(directory)
    transaction.write(file, articleTemplate({ title, id, category, tags, date, draft }))
    runContentCheck(transaction)
  } catch (error) {
    transaction.rollback()
    throw error
  }
  console.log(`\n${draft ? '草稿' : '文章'}已建立：${posixPath(path.relative(SITE_ROOT, file))}`)
  if (draft) {
    console.log('已标记 draft: true，不会出现在公开网页或搜索中；删掉该行或执行 publish 即可发布。')
  } else {
    console.log(`本地网址：http://127.0.0.1:5173/articles/${id}/`)
  }
}

function printDrafts() {
  const drafts = getContentStore({ refresh: true }).draftArticles
  if (!drafts.length) {
    console.log('没有草稿。')
    return
  }
  for (const draft of drafts) {
    console.log(`${String(draft.frontmatter.title ?? draft.id)}  [${draft.id}]  (${draft.frontmatter.category})  ${draft.relativeFile}`)
  }
}

function publishDraft({ id, category }) {
  const existing = getContentStore({ refresh: true }).getArticle(id)
  if (!existing) fail(`找不到草稿：${id}`)
  if (!existing.draft) fail(`文章 ${id} 已经是公开状态（未标记 draft: true）。`)
  let source = removeSetting(fs.readFileSync(existing.file, 'utf8'), 'draft')
  if (category) {
    const { category: targetCategory } = categoryByPath(category)
    if (targetCategory.depth !== 3) fail('文章只能归入第三级分类。')
    source = replaceSetting(source, 'category', category)
  }
  const transaction = new Transaction()
  try {
    transaction.write(existing.file, source)
    runContentCheck(transaction)
  } catch (error) {
    transaction.rollback()
    throw error
  }
  console.log(`\n草稿已发布：${existing.relativeFile}`)
  console.log(`本地网址：http://127.0.0.1:5173/articles/${id}/`)
}

function renameArticle({ id, newId }) {
  const article = articleById(id)
  validateId(newId, '新文章文件名')
  if (id === newId) fail('新文章文件名与原名相同。')
  ensureArticleIdAvailable(newId, id)
  const oldDirectory = path.dirname(article.file)
  const parentDirectory = path.dirname(oldDirectory)
  const newDirectory = path.join(parentDirectory, newId)
  if (fs.existsSync(newDirectory) && !equalPathIgnoringCase(oldDirectory, newDirectory)) {
    fail(`目标目录已经存在：${posixPath(path.relative(SITE_ROOT, newDirectory))}`)
  }
  const transaction = new Transaction()
  try {
    transaction.move(oldDirectory, newDirectory)
    const movedOldFile = path.join(newDirectory, `${id}.md`)
    const newFile = path.join(newDirectory, `${newId}.md`)
    transaction.move(movedOldFile, newFile)
    transaction.write(newFile, replaceSetting(fs.readFileSync(newFile, 'utf8'), 'articleId', newId))
    const { movedTargetMap, sourceMoves } = buildBundleMoveMaps(oldDirectory, newDirectory, { oldFile: article.file, newFile })
    const links = applyLinkReplacement(
      transaction,
      `/articles/${id}/`,
      `/articles/${newId}/`,
      movedTargetMap,
      sourceMoves
    )
    runContentCheck(transaction)
    console.log(`\n文章已重命名：${id} → ${newId}`)
    console.log(`位置：${posixPath(path.relative(SITE_ROOT, newFile))}`)
    console.log(`已更新 ${links} 个包含相关引用的 Markdown 文件。`)
  } catch (error) {
    transaction.rollback()
    throw error
  }
}

function groupArticle({ id, group }) {
  const article = articleById(id)
  const normalizedGroup = normalizeGroupPath(group)
  const oldDirectory = path.dirname(article.file)
  const targetParent = ensureGroupingDirectorySafe(normalizedGroup)
  const newDirectory = path.join(targetParent, id)
  if (equalPathIgnoringCase(oldDirectory, newDirectory)) {
    console.log(`文章 ${id} 已经在目标位置：${article.relativeFile}`)
    return
  }
  if (fs.existsSync(newDirectory)) {
    fail(`目标目录已经存在：${posixPath(path.relative(SITE_ROOT, newDirectory))}`)
  }
  const newFile = path.join(newDirectory, `${id}.md`)
  const transaction = new Transaction()
  try {
    transaction.move(oldDirectory, newDirectory)
    const { movedTargetMap, sourceMoves } = buildBundleMoveMaps(oldDirectory, newDirectory)
    const links = applyLinkReplacement(
      transaction,
      '',
      '',
      movedTargetMap,
      sourceMoves
    )
    runContentCheck(transaction)
    console.log(`\n文章已整理到本地分组：${posixPath(path.relative(SITE_ROOT, newFile))}`)
    console.log(`网页网址保持不变：/articles/${id}/`)
    console.log(`已自动更新 ${links} 个 Markdown 文件中的相对引用。`)
  } catch (error) {
    transaction.rollback()
    throw error
  }
}

function removeArticle({ id, confirmed }) {
  const store = getContentStore({ refresh: true })
  const article = articleById(id)
  const links = store.findBacklinks(article.file, article.route, path.dirname(article.file))
  if (links.length) console.log(`移除后，以下文件中的引用会指向不存在的页面：\n${links.map((file) => `- ${file}`).join('\n')}`)
  if (!confirmed) fail(`移除文章需要确认。再次运行 node blog.mjs remove ${id} --yes 可以确认该操作。`)
  const stamp = new Date().toISOString().replace(/[:.]/g, '-')
  const trash = path.join(TRASH_ROOT, 'articles', `${id}-${stamp}`)
  const transaction = new Transaction()
  try {
    transaction.move(path.dirname(article.file), trash)
    transaction.write(
      path.join(trash, TRASH_META_FILE),
      JSON.stringify({ id, group: article.group, removedAt: new Date().toISOString() }, null, 2)
    )
    runContentCheck(transaction)
  } catch (error) {
    transaction.rollback()
    throw error
  }
  console.log(`\n文章已移入可恢复目录：${posixPath(path.relative(SITE_ROOT, trash))}`)
}

function trashEntries(type) {
  const root = path.join(TRASH_ROOT, type)
  if (!fs.existsSync(root)) return []
  return fs.readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()
}

function printTrash() {
  const articles = trashEntries('articles')
  console.log('可恢复的文章：')
  if (articles.length) articles.forEach((entry) => console.log(`- ${entry}`))
  else console.log('- 无')
}

function restoreArticle(entry) {
  const trimmedEntry = String(entry ?? '').trim()
  if (!trimmedEntry || trimmedEntry === '.' || trimmedEntry === '..' || /[\\/]/.test(trimmedEntry)) {
    fail(`回收区条目名无效：${entry}`)
  }
  const trashArticlesRoot = path.join(TRASH_ROOT, 'articles')
  const source = path.resolve(trashArticlesRoot, trimmedEntry)
  if (!isPathInsideDirectory(trashArticlesRoot, source) || foldPath(source) === foldPath(trashArticlesRoot)) {
    fail(`回收区条目路径越出允许范围：${entry}`)
  }
  if (!fs.existsSync(source)) fail(`找不到可恢复文章：${entry}`)
  const metaFile = path.join(source, TRASH_META_FILE)
  let group = ''
  let id = ''
  if (fs.existsSync(metaFile)) {
    const meta = JSON.parse(fs.readFileSync(metaFile, 'utf8'))
    id = String(meta.id ?? '')
    group = normalizeGroupPath(meta.group ?? '')
  }
  if (!id) {
    const markdown = fs.readdirSync(source).filter((name) => name.endsWith('.md'))
    if (markdown.length !== 1) fail('可恢复文章目录中的 Markdown 文件数量不正确。')
    id = path.basename(markdown[0], '.md')
  }
  ensureArticleIdAvailable(id)
  const targetParent = ensureGroupingDirectorySafe(group)
  const target = path.join(targetParent, id)
  if (fs.existsSync(target)) fail(`文章目录已经存在，不能覆盖：${posixPath(path.relative(SITE_ROOT, target))}`)
  const transaction = new Transaction()
  try {
    transaction.move(source, target)
    const movedMeta = path.join(target, TRASH_META_FILE)
    if (fs.existsSync(movedMeta)) transaction.removeFile(movedMeta)
    runContentCheck(transaction)
  } catch (error) {
    transaction.rollback()
    throw error
  }
  console.log(`\n文章已恢复：${posixPath(path.relative(SITE_ROOT, path.join(target, `${id}.md`)))}`)
  console.log(`本地网址：http://127.0.0.1:5173/articles/${id}/`)
}

function findAndPrintArticles({ keyword = '', draftsOnly = false } = {}) {
  const store = getContentStore({ refresh: true })
  let matches = store.searchArticles(keyword)
  if (draftsOnly) matches = matches.filter((item) => item.draft)
  if (!matches.length) {
    console.log(keyword ? `没有找到匹配「${keyword}」的文章。` : '目前没有文章。')
    return
  }
  const heading = keyword
    ? `匹配「${keyword}」的文章（共 ${matches.length} 篇）：`
    : `${draftsOnly ? '草稿' : '全部'}文章（共 ${matches.length} 篇）：`
  console.log(heading)
  let currentCategory = ''
  for (const item of matches) {
    const label = item.categoryTitle || item.categoryPath || '未分类'
    if (label !== currentCategory) {
      currentCategory = label
      console.log(`\n[${label}]`)
    }
    const badge = item.draft ? ' [草稿]' : ''
    console.log(`  - ${item.title}${badge}  (${item.id})`)
    console.log(`    ${item.relativeFile}`)
  }
}

async function promptValue(rl, current, label, defaultValue = '', optional = false) {
  if (current !== undefined && current !== '') return current
  if (!process.stdin.isTTY) {
    if (optional) return defaultValue
    fail(`缺少参数：${label}`)
  }
  const suffix = defaultValue ? `（默认 ${defaultValue}）` : ''
  const answer = (await rl.question(`${label}${suffix}：`)).trim()
  return answer || defaultValue
}

async function selectTrashEntry(rl, type, current) {
  if (current) return current
  const list = trashEntries(type)
  if (!list.length) fail('没有可恢复的内容。')
  if (!process.stdin.isTTY) fail('缺少 --entry 参数。')
  console.log('')
  list.forEach((item, index) => console.log(`${index + 1}. ${item}`))
  const raw = await rl.question('\n输入要恢复的编号：')
  const index = Number(raw) - 1
  if (!Number.isInteger(index) || !list[index]) fail('编号无效。')
  return list[index]
}

async function confirmAction(rl, alreadyConfirmed, message) {
  if (alreadyConfirmed) return true
  if (!process.stdin.isTTY) return false
  const answer = (await rl.question(`${message}（输入 yes 确认）：`)).trim().toLowerCase()
  return answer === 'yes'
}

function help() {
  console.log('这是博客命令的内部实现文件。公开命令及其说明可通过 node blog.mjs help 查看。')
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      title: { type: 'string' },
      id: { type: 'string' },
      category: { type: 'string' },
      'new-id': { type: 'string' },
      tags: { type: 'string' },
      date: { type: 'string' },
      entry: { type: 'string' },
      draft: { type: 'boolean', default: false },
      drafts: { type: 'boolean', default: false },
      yes: { type: 'boolean', default: false }
    }
  })
  const [group = 'help', action, first, second] = positionals
  const rl = createInterface({ input: process.stdin, output: process.stdout })
  try {
    if (group === 'help' || group === '--help') return help()
    if (group === 'draft' && action === 'list') return printDrafts()
    if (group === 'trash') return printTrash()
    if (group === 'find') {
      const keyword = positionals.slice(1).join(' ').trim()
      return findAndPrintArticles({ keyword, draftsOnly: values.drafts })
    }
    if (group === 'restore' && action === 'article') {
      const entry = await selectTrashEntry(rl, 'articles', values.entry)
      return withWriteLock(() => restoreArticle(entry))
    }
    if (group === 'article' && action === 'new') {
      const target = first || values.id
      if (!target) fail('缺少文章文件名。用法：node blog.mjs new [本地分组/]<文章文件名>')
      const { id, group: folderGroup } = parseArticleTarget(target)
      const title = second || values.title || id
      const category = values.category || defaultCategoryPath()
      const tagsText = String(values.tags ?? '')
      return withWriteLock(() => createArticle({
        title,
        id,
        group: folderGroup,
        category,
        tags: tagsText ? tagsText.split(',').map((tag) => tag.trim()).filter(Boolean) : [],
        date: values.date || today(),
        draft: values.draft
      }))
    }
    if (group === 'draft' && action === 'new') {
      const target = first || values.id
      if (!target) fail('缺少草稿文件名。用法：node blog.mjs new draft [本地分组/]<文件名>')
      const { id, group: folderGroup } = parseArticleTarget(target)
      const title = second || values.title || id
      const category = values.category || defaultCategoryPath()
      const tagsText = String(values.tags ?? '')
      return withWriteLock(() => createArticle({
        title,
        id,
        group: folderGroup,
        category,
        tags: tagsText ? tagsText.split(',').map((tag) => tag.trim()).filter(Boolean) : [],
        date: values.date || today(),
        draft: true
      }))
    }
    if (group === 'draft' && action === 'publish') {
      const id = await promptValue(rl, first || values.id, '草稿文章文件名')
      return withWriteLock(() => publishDraft({ id, category: values.category || '' }))
    }
    if (group === 'article' && action === 'rename') {
      const id = await promptValue(rl, first || values.id, '当前文章文件名')
      const newId = await promptValue(rl, second || values['new-id'], '新的文章文件名')
      return withWriteLock(() => renameArticle({ id, newId }))
    }
    if (group === 'article' && action === 'group') {
      const id = await promptValue(rl, first || values.id, '文章文件名')
      const folderGroup = await promptValue(rl, second, '目标本地分组路径（填 . 表示放回根目录）')
      return withWriteLock(() => groupArticle({ id, group: folderGroup }))
    }
    if (group === 'article' && action === 'remove') {
      const id = await promptValue(rl, first || values.id, '文章文件名')
      const confirmed = await confirmAction(rl, values.yes, `确认移除文章 ${id}？`)
      return withWriteLock(() => removeArticle({ id, confirmed }))
    }
    help()
    fail(`不认识的命令：${positionals.join(' ')}`)
  } finally {
    rl.close()
  }
}

main()
  .then(() => pendingDevNotification)
  .catch((error) => {
    console.error(`\n操作失败：${error.message}`)
    process.exitCode = 1
  })
