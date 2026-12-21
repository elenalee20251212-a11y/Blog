/**
 * @fileoverview Markdown frontmatter 无损改写、站内双括号引用解析以及文件移动/分类改名时的链接批量重写。
 *
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 *
 * 本模块位于依赖图第 2 层（仅依赖第 1 层 `fs-safe.mjs`、`markdown-scan.mjs` 与 `yaml`，不跨层调用同层或上层模块），
 * 作为固定边界的黑盒模块向上层提供以下 7 个对外接口：
 * 1. `updateFrontmatterField`：无损更新单个 YAML frontmatter 字段（保留原字段顺序、注释、引号风格与原文件 CRLF/LF 换行符）；
 * 2. `removeFrontmatterField`：无损删除单个 YAML frontmatter 字段（删光最后一项时生成空属性块而非 `{}`，保留 CRLF/LF 换行符）；
 * 3. `parseWikilinkRaw`：解析 `[[target#heading^block|alias]]` 为结构化字段（支持标题本身含 `#`，如 `[[Note#C# 基础]]`）；
 * 4. `resolveWikilinkPath`：将双括号引用目标解析为磁盘绝对路径（空目标 `[[#标题]]` / `[[^段落]]` 直接指向当前源文件自身，不拼 `.md`）；
 * 5. `findWikilinks`：在非代码、非数学公式区域内扫描全部双括号引用与嵌入（正确跳过反斜杠转义 `\![[...]]` 与 `\[[...]]`）；
 * 6. `rewriteLinksForMove`：文件移动/改名或分类网址多步变更时，在非代码、非数学区域内同步改写双括号引用、
 *    普通 Markdown 相对链接（含嵌套图片、带方括号/圆括号/尖括号/特殊字符路径）以及站内绝对路由（含 `/Blog/` 等部署前缀、
 *    无尾斜杠、编码大小写差异与多步替换串联）；内部自动归一化 `movedFiles` 键，不要求调用方了解内部路径折叠格式；
 * 7. `rebaseRelativeLinks`：临时兼容导出（供尚未进入阶段 5 的 `compiler.mjs` 调用，支持嵌套图片且跳过 `?query`，阶段 5 移除）。
 *
 * 隐藏在模块内部的实现细节（调用方不得直接依赖）：
 * - YAML frontmatter 边界正则、BOM 保留、空文档清理与原换行符恢复逻辑；
 * - 反斜杠转义 `\![[` / `\[[` 的跳过步长、双括号同行闭合扫描与相对路径特殊字符编码格式化；
 * - `movedFiles` 入口键归一化、`routeReplacements` 解码边界匹配、按序串联求最终地址及部署前缀剥离/回拼逻辑。
 */
import path from 'node:path'
import YAML from 'yaml'
import { detectEol, normalizeEol } from './fs-safe.mjs'
import {
  isBackslashEscaped,
  replaceMarkdownLinks,
  transformOutsideCodeAndMath
} from './markdown-scan.mjs'

// ============================================================================
// 1. 模块内部常量与路径/编码辅助
// 保障功能：不依赖同层 model.mjs 完成正斜杠归一化、大小写折叠路径键、安全解码与 CommonMark 标点反转义。
// 最后修改：第 107 轮对话（2026-12-18 03:06）
// ============================================================================

const FRONTMATTER_RE = /^(\uFEFF?)---(\r?\n)([\s\S]*?)\r?\n(---(?:\r?\n|$))/
const EMPTY_FRONTMATTER_RE = /^(\uFEFF?)---(\r?\n)(---(?:\r?\n|$))/
const EXTERNAL_SCHEME_RE = /^[a-z][a-z0-9+.-]*:/i
const COMMONMARK_PUNCT_ESCAPE_RE = /\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g

