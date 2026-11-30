import crypto from 'node:crypto'
import path from 'node:path'
import matter from 'gray-matter'

export const SITE_ROOT = path.resolve(import.meta.dirname, '..')
export const CONTENT_ROOT = path.join(SITE_ROOT, 'content')
export const ARTICLE_ROOT = path.join(CONTENT_ROOT, 'articles')
export const CATEGORY_ROOT = path.join(CONTENT_ROOT, 'categories')
export const SITE_CONFIG_PATH = path.join(SITE_ROOT, 'site.yml')
export const TREE_CONFIG_PATH = path.join(SITE_ROOT, 'category-tree.yml')
export const CACHE_ROOT = path.join(SITE_ROOT, '.cache')
export const SLUG_ID_RE = /^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/

export function posixPath(value) {
  return value.split(path.sep).join('/')
}

export function foldPath(value) {
  return path.resolve(value).toLocaleLowerCase('en-US')
}

export function isPathInsideDirectory(directory, target) {
  const resolvedDirectory = path.resolve(directory)
  const resolvedTarget = path.resolve(target)
  const relative = path.relative(resolvedDirectory, resolvedTarget)
  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative))
}

function isBackslashEscaped(source, index) {
  let slashes = 0
  for (let cursor = index - 1; cursor >= 0 && source[cursor] === '\\'; cursor -= 1) slashes += 1
  return slashes % 2 === 1
}

function stripBlockquoteMarkers(line) {
  let cursor = 0
  let depth = 0
  while (cursor < line.length) {
    let spaces = 0
    while (spaces < 3 && line[cursor + spaces] === ' ') spaces += 1
    if (line[cursor + spaces] === '>') {
      depth += 1
      cursor += spaces + 1
      if (line[cursor] === ' ' || line[cursor] === '\t') cursor += 1
      continue
    }
    break
  }
  return { depth, rest: line.slice(cursor) }
}

function stripExactBlockquoteMarkers(line, requiredDepth) {
  let cursor = 0
  for (let count = 0; count < requiredDepth; count += 1) {
    let spaces = 0
    while (spaces < 3 && line[cursor + spaces] === ' ') spaces += 1
    if (line[cursor + spaces] !== '>') return null
    cursor += spaces + 1
    if (line[cursor] === ' ' || line[cursor] === '\t') cursor += 1
  }
  return line.slice(cursor)
}

function stripUpToIndent(line, indent) {
  let removed = 0
  let cursor = 0
  while (removed < indent && cursor < line.length && line[cursor] === ' ') {
    removed += 1
    cursor += 1
  }
  return line.slice(cursor)
}

function isListMarkerLine(line) {
  return /^[ \t]*(?:[-+*]|\d{1,9}[.)])(?:[ \t]+|$)/.test(line)
}

function listIndentWidth(line) {
  const match = line.match(/^([ \t]*(?:[-+*]|\d{1,9}[.)])[ \t]+)/)
  return match ? match[1].replace(/\t/g, '    ').length : 0
}

