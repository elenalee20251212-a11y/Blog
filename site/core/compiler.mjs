/**
 * @fileoverview MPE 兼容 Markdown 编译器、标题公式渲染、跨目录嵌入解析与 TikZ 预渲染流水线。
 *
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 *
 * 本模块位于依赖图第 3 层（仅调用第 1 层 `fs-safe.mjs`/`logger.mjs`/`markdown-scan.mjs` 与第 2 层
 * `build-graph.mjs`/`model.mjs`/`rewrite.mjs`，不横向依赖同层其他模块），作为固定边界的黑盒模块对外只暴露以下 5 个接口：
 * 1. `COMPILER_VERSION`：编译输出结构与规则版本号（升级时自动触发增量编译缓存重建）；
 * 2. `BASE_PATH_PLACEHOLDER`：缓存内站点路径前缀占位符（保证 `/` 与 `/Blog/` 共用同一份编译结果）；
 * 3. `extractAllTikzBlocks`：提取正文（可选递归进入被嵌入非草稿 `.md` 文件）中的全部 TikZ 围栏；
 * 4. `ensureTikzCache`：批量补全 `.cache/tikz/*.svg`（先写临时文件再替换，支持严格报错与预览占位两种模式，接入子进程日志并清理废弃图）；
 * 5. `createCompiler`：创建唯一 Markdown 编译器实例，对外提供 `compileDocument` 与 `renderTitleHtml`。
 *
 * 本模块保障的全部核心功能：
 * - 修复行尾接 `$$` 引发的段内配对错位（不再让块公式中断开放段落）、引用块/列表内多行 `> $$` 渲染与 HTML 块未闭合 `$$` 防误配，保持 `macros: {}`；
 * - 标题内联内容只渲染一次（专用透传 token 防止图片二次改写、避免目录报错翻倍与嵌套 `<a>` 标签），并支持文章主标题中的 `$...$` 渲染为 KaTeX 公式（支持 `\\$p$` 与 `\$`）；
 * - 修复 `\![[...]]` 编译期转义失效、`[[链接]](说明)` 优先级冲突与多行段落中间行 `^段落编号` 锚点遗漏；
 * - 复用第 1 层 `scanCodeRegions` 定位标题和块引用片段，跳过代码块里的 `#` 与 4 反引号内示例；
 * - 跨目录嵌入按当前文件基准目录栈解析（限制 3 层并拦截循环嵌入），显式构造隔离的子文档 `env`（不浅拷贝父文档插件状态，用共享计数器与 `env.docId` 隔离脚注）；
 *   统一改写 Markdown 图片、普通相对链接 `link_open`、`![[img]]` 与原始 HTML `<img>`：公开文章/平铺分类附件走规范网址并登记 `route:` 依赖，
 *   非文章公共附件登记到 `extraAssets` 供复制到 `_embedded/`，严格拦截草稿主文件及草稿目录内全部辅助文件/附件且不回显草稿路径；
 * - TikZ 预渲染带渲染版本号、保留块内 `\begin{document}` 前导设置、`xelatex`/`dvisvgm` 接入 `core/logger.mjs` 记录并提取 `diagram.log` 诊断日志、
 *   修复 `width="120pt"` / `dvisvgm --no-fonts` 基准字号推算与重复 `style`（保留 `1.1em` 对齐 KaTeX），并在预览与正式发布间区分单图占位与硬错。
 *
 * 隐藏在模块内部的实现细节（调用方不得直接依赖）：
 * - MPE 标题锚点算法、数学块/行内规则状态机、HTML 块内数学替换与 `<img>` 重写保护占位机制；
 * - TikZ 围栏判断、属性词法解析、版本化缓存哈希、单图编译、SVG ID 前缀防冲突、`dvisvgm` 字号推算与 `<svg>` 属性合并算法；
 * - 嵌入递归栈、基准目录切换、原始非 Markdown 文本 `\u0000` 清洗以及搜索纯文本清洗正则。
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import MarkdownIt from 'markdown-it'
import MarkdownItAbbr from 'markdown-it-abbr'
import MarkdownItDeflist from 'markdown-it-deflist'
import MarkdownItFootnote from 'markdown-it-footnote'
import MarkdownItMark from 'markdown-it-mark'
import MarkdownItSub from 'markdown-it-sub'
import MarkdownItSup from 'markdown-it-sup'
import katex from 'katex'
import 'katex/contrib/mhchem'
import matter from 'gray-matter'
import uslug from 'uslug'
import { JSDOM } from 'jsdom'
import { optimize as optimizeSvg } from 'svgo'
import tikzjax from 'node-tikzjax'
import { createHighlighter } from 'shiki'
import {
  decodeLocalPath,
  foldPath,
  isPathInside,
  posixPath,
  writeFileAtomic
} from './fs-safe.mjs'
import { runSubprocessLogged } from './logger.mjs'
import {
  isBackslashEscaped,
  replaceMarkdownLinks,
  scanCodeRegions
} from './markdown-scan.mjs'
import { sha256 } from './build-graph.mjs'
import { withBasePath } from './model.mjs'
import { findWikilinks, parseWikilinkRaw, resolveWikilinkPath } from './rewrite.mjs'

// ============================================================================
// 1. 模块版本号、路径占位符与基础常量
// 保障功能：集中定义编译器版本、TikZ 渲染版本与无碰撞路径前缀占位符，保证升级规则或切换 `/` 与 `/Blog/` 时缓存精确有效。
// 最后修改：第 114 轮对话（2026-12-22 04:38）
// ============================================================================

export const COMPILER_VERSION = '2026-12-22-v4'
export const BASE_PATH_PLACEHOLDER = '\u0000BASE\u0000'

const TIKZ_RENDER_VERSION = '2026-12-22-v2'
const MAX_EMBED_DEPTH = 3
const IMAGE_EXT_RE = /^\.(apng|avif|gif|jpeg|jpg|png|svg|bmp|webp|emf)$/i
const EXTERNAL_SCHEME_RE = /^[a-z][a-z0-9+.-]*:/i
const MARKDOWN_EXTS = new Set(['.md', '.markdown', '.mdown', '.mkdn', '.mkd', '.rmd', '.qmd', '.mdx'])
const BINARY_EXTS = new Set([
  '.pdf', '.zip', '.tar', '.gz', '.tgz', '.7z', '.rar', '.exe', '.dll', '.so', '.dylib', '.bin',
  '.dmg', '.iso', '.mp3', '.mp4', '.mov', '.wav', '.flac', '.ogg', '.webm', '.doc', '.docx',
  '.xls', '.xlsx', '.ppt', '.pptx', '.odt', '.ods', '.odp'
])
const BASE_TEX_PACKAGES = { amsmath: '', amstext: '', amsfonts: '', amssymb: '', array: '' }
const DETECTED_TEX_PACKAGES = [
  { pattern: /\\begin\{tikzcd\}/, pkg: 'tikz-cd' },
  { pattern: /\\begin\{axis\}|\\begin\{semilogxaxis\}|\\begin\{semilogyaxis\}|pgfplots/, pkg: 'pgfplots' },
  { pattern: /\\begin\{circuitikz\}/, pkg: 'circuitikz' },
  { pattern: /\\chemfig|\\schemestart/, pkg: 'chemfig' },
  { pattern: /\\tdplotsetmaincoords|tdplot_/, pkg: 'tikz-3dplot' }
]
const CLOSING_QUOTES = { '"': '"', "'": "'", '“': '”', '`': '`' }
const WORD_STOP_RE = /[,;=\s]/

/**
 * 内部辅助：为站内标准路由拼接路径前缀；当 `basePath` 为缓存占位符时避免额外插入双斜杠。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function prefixRouteWithBase(route, basePath = '/') {
  if (basePath === BASE_PATH_PLACEHOLDER) {
    const cleaned = String(route ?? '').replace(/^\/+/, '')
    return `${BASE_PATH_PLACEHOLDER}${cleaned}`
  }
  return withBasePath(route, basePath)
}

/**
 * 内部辅助：对相对文件路径逐段进行 URL 编码（保留 `.` 与 `..` 段原样）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function encodeRelativePathSegments(relPosix) {
  return String(relPosix ?? '')
    .split('/')
    .map((seg) => (seg === '' || seg === '.' || seg === '..' ? seg : encodeURIComponent(seg)))
    .join('/')
}

// ============================================================================
// 2. MPE 兼容标题 ID、单次渲染去链辅助与文章标题公式渲染
// 保障功能：生成与 MPE 一致的标题锚点；从目录 HTML 中剥离外层 `<a>` 防止嵌套链接；
// 将文章主标题中的 `$...$` 渲染为 KaTeX 公式（支持 `\$` 转义，非公式文本安全转义 HTML）。
// 最后修改：第 114 轮对话（2026-12-22 04:38）
// ============================================================================

/**
 * 内部辅助：按 MPE 规则将标题纯文本转为锚点 ID。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
function mpeHeadingSlug(heading) {
  const cleanInlineCode = (match, capture) => {
    const sanitized = capture
      .replace(/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~]/g, '')
      .replace(/^\s/, '')
      .replace(/\s$/, '')
      .replace(/`/g, '~')
    return (capture.match(/^\s+$/) ? '~' : sanitized)
      + (match.endsWith(' ') && !sanitized.endsWith('~') ? '~' : '')
  }

  const normalized = String(heading)
    .trim()
    .replace(/~|。/g, '')
    .replace(/``(.+?)``\s?/g, cleanInlineCode)
    .replace(/`(.*?)`\s?/g, cleanInlineCode)
    .replace(/(^|\s|(?!_)[\p{P}\p{S}])___([^\s_](?:[^_]*[^\s_])?)___(?=$|\s|(?!_)[\p{P}\p{S}])/gu, '$1$2')
    .replace(/(^|\s|(?!_)[\p{P}\p{S}])__([^\s_](?:[^_]*[^\s_])?)__(?=$|\s|(?!_)[\p{P}\p{S}])/gu, '$1$2')
    .replace(/(^|\s|(?!_)[\p{P}\p{S}])_([^\s_](?:[^_]*[^\s_])?)_(?=$|\s|(?!_)[\p{P}\p{S}])/gu, '$1$2')

  return uslug(normalized.replace(/\s/g, '~')).replace(/~/g, '-')
}

/**
 * 内部辅助：从标题行内 token 列表提取纯文本（用于生成锚点与 `aria-label`）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function headingPlainText(tokens) {
  return (tokens ?? [])
    .filter((token) => ['text', 'code_inline', 'math_inline'].includes(token.type))
    .map((token) => {
      if (token.type === 'math_inline') {
        return `${token.meta?.openTag ?? '$'}${token.content}${token.meta?.closeTag ?? '$'}`
      }
      return token.content
    })
    .join('')
}

/**
 * 内部辅助：提取标题末尾显式声明的 `{#custom-id}` 并从末尾文本 token 中裁除。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function extractExplicitHeadingId(inlineToken) {
  const children = inlineToken?.children
  if (!children?.length) {
    return ''
  }
  const last = children.at(-1)
  if (last.type !== 'text') {
    return ''
  }
  const match = last.content.match(/\s*\{([^}]+)\}\s*$/)
  if (!match) {
    return ''
  }
  const explicit = match[1].match(/(?:^|\s)#([a-zA-Z][\w-]*)/)?.[1]
  if (!explicit) {
    return ''
  }
  last.content = last.content.slice(0, match.index)
  return explicit
}

/**
 * 内部辅助：从已渲染的标题 HTML 中移除 `<a>`/`</a>` 标签（保留内部文字与 KaTeX 公式），防止目录项出现嵌套链接。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function stripAnchorTags(html) {
  return String(html ?? '').replace(/<\/?a\b[^>]*>/gi, '')
}

/**
 * 内部辅助：将文章主标题字符串渲染为安全 HTML，把其中的 `$...$`（以及 `$$...$$`）按行内 KaTeX 公式渲染，
 * 支持 `\\` 与 `\$` 转义并清洗 `\u0000` 防止碰撞占位符，其余文本全部做 HTML 转义；`<title>` 标签仍使用原始纯文本。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
function renderTitleWithInlineMath(md, rawTitle, env) {
  const src = String(rawTitle ?? '').replaceAll('\u0000', '\uFFFD')
  let out = ''
  let plainStart = 0
  let pos = 0

  const flushPlain = (end) => {
    if (end > plainStart) {
      out += md.utils.escapeHtml(src.slice(plainStart, end))
    }
  }

  while (pos < src.length) {
    if (src[pos] === '\\' && src[pos + 1] === '\\') {
      flushPlain(pos)
      out += '\\'
      pos += 2
      plainStart = pos
      continue
    }
    if (src[pos] === '\\' && src[pos + 1] === '$') {
      flushPlain(pos)
      out += '$'
      pos += 2
      plainStart = pos
      continue
    }
    if (src[pos] === '$') {
      const openTag = src.startsWith('$$', pos) ? '$$' : '$'
      const start = pos + openTag.length
      const end = findMathDelimiter(src, openTag, start)
      if (end > start) {
        const content = src.slice(start, end).trim()
        if (content) {
          flushPlain(pos)
          out += renderKatexFormula(md, content, false, env)
          pos = end + openTag.length
          plainStart = pos
          continue
        }
      }
      pos += openTag.length
      continue
    }
    pos += 1
  }
  flushPlain(src.length)
  return out
}

// ============================================================================
// 3. MPE 兼容数学公式解析（行内、块级与 HTML 块内公式）
// 保障功能：修复行尾接 `$$` 被块级规则中断导致整篇公式崩坏的问题（块规则不中断开放段落）；
// 逐行按 `bMarks + tShift` 读取内容以完整支持引用块 `> $$` 与列表内多行公式；
// 防止未闭合 `$$` 退化为单 `$`；严格保持 KaTeX `macros: {}`；HTML 注释与代码标签内不触发公式编译。
// 最后修改：第 114 轮对话（2026-12-22 04:38）
// ============================================================================

/**
 * 内部辅助：在源文本中从 `from` 起查找下一个未转义的目标数学定界符（`$` 或 `$$`）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function findMathDelimiter(source, delimiter, from) {
  let pos = from
  while (pos < source.length) {
    if (source.startsWith(delimiter, pos)) {
      return pos
    }
    if (source[pos] === '\\') {
      pos += 1
    }
    pos += 1
  }
  return -1
}

/**
 * 内部辅助：MPE 兼容行内数学规则（同时支持段落/引用块内的 `$...$` 与 `$$...$$`）。
 * Why: 当 `$$` 未闭合时，阻止下一个位置把第二个 `$` 误当作单 `$` 起始符，避免错配后续公式。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function mpeMathInline(state, silent) {
  const src = state.src
  const pos = state.pos
  let openTag = ''
  let displayMode = false
  if (src.startsWith('$$', pos)) {
    openTag = '$$'
    displayMode = true
  } else if (src[pos] === '$') {
    if (pos > 0 && src[pos - 1] === '$' && !isBackslashEscaped(src, pos - 1)) {
      return false
    }
    openTag = '$'
  } else {
    return false
  }

  const start = pos + openTag.length
  const end = findMathDelimiter(src, openTag, start)
  if (end < 0) {
    return false
  }
  const content = src.slice(start, end)
  if (!content.trim()) {
    return false
  }

  if (!silent) {
    const token = state.push('math_inline', 'math', 0)
    token.content = content.trim()
    token.meta = { openTag, closeTag: openTag, displayMode }
  }
  state.pos = end + openTag.length
  return true
}

/**
 * 内部辅助：向 block state 推入 `math_block` token，并在闭合 `$$` 同行后方紧跟正文时补推同行正文段落。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function pushMathBlockAndTrailing(state, formula, trailing, startLine, nextLine) {
  const token = state.push('math_block', 'div', 0)
  token.block = true
  token.content = formula
  token.map = [startLine, nextLine]
  token.markup = '$$'

  if (trailing) {
    const pOpen = state.push('paragraph_open', 'p', 1)
    pOpen.map = [nextLine - 1, nextLine]
    const inline = state.push('inline', '', 0)
    inline.content = trailing
    inline.map = [nextLine - 1, nextLine]
    inline.children = []
    state.push('paragraph_close', 'p', -1)
  }
}

/**
 * 内部辅助：MPE 兼容块级数学规则。
 * Why:
 * 1. 不列入 `alt: ['paragraph']`，因此“行尾写 `$$`、后几行行首写闭合 `$$`”的段落绝不会被块规则在闭合行腰斩；
 * 2. 逐行通过 `state.bMarks[l] + state.tShift[l]` 到 `state.eMarks[l]` 取内容，自动剥离引用块 `> ` 与列表缩进，
 *    并在 `endLine` 处截停，使引用块内多行 `> $$` 正确渲染且未闭合块不会吞噬后续文档。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function mpeMathBlock(state, startLine, endLine, silent) {
  const firstPos = state.bMarks[startLine] + state.tShift[startLine]
  const firstMax = state.eMarks[startLine]
  const firstLine = state.src.slice(firstPos, firstMax)
  if (!firstLine.startsWith('$$')) {
    return false
  }

  const sameLineClose = findMathDelimiter(firstLine, '$$', 2)
  if (sameLineClose >= 0) {
    if (silent) {
      return true
    }
    const formula = firstLine.slice(2, sameLineClose).trim()
    const trailing = firstLine.slice(sameLineClose + 2).trim()
    pushMathBlockAndTrailing(state, formula, trailing, startLine, startLine + 1)
    state.line = startLine + 1
    return true
  }

  const formulaLines = [firstLine.slice(2)]
  let closeLine = -1
  let trailing = ''
  for (let lineIdx = startLine + 1; lineIdx < endLine; lineIdx += 1) {
    const lineStart = state.bMarks[lineIdx] + state.tShift[lineIdx]
    const lineEnd = state.eMarks[lineIdx]
    const lineText = state.src.slice(lineStart, lineEnd)
    const closePos = findMathDelimiter(lineText, '$$', 0)
    if (closePos >= 0) {
      formulaLines.push(lineText.slice(0, closePos))
      trailing = lineText.slice(closePos + 2).trim()
      closeLine = lineIdx
      break
    }
    formulaLines.push(lineText)
  }

  if (closeLine < 0) {
    return false
  }
  if (silent) {
    return true
  }

  pushMathBlockAndTrailing(state, formulaLines.join('\n').trim(), trailing, startLine, closeLine + 1)
  state.line = closeLine + 1
  return true
}

/**
 * 内部辅助：使用 KaTeX 渲染单条公式（严格保持 `macros: {}`），语法错误记录到 `env.mathErrors` 并返回醒目红字提示。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function renderKatexFormula(md, content, displayMode, env) {
  try {
    return katex.renderToString(content, {
      macros: {},
      displayMode,
      strict: 'ignore'
    })
  } catch (error) {
    env?.mathErrors?.push({ error: String(error), formula: content, displayMode })
    return `<span class="mpe-math-error" style="color: #ee7f49; font-weight: 500;">${md.utils.escapeHtml(String(error))}</span>`
  }
}

/**
 * 内部辅助：保护 HTML 注释与代码/脚本/样式标签后执行回调变换，防止注释或代码片段内的 `$` 与 `<img>` 被误处理。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function transformHtmlOutsideProtected(html, transformFn) {
  const chunks = []
  const masked = String(html ?? '').replace(
    /<!--[\s\S]*?-->|<(code|pre|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,
    (segment) => {
      const placeholder = `<!--MPE_KEEP_${chunks.length}-->`
      chunks.push(segment)
      return placeholder
    }
  )
  const transformed = transformFn(masked, chunks)
  return transformed.replace(/<!--MPE_KEEP_(\d+)-->/g, (_, idx) => chunks[Number(idx)])
}

/**
 * 内部辅助：编译 HTML 块中可见文本里的 `$$...$$` 与 `$...$` 数学公式（未闭合 `$$` 绝不退化成空行内公式）。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
function renderMathInsideHtmlBlock(html, renderFn) {
  return transformHtmlOutsideProtected(html, (masked, chunks) => {
    const replaceTag = (text, tag, displayMode) => {
      let result = ''
      let pos = 0
      while (pos < text.length) {
        if (tag === '$' && text.startsWith('$$', pos) && !isBackslashEscaped(text, pos)) {
          result += '$$'
          pos += 2
          continue
        }
        if (!text.startsWith(tag, pos) || isBackslashEscaped(text, pos)) {
          result += text[pos]
          pos += 1
          continue
        }
        const start = pos + tag.length
        const end = findMathDelimiter(text, tag, start)
        if (end < 0) {
          result += tag
          pos = start
          continue
        }
        const formula = text.slice(start, end).trim()
        if (!formula) {
          result += text.slice(pos, end + tag.length)
          pos = end + tag.length
          continue
        }
        const rendered = renderFn(formula, displayMode)
        const token = `<!--MPE_KEEP_${chunks.length}-->`
        chunks.push(rendered)
        result += token
        pos = end + tag.length
      }
      return result
    }

    const afterDisplay = replaceTag(masked, '$$', true)
    return replaceTag(afterDisplay, '$', false)
  })
}

// ============================================================================
// 4. TikZ 围栏解析、版本化缓存键、安全写盘与 SVG 格式化流水线
// 保障功能：
// - 缓存键纳入 `TIKZ_RENDER_VERSION`；写 SVG 经由 `writeFileAtomic` 先写临时文件再替换；
// - `renderUnicodeTikzWithXelatex` 保留块内 `\begin{document}` 前的自定义宏/库设置并提取 `diagram.log` 错误诊断；
// - `formatTikzFigure` 支持 `width="120pt"`、`dvisvgm --no-fonts` 基准字号推算、合并既有 `class`/`style` 防重复属性，并保留 `1.1em` 对齐 KaTeX；
// - `ensureTikzCache` 支持严格报错与预览占位降级模式；`extractAllTikzBlocks` 支持递归扫描被嵌入 `.md` 文件中的 TikZ。
// 最后修改：第 114 轮对话（2026-12-22 04:38）
// ============================================================================

/**
 * 内部辅助：判断围栏 info 字符串是否表示一个 `tikz` 交换图代码块。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
function isTikzFenceInfo(info) {
  return String(info ?? '').trim().split(/[\s{]+/)[0] === 'tikz'
}

/**
 * 内部辅助：解析 TikZ 围栏 `{key=value ...}` 属性列表。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function parseFenceAttributes(raw) {
  let text = String(raw ?? '').trim()
  if (text.startsWith('{') && text.endsWith('}')) {
    text = text.slice(1, -1)
  }
  const result = {}
  let pendingKey
  let idx = 0
  while (idx < text.length) {
    const ch = text[idx]
    let token
    let quoted = false
    if (CLOSING_QUOTES[ch]) {
      const closing = CLOSING_QUOTES[ch]
      const chars = []
      idx += 1
      while (idx < text.length) {
        if (text[idx] === '\\' && idx + 1 < text.length) {
          chars.push(text[idx + 1])
          idx += 2
          continue
        }
        if (text[idx] === closing) {
          idx += 1
          break
        }
        chars.push(text[idx])
        idx += 1
      }
      token = chars.join('')
      quoted = true
    } else if (!WORD_STOP_RE.test(ch)) {
      const start = idx
      while (idx < text.length && !WORD_STOP_RE.test(text[idx])) {
        idx += 1
      }
      token = text.slice(start, idx)
    } else {
      idx += 1
      continue
    }

    if (pendingKey !== undefined) {
      if (quoted) {
        result[pendingKey] = token
      } else if (token.toLowerCase() === 'true') {
        result[pendingKey] = true
      } else if (token.toLowerCase() === 'false') {
        result[pendingKey] = false
      } else {
        result[pendingKey] = Number.isNaN(Number(token)) ? token : Number(token)
      }
      pendingKey = undefined
    } else if (text[idx] === '=') {
      pendingKey = token
      idx += 1
    } else if (!quoted) {
      result[token] = true
    }
  }
  return result
}

/**
 * 内部辅助：从 TikZ 围栏 info 字符串中提取 `texPackages`、`tikzLibraries` 与 `addToPreamble` 选项。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
function extractTikzOptions(info) {
  const text = String(info ?? '').trim()
  const braceMatch = text.match(/^[^\s{]*\s*(\{[\s\S]*\})/)
  const attrsText = braceMatch ? braceMatch[1] : (text.match(/^[^\s]+\s+(.+)$/)?.[1] ?? '')
  const attrs = parseFenceAttributes(attrsText)
  const options = {}
  const rawPackages = attrs.texPackages ?? attrs.tex_packages
  if (typeof rawPackages === 'string') {
    options.texPackages = JSON.parse(rawPackages)
  }
  if (typeof (attrs.tikzLibraries ?? attrs.tikz_libraries) === 'string') {
    options.tikzLibraries = attrs.tikzLibraries ?? attrs.tikz_libraries
  }
  if (typeof (attrs.addToPreamble ?? attrs.add_to_preamble) === 'string') {
    options.addToPreamble = attrs.addToPreamble ?? attrs.add_to_preamble
  }
  return options
}

/**
 * 内部辅助：计算单个 TikZ 围栏的缓存哈希键（同时纳入源码、选项与渲染逻辑版本号 `TIKZ_RENDER_VERSION`）。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
function tikzCacheKey(source, info = '', { renderVersion = TIKZ_RENDER_VERSION } = {}) {
  const normalized = String(source ?? '').replace(/\r\n?/g, '\n').trim()
  const options = extractTikzOptions(info)
  const payload = JSON.stringify([renderVersion, options, normalized])
  return sha256(payload)
}

/**
 * 内部辅助：清理 `@prinsss/dvi2html` 输出的畸形 SVG 片段（转义 `<text>` 内裸 `<`/`>` 后经 JSDOM 与 SVGO 规范化）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function sanitizeRawTikzSvg(rawHtml) {
  const escaped = rawHtml.replace(/(<text\b[^>]*>)([\s\S]*?)(<\/text>)/g, (_, open, body, close) => {
    const safe = body.replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    return `${open}${safe}${close}`
  })
  const dom = new JSDOM('<!DOCTYPE html>')
  const fragment = dom.window.document.createRange().createContextualFragment(escaped)
  const svg = fragment.querySelector('svg')
  if (!svg) {
    return escaped
  }
  return optimizeSvg(svg.outerHTML, {
    plugins: [{ name: 'preset-default', params: { overrides: { cleanupIds: false } } }]
  }).data
}

/**
 * 内部辅助：为单个 SVG 内的所有 `id` 加上哈希前缀，防止同一页面嵌入多张 `dvisvgm` 交换图时字形 ID 互相覆盖。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function prefixSvgIds(svg, prefix) {
  const ids = new Set()
  for (const m of svg.matchAll(/\bid="([^"]+)"/g)) {
    ids.add(m[1])
  }
  if (!ids.size) {
    return svg
  }
  let out = svg
  for (const id of ids) {
    const next = `${prefix}${id}`
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    out = out
      .replace(new RegExp(`\\bid="${escaped}"`, 'g'), `id="${next}"`)
      .replace(new RegExp(`\\b(?:xlink:)?href="#${escaped}"`, 'g'), (match) => match.replace(`#${id}`, `#${next}`))
      .replace(new RegExp(`url\\(#${escaped}\\)`, 'g'), `url(#${next})`)
  }
  return out
}

/**
 * 内部辅助：从含 `\begin{document}` 的 TikZ 源码中同时分离块内前导设置（如 `\usetikzlibrary`、`\tikzset`、`\newcommand`）与正文。
 * Why: 旧版直接用正则丢弃 `\begin{document}` 之前全部内容，导致作者写在块内的自定义宏或 TikZ 库在走 `xelatex` 时全部失效。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function splitInlineTikzDocument(input) {
  const beginMatch = input.match(/\\begin\{document\}/)
  if (!beginMatch) {
    return { inlinePreamble: '', body: input.trim() }
  }
  const rawPreamble = input.slice(0, beginMatch.index)
  const inlinePreamble = rawPreamble
    .replace(/\\documentclass(?:\[[^\]]*\])?\{[^}]*\}/g, '')
    .replace(/\\usepackage(?:\[[^\]]*\])?\{(?:inputenc|fontenc|ctex|tikz|xcolor)\}/g, '')
    .trim()
  const afterBegin = input.slice(beginMatch.index + beginMatch[0].length)
  const body = afterBegin.replace(/\s*\\end\{document\}[\s\S]*$/, '').trim()
  return { inlinePreamble, body }
}

/**
 * 内部辅助：从 `xelatex` 失败后的 `diagram.log` 与进程输出中提取清晰的 LaTeX 错误行。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function formatXelatexDiagnostic(tmpDir, error) {
  const details = []
  const logPath = path.join(tmpDir, 'diagram.log')
  if (fs.existsSync(logPath)) {
    const logLines = fs.readFileSync(logPath, 'utf8').split(/\r?\n/)
    for (let i = 0; i < logLines.length; i += 1) {
      if (logLines[i].startsWith('!')) {
        details.push(logLines.slice(i, Math.min(logLines.length, i + 4)).join('\n'))
        if (details.length >= 3) {
          break
        }
      }
    }
  }
  if (!details.length) {
    const std = `${error?.stdout?.toString?.('utf8') ?? ''}\n${error?.stderr?.toString?.('utf8') ?? ''}`.trim()
    if (std) {
      details.push(std.split(/\r?\n/).slice(-12).join('\n'))
    }
  }
  const summary = details.length ? details.join('\n---\n') : (error?.message || String(error))
  return `xelatex/dvisvgm 编译含中文或非 ASCII 的 TikZ 图失败：\n${summary}`
}

/**
 * 内部辅助：当 TikZ 源码包含中文或其他非 ASCII 字符时，通过 `runSubprocessLogged` 调用本机 `xelatex + dvisvgm` 编译并规范化 SVG。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
async function renderUnicodeTikzWithXelatex(input, texOptions, hash = '', logger = null) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'blog-tikz-unicode-'))
  try {
    const { inlinePreamble, body } = splitInlineTikzDocument(input)
    const pkgLines = []
    const pkgs = { xcolor: '', tikz: '', ...(texOptions.texPackages ?? {}) }
    for (const [pkg, opt] of Object.entries(pkgs)) {
      if (pkg === 'inputenc' || pkg === 'fontenc') {
        continue
      }
      pkgLines.push(opt ? `\\usepackage[${opt}]{${pkg}}` : `\\usepackage{${pkg}}`)
    }
    const libLine = texOptions.tikzLibraries ? `\\usetikzlibrary{${texOptions.tikzLibraries}}` : ''
    const extraPreamble = texOptions.addToPreamble ?? ''
    const texDoc = [
      '\\documentclass[dvisvgm,border=2pt]{standalone}',
      '\\usepackage[UTF8]{ctex}',
      ...pkgLines,
      libLine,
      extraPreamble,
      inlinePreamble,
      '\\begin{document}',
      body,
      '\\end{document}'
    ].filter(Boolean).join('\n')

    const texFile = path.join(tmpDir, 'diagram.tex')
    const xdvFile = path.join(tmpDir, 'diagram.xdv')
    const svgFile = path.join(tmpDir, 'diagram.svg')
    fs.writeFileSync(texFile, texDoc, 'utf8')

    try {
      const xelatexRes = await runSubprocessLogged(
        'xelatex',
        ['-no-pdf', '-interaction=nonstopmode', '-halt-on-error', 'diagram.tex'],
        { cwd: tmpDir, logger, streamToConsole: false, label: 'xelatex' }
      )
      if (xelatexRes.status !== 0) {
        throw xelatexRes
      }
      const dvisvgmRes = await runSubprocessLogged(
        'dvisvgm',
        ['--no-fonts', '--exact', '-o', svgFile, xdvFile],
        { cwd: tmpDir, logger, streamToConsole: false, label: 'dvisvgm' }
      )
      if (dvisvgmRes.status !== 0) {
        throw dvisvgmRes
      }
    } catch (error) {
      throw new Error(formatXelatexDiagnostic(tmpDir, error))
    }

    const rawSvg = fs.readFileSync(svgFile, 'utf8')
    const cleaned = optimizeSvg(rawSvg, {
      plugins: [{ name: 'preset-default', params: { overrides: { cleanupIds: false } } }]
    }).data
    const prefix = `t${(hash || sha256(body)).slice(0, 8)}-`
    return prefixSvgIds(cleaned, prefix)
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
}

/**
 * 内部辅助：将单个 TikZ 源码编译为 SVG 字符串（默认优先 `node-tikzjax`，含中文或非 ASCII 自动回退 `xelatex + dvisvgm`）。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 */
