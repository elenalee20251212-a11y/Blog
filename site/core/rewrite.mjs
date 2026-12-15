import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'
import { foldPath, isBackslashEscaped, posixPath, transformOutsideCode } from './model.mjs'
export { transformOutsideCode }

const FRONTMATTER_RE = /^(\uFEFF?)---\r?\n([\s\S]*?)\r?\n(---(?:\r?\n|$))/
const MARKDOWN_LINK_RE = /(!?\[[^\]]*\]\()(?:\<([^>\r\n]+)\>|((?:[^\s()\\]|\\.|(?:\([^\s()]*\)))+))((?:\s+["'][^"']*["'])?\))/g

export function writeFileAtomic(filePath, content, encoding = 'utf8') {
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  const suffix = `${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2, 8)}`
  const tempPath = `${filePath}.${suffix}.tmp`
  try {
    if (Buffer.isBuffer(content)) fs.writeFileSync(tempPath, content)
    else fs.writeFileSync(tempPath, String(content), encoding)
    fs.renameSync(tempPath, filePath)
  } catch (error) {
    try {
      fs.unlinkSync(tempPath)
    } catch (unlinkError) {
      if (unlinkError?.code !== 'ENOENT') throw unlinkError
    }
    throw error
  }
}

export function renameCaseSafe(source, target) {
  if (source === target) return
  fs.mkdirSync(path.dirname(target), { recursive: true })
  const isCaseOnly = foldPath(source) === foldPath(target)
  if (!isCaseOnly) {
    fs.renameSync(source, target)
    return
  }
  const temporary = path.join(
    path.dirname(source),
    `.rename-case-${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`
  )
  fs.renameSync(source, temporary)
  try {
    fs.renameSync(temporary, target)
  } catch (error) {
    fs.renameSync(temporary, source)
    throw error
  }
}

// 使用 YAML.parseDocument 无损修改单个 frontmatter 字段，保留原有字段顺序、引号风格与注释。
export function updateFrontmatterField(markdown, key, value) {
  const match = String(markdown).match(FRONTMATTER_RE)
  if (!match) throw new Error(`文件缺少开头的 frontmatter 设置区，无法更新字段 ${key}。`)
  const [, bom, yamlText, closing] = match
  const doc = YAML.parseDocument(yamlText)
  doc.set(key, value)
  const serialized = String(doc).replace(/\r?\n$/, '')
  return `${bom}---\n${serialized}\n${closing}${markdown.slice(match[0].length)}`
}

export function removeFrontmatterField(markdown, key) {
  const match = String(markdown).match(FRONTMATTER_RE)
  if (!match) return markdown
  const [, bom, yamlText, closing] = match
  const doc = YAML.parseDocument(yamlText)
  if (!doc.has(key)) return markdown
  doc.delete(key)
  const serialized = String(doc).replace(/\r?\n$/, '')
  return `${bom}---\n${serialized}\n${closing}${markdown.slice(match[0].length)}`
}

function skipMath(source, index) {
  const len = source[index + 1] === '$' ? 2 : 1
  let cursor = index + len
  while (cursor < source.length) {
    if (len === 1 && source[cursor] === '\n') return index + 1
    if (source.startsWith('$'.repeat(len), cursor) && !isBackslashEscaped(source, cursor)) {
      return cursor + len
    }
    cursor += 1
  }
  return index + 1
}