/**
 * 内部辅助：统一将路径分隔符转为正斜杠（跨 Windows/Linux 一致）。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function toPosixPath(value) {
  return String(value ?? '').replace(/\\/g, '/')
}

/**
 * 内部辅助：将路径解析为绝对路径并统一折叠为小写键（隐藏在模块内部，供移动映射查找复用）。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function foldAbsPath(value) {
  return path.resolve(value).toLocaleLowerCase('en-US')
}

/**
 * 内部辅助：安全 URL 解码，畸形百分号序列原样返回不抛错。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function safeDecodeUri(value) {
  try {
    return decodeURI(value)
  } catch {
    return value
  }
}

/**
 * 内部辅助：安全解码单个路径，同时按 CommonMark 反转义 ASCII 标点转义。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function decodeLocalTargetPath(rawPath) {
  const unescaped = rawPath.replace(COMMONMARK_PUNCT_ESCAPE_RE, '$1')
  try {
    return decodeURIComponent(unescaped)
  } catch {
    return unescaped
  }
}

/**
 * 内部辅助：判断路径字符串中圆括号是否严格成对平衡。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function hasBalancedParens(text) {
  let depth = 0
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '(') depth += 1
    else if (text[i] === ')') {
      depth -= 1
      if (depth < 0) return false
    }
  }
  return depth === 0
}

// ============================================================================
// 2. YAML Frontmatter 无损修改（严格保留原文件 CRLF/LF 换行符与注释）
// 保障功能：修改或删除单个文章属性时不破坏作者原有字段顺序、引号风格、注释与 Windows/Linux 换行符，
// 删光最后一个字段时输出干净空属性块而非 `{}`，且原 YAML 存在语法错误时立即报错拒绝写坏文件。
// 最后修改：第 107 轮对话（2026-12-18 03:06）
// ============================================================================

/**
 * 内部辅助：定位并解析 Markdown 开头 frontmatter，支持普通与空属性块，保留原始换行符。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function matchFrontmatter(markdown) {
  const source = String(markdown ?? '')
  const eol = detectEol(source)
  const full = source.match(FRONTMATTER_RE)
  if (full) {
    return { bom: full[1], yamlText: full[3], closing: full[4], bodyStart: full[0].length, eol }
  }
  const empty = source.match(EMPTY_FRONTMATTER_RE)
  if (empty) {
    return { bom: empty[1], yamlText: '', closing: empty[3], bodyStart: empty[0].length, eol }
  }
  return null
}

/**
 * 无损修改单个 frontmatter 字段，保留原有字段顺序、引号风格、注释与 CRLF/LF 换行符。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 *
 * @param {string} markdown 原始 Markdown 全文。
 * @param {string} key 要设置的 frontmatter 字段名。
 * @param {unknown} value 要写入的新值。
 * @returns {string} 修改后的 Markdown 全文。
 * @throws {Error} 缺少 frontmatter 区块或原有 YAML 存在语法错误时抛错。
 */
export function updateFrontmatterField(markdown, key, value) {
  const source = String(markdown ?? '')
  const matched = matchFrontmatter(source)
  if (!matched) throw new Error(`文件缺少开头的 frontmatter 设置区，无法更新字段 ${key}。`)

  const doc = YAML.parseDocument(matched.yamlText)
  if (doc.errors?.length) {
    throw new Error(`frontmatter YAML 存在语法错误，拒绝写回字段 ${key}：${doc.errors[0].message}`)
  }
  doc.set(key, value)
  const serialized = normalizeEol(String(doc).replace(/\r?\n$/, ''), matched.eol)
  const body = source.slice(matched.bodyStart)
  return `${matched.bom}---${matched.eol}${serialized}${matched.eol}${matched.closing}${body}`
}

/**
 * 无损删除单个 frontmatter 字段，保留原有注释与 CRLF/LF 换行符；若删除的是最后一个字段，写回干净的空属性块。
 * 若文件无 frontmatter 或原本不含该字段，原样返回不产生任何字节改动。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 *
 * @param {string} markdown 原始 Markdown 全文。
 * @param {string} key 要删除的 frontmatter 字段名。
 * @returns {string} 修改后的 Markdown 全文。
 * @throws {Error} 原有 YAML 存在语法错误时抛错。
 */