async function renderTikzSvg(source, info = '', hash = '', logger = null) {
  const options = extractTikzOptions(info)
  const normalized = String(source ?? '').replace(/\r\n?/g, '\n').trim()
  const input = normalized.includes('\\begin{document}')
    ? normalized
    : `\\begin{document}\n${normalized}\n\\end{document}`
  const detected = {}
  for (const { pattern, pkg } of DETECTED_TEX_PACKAGES) {
    if (pattern.test(input)) {
      detected[pkg] = ''
    }
  }
  const texOptions = {
    texPackages: { ...BASE_TEX_PACKAGES, ...detected, ...(options.texPackages ?? {}) },
    tikzLibraries: options.tikzLibraries,
    addToPreamble: options.addToPreamble
  }
  const tex2svg = tikzjax.default
  try {
    return await tex2svg(input, texOptions)
  } catch (error) {
    if (error?.name === 'SvgoParserError') {
      const raw = await tex2svg(input, { ...texOptions, disableSanitize: true })
      return sanitizeRawTikzSvg(raw)
    }
    if (/[^\x00-\x7F]/.test(input)) {
      return renderUnicodeTikzWithXelatex(input, texOptions, hash, logger)
    }
    throw error
  }
}

/**
 * 批量检查并补全 `.cache/tikz/*.svg` 缓存（使用临时文件替换安全写盘，并按 `keepHashes` 清理废弃图）。
 *
 * - `strict: true`（默认，用于 `check` 与正式发布）：任意一张图编译失败立即抛错阻止上线；
 * - `strict: false`（用于本地预览或非正式生成）：单张图失败记录进 `failed` 并跳过，不中断其余文章构建。
 * 最后修改：第 114 轮对话（2026-12-22 05:15）
 *
 * @param {string} tikzDir `.cache/tikz` 目录路径。
 * @param {Map<string, { tex: string, info: string, sourceFile: string }>} blocks 待确保存在的 TikZ 块映射。
 * @param {((event: { phase: string, hash: string, file: string, error?: string }) => void) | null} [onProgress=null]
 * @param {{ keepHashes?: Set<string> | null, strict?: boolean, logger?: object | null, renderFn?: Function }} [options]
 * @returns {Promise<{ total: number, rendered: number, pruned: number, failed: Array<{ hash: string, sourceFile: string, error: string }>, fontNames: string[] }>}
 */