function matchFenceOpening(line, maxIndent = 3) {
  const { depth, rest } = stripBlockquoteMarkers(line)
  const match = rest.match(/^([ \t]*)(`{3,}|~{3,})([^\r\n]*)$/)
  if (!match) return null
  const indent = match[1].replace(/\t/g, '    ').length
  if (indent > maxIndent) return null
  const marker = match[2]
  const info = match[3]
  // Per CommonMark, backtick fence info strings cannot contain backticks.
  if (marker[0] === '`' && info.includes('`')) return null
  return { quoteDepth: depth, indent, char: marker[0], length: marker.length, info: info.trim() }
}

function isIndentedCodeLine(line, activeListIndent) {
  const { rest } = stripBlockquoteMarkers(line)
  if (!rest.trim()) return false
  const leadingSpaces = rest.match(/^([ \t]*)/)[1].replace(/\t/g, '    ').length
  return leadingSpaces >= activeListIndent + 4
}

function consumeFencedCodeBlock(source, lineStart, opening) {
  let cursor = source.indexOf('\n', lineStart)
  if (cursor < 0) return { end: source.length, contentEnd: source.length }
  cursor += 1
  while (cursor < source.length) {
    const lineEnd = source.indexOf('\n', cursor)
    const rawLine = source.slice(cursor, lineEnd < 0 ? source.length : lineEnd).replace(/\r$/, '')
    const afterQuote = opening.quoteDepth > 0
      ? stripExactBlockquoteMarkers(rawLine, opening.quoteDepth)
      : rawLine
    if (afterQuote === null) return { end: cursor, contentEnd: cursor }
    const trimmed = afterQuote.replace(/^[ \t]*/, '')
    let markerCount = 0
    while (trimmed[markerCount] === opening.char) markerCount += 1
    if (markerCount >= opening.length && /^[ \t]*$/.test(trimmed.slice(markerCount))) {
      return { end: lineEnd < 0 ? source.length : lineEnd + 1, contentEnd: cursor }
    }
    cursor = lineEnd < 0 ? source.length : lineEnd + 1
  }
  return { end: source.length, contentEnd: source.length }
}

export function forEachLineOutsideCodeFence(markdown, callback) {
  const lines = String(markdown ?? '').split('\n')
  let activeFence = null
  let prevWasBlank = true
  let inIndentedCode = false
  let activeListIndent = 0

  for (let index = 0; index < lines.length; index += 1) {
    const rawLine = lines[index].replace(/\r$/, '')
    if (activeFence) {
      const afterQuote = activeFence.quoteDepth > 0
        ? stripExactBlockquoteMarkers(rawLine, activeFence.quoteDepth)
        : rawLine
      if (afterQuote === null) {
        activeFence = null
      } else {
        const trimmed = afterQuote.replace(/^[ \t]*/, '')
        let markerCount = 0
        while (trimmed[markerCount] === activeFence.char) markerCount += 1
        if (markerCount >= activeFence.length && /^[ \t]*$/.test(trimmed.slice(markerCount))) {
          activeFence = null
        }
        continue
      }
    }

    const { rest } = stripBlockquoteMarkers(rawLine)
    const isBlank = rest.trim() === ''
    if (isBlank) {
      prevWasBlank = true
      if (callback(rawLine, index) === false) break
      continue
    }

    if (isListMarkerLine(rest)) {
      activeListIndent = listIndentWidth(rest)
      inIndentedCode = false
    } else if (prevWasBlank) {
      const leading = rest.match(/^([ \t]*)/)[1].replace(/\t/g, '    ').length
      if (leading < activeListIndent) activeListIndent = 0
    }

    const maxFenceIndent = activeListIndent > 0 ? activeListIndent + 3 : 3
    const opening = !inIndentedCode ? matchFenceOpening(rawLine, maxFenceIndent) : null
    if (opening) {
      activeFence = opening
      prevWasBlank = false
      inIndentedCode = false
      continue
    }

    if ((prevWasBlank || inIndentedCode) && isIndentedCodeLine(rawLine, activeListIndent)) {
      inIndentedCode = true
      prevWasBlank = false
      continue
    }

    inIndentedCode = false
    prevWasBlank = false
    if (callback(rawLine, index) === false) break
  }
}

function findInlineCodeSpanEnd(source, start) {
  let tickCount = 0
  while (source[start + tickCount] === '`') tickCount += 1
  let cursor = start + tickCount
  while (cursor < source.length) {
    if (source[cursor] === '`') {
      let run = 0
      while (source[cursor + run] === '`') run += 1
      if (run === tickCount) return cursor + run
      cursor += run
      continue
    }
    cursor += 1
  }
  return -1
}

function scanMarkdownOutsideCode(markdown, transform, onFence = null) {
  let output = ''
  let plainStart = 0
  let cursor = 0
  let prevWasBlank = true
  let inIndentedCode = false
  let activeListIndent = 0

  const flushPlain = (end) => {
    if (transform && end > plainStart) output += transform(markdown.slice(plainStart, end), plainStart)
  }

  while (cursor < markdown.length) {
    if (cursor === 0 || markdown[cursor - 1] === '\n') {
      const lineEnd = markdown.indexOf('\n', cursor)
      const nextLineStart = lineEnd < 0 ? markdown.length : lineEnd + 1
      const line = markdown.slice(cursor, lineEnd < 0 ? markdown.length : lineEnd).replace(/\r$/, '')
      const { rest } = stripBlockquoteMarkers(line)
      const isBlank = rest.trim() === ''
      if (isBlank) {
        prevWasBlank = true
        cursor = nextLineStart
        continue
      }

      if (isListMarkerLine(rest)) {
        activeListIndent = listIndentWidth(rest)
        inIndentedCode = false
      } else if (prevWasBlank) {
        const leading = rest.match(/^([ \t]*)/)[1].replace(/\t/g, '    ').length
        if (leading < activeListIndent) activeListIndent = 0
      }

      const maxFenceIndent = activeListIndent > 0 ? activeListIndent + 3 : 3
      const opening = !inIndentedCode ? matchFenceOpening(line, maxFenceIndent) : null
      if (opening) {
        flushPlain(cursor)
        const { end: blockEnd, contentEnd } = consumeFencedCodeBlock(markdown, cursor, opening)
        if (onFence) {
          const contentStart = lineEnd < 0 ? markdown.length : lineEnd + 1
          let rawInner = contentStart < contentEnd ? markdown.slice(contentStart, contentEnd) : ''
          if (rawInner.endsWith('\n')) rawInner = rawInner.slice(0, -1)
          const contentLines = rawInner === ''
            ? []
            : rawInner.split('\n').map((rawContentLine) => {
              const cleaned = rawContentLine.replace(/\r$/, '')
              const afterQuote = opening.quoteDepth > 0
                ? (stripExactBlockquoteMarkers(cleaned, opening.quoteDepth) ?? '')
                : cleaned
              return stripUpToIndent(afterQuote, opening.indent)
            })
          onFence({ opening, content: contentLines.join('\n') })
        }
        if (transform) output += markdown.slice(cursor, blockEnd)
        cursor = blockEnd
        plainStart = cursor
        prevWasBlank = false
        inIndentedCode = false
        continue
      }

      if ((prevWasBlank || inIndentedCode) && isIndentedCodeLine(line, activeListIndent)) {
        flushPlain(cursor)
        if (transform) output += markdown.slice(cursor, nextLineStart)
        cursor = nextLineStart
        plainStart = cursor
        inIndentedCode = true
        prevWasBlank = false
        continue
      }

      inIndentedCode = false
      prevWasBlank = false
    }

    if (transform && markdown[cursor] === '`' && !isBackslashEscaped(markdown, cursor)) {
      const spanEnd = findInlineCodeSpanEnd(markdown, cursor)
      if (spanEnd > 0) {
        flushPlain(cursor)
        output += markdown.slice(cursor, spanEnd)
        cursor = spanEnd
        plainStart = cursor
        continue
      }
      while (markdown[cursor] === '`') cursor += 1
      continue
    }

    cursor += 1
  }

  flushPlain(markdown.length)
  return output
}

export function transformMarkdownOutsideCode(markdown, transform) {
  return scanMarkdownOutsideCode(markdown, transform)
}

export const MARKDOWN_LINK_PATTERN = /(!?\[[^\]]*\]\()(?:\<([^>\r\n]+)\>|([^\s)]+))((?:\s+["'][^"']*["'])?\))/g