export function removeFrontmatterField(markdown, key) {
  const source = String(markdown ?? '')
  const matched = matchFrontmatter(source)
  if (!matched) return source

  const doc = YAML.parseDocument(matched.yamlText)
  if (doc.errors?.length) {
    throw new Error(`frontmatter YAML 存在语法错误，拒绝删除字段 ${key}：${doc.errors[0].message}`)
  }
  if (!doc.has(key)) return source
  doc.delete(key)

  const body = source.slice(matched.bodyStart)
  // Why: yaml 库在映射清空后 `String(doc)` 会输出 "{}\n"，需检测空映射并还原为空 frontmatter，避免写入脏 `{}`。
  const isEmptyMap = doc.contents && Array.isArray(doc.contents.items) && doc.contents.items.length === 0
  if (isEmptyMap) {
    return `${matched.bom}---${matched.eol}${matched.closing}${body}`
  }
  const serialized = normalizeEol(String(doc).replace(/\r?\n$/, ''), matched.eol)
  if (!serialized.trim() || serialized.trim() === '{}') {
    return `${matched.bom}---${matched.eol}${matched.closing}${body}`
  }
  return `${matched.bom}---${matched.eol}${serialized}${matched.eol}${matched.closing}${body}`
}

// ============================================================================
// 3. 站内双括号引用解析与扫描（修复 \![[...]] 转义、[[#标题]] 空目标与标题含 #）
// 保障功能：准确切分目标/标题锚点/段落编号/别名（支持标题内带 #）；空目标直接解析为当前源文件；
// 跳过代码块与数学公式，正确拦截奇数反斜杠转义的 \![[...]] 与 \[[...]]。
// 最后修改：第 107 轮对话（2026-12-18 03:06）
// ============================================================================

/**
 * 解析 `[[...]]` 内部文本为目标路径、标题锚点、段落编号与显示别名。
 * 使用首个 `#` 切分目标与标题锚点，确保标题本身包含 `#`（如 `[[Note#C# 基础]]`）不会切错目标文件名。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 *
 * @param {string} content `[[` 与 `]]` 之间的原始内容。
 * @returns {{ target: string, display: string, hash: string, blockRef: string, hasAlias: boolean }}
 */
export function parseWikilinkRaw(content) {
  const splits = String(content).split('|')
  const rawTarget = splits[0].trim()
  const display = splits.length > 1 ? splits.slice(1).join('|').trim() : rawTarget
  const hashIndex = rawTarget.indexOf('#')
  const blockIndex = rawTarget.lastIndexOf('^')

  let target = rawTarget
  let hash = ''
  let blockRef = ''
  if (hashIndex >= 0 && blockIndex > hashIndex) {
    hash = rawTarget.slice(hashIndex, blockIndex)
    blockRef = rawTarget.slice(blockIndex)
    target = rawTarget.slice(0, hashIndex)
  } else if (hashIndex >= 0) {
    hash = rawTarget.slice(hashIndex)
    target = rawTarget.slice(0, hashIndex)
  } else if (blockIndex >= 0) {
    blockRef = rawTarget.slice(blockIndex)
    target = rawTarget.slice(0, blockIndex)
  }
  return { target, display, hash, blockRef, hasAlias: splits.length > 1 }
}

/**
 * 将双括号引用的目标路径解析为磁盘绝对路径。
 * - 当 `target` 为空（如同文章内跳转 `[[#标题]]` 或 `[[^段落编号]]`）时，直接返回当前 `sourceFile` 的绝对路径；
 * - 无扩展名或仅含纯数字后缀（如 `ch1.2`）时默认补 `.md`；已有非数字扩展名（如 `.png`、`.pdf`）保持原扩展名。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 *
 * @param {string} target `parseWikilinkRaw` 拆出的目标路径（可为空字符串）。
 * @param {string} sourceFile 当前所在源文件路径。
 * @param {string} siteRoot 站点根目录。
 * @returns {string} 目标文件绝对路径。
 */
export function resolveWikilinkPath(target, sourceFile, siteRoot) {
  const trimmed = String(target ?? '').trim()
  if (!trimmed) {
    return path.resolve(sourceFile)
  }
  const parsed = path.parse(trimmed)
  let ext = parsed.ext
  let base = parsed.name
  // Why: 章节号如 `ch1.2` 的 `.2` 不是文件扩展名，保留为文件名主体再补 `.md`。
  if (/^\.\d+$/.test(ext)) {
    base += ext
    ext = ''
  }
  const withExt = path.join(parsed.dir, base + (ext || '.md'))
  if (trimmed.startsWith('/')) {
    return path.resolve(siteRoot, '.' + withExt)
  }
  return path.resolve(path.dirname(sourceFile), withExt)
}