export async function ensureTikzCache(
  tikzDir,
  blocks,
  onProgress = null,
  { keepHashes = null, strict = true, logger = null, renderFn = renderTikzSvg } = {}
) {
  fs.mkdirSync(tikzDir, { recursive: true })
  let rendered = 0
  const failed = []

  for (const [hash, block] of blocks) {
    const file = path.join(tikzDir, `${hash}.svg`)
    if (fs.existsSync(file)) {
      continue
    }
    if (onProgress) {
      onProgress({ phase: 'start', hash, file: block.sourceFile })
    }
    try {
      const svg = await renderFn(block.tex, block.info, hash, logger)
      writeFileAtomic(file, svg, 'utf8')
      rendered += 1
      if (onProgress) {
        onProgress({ phase: 'done', hash, file: block.sourceFile })
      }
    } catch (error) {
      const message = error?.message || String(error)
      if (strict) {
        throw new Error(`渲染 TikZ 交换图失败（来源：${block.sourceFile || hash}）：${message}`)
      }
      failed.push({ hash, sourceFile: block.sourceFile, error: message })
      if (onProgress) {
        onProgress({ phase: 'error', hash, file: block.sourceFile, error: message })
      }
    }
  }

  let pruned = 0
  if (keepHashes instanceof Set) {
    for (const entry of fs.readdirSync(tikzDir, { withFileTypes: true })) {
      if (!entry.isFile() || !entry.name.endsWith('.svg')) {
        continue
      }
      const hash = entry.name.slice(0, -4)
      if (!keepHashes.has(hash)) {
        fs.unlinkSync(path.join(tikzDir, entry.name))
        pruned += 1
      }
    }
  }

  const fontNames = new Set()
  for (const hash of blocks.keys()) {
    const file = path.join(tikzDir, `${hash}.svg`)
    if (!fs.existsSync(file)) {
      continue
    }
    const svg = fs.readFileSync(file, 'utf8')
    for (const match of svg.matchAll(/font-family="([a-z0-9]+)"/gi)) {
      fontNames.add(match[1])
    }
  }
  return { total: blocks.size, rendered, pruned, failed, fontNames: [...fontNames].sort() }
}

