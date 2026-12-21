import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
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
  foldPath,
  isPathInside,
  posixPath,
  withBasePath
} from './model.mjs'
import { isBackslashEscaped } from './markdown-scan.mjs'
import { sha256 } from './build-graph.mjs'
import { parseWikilinkRaw, rebaseRelativeLinks, resolveWikilinkPath } from './rewrite.mjs'

export const COMPILER_VERSION = '2026-12-10-v3'

const MAX_EMBED_DEPTH = 3
const IMAGE_EXT_RE = /^\.(apng|avif|gif|jpeg|jpg|png|svg|bmp|webp|emf)$/i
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

// —— 1. MPE 兼容标题 ID 算法 ——

export function mpeHeadingSlug(heading) {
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

function headingPlainText(tokens) {
  return (tokens ?? [])
    .filter((token) => ['text', 'code_inline', 'math_inline'].includes(token.type))
    .map((token) => token.type === 'math_inline'
      ? `${token.meta?.openTag ?? '$'}${token.content}${token.meta?.closeTag ?? '$'}`
      : token.content)
    .join('')
}

function extractExplicitHeadingId(inlineToken) {
  const children = inlineToken?.children
  if (!children?.length) return ''
  const last = children.at(-1)
  if (last.type !== 'text') return ''
  const match = last.content.match(/\s*\{([^}]+)\}\s*$/)
  if (!match) return ''
  const explicit = match[1].match(/(?:^|\s)#([a-zA-Z][\w-]*)/)?.[1]
  if (!explicit) return ''
  last.content = last.content.slice(0, match.index)
  return explicit
}

// —— 2. MPE 兼容数学公式解析（先切分数学再走普通规则，避免最新版 MPE 的 [X] 复选框错误） ——

function findMathDelimiter(source, delimiter, from) {
  let pos = from
  while (pos < source.length) {
    if (source.startsWith(delimiter, pos)) return pos
    if (source[pos] === '\\') pos += 1
    pos += 1
  }
  return -1
}

function mpeMathInline(state, silent) {
  const src = state.src
  const pos = state.pos
  let openTag = ''
  let displayMode = false
  if (src.startsWith('$$', pos)) {
    openTag = '$$'
    displayMode = true
  } else if (src[pos] === '$') {
    openTag = '$'
  } else {
    return false
  }

  const start = pos + openTag.length
  const end = findMathDelimiter(src, openTag, start)
  if (end < 0) return false
  const content = src.slice(start, end)
  if (!content) return false

  if (!silent) {
    // 保持段落内或引用块内的 $$...$$ 作为行内 token，与 MPE 一致，避免把引用块截断。
    const token = state.push('math_inline', 'math', 0)
    token.content = content.trim()
    token.meta = { openTag, closeTag: openTag, displayMode }
  }
  state.pos = end + openTag.length
  return true
}

function mpeMathBlock(state, startLine, endLine, silent) {
  const pos = state.bMarks[startLine] + state.tShift[startLine]
  if (!state.src.startsWith('$$', pos)) return false
  const start = pos + 2
  const end = findMathDelimiter(state.src, '$$', start)
  if (end < 0) return false

  let nextLine = startLine
  const closeEnd = end + 2
  while (nextLine < endLine && state.bMarks[nextLine] <= closeEnd) nextLine += 1
  if (silent) return true

  const token = state.push('math_block', 'div', 0)
  token.block = true
  token.content = state.src.slice(start, end).trim()
  token.map = [startLine, nextLine]
  token.markup = '$$'

  // 若闭合 $$ 同一行后方紧跟正文（如 `$$...$$同理……` 或 `\end{aligned}$$事实上……`），
  // 将同行剩余正文作为独立行内段落继续解析，既不吞掉正文也不引发 $$ 配对错位。
  const closingLineEnd = state.eMarks[nextLine - 1]
  const trailing = state.src.slice(closeEnd, closingLineEnd).trim()
  if (trailing) {
    const pOpen = state.push('paragraph_open', 'p', 1)
    pOpen.map = [nextLine - 1, nextLine]
    const inline = state.push('inline', '', 0)
    inline.content = trailing
    inline.map = [nextLine - 1, nextLine]
    inline.children = []
    state.push('paragraph_close', 'p', -1)
  }

  state.line = nextLine
  return true
}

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

function renderMathInsideHtmlBlock(html, renderFn) {
  // 先保护 HTML 注释与 <code>/<pre>/<script>/<style>，避免注释或代码内的 $ 触发公式编译。
  const chunks = []
  let output = html.replace(/<!--[\s\S]*?-->|<(code|pre|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, (segment) => {
    const token = `<!--MPE_KEEP_${chunks.length}-->`
    chunks.push(segment)
    return token
  })

  const replaceTag = (text, tag, displayMode) => {
    let result = ''
    let pos = 0
    while (pos < text.length) {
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
      const rendered = renderFn(text.slice(start, end).trim(), displayMode)
      const token = `<!--MPE_KEEP_${chunks.length}-->`
      chunks.push(rendered)
      result += token
      pos = end + tag.length
    }
    return result
  }

  output = replaceTag(output, '$$', true)
  output = replaceTag(output, '$', false)
  return output.replace(/<!--MPE_KEEP_(\d+)-->/g, (_, idx) => chunks[Number(idx)])
}

// —— 3. TikZ 围栏解析与预渲染 ——

export function isTikzFenceInfo(info) {
  return String(info ?? '').trim().split(/[\s{]+/)[0] === 'tikz'
}

function parseFenceAttributes(raw) {
  let text = String(raw ?? '').trim()
  if (text.startsWith('{') && text.endsWith('}')) text = text.slice(1, -1)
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
      while (idx < text.length && !WORD_STOP_RE.test(text[idx])) idx += 1
      token = text.slice(start, idx)
    } else {
      idx += 1
      continue
    }

    if (pendingKey !== undefined) {
      if (quoted) result[pendingKey] = token
      else if (token.toLowerCase() === 'true') result[pendingKey] = true
      else if (token.toLowerCase() === 'false') result[pendingKey] = false
      else result[pendingKey] = Number.isNaN(Number(token)) ? token : Number(token)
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

export function extractTikzOptions(info) {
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

export function tikzCacheKey(source, info) {
  const normalized = String(source ?? '').replace(/\r\n?/g, '\n').trim()
  const options = extractTikzOptions(info)
  const hasOptions = options.texPackages !== undefined
    || options.tikzLibraries !== undefined
    || options.addToPreamble !== undefined
  const payload = hasOptions ? JSON.stringify([options, normalized]) : normalized
  return sha256(payload)
}

function sanitizeRawTikzSvg(rawHtml) {
  // @prinsss/dvi2html 输出的 <text> 标签内可能含未转义的 <（如 i_1 < i_2）及未闭合 <g>，
  // 先转义文本内容再用 JSDOM 与 SVGO 规范化。
  const escaped = rawHtml.replace(/(<text\b[^>]*>)([\s\S]*?)(<\/text>)/g, (_, open, body, close) => {
    const safe = body.replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    return `${open}${safe}${close}`
  })
  const dom = new JSDOM('<!DOCTYPE html>')
  const fragment = dom.window.document.createRange().createContextualFragment(escaped)
  const svg = fragment.querySelector('svg')
  if (!svg) return escaped
  return optimizeSvg(svg.outerHTML, {
    plugins: [{ name: 'preset-default', params: { overrides: { cleanupIds: false } } }]
  }).data
}

function prefixSvgIds(svg, prefix) {
  const ids = new Set()
  for (const m of svg.matchAll(/\bid="([^"]+)"/g)) ids.add(m[1])
  if (!ids.size) return svg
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

function renderUnicodeTikzWithXelatex(input, texOptions, hash = '') {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'blog-tikz-unicode-'))
  try {
    const body = input.replace(/^[\s\S]*?\\begin\{document\}\s*/, '').replace(/\s*\\end\{document\}[\s\S]*$/, '')
    const pkgLines = []
    const pkgs = { xcolor: '', tikz: '', ...(texOptions.texPackages ?? {}) }
    for (const [pkg, opt] of Object.entries(pkgs)) {
      if (pkg === 'inputenc' || pkg === 'fontenc') continue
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
      '\\begin{document}',
      body,
      '\\end{document}'
    ].filter(Boolean).join('\n')

    const texFile = path.join(tmpDir, 'diagram.tex')
    const xdvFile = path.join(tmpDir, 'diagram.xdv')
    const svgFile = path.join(tmpDir, 'diagram.svg')
    fs.writeFileSync(texFile, texDoc, 'utf8')

    execFileSync('xelatex', ['-no-pdf', '-interaction=nonstopmode', '-halt-on-error', 'diagram.tex'], {
      cwd: tmpDir,
      stdio: 'pipe',
      timeout: 60000
    })
    execFileSync('dvisvgm', ['--no-fonts', '--exact', '-o', svgFile, xdvFile], {
      cwd: tmpDir,
      stdio: 'pipe',
      timeout: 30000
    })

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

export async function renderTikzSvg(source, info, hash = '') {
  const options = extractTikzOptions(info)
  const normalized = String(source ?? '').replace(/\r\n?/g, '\n').trim()
  const input = normalized.includes('\\begin{document}')
    ? normalized
    : `\\begin{document}\n${normalized}\n\\end{document}`
  const detected = {}
  for (const { pattern, pkg } of DETECTED_TEX_PACKAGES) {
    if (pattern.test(input)) detected[pkg] = ''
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
      return renderUnicodeTikzWithXelatex(input, texOptions, hash)
    }
    throw error
  }
}

export async function ensureTikzCache(tikzDir, blocks, onProgress = null, { keepHashes = null } = {}) {
  fs.mkdirSync(tikzDir, { recursive: true })
  let rendered = 0
  for (const [hash, block] of blocks) {
    const file = path.join(tikzDir, `${hash}.svg`)
    if (fs.existsSync(file)) continue
    if (onProgress) onProgress({ phase: 'start', hash, file: block.sourceFile })
    const svg = await renderTikzSvg(block.tex, block.info, hash)
    fs.writeFileSync(file, svg, 'utf8')
    rendered += 1
    if (onProgress) onProgress({ phase: 'done', hash, file: block.sourceFile })
  }

  let pruned = 0
  if (keepHashes instanceof Set) {
    for (const entry of fs.readdirSync(tikzDir, { withFileTypes: true })) {
      if (!entry.isFile() || !entry.name.endsWith('.svg')) continue
      const hash = entry.name.slice(0, -4)
      if (!keepHashes.has(hash)) {
        fs.unlinkSync(path.join(tikzDir, entry.name))
        pruned += 1
      }
    }
  }

  const fontNames = new Set()
  for (const hash of blocks.keys()) {
    const svg = fs.readFileSync(path.join(tikzDir, `${hash}.svg`), 'utf8')
    for (const match of svg.matchAll(/font-family="([a-z0-9]+)"/gi)) fontNames.add(match[1])
  }
  return { total: blocks.size, rendered, pruned, fontNames: [...fontNames].sort() }
}

function formatTikzFigure(svgText) {
  const naturalWidth = Number(svgText.match(/<svg[^>]*\bwidth="([\d.]+)"/)?.[1] ?? 320)
  const viewBoxWidth = Number(svgText.match(/<svg[^>]*\bviewBox="[^\s"]+\s+[^\s"]+\s+([\d.]+)/)?.[1] ?? naturalWidth)
  const mainFontSize = Math.max(
    10,
    ...[...svgText.matchAll(/\bfont-size="([\d.]+)"/g)].map((m) => Number(m[1])).filter(Number.isFinite)
  )
  const normalizedWidth = ((viewBoxWidth / mainFontSize) * 1.1).toFixed(3)
  const decorated = svgText.replace(
    '<svg ',
    `<svg class="tikz-svg" role="img" aria-label="交换图" style="--tikz-natural-width:${naturalWidth}px;--tikz-normalized-width:${normalizedWidth}em" `
  )
  return `<figure class="tikz-diagram">${decorated}<figcaption>交换图</figcaption></figure>`
}

// —— 4. 片段定位（供 wikilink #标题 与 ^块引用 使用） ——

function findFragmentTargetLine(markdown, fragment) {
  if (!fragment) return -1
  const lines = String(markdown).split(/\r?\n/)
  const blockMatch = fragment.match(/\^([a-zA-Z0-9_-]+)$/)
  if (blockMatch) {
    const re = new RegExp(`\\s\\^${blockMatch[1]}\\s*$`)
    return lines.findIndex((line) => re.test(line))
  }
  for (let i = 0; i < lines.length; i += 1) {
    if (!/^#{1,6}\s+/.test(lines[i])) continue
    const explicit = lines[i].match(/\{([^}]+)\}\s*$/)?.[1]?.match(/(?:^|\s)#([a-zA-Z][\w-]*)/)?.[1]
    if (explicit === fragment) return i
  }
  const targetSlug = mpeHeadingSlug(fragment)
  for (let i = 0; i < lines.length; i += 1) {
    if (!/^#{1,6}\s+/.test(lines[i])) continue
    const text = lines[i].replace(/^#{1,6}\s+/, '').replace(/\s*\{[^}]+\}\s*$/, '').trim()
    if (mpeHeadingSlug(text) === fragment || mpeHeadingSlug(text) === targetSlug) return i
  }
  return -1
}

function extractEmbeddedFragment(markdown, hash, blockRef) {
  const raw = blockRef || (hash ? hash.slice(1) : '')
  if (!raw) return markdown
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
    while (start > 0 && lines[start - 1].trim() !== '') start -= 1
    let end = lineIndex
    while (end < lines.length - 1 && lines[end + 1].trim() !== '') end += 1
    const para = lines.slice(start, end + 1)
    para[lineIndex - start] = para[lineIndex - start].replace(/\s\^[a-zA-Z0-9_-]+\s*$/, '')
    return para.join('\n')
  }
  const level = lines[lineIndex].match(/^(#{1,6})\s/)?.[1].length ?? 1
  let end = lines.length
  let inFence = false
  for (let i = lineIndex + 1; i < lines.length; i += 1) {
    if (/^[ \t]{0,3}(?:`{3,}|~{3,})/.test(lines[i])) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    const heading = lines[i].match(/^(#{1,6})\s/)
    if (heading && heading[1].length <= level) {
      end = i
      break
    }
  }
  return lines.slice(lineIndex, end).join('\n')
}

function formatWikilinkDisplay(raw) {
  const hashIdx = raw.indexOf('#')
  const blockIdx = raw.indexOf('^')
  if (hashIdx < 0 && blockIdx < 0) return raw
  if (hashIdx < 0) return [raw.slice(0, blockIdx), raw.slice(blockIdx)].filter(Boolean).join(' > ')
  if (blockIdx < 0) return [raw.slice(0, hashIdx), raw.slice(hashIdx + 1)].filter(Boolean).join(' > ')
  if (blockIdx < hashIdx) {
    return [raw.slice(0, blockIdx), raw.slice(blockIdx, hashIdx), raw.slice(hashIdx + 1)].filter(Boolean).join(' > ')
  }
  return [raw.slice(0, hashIdx), raw.slice(hashIdx + 1, blockIdx), raw.slice(blockIdx)].filter(Boolean).join(' > ')
}

function findWikilinkClose(src, start) {
  let idx = start
  while (idx < src.length) {
    if (src[idx] === '\\') idx += 1
    else if (src.startsWith(']]', idx)) return idx
    idx += 1
  }
  return -1
}

// —— 5. 唯一 Markdown 编译器工厂 ——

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
      if (!highlighter || !lang) return ''
      const normalized = lang.trim().toLowerCase()
      const loaded = highlighter.getLoadedLanguages()
      if (!loaded.includes(normalized)) return ''
      return highlighter.codeToHtml(code, { lang: normalized, theme: 'github-light' })
    }
  })

  md.use(MarkdownItFootnote)
  md.use(MarkdownItSub)
  md.use(MarkdownItSup)
  md.use(MarkdownItDeflist)
  md.use(MarkdownItAbbr)
  md.use(MarkdownItMark)

  // 数学规则注册在 escape 之前，确保 $A[X]$ 等公式绝不被其他行内语法破坏。
  md.inline.ruler.before('escape', 'math_inline', mpeMathInline)
  md.block.ruler.before('lheading', 'mpe_math_block', mpeMathBlock, {
    alt: ['paragraph', 'reference', 'blockquote', 'list']
  })
  md.renderer.rules.math_inline = (tokens, idx, _opts, env) =>
    renderKatexFormula(md, tokens[idx].content ?? '', Boolean(tokens[idx].meta?.displayMode), env)
  md.renderer.rules.math_block = (tokens, idx, _opts, env) =>
    renderKatexFormula(md, tokens[idx].content ?? '', true, env)

  const defaultHtmlBlock = md.renderer.rules.html_block
  md.renderer.rules.html_block = (tokens, idx, options, env, self) => {
    const html = defaultHtmlBlock ? defaultHtmlBlock(tokens, idx, options, env, self) : tokens[idx].content
    return renderMathInsideHtmlBlock(html, (formula, display) => renderKatexFormula(md, formula, display, env))
  }

  // 仅允许 GFM 规范中列表项开头的 [ ] / [x] / [X] 渲染为任务复选框，绝不误伤正文与公式中的 [X]。
  md.core.ruler.after('inline', 'gfm_task_list_only', (state) => {
    const tokens = state.tokens
    for (let i = 2; i < tokens.length; i += 1) {
      if (tokens[i].type !== 'inline' || tokens[i - 1].type !== 'paragraph_open' || tokens[i - 2].type !== 'list_item_open') {
        continue
      }
      const first = tokens[i].children?.[0]
      if (!first || first.type !== 'text') continue
      const match = first.content.match(/^\[([ xX])\]\s+/)
      if (!match) continue
      first.content = first.content.slice(match[0].length)
      const box = new state.Token('html_inline', '', 0)
      box.content = `<input class="task-list-checkbox" type="checkbox" disabled${match[1] !== ' ' ? ' checked' : ''}> `
      tokens[i].children.unshift(box)
    }
  })

  // 标题锚点 + 同步收集带已渲染公式 HTML 的文章目录（不再依赖浏览器 DOM 复制）。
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

        if (!env.__embedDepth && level >= 2 && level <= 4) {
          const renderedHtml = md.renderer.renderInline(inline.children ?? [], md.options, env)
          env.toc.push({ level, id, text: plain, html: renderedHtml })
        }

        const anchor = new state.Token('html_inline', '', 0)
        anchor.content = ` <a class="header-anchor" href="#${encodeURIComponent(id)}" aria-label="${md.utils.escapeHtml(plain)}">#</a>`
        inline.children.push(anchor)
        continue
      }

      if (token.type === 'inline' && token.children?.length) {
        const last = token.children.at(-1)
        if (last.type === 'text') {
          const match = last.content.match(/^(.*?)\s+\^([a-zA-Z0-9_-]+)\s*$/s)
          if (match) {
            last.content = match[1]
            const span = new state.Token('html_inline', '', 0)
            span.content = ` <span id="${md.utils.escapeHtml(match[2])}" class="block-id"></span>`
            token.children.push(span)
          }
        }
      }
    }
  })

  // MPE 原生 wikilink 与嵌入规则。
  md.inline.ruler.before('autolink', 'mpe_wikilink', (state, silent) => {
    const embedded = state.src.startsWith('![[', state.pos)
    const open = embedded ? state.pos + 1 : state.pos
    if (!state.src.startsWith('[[', open)) return false
    const close = findWikilinkClose(state.src, open + 2)
    if (close < 0) return false
    const content = state.src.slice(open + 2, close)
    if (!content) return false
    if (!silent) {
      const token = state.push(embedded ? 'mpe_embed' : 'mpe_wikilink', '', 0)
      token.content = content
    }
    state.pos = close + 2
    return true
  })

  md.renderer.rules.mpe_wikilink = (tokens, idx, _opts, env) => renderWikilink(md, tokens[idx].content, env)
  md.renderer.rules.mpe_embed = (tokens, idx, _opts, env) => renderEmbed(md, tokens[idx].content, env)

  // 相对资源路径重写（文章附件直接放到对应页面输出目录旁）。
  const defaultImage = md.renderer.rules.image ?? ((tokens, idx, opts, _env, self) => self.renderToken(tokens, idx, opts))
  md.renderer.rules.image = (tokens, idx, opts, env, self) => {
    const token = tokens[idx]
    const src = token.attrGet('src')
    if (src && !/^(?:[a-z]+:|#|\/)/i.test(src)) {
      env.localAssets?.add(src)
      token.attrSet('loading', 'lazy')
    }
    return defaultImage(tokens, idx, opts, env, self)
  }

  // TikZ 围栏渲染。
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
      throw new Error(`缺少 TikZ 缓存图（${hash}.svg），来源：${env.sourceFile}`)
    }
    return formatTikzFigure(fs.readFileSync(svgFile, 'utf8'))
  }

  return {
    compileDocument({ markdown, sourceFile, siteRoot, basePath = '/', lookupTarget, trackDep, skipTikzSvg = false }) {
      const env = {
        sourceFile,
        siteRoot,
        basePath,
        lookupTarget,
        trackDep,
        skipTikzSvg,
        toc: [],
        tikzBlocks: new Map(),
        localAssets: new Set(),
        wikilinks: [],
        mathErrors: [],
        __embedDepth: 0
      }
      const html = md.render(markdown, env)
      const searchText = extractSearchableText(markdown)
      return {
        html,
        toc: env.toc,
        tikzBlocks: Object.fromEntries(env.tikzBlocks),
        tikzHashes: [...env.tikzBlocks.keys()],
        localAssets: [...env.localAssets],
        wikilinks: env.wikilinks,
        mathErrors: env.mathErrors,
        searchText
      }
    }
  }
}

function renderWikilink(md, rawContent, env) {
  const parsed = parseWikilinkRaw(rawContent)
  const targetFile = resolveWikilinkPath(parsed.target, env.sourceFile, env.siteRoot)
  const targetInfo = env.lookupTarget?.(targetFile) ?? null
  env.trackDep?.(`route:${foldPath(targetFile)}`)
  env.wikilinks.push({ raw: rawContent, targetFile, embedded: false })

  const contentRoot = path.join(env.siteRoot, 'content')
  const isContentMd = isPathInside(contentRoot, targetFile) && MARKDOWN_EXTS.has(path.extname(targetFile).toLowerCase())
  let href = ''
  if (targetInfo) {
    const anchor = computeAnchor(targetInfo.body, parsed.hash, parsed.blockRef)
    href = withBasePath(targetInfo.route, env.basePath) + (anchor ? `#${encodeURIComponent(anchor)}` : '')
  } else if (isContentMd) {
    // 指向草稿或尚未创建的站内文档时，不暴露磁盘目录路径，统一按缺页链接处理。
    const missingSlug = path.basename(targetFile, path.extname(targetFile))
    const anchor = parsed.blockRef ? parsed.blockRef.slice(1) : (parsed.hash ? mpeHeadingSlug(parsed.hash.slice(1)) : '')
    href = withBasePath(`/articles/${encodeURIComponent(missingSlug)}/`, env.basePath) + (anchor ? `#${encodeURIComponent(anchor)}` : '')
  } else {
    const rel = posixPath(path.relative(path.dirname(env.sourceFile), targetFile))
    const encoded = rel.split('/').map((seg) => (seg === '.' || seg === '..' ? seg : encodeURIComponent(seg))).join('/')
    const anchor = parsed.blockRef ? parsed.blockRef.slice(1) : (parsed.hash ? mpeHeadingSlug(parsed.hash.slice(1)) : '')
    href = encoded + (anchor ? `#${encodeURIComponent(anchor)}` : '')
  }

  const display = parsed.hasAlias ? parsed.display : formatWikilinkDisplay(parsed.display)
  const missing = (isContentMd ? !targetInfo : !fs.existsSync(targetFile)) ? ' is-missing' : ''
  return `<a class="internal-reference${missing}" href="${md.utils.escapeHtml(href)}">${md.utils.escapeHtml(display)}</a>`
}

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
  env.wikilinks.push({ raw: rawContent, targetFile, embedded: true })
  env.trackDep?.(`file:${foldPath(targetFile)}`)

  const contentRoot = path.join(env.siteRoot, 'content')
  if (!isPathInside(contentRoot, targetFile)) {
    return `<div class="wikilink-embed-content wikilink-embed-error">禁止嵌入 content 目录之外的文件：${md.utils.escapeHtml(parsed.target)}</div>`
  }
  const targetInfo = env.lookupTarget?.(targetFile, { includeDrafts: true }) ?? null
  if (targetInfo?.draft && !env.sourceIsDraft) {
    return `<div class="wikilink-embed-content wikilink-embed-error">公开页面不能嵌入草稿内容：${md.utils.escapeHtml(parsed.target)}</div>`
  }
  const ext = path.extname(targetFile).toLowerCase()
  if (IMAGE_EXT_RE.test(ext)) {
    const rel = posixPath(path.relative(path.dirname(env.sourceFile), targetFile))
    env.localAssets?.add(rel)
    return `<span class="wikilink-embed-content"><img src="${md.utils.escapeHtml(rel)}" alt="${md.utils.escapeHtml(parsed.display)}" loading="lazy"></span>`
  }
  if (BINARY_EXTS.has(ext)) {
    return `<div class="wikilink-embed-content wikilink-embed-error">不能直接嵌入二进制文件：${md.utils.escapeHtml(parsed.target)}</div>`
  }
  if (!fs.existsSync(targetFile)) {
    return `<div class="wikilink-embed-content wikilink-embed-error">找不到要嵌入的文件：${md.utils.escapeHtml(parsed.target)}</div>`
  }
  const rawText = fs.readFileSync(targetFile, 'utf8')
  if (!MARKDOWN_EXTS.has(ext)) {
    return `<div class="wikilink-embed-content"><pre><code>${md.utils.escapeHtml(rawText)}</code></pre></div>`
  }
  try {
    const fragment = extractEmbeddedFragment(matter(rawText).content, parsed.hash, parsed.blockRef)
    const rebased = rebaseRelativeLinks(fragment, path.dirname(targetFile), path.dirname(env.sourceFile))
    const childEnv = { ...env, sourceFile: targetFile, __embedDepth: depth + 1 }
    return `<div class="wikilink-embed-content">${md.render(rebased, childEnv)}</div>`
  } catch (error) {
    return `<div class="wikilink-embed-content wikilink-embed-error">${md.utils.escapeHtml(String(error))}</div>`
  }
}

function computeAnchor(markdown, hash, blockRef) {
  if (blockRef) return blockRef.slice(1)
  if (!hash) return ''
  let decoded = hash.slice(1)
  try {
    decoded = decodeURIComponent(decoded)
  } catch {
    // 保留原样
  }
  if (!markdown) return mpeHeadingSlug(decoded)
  const idx = findFragmentTargetLine(markdown, decoded)
  if (idx < 0) return mpeHeadingSlug(decoded)
  const line = markdown.split(/\r?\n/)[idx]
  const explicit = line.match(/\{([^}]+)\}\s*$/)?.[1]?.match(/(?:^|\s)#([a-zA-Z][\w-]*)/)?.[1]
  if (explicit) return explicit
  return mpeHeadingSlug(line.replace(/^#{1,6}\s+/, '').replace(/\s*\{[^}]+\}\s*$/, '').trim())
}

function extractSearchableText(markdown) {
  return String(markdown ?? '')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/```tikz[\s\S]*?```/g, ' ')
    .replace(/~~~tikz[\s\S]*?~~~/g, ' ')
    .replace(/```[^\n]*\n([\s\S]*?)```/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[`*_>#|~-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const TIKZ_TOKENIZER = new MarkdownIt({ html: true })

export function extractAllTikzBlocks(markdown, sourceFile = '') {
  const blocks = new Map()
  // 直接复用 markdown-it 原生块级词法分析，保证列表/引用缩进剥离与渲染期 fence 哈希 100% 一致。
  for (const token of TIKZ_TOKENIZER.parse(String(markdown ?? ''), {})) {
    if (token.type !== 'fence' || !isTikzFenceInfo(token.info)) continue
    const tex = String(token.content ?? '').replace(/\r\n?/g, '\n').trim()
    const hash = tikzCacheKey(tex, token.info)
    blocks.set(hash, { tex, info: token.info, sourceFile })
  }
  return blocks
}