/**
 * 内部辅助：从双括号内容起始处查找未转义的 `]]`（禁止跨行匹配）。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function findWikilinkCloseIndex(chunk, start) {
  for (let idx = start; idx < chunk.length; idx += 1) {
    if (chunk[idx] === '\n' || chunk[idx] === '\r') return -1
    if (chunk[idx] === '\\') {
      idx += 1
      continue
    }
    if (chunk.startsWith(']]', idx)) return idx
  }
  return -1
}

/**
 * 在非代码、非数学公式区域内扫描全部双括号引用 `[[...]]` 与嵌入 `![[...]]`。
 * 正确拦截反斜杠转义的 `\![[...]]` 与 `\[[...]]`（跳越整个转义前缀，避免后方 `[[` 被二次命中）。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 *
 * @param {string} markdown Markdown 源文本。
 * @returns {Array<{
 *   target: string,
 *   display: string,
 *   hash: string,
 *   blockRef: string,
 *   hasAlias: boolean,
 *   content: string,
 *   embedded: boolean,
 *   start: number,
 *   end: number
 * }>}
 */
export function findWikilinks(markdown) {
  const results = []
  transformOutsideCodeAndMath(markdown, (chunk, baseOffset) => {
    let cursor = 0
    while (cursor < chunk.length) {
      if (chunk.startsWith('![[', cursor)) {
        if (isBackslashEscaped(chunk, cursor)) {
          // Why: 跳过整个 `\![[`（3 字符），防止下一轮循环落到 `[` 时把 `\![[A]]` 错当成普通 `[[A]]`。
          cursor += 3
          continue
        }
        const close = findWikilinkCloseIndex(chunk, cursor + 3)
        if (close >= 0) {
          const content = chunk.slice(cursor + 3, close)
          if (content) {
            results.push({
              ...parseWikilinkRaw(content),
              content,
              embedded: true,
              start: baseOffset + cursor,
              end: baseOffset + close + 2
            })
          }
          cursor = close + 2
          continue
        }
      } else if (chunk.startsWith('[[', cursor)) {
        if (isBackslashEscaped(chunk, cursor)) {
          cursor += 2
          continue
        }
        const close = findWikilinkCloseIndex(chunk, cursor + 2)
        if (close >= 0) {
          const content = chunk.slice(cursor + 2, close)
          if (content) {
            results.push({
              ...parseWikilinkRaw(content),
              content,
              embedded: false,
              start: baseOffset + cursor,
              end: baseOffset + close + 2
            })
          }
          cursor = close + 2
          continue
        }
      }
      cursor += 1
    }
    return chunk
  })
  return results
}

// ============================================================================
// 4. 文件移动、改名与分类变更时的全类型站内链接批量重写
// 保障功能：
// - 自动归一化外部传入的 `movedFiles` 键，不向调用方泄漏内部大小写折叠格式；
// - 改写 [[wikilink]] / ![[embed]] 时保留 [[#标题]] 与 \![[...]] 不受破坏；
// - 改写普通 Markdown 相对链接（支持 ![环 $A[X]$]、嵌套图、%23/%3F 特殊字符与不平衡括号）；
// - 对多步 routeReplacements 按顺序串联求最终地址，兼容根路径 `/`、`/Blog/` 前缀、无尾斜杠、编码大小写差异与边界隔离。
// 最后修改：第 107 轮对话（2026-12-18 03:06）
// ============================================================================