export function parseWikilinkRaw(content) {
  const splits = String(content).split('|')
  const rawTarget = splits[0].trim()
  const display = splits.length > 1 ? splits.slice(1).join('|').trim() : rawTarget
  const hashIndex = rawTarget.lastIndexOf('#')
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

export function resolveWikilinkPath(target, sourceFile, siteRoot) {
  const parsed = path.parse(target)
  let ext = parsed.ext
  let base = parsed.name
  if (/^\.\d+$/.test(ext)) {
    base += ext
    ext = ''
  }
  const withExt = path.join(parsed.dir, base + (ext || '.md'))
  if (target.startsWith('/')) {
    return path.resolve(siteRoot, '.' + withExt)
  }
  return path.resolve(path.dirname(sourceFile), withExt)
}

export function findWikilinks(markdown) {
  const results = []
  transformOutsideCode(markdown, (chunk, baseOffset) => {
    let cursor = 0
    while (cursor < chunk.length) {
      if (chunk[cursor] === '$' && !isBackslashEscaped(chunk, cursor)) {
        cursor = skipMath(chunk, cursor)
        continue
      }
      const embedded = chunk.startsWith('![[', cursor) && !isBackslashEscaped(chunk, cursor + 1)
      const open = embedded ? cursor + 1 : cursor
      if (chunk.startsWith('[[', open) && !isBackslashEscaped(chunk, open)) {
        let close = -1
        for (let idx = open + 2; idx < chunk.length; idx += 1) {
          if (chunk[idx] === '\\') idx += 1
          else if (chunk.startsWith(']]', idx)) {
            close = idx
            break
          }
        }
        if (close >= 0) {
          const content = chunk.slice(open + 2, close)
          if (content) {
            results.push({
              ...parseWikilinkRaw(content),
              content,
              embedded,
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

export function rewriteLinksForMove(markdown, {
  oldSourceFile,
  newSourceFile,
  movedFiles = new Map(),
  routeReplacements = [],
  siteRoot
}) {
  const sourceDirChanged = foldPath(path.dirname(oldSourceFile)) !== foldPath(path.dirname(newSourceFile))
  let next = markdown

  // 1. 先按精确偏移改写 [[wikilink]]，避免后续路由字符串替换破坏相对文件路径。
  const links = findWikilinks(next)
  for (const link of links.reverse()) {
    if (/^https?:\/\//i.test(link.target)) continue
    const rootRelative = link.target.startsWith('/')
    const resolvedTarget = resolveWikilinkPath(link.target, oldSourceFile, siteRoot)
    const movedTarget = movedFiles.get(foldPath(resolvedTarget))
    if (!movedTarget && (!sourceDirChanged || rootRelative)) continue

    const finalTarget = movedTarget ?? resolvedTarget
    const hadExt = Boolean(path.extname(link.target)) && !/^\.\d+$/.test(path.extname(link.target))
    let nextTarget = rootRelative
      ? '/' + posixPath(path.relative(siteRoot, finalTarget))
      : posixPath(path.relative(path.dirname(newSourceFile), finalTarget))
    if (!hadExt && nextTarget.endsWith('.md')) {
      nextTarget = nextTarget.slice(0, -3)
    }
    const fragment = `${link.hash}${link.blockRef}`
    const alias = link.hasAlias ? `|${link.display}` : ''
    const replacement = `${link.embedded ? '!' : ''}[[${nextTarget}${fragment}${alias}]]`
    next = next.slice(0, link.start) + replacement + next.slice(link.end)
  }

  // 2. 再在非代码区间内替换 Markdown 链接中的站内路由（同时匹配编码与未编码形式）。
  if (routeReplacements.length) {
    next = transformOutsideCode(next, (chunk) =>
      chunk.replace(MARKDOWN_LINK_RE, (match, opening, angleTarget, bareTarget, closing) => {
        const rawTarget = angleTarget ?? bareTarget
        for (const { from, to } of routeReplacements) {
          const decodedFrom = safeDecodeUri(from)
          if (rawTarget.startsWith(from)) {
            const updated = to + rawTarget.slice(from.length)
            return formatMarkdownLink(opening, updated, closing, angleTarget !== undefined)
          }
          if (decodedFrom !== from && rawTarget.startsWith(decodedFrom)) {
            const updated = to + rawTarget.slice(decodedFrom.length)
            return formatMarkdownLink(opening, updated, closing, angleTarget !== undefined)
          }
        }
        return match
      })
    )
  }

  return next
}

function safeDecodeUri(value) {
  try {
    return decodeURI(value)
  } catch {
    return value
  }
}

function formatMarkdownLink(opening, target, closing, hadAngle) {
  const needsAngle = hadAngle || /\s/.test(target)
  return needsAngle ? `${opening}<${target}>${closing}` : `${opening}${target}${closing}`
}

export function rebaseRelativeLinks(markdown, fromDir, toDir) {
  const prefix = posixPath(path.relative(toDir, fromDir))
  return transformOutsideCode(markdown, (chunk) =>
    chunk.replace(MARKDOWN_LINK_RE, (match, opening, angleTarget, bareTarget, closing) => {
      const target = angleTarget ?? bareTarget
      if (/^(?:[a-z]+:|#|\/)/i.test(target)) return match
      const rebased = path.posix.join(prefix, target)
      return formatMarkdownLink(opening, rebased, closing, angleTarget !== undefined)
    })
  )
}