/**
 * 内部辅助：为 TikZ SVG 包装 `<figure class="tikz-diagram">` 并计算对齐 KaTeX 的 `--tikz-normalized-width`。
 * Why:
 * 1. 支持 `width="120pt"` 与 `width="147.5px"` 单位换算（`pt` 转 `px` 乘以 `96/72`）；
 * 2. 当 `dvisvgm --no-fonts` 将文字转曲而缺少 `font-size` 属性时，按 `viewBox` 与自然宽度比例推算基准字号；
 * 3. 与 `<svg>` 上可能已有的 `class`/`style` 属性合并，杜绝生成重复 `style="..."` 导致浏览器忽略归一化宽度；
 * 4. 保留 `1.1` 系数以精确对齐 `.katex-display { font-size: 0.92em }`（`0.92 × 1.21 ≈ 1.113em`）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function formatTikzFigure(svgText) {
  const openTagMatch = String(svgText ?? '').match(/<svg\b[^>]*>/i)
  if (!openTagMatch) {
    return `<figure class="tikz-diagram">${svgText}<figcaption>交换图</figcaption></figure>`
  }
  const openTag = openTagMatch[0]
  const widthMatch = openTag.match(/\bwidth="([\d.]+)(pt|px)?"/i)
  const rawWidth = widthMatch ? Number(widthMatch[1]) : 320
  const widthUnit = (widthMatch?.[2] ?? 'px').toLowerCase()
  const naturalWidth = widthUnit === 'pt' ? Number((rawWidth * (96 / 72)).toFixed(3)) : rawWidth

  const viewBoxMatch = openTag.match(/\bviewBox="[^\s"]+\s+[^\s"]+\s+([\d.]+)/i)
  const viewBoxWidth = viewBoxMatch ? Number(viewBoxMatch[1]) : rawWidth

  const fontSizes = [...svgText.matchAll(/\bfont-size="([\d.]+)"/g)]
    .map((m) => Number(m[1]))
    .filter((n) => Number.isFinite(n) && n > 0)

  let mainFontSize = 10
  if (fontSizes.length > 0) {
    mainFontSize = Math.max(10, ...fontSizes)
  } else if (widthUnit !== 'pt' && naturalWidth > 0 && viewBoxWidth > 0) {
    const estimated = 10 * (viewBoxWidth / (naturalWidth * 0.75))
    mainFontSize = Number.isFinite(estimated) ? Math.min(20, Math.max(10, estimated)) : 10
  }

  const normalizedWidth = ((viewBoxWidth / mainFontSize) * 1.1).toFixed(3)
  const extraStyle = `--tikz-natural-width:${naturalWidth}px;--tikz-normalized-width:${normalizedWidth}em`

  let nextOpenTag = openTag
  if (/\bclass="([^"]*)"/i.test(nextOpenTag)) {
    nextOpenTag = nextOpenTag.replace(/\bclass="([^"]*)"/i, (_, existing) => {
      const classes = existing.split(/\s+/).filter(Boolean)
      if (!classes.includes('tikz-svg')) {
        classes.push('tikz-svg')
      }
      return `class="${classes.join(' ')}"`
    })
  } else {
    nextOpenTag = nextOpenTag.replace(/^<svg\b/i, '<svg class="tikz-svg"')
  }

  if (!/\brole=/i.test(nextOpenTag)) {
    nextOpenTag = nextOpenTag.replace(/^<svg\b/i, '<svg role="img"')
  }
  if (!/\baria-label=/i.test(nextOpenTag)) {
    nextOpenTag = nextOpenTag.replace(/^<svg\b/i, '<svg aria-label="交换图"')
  }

  if (/\bstyle="([^"]*)"/i.test(nextOpenTag)) {
    nextOpenTag = nextOpenTag.replace(/\bstyle="([^"]*)"/i, (_, existing) => {
      const cleaned = existing.trim().replace(/;+$/, '')
      return `style="${cleaned ? `${cleaned};` : ''}${extraStyle}"`
    })
  } else {
    nextOpenTag = nextOpenTag.replace(/>$/, ` style="${extraStyle}">`)
  }

  const decorated = svgText.slice(0, openTagMatch.index)
    + nextOpenTag
    + svgText.slice(openTagMatch.index + openTag.length)
  return `<figure class="tikz-diagram">${decorated}<figcaption>交换图</figcaption></figure>`
}

// ============================================================================
// 5. 片段定位（复用第 1 层代码区扫描器）与跨目录资源/引用/嵌入解析
// 保障功能：
// - `findFragmentTargetLine` 与 `extractEmbeddedFragment` 复用 `scanCodeRegions`，跳过代码块里的 `#` 与 4 反引号内示例；
// - 跨目录嵌入维护基准目录栈与循环检测，已发布文章/分类附件走规范网址并记 `route:` 依赖，
//   非文章公共附件登记到 `extraAssets` 供复制到 `_embedded/`，同时统一处理 Markdown 图片、双括号图片与原始 HTML `<img>`；
// - 严格拦截草稿内容与草稿目录附件泄漏到公开页面。
// 最后修改：第 114 轮对话（2026-12-22 04:38）
// ============================================================================

/**
 * 内部辅助：用第 1 层 `scanCodeRegions` 收集全部围栏与缩进代码块覆盖的行号集合。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function collectCodeBlockLines(markdown) {
  const codeLines = new Set()
  for (const region of scanCodeRegions(markdown)) {
    if (region.type === 'fence' || region.type === 'indented') {
      for (let line = region.startLine; line <= region.endLine; line += 1) {
        codeLines.add(line)
      }
    }
  }
  return codeLines
}

/**
 * 内部辅助：在 Markdown 文档非代码块行中定位目标标题或 `^block-id` 所在行号。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function findFragmentTargetLine(markdown, fragment) {
  if (!fragment) {
    return -1
  }
  const src = String(markdown)
  const lines = src.split(/\r?\n/)
  const codeLines = collectCodeBlockLines(src)

  const blockMatch = fragment.match(/\^([a-zA-Z0-9_-]+)$/)
  if (blockMatch) {
    const re = new RegExp(`\\s\\^${blockMatch[1]}\\s*$`)
    for (let i = 0; i < lines.length; i += 1) {
      if (codeLines.has(i)) {
        continue
      }
      if (re.test(lines[i])) {
        return i
      }
    }
    return -1
  }

  for (let i = 0; i < lines.length; i += 1) {
    if (codeLines.has(i) || !/^#{1,6}\s+/.test(lines[i])) {
      continue
    }
    const explicit = lines[i].match(/\{([^}]+)\}\s*$/)?.[1]?.match(/(?:^|\s)#([a-zA-Z][\w-]*)/)?.[1]
    if (explicit === fragment) {
      return i
    }
  }

  const targetSlug = mpeHeadingSlug(fragment)
  for (let i = 0; i < lines.length; i += 1) {
    if (codeLines.has(i) || !/^#{1,6}\s+/.test(lines[i])) {
      continue
    }
    const text = lines[i].replace(/^#{1,6}\s+/, '').replace(/\s*\{[^}]+\}\s*$/, '').trim()
    if (mpeHeadingSlug(text) === fragment || mpeHeadingSlug(text) === targetSlug) {
      return i
    }
  }
  return -1
}

/**
 * 内部辅助：按 `#标题` 或 `^block-id` 提取被嵌入 Markdown 文档中的目标章节或段落（复用 `scanCodeRegions` 跳过代码块）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function extractEmbeddedFragment(markdown, hash, blockRef) {
  const raw = blockRef || (hash ? hash.slice(1) : '')
  if (!raw) {
    return markdown
  }
  let decoded = raw
  try {
    decoded = decodeURIComponent(raw)
  } catch {
    decoded = raw
  }
  const lineIndex = findFragmentTargetLine(markdown, decoded)
  if (lineIndex < 0) {
    throw new Error(`${decoded.startsWith('^') ? 'Block reference' : 'Heading'} not found: ${decoded.replace(/^\^/, '')}`)
  }
  const lines = markdown.split(/\r?\n/)
  if (decoded.startsWith('^')) {
    let start = lineIndex
    while (start > 0 && lines[start - 1].trim() !== '') {
      start -= 1
    }
    let end = lineIndex
    while (end < lines.length - 1 && lines[end + 1].trim() !== '') {
      end += 1
    }
    const para = lines.slice(start, end + 1)
    para[lineIndex - start] = para[lineIndex - start].replace(/\s\^[a-zA-Z0-9_-]+\s*$/, '')
    return para.join('\n')
  }

  const codeLines = collectCodeBlockLines(markdown)
  const level = lines[lineIndex].match(/^(#{1,6})\s/)?.[1].length ?? 1
  let end = lines.length
  for (let i = lineIndex + 1; i < lines.length; i += 1) {
    if (codeLines.has(i)) {
      continue
    }
    const heading = lines[i].match(/^(#{1,6})\s/)
    if (heading && heading[1].length <= level) {
      end = i
      break
    }
  }
  return lines.slice(lineIndex, end).join('\n')
}

/**
 * 内部辅助：格式化无别名双括号引用的展示文本。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function formatWikilinkDisplay(raw) {
  const hashIdx = raw.indexOf('#')
  const blockIdx = raw.indexOf('^')
  if (hashIdx < 0 && blockIdx < 0) {
    return raw
  }
  if (hashIdx < 0) {
    return [raw.slice(0, blockIdx), raw.slice(blockIdx)].filter(Boolean).join(' > ')
  }
  if (blockIdx < 0) {
    return [raw.slice(0, hashIdx), raw.slice(hashIdx + 1)].filter(Boolean).join(' > ')
  }
  if (blockIdx < hashIdx) {
    return [raw.slice(0, blockIdx), raw.slice(blockIdx, hashIdx), raw.slice(hashIdx + 1)].filter(Boolean).join(' > ')
  }
  return [raw.slice(0, hashIdx), raw.slice(hashIdx + 1, blockIdx), raw.slice(blockIdx)].filter(Boolean).join(' > ')
}

/**
 * 内部辅助：在行内文本中查找 `[[...]]` 闭合位置（不跨行且跳过反斜杠转义）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function findWikilinkClose(src, start) {
  let idx = start
  while (idx < src.length) {
    if (src[idx] === '\n') {
      return -1
    }
    if (src[idx] === '\\') {
      idx += 1
    } else if (src.startsWith(']]', idx)) {
      return idx
    }
    idx += 1
  }
  return -1
}

/**
 * 内部辅助：统一将相对本地资源路径（来自 Markdown 图片、`![[img]]` 或原始 HTML `<img>`）解析为最终可访问的网页地址。
 *
 * 规则：
 * 1. 位于宿主文章/分类目录内部：保留相对宿主路径，随宿主目录一起复制；
 * 2. 位于其他已发布文章或分类目录内部：直接指向对方规范网址并登记 `route:` 依赖（草稿目录资源禁止被公开页面引用）；
 * 3. 位于 `content/public/` 内部：指向站点根下对应公共路径并登记精确大小写 `file:` 依赖；
 * 4. 位于 `content/` 内其他公共目录（非文章/非分类）：登记到 `env.extraAssets`（由构建器复制到宿主 `_embedded/`）并登记精确大小写 `file:` 依赖。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function resolveAssetUrl(rawSrc, env) {
  const srcText = String(rawSrc ?? '').trim()
  if (!srcText || srcText.startsWith('/') || srcText.startsWith('#') || srcText.startsWith('?') || EXTERNAL_SCHEME_RE.test(srcText)) {
    return { changed: false, url: srcText, blocked: false }
  }

  const splitIdx = srcText.search(/[?#]/)
  const rawPath = splitIdx >= 0 ? srcText.slice(0, splitIdx) : srcText
  const suffix = splitIdx >= 0 ? srcText.slice(splitIdx) : ''
  if (!rawPath) {
    return { changed: false, url: srcText, blocked: false }
  }

  const decoded = decodeLocalPath(rawPath)
  const absAsset = path.resolve(path.dirname(env.sourceFile), decoded)
  const hostDir = path.dirname(env.hostFile)
  const contentRoot = path.join(env.siteRoot, 'content')
  const publicRoot = path.join(contentRoot, 'public')

  if (isPathInside(hostDir, absAsset)) {
    const rel = posixPath(path.relative(hostDir, absAsset))
    env.localAssets?.add(rel)
    const encoded = `${encodeRelativePathSegments(rel)}${suffix}`
    return { changed: encoded !== srcText, url: encoded, blocked: false }
  }

  const owner = env.lookupAssetOwner?.(absAsset) ?? null
  if (owner) {
    if (owner.draft && !env.sourceIsDraft) {
      env.trackDep?.(`route:${foldPath(owner.file)}`)
      return { changed: true, url: '', blocked: true, reason: '公开页面不能引用草稿目录内的资源' }
    }
    env.trackDep?.(`route:${foldPath(owner.file)}`)
    const relInOwner = posixPath(path.relative(owner.dir, absAsset))
    const ownerRoute = owner.route.endsWith('/') ? owner.route : `${owner.route}/`
    const targetUrl = `${prefixRouteWithBase(`${ownerRoute}${encodeRelativePathSegments(relInOwner)}`, env.basePath)}${suffix}`
    return { changed: true, url: targetUrl, blocked: false }
  }

  if (isPathInside(publicRoot, absAsset)) {
    env.trackDep?.(`file:${absAsset}`)
    const relInPublic = posixPath(path.relative(publicRoot, absAsset))
    const targetUrl = `${prefixRouteWithBase(`/${encodeRelativePathSegments(relInPublic)}`, env.basePath)}${suffix}`
    return { changed: true, url: targetUrl, blocked: false }
  }

  if (isPathInside(contentRoot, absAsset)) {
    env.trackDep?.(`file:${absAsset}`)
    const hashPrefix = sha256(foldPath(absAsset)).slice(0, 10)
    const baseName = path.basename(absAsset)
    const destName = `${hashPrefix}-${baseName}`
    const relDest = `_embedded/${destName}`
    env.extraAssets?.set(relDest, { src: absAsset, relDest })
    return { changed: true, url: `_embedded/${encodeURIComponent(destName)}${suffix}`, blocked: false }
  }

  return { changed: false, url: srcText, blocked: false }
}

/**
 * 内部辅助：改写 HTML 块或行内 HTML 中 `<img src="...">` 的相对路径（跳过注释与代码标签）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function rewriteHtmlImageSources(md, html, env) {
  return transformHtmlOutsideProtected(html, (masked) =>
    masked.replace(/<img\b([^>]*?)>/gi, (fullTag, attrs) => {
      const srcMatch = attrs.match(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i)
      if (!srcMatch) {
        return fullTag
      }
      const rawSrc = srcMatch[1] ?? srcMatch[2] ?? srcMatch[3] ?? ''
      const resolved = resolveAssetUrl(rawSrc, env)
      if (resolved.blocked) {
        return `<span class="wikilink-embed-content wikilink-embed-error">${md.utils.escapeHtml(resolved.reason)}</span>`
      }
      if (!resolved.changed) {
        return fullTag
      }
      const nextAttrs = attrs.replace(
        /\bsrc\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/i,
        `src="${md.utils.escapeHtml(resolved.url)}"`
      )
      return `<img${nextAttrs}>`
    })
  )
}

/**
 * 内部辅助：渲染站内 `[[wikilink]]` 链接并登记 `route:` 依赖（兼容同文章 `[[#标题]]` 与草稿防泄漏）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function renderWikilink(md, rawContent, env) {
  const parsed = parseWikilinkRaw(rawContent)
  const targetFile = resolveWikilinkPath(parsed.target, env.sourceFile, env.siteRoot)
  const targetInfo = env.lookupTarget?.(targetFile) ?? null
  const assetOwner = env.lookupAssetOwner?.(targetFile) ?? null
  env.trackDep?.(`route:${foldPath(targetFile)}`)
  if (assetOwner) {
    env.trackDep?.(`route:${foldPath(assetOwner.file)}`)
  }
  env.wikilinks.push({ raw: rawContent, targetFile, embedded: false })

  const isSameSelf = !parsed.target
  if (!isSameSelf && assetOwner?.draft && !env.sourceIsDraft) {
    return '<span class="wikilink-embed-content wikilink-embed-error">公开页面不能引用草稿目录内的资源</span>'
  }
  const contentRoot = path.join(env.siteRoot, 'content')
  const isContentMd = isPathInside(contentRoot, targetFile) && MARKDOWN_EXTS.has(path.extname(targetFile).toLowerCase())
  let href = ''
  let isMissing = false

  if (isSameSelf) {
    const selfBody = env.sourceMarkdown ?? targetInfo?.body ?? ''
    const anchor = computeAnchor(selfBody, parsed.hash, parsed.blockRef)
    href = anchor ? `#${encodeURIComponent(anchor)}` : '#'
    isMissing = false
  } else if (targetInfo) {
    const anchor = computeAnchor(targetInfo.body, parsed.hash, parsed.blockRef)
    href = prefixRouteWithBase(targetInfo.route, env.basePath) + (anchor ? `#${encodeURIComponent(anchor)}` : '')
  } else if (isContentMd) {
    // 指向草稿或尚未创建的站内文档时，不暴露磁盘目录路径，统一按缺页链接处理。
    const missingSlug = path.basename(targetFile, path.extname(targetFile))
    const anchor = parsed.blockRef ? parsed.blockRef.slice(1) : (parsed.hash ? mpeHeadingSlug(parsed.hash.slice(1)) : '')
    href = prefixRouteWithBase(`/articles/${encodeURIComponent(missingSlug)}/`, env.basePath) + (anchor ? `#${encodeURIComponent(anchor)}` : '')
    isMissing = true
  } else {
    const rel = posixPath(path.relative(path.dirname(env.sourceFile), targetFile))
    const resolvedAsset = resolveAssetUrl(rel, env)
    const anchor = parsed.blockRef ? parsed.blockRef.slice(1) : (parsed.hash ? mpeHeadingSlug(parsed.hash.slice(1)) : '')
    if (resolvedAsset.blocked) {
      return `<span class="wikilink-embed-content wikilink-embed-error">${md.utils.escapeHtml(resolvedAsset.reason)}</span>`
    }
    href = resolvedAsset.url + (anchor ? `#${encodeURIComponent(anchor)}` : '')
    isMissing = !fs.existsSync(targetFile)
  }

  const display = parsed.hasAlias ? parsed.display : formatWikilinkDisplay(parsed.display)
  const missingClass = isMissing ? ' is-missing' : ''
  return `<a class="internal-reference${missingClass}" href="${md.utils.escapeHtml(href)}">${md.utils.escapeHtml(display)}</a>`
}

/**
 * 内部辅助：渲染 `![[embed]]` 嵌入内容（限制 3 层、拦截循环嵌入、切换基准目录、隔离脚注 ID、拦截草稿与越界文件）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function renderEmbed(md, rawContent, env) {
  const depth = env.__embedDepth ?? 0
  if (depth >= MAX_EMBED_DEPTH) {
    return `<div class="wikilink-embed-content wikilink-embed-error">嵌入层级超过上限（${MAX_EMBED_DEPTH}）：${md.utils.escapeHtml(rawContent)}</div>`
  }
  const parsed = parseWikilinkRaw(rawContent)
  if (/^https?:\/\//i.test(parsed.target)) {
    return `<div class="wikilink-embed-content wikilink-embed-error">不支持嵌入远程地址：${md.utils.escapeHtml(parsed.target)}</div>`
  }
  const targetFile = resolveWikilinkPath(parsed.target, env.sourceFile, env.siteRoot)
  const foldedTarget = foldPath(targetFile)
  env.wikilinks.push({ raw: rawContent, targetFile, embedded: true })
  env.trackDep?.(`file:${targetFile}`)
  env.trackDep?.(`route:${foldedTarget}`)

  if (env.__embedStack?.has(foldedTarget)) {
    return `<div class="wikilink-embed-content wikilink-embed-error">检测到循环嵌入：${md.utils.escapeHtml(parsed.target || path.basename(targetFile))}</div>`
  }

  const contentRoot = path.join(env.siteRoot, 'content')
  if (!isPathInside(contentRoot, targetFile)) {
    return `<div class="wikilink-embed-content wikilink-embed-error">禁止嵌入 content 目录之外的文件：${md.utils.escapeHtml(parsed.target)}</div>`
  }
  const targetInfo = env.lookupTarget?.(targetFile, { includeDrafts: true }) ?? null
  const assetOwner = env.lookupAssetOwner?.(targetFile) ?? null
  if (assetOwner) {
    env.trackDep?.(`route:${foldPath(assetOwner.file)}`)
  }
  // Why: 必须在任何扩展名分流（含图片/二进制/辅助 .md/.txt）之前先拦住草稿主文件与草稿目录内全部文件，绝不泄漏草稿内容或路径。
  if ((targetInfo?.draft || assetOwner?.draft) && !env.sourceIsDraft) {
    return '<div class="wikilink-embed-content wikilink-embed-error">公开页面不能嵌入草稿内容</div>'
  }
  const ext = path.extname(targetFile).toLowerCase()
  if (IMAGE_EXT_RE.test(ext)) {
    const relFromCurrent = posixPath(path.relative(path.dirname(env.sourceFile), targetFile))
    const resolved = resolveAssetUrl(relFromCurrent, env)
    if (resolved.blocked) {
      return `<div class="wikilink-embed-content wikilink-embed-error">${md.utils.escapeHtml(resolved.reason)}</div>`
    }
    return `<span class="wikilink-embed-content"><img src="${md.utils.escapeHtml(resolved.url)}" alt="${md.utils.escapeHtml(parsed.display)}" loading="lazy"></span>`
  }
  if (BINARY_EXTS.has(ext)) {
    return `<div class="wikilink-embed-content wikilink-embed-error">不能直接嵌入二进制文件：${md.utils.escapeHtml(parsed.target)}</div>`
  }
  if (!fs.existsSync(targetFile)) {
    return `<div class="wikilink-embed-content wikilink-embed-error">找不到要嵌入的文件：${md.utils.escapeHtml(parsed.target)}</div>`
  }
  const rawText = fs.readFileSync(targetFile, 'utf8')
  if (!MARKDOWN_EXTS.has(ext)) {
    // 清洗 NUL 字符，防止外部纯文本意外碰撞 BASE_PATH_PLACEHOLDER
    const safeRaw = rawText.replaceAll('\u0000', '\uFFFD')
    return `<div class="wikilink-embed-content"><pre><code>${md.utils.escapeHtml(safeRaw)}</code></pre></div>`
  }
  try {
    const embeddedBody = matter(rawText).content
    const fragment = extractEmbeddedFragment(embeddedBody, parsed.hash, parsed.blockRef)
    const counterBox = env.__embedCounterBox ?? { count: 0 }
    counterBox.count += 1
    const embedId = `emb${counterBox.count}`
    const nextStack = new Set(env.__embedStack ?? [])
    nextStack.add(foldedTarget)
    // 显式构造子文档 env，严禁浅拷贝父文档的 footnotes/references/abbreviations 等插件状态，防止跨文档串扰。
    const childEnv = {
      sourceFile: targetFile,
      hostFile: env.hostFile,
      sourceMarkdown: embeddedBody,
      siteRoot: env.siteRoot,
      basePath: env.basePath,
      lookupTarget: env.lookupTarget,
      lookupAssetOwner: env.lookupAssetOwner,
      trackDep: env.trackDep,
      skipTikzSvg: env.skipTikzSvg,
      allowTikzErrorPlaceholder: env.allowTikzErrorPlaceholder,
      sourceIsDraft: env.sourceIsDraft,
      docId: embedId,
      toc: env.toc,
      tikzBlocks: env.tikzBlocks,
      tikzErrors: env.tikzErrors,
      localAssets: env.localAssets,
      extraAssets: env.extraAssets,
      wikilinks: env.wikilinks,
      mathErrors: env.mathErrors,
      __usedSlugs: env.__usedSlugs,
      __embedDepth: depth + 1,
      __embedCounterBox: counterBox,
      __embedStack: nextStack
    }
    return `<div class="wikilink-embed-content">${md.render(fragment, childEnv)}</div>`
  } catch (error) {
    return `<div class="wikilink-embed-content wikilink-embed-error">${md.utils.escapeHtml(String(error))}</div>`
  }
}

/**
 * 内部辅助：根据目标文档正文与 `#标题` / `^block-id` 计算实际网页锚点 ID。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function computeAnchor(markdown, hash, blockRef) {
  if (blockRef) {
    return blockRef.slice(1)
  }
  if (!hash) {
    return ''
  }
  let decoded = hash.slice(1)
  try {
    decoded = decodeURIComponent(decoded)
  } catch {
    // 畸形编码保留原样
  }
  if (!markdown) {
    return mpeHeadingSlug(decoded)
  }
  const idx = findFragmentTargetLine(markdown, decoded)
  if (idx < 0) {
    return mpeHeadingSlug(decoded)
  }
  const line = markdown.split(/\r?\n/)[idx]
  const explicit = line.match(/\{([^}]+)\}\s*$/)?.[1]?.match(/(?:^|\s)#([a-zA-Z][\w-]*)/)?.[1]
  if (explicit) {
    return explicit
  }
  return mpeHeadingSlug(line.replace(/^#{1,6}\s+/, '').replace(/\s*\{[^}]+\}\s*$/, '').trim())
}

// ============================================================================
// 6. 唯一 Markdown 编译器工厂与搜索纯文本/递归 TikZ 提取
// 保障功能：
// - 单次渲染标题（不重复报公式错、不产生目录嵌套链接）并支持段落任意行尾 `^block-id`；
// - 正确识别 `\![[...]]` 与 `\[[...]]` 转义，避免转义失效；
// - 复用第 1 层 `scanCodeRegions` 与 `replaceMarkdownLinks` 提取搜索纯文本并剥离纯 LaTeX 命令；
// - `extractAllTikzBlocks` 支持递归提取被嵌入非文章 `.md` 中的 TikZ 围栏。
// 最后修改：第 114 轮对话（2026-12-22 04:38）
// ============================================================================

/**
 * 创建全站唯一的 Markdown 编译器实例（封装语法插件、MPE 数学规则、标题单次渲染、跨目录嵌入与 TikZ 渲染）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 *
 * @param {{ tikzDir?: string, enableHighlight?: boolean }} [options]
 * @returns {Promise<{
 *   compileDocument: (params: {
 *     markdown: string,
 *     title?: string,
 *     sourceFile: string,
 *     siteRoot: string,
 *     basePath?: string,
 *     lookupTarget?: Function,
 *     lookupAssetOwner?: Function,
 *     trackDep?: Function,
 *     skipTikzSvg?: boolean,
 *     allowTikzErrorPlaceholder?: boolean,
 *     sourceIsDraft?: boolean
 *   }) => {
 *     html: string,
 *     titleHtml: string,
 *     toc: Array<{ level: number, id: string, text: string, html: string }>,
 *     tikzBlocks: Record<string, { tex: string, info: string, sourceFile: string }>,
 *     tikzHashes: string[],
 *     tikzErrors: Array<{ hash: string, sourceFile: string, error: string }>,
 *     localAssets: string[],
 *     extraAssets: Array<{ src: string, relDest: string }>,
 *     wikilinks: Array<{ raw: string, targetFile: string, embedded: boolean }>,
 *     mathErrors: Array<{ error: string, formula: string, displayMode: boolean }>,
 *     searchText: string
 *   },
 *   renderTitleHtml: (rawTitle: string, options?: { mathErrors?: Array<{ error: string, formula: string, displayMode: boolean }> }) => string
 * }>}
 */