/**
 * 内部辅助：将外部传入的 `movedFiles` 映射统一归一化为模块内部折叠键 Map，
 * 使调用方直接传入普通绝对路径即可生效，无需了解本模块的内部键格式。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function normalizeMovedFilesMap(movedFiles) {
  const normalized = new Map()
  if (!movedFiles) return normalized
  for (const [oldPath, newPath] of movedFiles.entries()) {
    normalized.set(foldAbsPath(oldPath), path.resolve(newPath))
  }
  return normalized
}

/**
 * 内部辅助：将单条站内网址（可能带 `/Blog/` 部署前缀、查询串或锚点）按多步 `routeReplacements` 顺序串联替换为最终网址。
 * 严格按路径段边界匹配（不把 `/categories/math/s10/` 误判为 `/categories/math/s1/`），
 * 同时兼容无尾斜杠（`/articles/Old` / `/articles/Old#sec`）与百分号编码大小写差异（`%e4%b8%ad` vs `%E4%B8%AD`）。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function applySequentialRouteReplacements(rawTarget, routeReplacements, normalizedBase) {
  if (!routeReplacements.length) return rawTarget

  const splitIdx = rawTarget.search(/[?#]/)
  const rawPath = splitIdx >= 0 ? rawTarget.slice(0, splitIdx) : rawTarget
  const suffix = splitIdx >= 0 ? rawTarget.slice(splitIdx) : ''

  let prefix = ''
  let currentPath = rawPath
  if (normalizedBase && (currentPath === normalizedBase || currentPath.startsWith(`${normalizedBase}/`))) {
    prefix = normalizedBase
    currentPath = currentPath.slice(normalizedBase.length) || '/'
  }

  let changed = false
  for (const { from, to } of routeReplacements) {
    if (!from || from === to) continue
    const decodedCurrent = safeDecodeUri(currentPath)
    const decodedFromNoSlash = safeDecodeUri(from).replace(/\/+$/, '')
    const canonicalTo = to.endsWith('/') ? to : `${to}/`
    if (!decodedFromNoSlash) continue

    if (decodedCurrent === decodedFromNoSlash || decodedCurrent === `${decodedFromNoSlash}/`) {
      currentPath = canonicalTo
      changed = true
    } else if (decodedCurrent.startsWith(`${decodedFromNoSlash}/`)) {
      const restDecoded = decodedCurrent.slice(decodedFromNoSlash.length + 1)
      const encodedRest = restDecoded.split('/').map((seg) => encodeURIComponent(seg)).join('/')
      currentPath = `${canonicalTo}${encodedRest}`
      changed = true
    }
  }
  return changed ? `${prefix}${currentPath}${suffix}` : rawTarget
}

/**
 * 内部辅助：对相对文件路径部分安全编码会破坏 Markdown 解析的特殊字符（`#`、`?`），并按需加尖括号或 `%20`。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function formatRelativeDestination(pathPart, suffix, { hadAngle = false, hadEncodedSpaces = false } = {}) {
  const safePath = pathPart.replace(/#/g, '%23').replace(/\?/g, '%3F')
  const full = `${safePath}${suffix}`
  if (hadAngle || !hasBalancedParens(full)) {
    return `<${full}>`
  }
  if (/\s/.test(full)) {
    return hadEncodedSpaces ? full.replace(/ /g, '%20') : `<${full}>`
  }
  return full
}

/**
 * 内部辅助：格式化站内绝对路由链接目标（保留原有尖括号风格或处理空白/不平衡括号）。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function formatAbsoluteDestination(target, { hadAngle = false } = {}) {
  if (hadAngle || /\s/.test(target) || !hasBalancedParens(target)) {
    return `<${target}>`
  }
  return target
}

/**
 * 内部辅助：计算普通 Markdown 相对链接在文件移动/改名后的新目标路径；无需改写时返回 `changed: false`。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 */