export function rebaseMarkdownResources(markdown, dynamicPage, sourceFile) {
  const dynamicDirectory = path.posix.dirname(dynamicPage)
  const sourceDirectory = posixPath(path.relative(CONTENT_ROOT, path.dirname(sourceFile)))
  const prefix = path.posix.relative(dynamicDirectory, sourceDirectory)
  return transformMarkdownOutsideCode(markdown, (chunk) =>
    chunk.replace(MARKDOWN_LINK_PATTERN, (match, opening, angleTarget, bareTarget, closing) => {
      const target = angleTarget ?? bareTarget
      if (/^(?:[a-z]+:|#|\/)/i.test(target)) return match
      const rebased = path.posix.join(prefix, target)
      return angleTarget !== undefined
        ? `${opening}<${rebased}>${closing}`
        : `${opening}${rebased}${closing}`
    })
  )
}

export function categorySummary(markdown, stripRefs = (text) => text) {
  const cleaned = stripRefs(markdown).replace(/<!--[\s\S]*?-->/g, '').trim()
  const paragraphs = cleaned.split(/\r?\n\s*\r?\n/)
  const paragraph = paragraphs.find((block) => {
    const text = block.trim()
    return text && !text.startsWith('#') && !text.startsWith('<')
  }) ?? ''
  return paragraph
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function searchableTextFromBody(body, extra = '', stripRefs = (text) => text) {
  const text = stripRefs(body)
    .replace(/```tikz[\s\S]*?```/g, ' ')
    .replace(/~~~tikz[\s\S]*?~~~/g, ' ')
    .replace(/```[^\n]*\n([\s\S]*?)```/g, '$1')
    .replace(/~~~[^\n]*\n([\s\S]*?)~~~/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[`*_>#|~-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return `${extra} ${text}`.trim()
}

// —— TikZ 围栏解析与缓存键（与 MPE / Crossnote 语义一致）——

const CLOSING_QUOTES = { '"': '"', "'": "'", '“': '”', '`': '`' }
const WORD_STOP = /[,;=\s]/

export function normalizeTikzSource(source) {
  return String(source ?? '').replace(/\r\n?/g, '\n').trim()
}

function scalarToken(token) {
  const lower = token.toLowerCase()
  if (lower === 'true') return true
  if (lower === 'false') return false
  return Number.isNaN(Number(token)) ? token : Number(token)
}

function parseAttributes(raw) {
  let text = String(raw ?? '').trim()
  if (text.startsWith('{') && text.endsWith('}')) text = text.slice(1, -1)
  const result = {}
  let pendingKey
  let index = 0
  while (index < text.length) {
    const char = text[index]
    let token
    let type
    if (CLOSING_QUOTES[char]) {
      const closing = CLOSING_QUOTES[char]
      const chars = []
      let cursor = index + 1
      while (cursor < text.length) {
        if (text[cursor] === '\\') {
          if (cursor + 1 < text.length) chars.push(text[cursor + 1])
          cursor += 2
          continue
        }
        if (text[cursor] === closing) {
          cursor += 1
          break
        }
        chars.push(text[cursor])
        cursor += 1
      }
      token = chars.join('')
      type = 'quoted'
      index = cursor
    } else if (!WORD_STOP.test(char)) {
      let cursor = index
      while (cursor < text.length && !WORD_STOP.test(text[cursor])) cursor += 1
      token = text.slice(index, cursor)
      type = 'word'
      index = cursor
    } else {
      index += 1
      continue
    }
    if (pendingKey !== undefined) {
      result[pendingKey] = type === 'word' ? scalarToken(token) : token
      pendingKey = undefined
    } else if (text[index] === '=') {
      pendingKey = token
      index += 1
    } else if (type === 'word') {
      result[token] = true
    }
  }
  return result
}

export function parseTikzFenceInfo(info) {
  const text = String(info ?? '').trim()
  let language = ''
  let attributesText = ''
  if (text.includes('{')) {
    const match = text.match(/^([^\s{]*)/)
    if (match?.[1]) language = match[1]
    let rest = text.slice(language.length).trim()
    const parts = []
    while (rest.length) {
      const open = rest.indexOf('{')
      if (open === -1) {
        const trailing = rest.trim()
        if (trailing) parts.push(trailing)
        break
      }
      const before = rest.slice(0, open).trim()
      if (before) parts.push(before)
      let depth = 1
      let cursor = open + 1
      while (cursor < rest.length && depth > 0) {
        if (rest[cursor] === '{') depth += 1
        else if (rest[cursor] === '}') depth -= 1
        cursor += 1
      }
      const inner = rest.slice(open + 1, cursor - 1).trim()
      if (inner) parts.push(inner)
      rest = rest.slice(cursor).trim()
    }
    attributesText = parts.join(' ')
  } else {
    const match = text.match(/^([^\s]+)\s+(.+?)$/)
    if (match) {
      language = match[1]
      attributesText = match[2]
    } else {
      language = text
    }
  }
  return { language, attributes: parseAttributes(attributesText) }
}

export function extractTikzOptions(attributes) {
  const rawPackages = attributes.texPackages ?? attributes.tex_packages
  const options = {}
  if (typeof rawPackages === 'string') {
    try {
      options.texPackages = JSON.parse(rawPackages)
    } catch (error) {
      throw new Error(`TikZ 围栏属性 texPackages 必须是 JSON 字符串：${error.message}`)
    }
  }
  const tikzLibraries = attributes.tikzLibraries ?? attributes.tikz_libraries
  if (typeof tikzLibraries === 'string') options.tikzLibraries = tikzLibraries
  const addToPreamble = attributes.addToPreamble ?? attributes.add_to_preamble
  if (typeof addToPreamble === 'string') options.addToPreamble = addToPreamble
  return options
}

export function isTikzFenceInfo(info) {
  return String(info ?? '').trim().split(/[\s{]+/)[0] === 'tikz'
}

export function tikzCacheKey(source, info) {
  const normalized = normalizeTikzSource(source)
  const options = extractTikzOptions(parseTikzFenceInfo(info).attributes)
  const canonical = {
    texPackages: options.texPackages,
    tikzLibraries: options.tikzLibraries,
    addToPreamble: options.addToPreamble
  }
  const hasOptions = canonical.texPackages !== undefined
    || canonical.tikzLibraries !== undefined
    || canonical.addToPreamble !== undefined
  const input = hasOptions ? JSON.stringify([canonical, normalized]) : normalized
  return crypto.createHash('sha256').update(input).digest('hex').slice(0, 20)
}

export function preserveTikzFenceInfo(md) {
  md.core.ruler.before('curly_attributes', 'tikz_preserve_info', (state) => {
    for (const token of state.tokens) {
      if (token.type === 'fence' && isTikzFenceInfo(token.info)) {
        token.meta = { ...(token.meta ?? {}), tikzRawInfo: token.info }
      }
    }
  })
}

export function extractTikzBlocksFromBody(body) {
  const blocks = []
  scanMarkdownOutsideCode(String(body ?? '').replace(/\r\n?/g, '\n'), null, ({ opening, content }) => {
    if (!isTikzFenceInfo(opening.info)) return
    const tex = normalizeTikzSource(content)
    blocks.push({
      tex,
      info: opening.info,
      hash: tikzCacheKey(tex, opening.info)
    })
  })
  return blocks
}

export function extractTikzBlocks(markdown) {
  return extractTikzBlocksFromBody(matter(markdown).content)
}