export async function createCompiler({ tikzDir, enableHighlight = true } = {}) {
  let highlighter = null
  if (enableHighlight) {
    highlighter = await createHighlighter({
      themes: ['github-light'],
      langs: ['python', 'bash', 'javascript', 'yaml', 'json', 'markdown']
    })
  }

  const md = new MarkdownIt({
    html: true,
    breaks: true,
    typographer: false,
    linkify: false,
    highlight(code, lang) {
      if (!highlighter || !lang) {
        return ''
      }
      const normalized = lang.trim().toLowerCase()
      const loaded = highlighter.getLoadedLanguages()
      if (!loaded.includes(normalized)) {
        return ''
      }
      return highlighter.codeToHtml(code, { lang: normalized, theme: 'github-light' })
    }
  })

  md.use(MarkdownItFootnote)
  md.use(MarkdownItSub)
  md.use(MarkdownItSup)
  md.use(MarkdownItDeflist)
  md.use(MarkdownItAbbr)
  md.use(MarkdownItMark)

  // 数学规则注册在 escape 之前，确保 $A[X]$ 等公式绝不被其他行内语法破坏；
  // 块级数学规则绝不列入 'paragraph'，彻底防止行尾接 $$ 的段落被闭合行的 $$ 错误腰斩。
  md.inline.ruler.before('escape', 'math_inline', mpeMathInline)
  md.block.ruler.before('lheading', 'mpe_math_block', mpeMathBlock, {
    alt: ['reference', 'blockquote', 'list']
  })
  md.renderer.rules.math_inline = (tokens, idx, _opts, env) =>
    renderKatexFormula(md, tokens[idx].content ?? '', Boolean(tokens[idx].meta?.displayMode), env)
  md.renderer.rules.math_block = (tokens, idx, _opts, env) =>
    renderKatexFormula(md, tokens[idx].content ?? '', true, env)

  const defaultHtmlBlock = md.renderer.rules.html_block
  md.renderer.rules.html_block = (tokens, idx, options, env, self) => {
    const html = defaultHtmlBlock ? defaultHtmlBlock(tokens, idx, options, env, self) : tokens[idx].content
    const withMath = renderMathInsideHtmlBlock(html, (formula, display) => renderKatexFormula(md, formula, display, env))
    return rewriteHtmlImageSources(md, withMath, env)
  }

  const defaultHtmlInline = md.renderer.rules.html_inline
  md.renderer.rules.html_inline = (tokens, idx, options, env, self) => {
    const html = defaultHtmlInline ? defaultHtmlInline(tokens, idx, options, env, self) : tokens[idx].content
    return rewriteHtmlImageSources(md, html, env)
  }

  // 仅允许 GFM 规范中列表项开头的 [ ] / [x] / [X] 渲染为任务复选框，绝不误伤正文与公式中的 [X]。
  md.core.ruler.after('inline', 'gfm_task_list_only', (state) => {
    const tokens = state.tokens
    for (let i = 2; i < tokens.length; i += 1) {
      if (tokens[i].type !== 'inline' || tokens[i - 1].type !== 'paragraph_open' || tokens[i - 2].type !== 'list_item_open') {
        continue
      }
      const first = tokens[i].children?.[0]
      if (!first || first.type !== 'text') {
        continue
      }
      const match = first.content.match(/^\[([ xX])\]\s+/)
      if (!match) {
        continue
      }
      first.content = first.content.slice(match[0].length)
      const box = new state.Token('html_inline', '', 0)
      box.content = `<input class="task-list-checkbox" type="checkbox" disabled${match[1] !== ' ' ? ' checked' : ''}> `
      tokens[i].children.unshift(box)
    }
  })

  // 标题单次渲染 + 目录收集 + 段落任意行尾 ^block-id 锚点注入。
  md.core.ruler.after('inline', 'blog_headings_and_block_ids', (state) => {
    const env = state.env
    const usedSlugs = env.__usedSlugs ?? (env.__usedSlugs = new Map())
    const tokens = state.tokens

    for (let i = 0; i < tokens.length; i += 1) {
      const token = tokens[i]
      if (token.type === 'heading_open' && tokens[i + 1]?.type === 'inline') {
        const inline = tokens[i + 1]
        const level = Number(token.tag.slice(1))
        const explicitId = extractExplicitHeadingId(inline)
        const plain = headingPlainText(inline.children)
        const baseSlug = explicitId || mpeHeadingSlug(plain) || 'section'
        const count = usedSlugs.get(baseSlug) ?? 0
        usedSlugs.set(baseSlug, count + 1)
        const id = count === 0 ? baseSlug : `${baseSlug}-${count}`
        token.attrSet('id', id)

        // 只渲染一次标题行内内容，同时服务正文 <h2>..<h4> 与右侧目录，防止公式报错翻倍，并剥离目录内 <a> 防止嵌套链接。
        const renderedHeadingHtml = md.renderer.renderInline(inline.children ?? [], md.options, env)
        if (!env.__embedDepth && level >= 2 && level <= 4) {
          env.toc.push({ level, id, text: plain, html: stripAnchorTags(renderedHeadingHtml) })
        }

        const anchorHtml = ` <a class="header-anchor" href="#${encodeURIComponent(id)}" aria-label="${md.utils.escapeHtml(plain)}">#</a>`
        // Why: 使用专用透传 token 而非 html_inline，防止渲染阶段再次经过 rewriteHtmlImageSources 把标题内图片二次改写。
        const preRendered = new state.Token('blog_heading_html', '', 0)
        preRendered.content = `${renderedHeadingHtml}${anchorHtml}`
        inline.children = [preRendered]
        continue
      }

      if (token.type === 'inline' && token.children?.length) {
        const nextChildren = []
        for (let cIdx = 0; cIdx < token.children.length; cIdx += 1) {
          const child = token.children[cIdx]
          const nextChild = token.children[cIdx + 1]
          const atLineEnd = cIdx === token.children.length - 1
            || nextChild?.type === 'softbreak'
            || nextChild?.type === 'hardbreak'

          if (child.type === 'text' && atLineEnd) {
            const match = child.content.match(/^(.*?)\s+\^([a-zA-Z0-9_-]+)\s*$/)
            if (match) {
              child.content = match[1]
              nextChildren.push(child)
              const span = new state.Token('html_inline', '', 0)
              span.content = ` <span id="${md.utils.escapeHtml(match[2])}" class="block-id"></span>`
              nextChildren.push(span)
              continue
            }
          }
          nextChildren.push(child)
        }
        token.children = nextChildren
      }
    }
  })

  md.renderer.rules.blog_heading_html = (tokens, idx) => tokens[idx].content

  // MPE 原生 wikilink 与嵌入规则（注册在 escape/backticks 之后、link/image 之前，避免 [[链接]](说明) 被抢先解析，同时保留 \![[...]] 转义）。
  md.inline.ruler.before('link', 'mpe_wikilink', (state, silent) => {
    const pos = state.pos
    if (isBackslashEscaped(state.src, pos)) {
      return false
    }
    // Why: 遇到 `\![[foo]]` 时，前面的 `escape` 规则已消费 `\!`，此时 state.pos 停在 `[[`；
    // 检查前一个字符是否为被奇数个反斜杠转义的 `!`，若是则保持字面输出而不把 `[[foo]]` 错解析成链接。
    if (pos >= 2 && state.src[pos - 1] === '!' && isBackslashEscaped(state.src, pos - 1)) {
      return false
    }

    const embedded = state.src.startsWith('![[', pos)
    const open = embedded ? pos + 1 : pos
    if (!state.src.startsWith('[[', open)) {
      return false
    }
    const close = findWikilinkClose(state.src, open + 2)
    if (close < 0) {
      return false
    }
    const content = state.src.slice(open + 2, close)
    if (!content) {
      return false
    }
    if (!silent) {
      const token = state.push(embedded ? 'mpe_embed' : 'mpe_wikilink', '', 0)
      token.content = content
    }
    state.pos = close + 2
    return true
  })

  md.renderer.rules.mpe_wikilink = (tokens, idx, _opts, env) => renderWikilink(md, tokens[idx].content, env)
  md.renderer.rules.mpe_embed = (tokens, idx, _opts, env) => renderEmbed(md, tokens[idx].content, env)

  // 普通 Markdown 相对链接统一解析：跨目录嵌入时按当前文件基准目录改写指向文章/分类/公共附件的相对 href，并拦住草稿目录泄漏。
  const defaultLinkOpen = md.renderer.rules.link_open ?? ((tokens, idx, opts, _env, self) => self.renderToken(tokens, idx, opts))
  md.renderer.rules.link_open = (tokens, idx, opts, env, self) => {
    const token = tokens[idx]
    const href = token.attrGet('href')
    if (
      href
      && !href.startsWith('/')
      && !href.startsWith('#')
      && !href.startsWith('?')
      && !href.startsWith('//')
      && !EXTERNAL_SCHEME_RE.test(href)
    ) {
      const splitIdx = href.search(/[?#]/)
      const rawPath = splitIdx >= 0 ? href.slice(0, splitIdx) : href
      const suffix = splitIdx >= 0 ? href.slice(splitIdx) : ''
      if (rawPath) {
        const decoded = decodeLocalPath(rawPath)
        const absTarget = path.resolve(path.dirname(env.sourceFile), decoded)
        const contentRoot = path.join(env.siteRoot, 'content')
        const ext = path.extname(absTarget).toLowerCase()

        const markDraftBlockedLink = () => {
          token.attrSet('href', '#')
          token.attrJoin('class', 'internal-reference')
          token.attrJoin('class', 'is-missing')
          token.attrSet('title', '公开页面不能引用草稿目录内的资源')
        }

        if (isPathInside(contentRoot, absTarget) && MARKDOWN_EXTS.has(ext)) {
          const targetInfo = env.lookupTarget?.(absTarget, { includeDrafts: true }) ?? null
          const owner = env.lookupAssetOwner?.(absTarget) ?? null
          env.trackDep?.(`route:${foldPath(absTarget)}`)
          if (owner) {
            env.trackDep?.(`route:${foldPath(owner.file)}`)
          }
          if ((targetInfo?.draft || owner?.draft) && !env.sourceIsDraft) {
            markDraftBlockedLink()
          } else if (targetInfo) {
            const hashIdx = suffix.indexOf('#')
            const queryPart = hashIdx >= 0 ? suffix.slice(0, hashIdx) : suffix
            const hashPart = hashIdx >= 0 ? suffix.slice(hashIdx) : ''
            const anchor = hashPart ? computeAnchor(targetInfo.body, hashPart, '') : ''
            const nextSuffix = `${queryPart}${anchor ? `#${encodeURIComponent(anchor)}` : ''}`
            token.attrSet('href', `${prefixRouteWithBase(targetInfo.route, env.basePath)}${nextSuffix}`)
          }
        } else {
          const resolved = resolveAssetUrl(href, env)
          if (resolved.blocked) {
            markDraftBlockedLink()
          } else if (resolved.changed) {
            token.attrSet('href', resolved.url)
          }
        }
      }
    }
    return defaultLinkOpen(tokens, idx, opts, env, self)
  }

  // 相对图片资源路径统一解析（宿主同目录、跨文章/分类规范网址、公共非文章附件复制到 _embedded/）。
  const defaultImage = md.renderer.rules.image ?? ((tokens, idx, opts, _env, self) => self.renderToken(tokens, idx, opts))
  md.renderer.rules.image = (tokens, idx, opts, env, self) => {
    const token = tokens[idx]
    const src = token.attrGet('src')
    if (src) {
      const resolved = resolveAssetUrl(src, env)
      if (resolved.blocked) {
        return `<span class="wikilink-embed-content wikilink-embed-error">${md.utils.escapeHtml(resolved.reason)}</span>`
      }
      if (resolved.changed) {
        token.attrSet('src', resolved.url)
      }
      if (!/^(?:[a-z]+:|#|\/)/i.test(src)) {
        token.attrSet('loading', 'lazy')
      }
    }
    return defaultImage(tokens, idx, opts, env, self)
  }

  // TikZ 围栏渲染（支持严格报错与预览占位两种模式）。
  const defaultFence = md.renderer.rules.fence
  md.renderer.rules.fence = (tokens, idx, opts, env, self) => {
    const token = tokens[idx]
    if (!isTikzFenceInfo(token.info)) {
      return defaultFence(tokens, idx, opts, env, self)
    }
    const hash = tikzCacheKey(token.content, token.info)
    env.tikzBlocks.set(hash, {
      tex: String(token.content ?? '').replace(/\r\n?/g, '\n').trim(),
      info: token.info,
      sourceFile: env.sourceFile
    })
    if (env.skipTikzSvg) {
      return `<figure class="tikz-diagram" data-tikz-hash="${hash}"></figure>`
    }
    const svgFile = path.join(tikzDir, `${hash}.svg`)
    if (!fs.existsSync(svgFile)) {
      const msg = `缺少 TikZ 缓存图（${hash}.svg），来源：${env.sourceFile}`
      if (env.allowTikzErrorPlaceholder) {
        env.tikzErrors.push({ hash, sourceFile: env.sourceFile, error: msg })
        return `<figure class="tikz-diagram tikz-error" data-tikz-hash="${hash}"><div class="tikz-error-box">交换图编译失败或缺少缓存（${md.utils.escapeHtml(hash)}）</div><figcaption>交换图错误</figcaption></figure>`
      }
      throw new Error(msg)
    }
    return formatTikzFigure(fs.readFileSync(svgFile, 'utf8'))
  }

  const renderTitleHtml = (rawTitle, { mathErrors = null } = {}) => {
    const env = mathErrors ? { mathErrors } : { mathErrors: [] }
    return renderTitleWithInlineMath(md, rawTitle, env)
  }

  return {
    renderTitleHtml,
    compileDocument({
      markdown,
      title = '',
      sourceFile,
      siteRoot,
      basePath = '/',
      lookupTarget,
      lookupAssetOwner,
      trackDep,
      skipTikzSvg = false,
      allowTikzErrorPlaceholder = false,
      sourceIsDraft = false
    }) {
      const env = {
        sourceFile,
        hostFile: sourceFile,
        sourceMarkdown: markdown,
        siteRoot,
        basePath,
        lookupTarget,
        lookupAssetOwner,
        trackDep,
        skipTikzSvg,
        allowTikzErrorPlaceholder,
        sourceIsDraft,
        docId: '',
        toc: [],
        tikzBlocks: new Map(),
        tikzErrors: [],
        localAssets: new Set(),
        extraAssets: new Map(),
        wikilinks: [],
        mathErrors: [],
        __usedSlugs: new Map(),
        __embedDepth: 0,
        __embedCounterBox: { count: 0 },
        __embedStack: new Set([foldPath(sourceFile)])
      }
      const html = md.render(String(markdown ?? ''), env)
      const titleHtml = title ? renderTitleWithInlineMath(md, title, env) : ''
      const searchText = extractSearchableText(markdown)
      return {
        html,
        titleHtml,
        toc: env.toc,
        tikzBlocks: Object.fromEntries(env.tikzBlocks),
        tikzHashes: [...env.tikzBlocks.keys()],
        tikzErrors: env.tikzErrors,
        localAssets: [...env.localAssets],
        extraAssets: [...env.extraAssets.values()],
        wikilinks: env.wikilinks,
        mathErrors: env.mathErrors,
        searchText
      }
    }
  }
}

/**
 * 内部辅助：提取供站内搜索索引使用的纯文本（复用第 1 层 `scanCodeRegions` 剥离 `tikz` 围栏，
 * 清理 HTML 注释、链接目标与纯 LaTeX 排版命令，保留可读正文字词与链接说明文字）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 */
function extractSearchableText(markdown) {
  const source = String(markdown ?? '')
  const regions = scanCodeRegions(source)
  let withoutTikz = ''
  let cursor = 0
  for (const region of regions) {
    if (region.start > cursor) {
      withoutTikz += source.slice(cursor, region.start)
    }
    if (region.type === 'fence' && isTikzFenceInfo(region.info)) {
      withoutTikz += ' '
    } else if (region.type === 'fence') {
      const lines = source.slice(region.start, region.end).split(/\r?\n/)
      withoutTikz += ` ${lines.slice(1, -1).join(' ')} `
    } else {
      withoutTikz += source.slice(region.start, region.end)
    }
    cursor = region.end
  }
  if (cursor < source.length) {
    withoutTikz += source.slice(cursor)
  }

  const noComments = withoutTikz.replace(/<!--[\s\S]*?-->/g, ' ')
  const withLinkLabels = replaceMarkdownLinks(noComments, (link) => link.label)
  return withLinkLabels
    .replace(/!?\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
    .replace(/!?\[\[([^\]]+)\]\]/g, '$1')
    .replace(/\\(?:begin|end)\{[^}]*\}/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[`*_>#|~${}\\]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const TIKZ_TOKENIZER = new MarkdownIt({ html: true })

/**
 * 提取单个 Markdown 文档中的全部 TikZ 围栏；当传入 `siteRoot` 且 `recursive: true` 时，
 * 同时递归扫描被 `![[...]]` 嵌入的站内非草稿 `.md` 文件中的 TikZ 围栏（限制 3 层并防循环）。
 * 最后修改：第 114 轮对话（2026-12-22 04:38）
 *
 * @param {string} markdown Markdown 源文本。
 * @param {string} [sourceFile=''] 当前源文件路径。
 * @param {{ siteRoot?: string, recursive?: boolean, sourceIsDraft?: boolean, lookupTarget?: Function }} [options]
 * @returns {Map<string, { tex: string, info: string, sourceFile: string }>}
 */
export function extractAllTikzBlocks(
  markdown,
  sourceFile = '',
  { siteRoot = '', recursive = false, sourceIsDraft = false, lookupTarget = null, lookupAssetOwner = null } = {}
) {
  const blocks = new Map()
  const ancestors = new Set()
  const seenFragments = new Set()
  const contentRoot = siteRoot ? path.join(siteRoot, 'content') : ''

  const visit = (text, currentFile, depth, fragmentKey = '') => {
    const key = currentFile ? foldPath(currentFile) : ''
    if (key) {
      if (ancestors.has(key)) {
        return
      }
      const fragTag = `${key}|${fragmentKey}`
      if (seenFragments.has(fragTag)) {
        return
      }
      seenFragments.add(fragTag)
      ancestors.add(key)
    }

    try {
      // 直接复用 markdown-it 原生块级词法分析，保证列表/引用缩进剥离与渲染期 fence 哈希 100% 一致。
      for (const token of TIKZ_TOKENIZER.parse(String(text ?? ''), {})) {
        if (token.type !== 'fence' || !isTikzFenceInfo(token.info)) {
          continue
        }
        const tex = String(token.content ?? '').replace(/\r\n?/g, '\n').trim()
        const hash = tikzCacheKey(tex, token.info)
        if (!blocks.has(hash)) {
          blocks.set(hash, { tex, info: token.info, sourceFile: currentFile })
        }
      }

      if (!recursive || !siteRoot || !currentFile || depth >= MAX_EMBED_DEPTH) {
        return
      }
      for (const wiki of findWikilinks(String(text ?? ''))) {
        if (!wiki.embedded || !wiki.target || /^https?:\/\//i.test(wiki.target)) {
          continue
        }
        const targetFile = resolveWikilinkPath(wiki.target, currentFile, siteRoot)
        if (!isPathInside(contentRoot, targetFile)) {
          continue
        }
        const ext = path.extname(targetFile).toLowerCase()
        if (!MARKDOWN_EXTS.has(ext) || !fs.existsSync(targetFile)) {
          continue
        }
        const targetInfo = lookupTarget?.(targetFile, { includeDrafts: true }) ?? null
        const owner = lookupAssetOwner?.(targetFile) ?? null
        if ((targetInfo?.draft || owner?.draft) && !sourceIsDraft) {
          continue
        }
        try {
          const embeddedBody = matter(fs.readFileSync(targetFile, 'utf8')).content
          const fragment = extractEmbeddedFragment(embeddedBody, wiki.hash, wiki.blockRef)
          visit(fragment, targetFile, depth + 1, `${wiki.hash}|${wiki.blockRef}`)
        } catch {
          // 目标片段不存在时留给正式编译期渲染行内嵌入错误提示，此处不中断预提取。
        }
      }
    } finally {
      if (key) {
        ancestors.delete(key)
      }
    }
  }

  visit(markdown, sourceFile, 0, '')
  return blocks
}