function rewriteRelativeMarkdownTarget(rawTarget, { oldSourceFile, newSourceFile, sourceDirChanged, foldedMovedFiles }) {
  const splitIdx = rawTarget.search(/[?#]/)
  const rawPath = splitIdx >= 0 ? rawTarget.slice(0, splitIdx) : rawTarget
  const suffix = splitIdx >= 0 ? rawTarget.slice(splitIdx) : ''
  if (!rawPath) return { changed: false }

  const hadDotSlash = rawPath.startsWith('./')
  const hadEncodedSpaces = /%20/i.test(rawPath)
  const decodedPath = decodeLocalTargetPath(rawPath)
  const resolvedTarget = path.resolve(path.dirname(oldSourceFile), decodedPath)
  const movedTarget = foldedMovedFiles.get(foldAbsPath(resolvedTarget))
  if (!movedTarget && !sourceDirChanged) {
    return { changed: false }
  }

  const finalTarget = movedTarget ?? resolvedTarget
  let nextRel = toPosixPath(path.relative(path.dirname(newSourceFile), finalTarget))
  if (!nextRel) nextRel = path.basename(finalTarget)
  if (hadDotSlash && !nextRel.startsWith('../') && !nextRel.startsWith('./')) {
    nextRel = `./${nextRel}`
  }

  const oldNormalized = toPosixPath(decodedPath).replace(/^\.\//, '')
  const newNormalized = nextRel.replace(/^\.\//, '')
  if (oldNormalized === newNormalized) {
    return { changed: false }
  }
  return { changed: true, pathPart: nextRel, suffix, hadEncodedSpaces }
}

/**
 * 当文章或分类文件发生改名、移分组或分类网址多步变更时，批量重写单篇 Markdown 文档中的所有相关站内链接。
 *
 * 完整覆盖：
 * 1. `[[wikilink]]` 与 `![[embed]]`（保留同文章 `[[#标题]]` 与反斜杠转义 `\![[...]]`）；
 * 2. 普通 Markdown 相对链接与图片（支持说明文字含 `[...]`、嵌套图片与含空格/`%23`/`%3F`/括号路径）；
 * 3. 站内绝对网址（含多步 `routeReplacements` 串联求最终地址、无尾斜杠、编码大小写与 `/Blog/` 等部署前缀）；
 * 4. 严格跳过代码块与数学公式区，不改动原文件换行符风格；`movedFiles` 直接传普通绝对路径即可。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 *
 * @param {string} markdown Markdown 源文本。
 * @param {{
 *   oldSourceFile: string,
 *   newSourceFile: string,
 *   movedFiles?: Map<string, string>,
 *   routeReplacements?: Array<{ from: string, to: string }>,
 *   siteRoot: string,
 *   basePath?: string
 * }} options 移动与网址替换上下文（`movedFiles` 接受任意大小写的普通路径键）。
 * @returns {string} 重写后的 Markdown 文本。
 */
export function rewriteLinksForMove(markdown, {
  oldSourceFile,
  newSourceFile,
  movedFiles = new Map(),
  routeReplacements = [],
  siteRoot,
  basePath = ''
}) {
  const foldedMovedFiles = normalizeMovedFilesMap(movedFiles)
  const sourceDirChanged = foldAbsPath(path.dirname(oldSourceFile)) !== foldAbsPath(path.dirname(newSourceFile))
  const normalizedBase = basePath && basePath !== '/' ? String(basePath).replace(/\/+$/, '') : ''
  let next = String(markdown ?? '')

  // 1. 先按精确偏移倒序改写 [[wikilink]] 与 ![[embed]]，避免影响后续普通链接偏移。
  const links = findWikilinks(next)
  for (const link of links.reverse()) {
    if (!link.target || EXTERNAL_SCHEME_RE.test(link.target)) continue
    const rootRelative = link.target.startsWith('/')
    const resolvedTarget = resolveWikilinkPath(link.target, oldSourceFile, siteRoot)
    const movedTarget = foldedMovedFiles.get(foldAbsPath(resolvedTarget))
    if (!movedTarget && (!sourceDirChanged || rootRelative)) continue

    const finalTarget = movedTarget ?? resolvedTarget
    const hadExt = Boolean(path.extname(link.target)) && !/^\.\d+$/.test(path.extname(link.target))
    let nextTarget = rootRelative
      ? '/' + toPosixPath(path.relative(siteRoot, finalTarget))
      : toPosixPath(path.relative(path.dirname(newSourceFile), finalTarget))
    if (!hadExt && nextTarget.endsWith('.md')) {
      nextTarget = nextTarget.slice(0, -3)
    }
    const fragment = `${link.hash}${link.blockRef}`
    const alias = link.hasAlias ? `|${link.display}` : ''
    const replacement = `${link.embedded ? '!' : ''}[[${nextTarget}${fragment}${alias}]]`
    next = next.slice(0, link.start) + replacement + next.slice(link.end)
  }

  // 2. 重写非代码、非数学区域的标准 Markdown 链接（同时处理相对链接、绝对路由与嵌套图片）。
  const hasRelativeWork = foldedMovedFiles.size > 0 || sourceDirChanged
  const hasRouteWork = routeReplacements.length > 0
  if (hasRelativeWork || hasRouteWork) {
    const rewriteMdText = (text) =>
      replaceMarkdownLinks(text, (link) => {
        const nextLabel = link.label.includes('![') ? rewriteMdText(link.label) : link.label
        const prefix = link.isImage ? '!' : ''

        if (hasRouteWork && link.target.startsWith('/')) {
          const nextTarget = applySequentialRouteReplacements(link.target, routeReplacements, normalizedBase)
          if (nextLabel === link.label && nextTarget === link.target) return null
          const dest = formatAbsoluteDestination(nextTarget, { hadAngle: link.angleWrapped })
          return `${prefix}[${nextLabel}](${dest}${link.titlePart})`
        }

        if (
          hasRelativeWork
          && !link.target.startsWith('/')
          && !link.target.startsWith('#')
          && !link.target.startsWith('?')
          && !EXTERNAL_SCHEME_RE.test(link.target)
        ) {
          const rewritten = rewriteRelativeMarkdownTarget(link.target, {
            oldSourceFile,
            newSourceFile,
            sourceDirChanged,
            foldedMovedFiles
          })
          if (!rewritten.changed && nextLabel === link.label) return null
          const dest = rewritten.changed
            ? formatRelativeDestination(rewritten.pathPart, rewritten.suffix, {
                hadAngle: link.angleWrapped,
                hadEncodedSpaces: rewritten.hadEncodedSpaces
              })
            : (link.angleWrapped ? `<${link.target}>` : link.target)
          return `${prefix}[${nextLabel}](${dest}${link.titlePart})`
        }

        if (nextLabel === link.label) return null
        const dest = link.angleWrapped ? `<${link.target}>` : link.target
        return `${prefix}[${nextLabel}](${dest}${link.titlePart})`
      })

    next = rewriteMdText(next)
  }

  return next
}

/**
 * 临时兼容导出：将 Markdown 中的相对链接基准从 `fromDir` 重算为 `toDir`（支持嵌套图片，跳过 `?query`、锚点与外部协议）。
 * 计划在阶段 5 改造 `compiler.mjs` 跨目录嵌入后移除。
 * 最后修改：第 107 轮对话（2026-12-18 03:06）
 *
 * @param {string} markdown Markdown 源文本。
 * @param {string} fromDir 原基准目录。
 * @param {string} toDir 目标基准目录。
 * @returns {string} 重算相对路径后的 Markdown。
 */
export function rebaseRelativeLinks(markdown, fromDir, toDir) {
  const prefix = toPosixPath(path.relative(toDir, fromDir))
  const rebaseText = (text) =>
    replaceMarkdownLinks(text, (link) => {
      const nextLabel = link.label.includes('![') ? rebaseText(link.label) : link.label
      const target = link.target
      const isRelative = Boolean(target)
        && !target.startsWith('/')
        && !target.startsWith('#')
        && !target.startsWith('?')
        && !EXTERNAL_SCHEME_RE.test(target)
      if (!isRelative && nextLabel === link.label) return null
      const marker = link.isImage ? '!' : ''
      if (!isRelative) {
        const dest = link.angleWrapped ? `<${target}>` : target
        return `${marker}[${nextLabel}](${dest}${link.titlePart})`
      }
      const splitIdx = target.search(/[?#]/)
      const rawPath = splitIdx >= 0 ? target.slice(0, splitIdx) : target
      const suffix = splitIdx >= 0 ? target.slice(splitIdx) : ''
      const rebasedPath = path.posix.join(prefix, rawPath)
      const dest = formatRelativeDestination(rebasedPath, suffix, {
        hadAngle: link.angleWrapped,
        hadEncodedSpaces: /%20/i.test(rawPath)
      })
      return `${marker}[${nextLabel}](${dest}${link.titlePart})`
    })
  return rebaseText(markdown)
}
