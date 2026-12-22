/**
 * @fileoverview 全站统一的 Markdown 代码区域、数学公式定界跳过与标准链接扫描器。
 *
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 *
 * 本模块位于依赖图第 1 层（零本地模块依赖），作为固定边界的黑盒模块向上层提供以下 8 个对外接口，
 * 保障断链校验、分类摘要提取、站内链接改写、嵌入章节定位与搜索纯文本提取共用同一套扫描规则：
 * 1. `isBackslashEscaped`：判断指定位置前是否有奇数个反斜杠（供编译器与重写器统一判定转义）；
 * 2. `scanCodeRegions`：扫描全部围栏代码块（支持 4 反引号包 3 反引号、波浪线、引用块内围栏与列表内缩进围栏，
 *    并严格核对引用层数与闭合缩进，避免顶层围栏被内部示例提前截断）、独立 4+ 列缩进代码块与单段落行内代码区间；
 * 3. `transformOutsideCode`：仅对非代码区域执行文本变换，代码块原样保留；
 * 4. `transformOutsideCodeAndMath`：仅对非代码且非数学公式区域执行文本变换，完整隐藏数学公式跳过状态机
 *    （含未闭合 `$$` 防退化与单 `$` 不跨空行、不误闭合到 `$$` 的全部规则）；
 * 5. `stripCodeAndMath`：剥离代码块与数学公式区间（支持保留行内代码且不受行内代码中 `$` 干扰），供摘要与纯文本提取使用；
 * 6. `findMarkdownLinks`：扫描非代码、非数学区域内的全部顶层非重叠标准 Markdown 链接与图片，
 *    支持说明文字嵌套方括号（如 `![环 $A[X]$ 的图](fig.png)`、`![[0,1] 闭区间](fig.png)`）与路径成对圆括号或 `<...>`；
 * 7. `collectAllMarkdownLinks`：在 `findMarkdownLinks` 基础上递归展开链接文字内的嵌套图片与嵌套链接，供全站断链与删除引用拦截共用；
 * 8. `replaceMarkdownLinks`：使用与 `findMarkdownLinks` 完全同一套扫描器改写标准 Markdown 链接。
 *
 * 隐藏在模块内部的实现细节（调用方不得直接依赖）：
 * - 行偏移表构建、制表符 4 列展开宽度计算与围栏引用层数/缩进闭合规则；
 * - 数学公式定界符查找（`findMathClose`）、未闭合 `$$` 双字符前进状态机；
 * - 行内代码不跨空行的多反引号配对扫描；
 * - 链接方括号平衡扫描与圆括号/尖括号目标地址解析状态机。
 */

// ============================================================================
// 1. 通用转义、列宽与行切分辅助
// 保障功能：全站统一反斜杠转义判定、CommonMark 制表符列宽展开与精确行偏移计算（无末尾幽灵空行）。
// 最后修改：第 106 轮对话（2026-12-18 02:46）
// ============================================================================

/**
 * 判断字符串指定索引位置的字符前是否有奇数个连续反斜杠。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string} source 源字符串。
 * @param {number} index 待检测字符索引。
 * @returns {boolean} 前方有奇数个反斜杠返回 true，否则返回 false。
 */
export function isBackslashEscaped(source, index) {
  let slashes = 0
  for (let cursor = index - 1; cursor >= 0 && source[cursor] === '\\'; cursor -= 1) {
    slashes += 1
  }
  return slashes % 2 === 1
}

/**
 * 内部辅助：按 CommonMark 规则计算行首空白占用的列宽（空格计 1 列，制表符推进到下一个 4 列对齐点）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function leadingIndentColumns(text) {
  let col = 0
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i]
    if (ch === ' ') col += 1
    else if (ch === '\t') col += 4 - (col % 4)
    else break
  }
  return col
}

/**
 * 内部辅助：检查偏移 `pos`（须指向 `\n`）之后是否紧跟空行（即跨段落边界）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function isBlankLineAfterNewline(source, newlinePos, limit = source.length) {
  let look = newlinePos + 1
  while (look < limit && (source[look] === ' ' || source[look] === '\t' || source[look] === '\r')) {
    look += 1
  }
  return look < limit && source[look] === '\n'
}

/**
 * 内部辅助：按行切分文本并记录每行起止偏移；末尾仅带单个 `\n` 时不再多生成幽灵空行。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function splitLinesWithOffsets(source) {
  const lines = []
  let cursor = 0
  let lineIndex = 0
  while (cursor < source.length) {
    const nl = source.indexOf('\n', cursor)
    const contentEnd = nl < 0 ? source.length : nl
    const nextStart = nl < 0 ? source.length : nl + 1
    const rawLine = source.slice(cursor, contentEnd).replace(/\r$/, '')
    lines.push({
      lineIndex,
      start: cursor,
      contentEnd,
      nextStart,
      text: rawLine
    })
    if (nl < 0) break
    cursor = nextStart
    lineIndex += 1
  }
  return lines
}

// ============================================================================
// 2. 代码区域统一扫描与非代码区变换
// 保障功能：准确识别并隔离围栏代码块（含 4 反引号、波浪线、引用块与列表缩进围栏）、
// 4+ 列缩进代码块以及单段落行内代码，防止代码块内示例触发链接检查、公式解析或文本重写。
// 最后修改：第 106 轮对话（2026-12-18 02:46）
// ============================================================================

/**
 * 内部辅助：剥离行首的 `>` 引用块标记，返回引用层数与剩余行内容。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function stripBlockquotePrefix(lineText) {
  let cursor = 0
  let depth = 0
  while (cursor < lineText.length) {
    const start = cursor
    let col = 0
    while (cursor < lineText.length && (lineText[cursor] === ' ' || lineText[cursor] === '\t')) {
      col += lineText[cursor] === '\t' ? (4 - (col % 4)) : 1
      if (col > 3) {
        cursor = start
        return { depth, rest: lineText.slice(cursor) }
      }
      cursor += 1
    }
    if (lineText[cursor] === '>') {
      depth += 1
      cursor += 1
      if (lineText[cursor] === ' ' || lineText[cursor] === '\t') cursor += 1
      continue
    }
    cursor = start
    break
  }
  return { depth, rest: lineText.slice(cursor) }
}

/**
 * 内部辅助：解析围栏代码块开头行，记录符号、长度、引用块层数与允许的闭合最大缩进。
 * Why: 记录 `bqDepth` 与 `maxCloseIndent` 后，顶层围栏绝不会被内部的 `> ``` ` 或 `    ``` ` 提前截断。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function parseFenceOpen(lineText, prevLineBlank) {
  const { depth: bqDepth, rest } = stripBlockquotePrefix(lineText)
  const indentMatch = rest.match(/^([ \t]*)(`{3,}|~{3,})([^\r\n]*)$/)
  if (!indentMatch) return null

  const [, indent, marker, info] = indentMatch
  const indentWidth = leadingIndentColumns(indent)
  // 空行后在顶层缩进 4 列及以上属于缩进代码块，不按围栏处理。
  if (bqDepth === 0 && prevLineBlank && indentWidth >= 4) {
    return null
  }
  if (marker[0] === '`' && info.includes('`')) {
    return null
  }
  return {
    char: marker[0],
    length: marker.length,
    info: info.trim(),
    bqDepth,
    maxCloseIndent: indentWidth <= 3 ? 3 : indentWidth + 3
  }
}

/**
 * 内部辅助：判断某行相对于当前已打开围栏的状态：`'close'`（合法闭合行）、`'exit-blockquote'`（引用块提前结束）或 `'inside'`。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function classifyFenceLine(lineText, fence) {
  const { depth, rest } = stripBlockquotePrefix(lineText)
  if (fence.bqDepth > 0 && depth < fence.bqDepth) {
    return 'exit-blockquote'
  }
  // 顶层围栏遇到内部 `> ``` `（depth > fence.bqDepth）属于围栏内文本，绝不是闭合行。
  if (depth !== fence.bqDepth) {
    return 'inside'
  }
  const indentWidth = leadingIndentColumns(rest)
  if (indentWidth > fence.maxCloseIndent) {
    return 'inside'
  }
  const trimmedStart = rest.replace(/^[ \t]*/, '')
  let count = 0
  while (trimmedStart[count] === fence.char) count += 1
  if (count >= fence.length && /^[ \t]*$/.test(trimmedStart.slice(count))) {
    return 'close'
  }
  return 'inside'
}

/**
 * 内部辅助：查找与起点等长的行内代码反引号闭合位置；按 CommonMark 禁止跨空行匹配（未闭合返回 -1）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function findInlineCodeEnd(source, start, limit) {
  let ticks = 0
  while (start + ticks < limit && source[start + ticks] === '`') ticks += 1
  let cursor = start + ticks
  while (cursor < limit) {
    if (source[cursor] === '\n' && isBlankLineAfterNewline(source, cursor, limit)) {
      return -1
    }
    if (source[cursor] === '`') {
      let run = 0
      while (cursor + run < limit && source[cursor + run] === '`') run += 1
      if (run === ticks) return cursor + run
      cursor += run
      continue
    }
    cursor += 1
  }
  return -1
}

/**
 * 内部辅助：在非块级代码片段内收集所有合法行内代码区间。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function collectInlineCodeRegions(source, start, end, lineIndexOfOffset, regions) {
  let cursor = start
  while (cursor < end) {
    if (source[cursor] === '`' && !isBackslashEscaped(source, cursor)) {
      const spanEnd = findInlineCodeEnd(source, cursor, end)
      if (spanEnd > 0) {
        regions.push({
          type: 'inline',
          start: cursor,
          end: spanEnd,
          startLine: lineIndexOfOffset(cursor),
          endLine: lineIndexOfOffset(Math.max(cursor, spanEnd - 1)),
          info: ''
        })
        cursor = spanEnd
        continue
      }
      while (cursor < end && source[cursor] === '`') cursor += 1
      continue
    }
    cursor += 1
  }
}

/**
 * 内部辅助：判断一行是否为合法的 4+ 列缩进代码行（非空行且按制表符 4 列展开后缩进 >= 4）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function isIndentedCodeLine(text) {
  return text.trim() !== '' && leadingIndentColumns(text) >= 4
}

/**
 * 扫描 Markdown 文本中的全部代码区域（围栏代码块、4+ 列缩进代码块与行内代码），按出现顺序返回区间列表。
 *
 * 每条记录包含 `{ type, start, end, startLine, endLine, info }`：
 * - `type`：`'fence' | 'indented' | 'inline'`；
 * - `start` / `end`：在源字符串中的左闭右开字符偏移；
 * - `startLine` / `endLine`：从 0 开始的闭区间行号；
 * - `info`：围栏代码块的语言说明串（非围栏为空字符串）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string} markdown Markdown 源文本。
 * @returns {Array<{ type: 'fence' | 'indented' | 'inline', start: number, end: number, startLine: number, endLine: number, info: string }>}
 */
export function scanCodeRegions(markdown) {
  const source = String(markdown ?? '')
  if (!source) return []
  const lines = splitLinesWithOffsets(source)
  const blockRegions = []

  let i = 0
  let prevLineBlank = true
  while (i < lines.length) {
    const line = lines[i]
    const fence = parseFenceOpen(line.text, prevLineBlank)
    if (fence) {
      let endIdx = lines.length - 1
      let nextIdx = lines.length
      for (let j = i + 1; j < lines.length; j += 1) {
        const status = classifyFenceLine(lines[j].text, fence)
        if (status === 'close') {
          endIdx = j
          nextIdx = j + 1
          break
        }
        if (status === 'exit-blockquote') {
          endIdx = j - 1
          nextIdx = j
          break
        }
      }
      blockRegions.push({
        type: 'fence',
        start: line.start,
        end: lines[endIdx].nextStart,
        startLine: i,
        endLine: endIdx,
        info: fence.info
      })
      i = nextIdx
      prevLineBlank = false
      continue
    }

    if (prevLineBlank && isIndentedCodeLine(line.text)) {
      let endIdx = i
      let lastNonBlank = i
      for (let j = i + 1; j < lines.length; j += 1) {
        if (lines[j].text.trim() === '') {
          endIdx = j
        } else if (isIndentedCodeLine(lines[j].text)) {
          endIdx = j
          lastNonBlank = j
        } else {
          break
        }
      }
      blockRegions.push({
        type: 'indented',
        start: line.start,
        end: lines[lastNonBlank].nextStart,
        startLine: i,
        endLine: lastNonBlank,
        info: ''
      })
      prevLineBlank = endIdx > lastNonBlank
      i = endIdx + 1
      continue
    }

    prevLineBlank = line.text.trim() === ''
    i += 1
  }

  const lineIndexOfOffset = (offset) => {
    let lo = 0
    let hi = lines.length - 1
    while (lo <= hi) {
      const mid = (lo + hi) >> 1
      if (offset < lines[mid].start) hi = mid - 1
      else if (offset >= lines[mid].nextStart && mid < lines.length - 1) lo = mid + 1
      else return mid
    }
    return lines.length - 1
  }

  const allRegions = []
  let plainStart = 0
  for (const block of blockRegions) {
    if (block.start > plainStart) {
      collectInlineCodeRegions(source, plainStart, block.start, lineIndexOfOffset, allRegions)
    }
    allRegions.push(block)
    plainStart = block.end
  }
  if (plainStart < source.length) {
    collectInlineCodeRegions(source, plainStart, source.length, lineIndexOfOffset, allRegions)
  }
  return allRegions
}

/**
 * 仅对 Markdown 中所有非代码区域调用 `transform(chunk, baseOffset)` 并拼回完整文本；
 * 围栏代码块、缩进代码块与行内代码均原封不动保留。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string} markdown Markdown 源文本。
 * @param {(chunk: string, baseOffset: number) => string} transform 非代码片段转换函数。
 * @returns {string} 转换后的完整文本。
 */
export function transformOutsideCode(markdown, transform) {
  const source = String(markdown ?? '')
  const regions = scanCodeRegions(source)
  if (regions.length === 0) {
    return source.length > 0 ? transform(source, 0) : ''
  }

  let output = ''
  let plainStart = 0
  for (const region of regions) {
    if (region.start > plainStart) {
      output += transform(source.slice(plainStart, region.start), plainStart)
    }
    output += source.slice(region.start, region.end)
    plainStart = region.end
  }
  if (plainStart < source.length) {
    output += transform(source.slice(plainStart), plainStart)
  }
  return output
}

// ============================================================================
// 3. 数学公式跳过状态机与代码/公式剥离
// 保障功能：完整封装数学公式定界查找与未闭合 $$ 防退化规则，对外提供非代码非公式区域变换与纯文本剥离，
// 确保单篇写坏的未闭合公式不破坏后续正文扫描，且保留行内代码时不被代码内的 $ 误伤。
// 最后修改：第 106 轮对话（2026-12-18 02:46）
// ============================================================================

/**
 * 内部辅助：从 `from` 起查找数学公式闭合定界符（`$` 或 `$$`），未找到返回 -1。
 * Why: 单 `$` 禁止跨空行且跳过 `$$`，防止孤立 `$` 吞掉多段或误闭合在后方 `$$` 的第一个 `$` 上。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function findMathClose(source, delimiter, from, { allowBlankLine = delimiter === '$$' } = {}) {
  let pos = from
  while (pos < source.length) {
    if (!allowBlankLine && source[pos] === '\n' && isBlankLineAfterNewline(source, pos)) {
      return -1
    }
    if (source[pos] === '$' && !isBackslashEscaped(source, pos)) {
      if (delimiter === '$$') {
        if (source[pos + 1] === '$') return pos
      } else {
        if (source[pos + 1] === '$') {
          pos += 2
          continue
        }
        return pos
      }
    }
    pos += 1
  }
  return -1
}

/**
 * 内部辅助：检查 `chunk[index]` 是否为数学公式开头，返回 `{ matched, isDisplay, end, advance }`。
 * Why: 若开头是 `$$` 但找不到闭合 `$$`，返回 `matched: false, advance: 2`，
 * 强制跳过两个 `$`，绝不把第二个 `$` 误当成行内 `$` 破坏同一段后方的正常公式与链接。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function inspectMathAt(chunk, index) {
  if (chunk[index] !== '$' || isBackslashEscaped(chunk, index)) {
    return { matched: false, isDisplay: false, end: -1, advance: 1 }
  }
  const isDisplay = chunk[index + 1] === '$'
  const delimiter = isDisplay ? '$$' : '$'
  const close = findMathClose(chunk, delimiter, index + delimiter.length, { allowBlankLine: isDisplay })
  if (close < 0) {
    return { matched: false, isDisplay, end: -1, advance: delimiter.length }
  }
  return { matched: true, isDisplay, end: close + delimiter.length, advance: close + delimiter.length - index }
}

/**
 * 仅对 Markdown 中既不在代码块也不在数学公式（`$...$` 与 `$$...$$`）内的纯文本片段调用 `transform(chunk, baseOffset)`。
 * 代码块、行内代码与数学公式均原封不动保留；未闭合的 `$$` 不会退化成单 `$` 影响后文。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string} markdown Markdown 源文本。
 * @param {(chunk: string, baseOffset: number) => string} transform 非代码非公式片段转换函数。
 * @returns {string} 转换后的完整文本。
 */
export function transformOutsideCodeAndMath(markdown, transform) {
  return transformOutsideCode(markdown, (chunk, baseOffset) => {
    let output = ''
    let plainStart = 0
    let cursor = 0
    while (cursor < chunk.length) {
      if (chunk[cursor] === '$' && !isBackslashEscaped(chunk, cursor)) {
        const probe = inspectMathAt(chunk, cursor)
        if (probe.matched) {
          if (cursor > plainStart) {
            output += transform(chunk.slice(plainStart, cursor), baseOffset + plainStart)
          }
          output += chunk.slice(cursor, probe.end)
          cursor = probe.end
          plainStart = cursor
          continue
        }
        cursor += probe.advance
        continue
      }
      cursor += 1
    }
    if (plainStart < chunk.length) {
      output += transform(chunk.slice(plainStart), baseOffset + plainStart)
    }
    return output
  })
}

/**
 * 内部辅助：仅对单段非代码文本剥离数学公式（不碰已保留的行内代码）。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function stripMathFromPlainChunk(chunk, stripInlineMath) {
  let output = ''
  let cursor = 0
  while (cursor < chunk.length) {
    if (chunk[cursor] === '$' && !isBackslashEscaped(chunk, cursor)) {
      const probe = inspectMathAt(chunk, cursor)
      if (probe.matched && (probe.isDisplay || stripInlineMath)) {
        output += probe.isDisplay ? '\n\n' : ' '
        cursor = probe.end
        continue
      }
      if (!probe.matched && probe.advance > 1) {
        output += chunk.slice(cursor, cursor + probe.advance)
        cursor += probe.advance
        continue
      }
    }
    output += chunk[cursor]
    cursor += 1
  }
  return output
}

/**
 * 剥离 Markdown 文本中的代码块与数学公式区间（`$$...$$` 与 `$...$`）。
 *
 * 当 `keepInlineCode: true` 时原样保留行内代码，且绝不让行内代码内部的 `$` 误触发公式剥离。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string} markdown Markdown 源文本。
 * @param {{ stripInlineMath?: boolean, keepInlineCode?: boolean }} [options]
 * @returns {string} 剥离指定区域后的文本。
 */
export function stripCodeAndMath(markdown, { stripInlineMath = true, keepInlineCode = false } = {}) {
  const source = String(markdown ?? '')
  const regions = scanCodeRegions(source)
  let output = ''
  let plainStart = 0

  for (const region of regions) {
    if (region.start > plainStart) {
      output += stripMathFromPlainChunk(source.slice(plainStart, region.start), stripInlineMath)
    }
    if (region.type === 'inline' && keepInlineCode) {
      output += source.slice(region.start, region.end)
    } else if (region.type === 'fence' || region.type === 'indented') {
      output += '\n\n'
    } else {
      output += ' '
    }
    plainStart = region.end
  }
  if (plainStart < source.length) {
    output += stripMathFromPlainChunk(source.slice(plainStart), stripInlineMath)
  }
  return output
}

// ============================================================================
// 4. 支持嵌套方括号与圆括号的标准 Markdown 链接扫描与改写
// 保障功能：用唯一一套逐字符扫描器准确提取与替换标准 Markdown 链接/图片，
// 支持标签内嵌套 `[...]`（如 `![环 $A[X]$ 的图](fig.png)`、`![[0,1] 闭区间](fig.png)`）与行内代码，
// 支持路径内成对圆括号、`\<...\>` 与反斜杠转义，同时屏蔽各类代码块、数学公式、转义与站内双括号引用。
// 最后修改：第 106 轮对话（2026-12-18 02:46）
// ============================================================================

/**
 * 内部辅助：从 `[` 后开始扫描匹配平衡的 `]`，跳过反斜杠转义、行内代码、数学公式与嵌套 `[...]`。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function findBalancedLabelClose(chunk, openBracketIdx) {
  let depth = 1
  let cursor = openBracketIdx + 1
  while (cursor < chunk.length) {
    const ch = chunk[cursor]
    if (ch === '\\') {
      cursor += 2
      continue
    }
    if (ch === '`') {
      const codeEnd = findInlineCodeEnd(chunk, cursor, chunk.length)
      if (codeEnd > 0) {
        cursor = codeEnd
        continue
      }
      while (cursor < chunk.length && chunk[cursor] === '`') cursor += 1
      continue
    }
    if (ch === '$') {
      const probe = inspectMathAt(chunk, cursor)
      if (probe.matched) {
        cursor = probe.end
        continue
      }
      cursor += probe.advance
      continue
    }
    if (ch === '[') {
      depth += 1
    } else if (ch === ']') {
      depth -= 1
      if (depth === 0) return cursor
    } else if (ch === '\n' && isBlankLineAfterNewline(chunk, cursor)) {
      return -1
    }
    cursor += 1
  }
  return -1
}

/**
 * 内部辅助：从 `(` 之后解析 Markdown 链接目标地址（支持 `<...>` 与带平衡圆括号的路径）及可选标题。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 */
function parseLinkDestination(chunk, openParenIdx) {
  let cursor = openParenIdx + 1
  while (cursor < chunk.length && (chunk[cursor] === ' ' || chunk[cursor] === '\t')) cursor += 1
  if (cursor >= chunk.length) return null

  let target = ''
  let angleWrapped = false
  if (chunk[cursor] === '<') {
    angleWrapped = true
    cursor += 1
    const destStart = cursor
    while (cursor < chunk.length) {
      if (chunk[cursor] === '\\') {
        cursor += 2
        continue
      }
      if (chunk[cursor] === '\n' || chunk[cursor] === '\r' || chunk[cursor] === '<') return null
      if (chunk[cursor] === '>') {
        target = chunk.slice(destStart, cursor)
        cursor += 1
        break
      }
      cursor += 1
    }
    if (chunk[cursor - 1] !== '>' || !target) return null
  } else {
    const destStart = cursor
    let parenDepth = 0
    while (cursor < chunk.length) {
      const ch = chunk[cursor]
      if (ch === '\\') {
        cursor += 2
        continue
      }
      if (/\s/.test(ch)) break
      if (ch === '(') {
        parenDepth += 1
      } else if (ch === ')') {
        if (parenDepth === 0) break
        parenDepth -= 1
      }
      cursor += 1
    }
    target = chunk.slice(destStart, cursor)
    if (!target || parenDepth !== 0) return null
  }

  const titleStart = cursor
  while (cursor < chunk.length && /[ \t\r\n]/.test(chunk[cursor])) cursor += 1

  if (cursor < chunk.length && (chunk[cursor] === '"' || chunk[cursor] === "'" || chunk[cursor] === '(')) {
    const closeChar = chunk[cursor] === '(' ? ')' : chunk[cursor]
    cursor += 1
    let closedTitle = false
    while (cursor < chunk.length) {
      if (chunk[cursor] === '\\') {
        cursor += 2
        continue
      }
      if (chunk[cursor] === closeChar) {
        cursor += 1
        closedTitle = true
        break
      }
      cursor += 1
    }
    if (!closedTitle) return null
    while (cursor < chunk.length && /[ \t\r\n]/.test(chunk[cursor])) cursor += 1
  }

  if (chunk[cursor] !== ')') return null
  return {
    target,
    angleWrapped,
    titlePart: chunk.slice(titleStart, cursor),
    endIdx: cursor + 1
  }
}

/**
 * 扫描非代码、非数学区域内的全部顶层非重叠标准 Markdown 链接和图片（`[文字](目标)` 与 `![说明](目标)`）。
 *
 * 接口约定：
 * - 跳过围栏代码块、缩进代码块、行内代码、数学公式区、转义 `\[` / `\!` 以及 `[[...]]` 双括号引用；
 * - 支持说明文字以 `[` 开头或内部嵌套 `[...]`（如 `![[0,1] 闭区间](fig.png)`、`![环 $A[X]$ 的图](fig.png)`）与行内代码；
 * - 为保证 `replaceMarkdownLinks` 替换区间严格不重叠，嵌套形式（如 `[![图](a.png)](b.html)`）只返回最外层链接；
 *   需要检查内层图片时，调用方可在 `link.label` 上递归调用本函数。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string} markdown Markdown 源文本。
 * @returns {Array<{
 *   full: string,
 *   isImage: boolean,
 *   label: string,
 *   target: string,
 *   angleWrapped: boolean,
 *   titlePart: string,
 *   start: number,
 *   end: number
 * }>}
 */
export function findMarkdownLinks(markdown) {
  const source = String(markdown ?? '')
  const results = []
  const blockRegions = scanCodeRegions(source).filter((region) => region.type !== 'inline')
  const segments = []
  let plainStart = 0
  for (const region of blockRegions) {
    if (region.start > plainStart) segments.push({ text: source.slice(plainStart, region.start), baseOffset: plainStart })
    plainStart = region.end
  }
  if (plainStart < source.length) segments.push({ text: source.slice(plainStart), baseOffset: plainStart })

  for (const { text: chunk, baseOffset } of segments) {
    let cursor = 0
    while (cursor < chunk.length) {
      if (chunk[cursor] === '`' && !isBackslashEscaped(chunk, cursor)) {
        const codeEnd = findInlineCodeEnd(chunk, cursor, chunk.length)
        if (codeEnd > 0) {
          cursor = codeEnd
          continue
        }
        while (cursor < chunk.length && chunk[cursor] === '`') cursor += 1
        continue
      }
      if (chunk[cursor] === '$' && !isBackslashEscaped(chunk, cursor)) {
        const probe = inspectMathAt(chunk, cursor)
        if (probe.matched) {
          cursor = probe.end
          continue
        }
        cursor += probe.advance
        continue
      }

      const isImage = chunk[cursor] === '!' && chunk[cursor + 1] === '[' && !isBackslashEscaped(chunk, cursor)
      const isPlainLink = chunk[cursor] === '[' && !isBackslashEscaped(chunk, cursor)

      if (isImage || isPlainLink) {
        const openBracket = isImage ? cursor + 1 : cursor
        const closeBracket = findBalancedLabelClose(chunk, openBracket)
        if (closeBracket > 0 && chunk[closeBracket + 1] === '(') {
          // 跳过形如 `[[WikiLink]]` 的双括号站内引用（同时保留 `![[0,1] 闭区间](fig.png)` 与 `[[1] 参考](ref.pdf)`）。
          const isDoubleBracketRef = chunk[openBracket + 1] === '[' && chunk[closeBracket - 1] === ']'
          if (!isDoubleBracketRef) {
            const dest = parseLinkDestination(chunk, closeBracket + 1)
            if (dest) {
              results.push({
                full: chunk.slice(cursor, dest.endIdx),
                isImage,
                label: chunk.slice(openBracket + 1, closeBracket),
                target: dest.target,
                angleWrapped: dest.angleWrapped,
                titlePart: dest.titlePart,
                start: baseOffset + cursor,
                end: baseOffset + dest.endIdx
              })
              cursor = dest.endIdx
              continue
            }
          }
        }
      }
      cursor += 1
    }
  }
  return results
}

/**
 * 递归收集非代码、非数学区域内的全部标准 Markdown 链接与图片（包括链接文字里嵌套的图片或内层链接，
 * 如 `[![图](a.png)](b.html)`），供断链检查与删除分类引用检查统一复用。
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 *
 * @param {string} markdown Markdown 源文本。
 * @returns {ReturnType<typeof findMarkdownLinks>} 含嵌套内层链接在内的全部链接数组。
 */
export function collectAllMarkdownLinks(markdown) {
  const collected = []
  const visit = (text) => {
    for (const link of findMarkdownLinks(text)) {
      collected.push(link)
      if (link.label && link.label.includes('](')) {
        visit(link.label)
      }
    }
  }
  visit(markdown)
  return collected
}

/**
 * 使用与 `findMarkdownLinks` 完全同一套扫描器，批量替换非代码、非数学区域内的标准 Markdown 链接。
 *
 * 回调函数 `replacer(link)` 返回字符串时替换该链接，返回 `null` / `undefined` 时保留原文。
 * 最后修改：第 106 轮对话（2026-12-18 02:46）
 *
 * @param {string} markdown Markdown 源文本。
 * @param {(link: ReturnType<typeof findMarkdownLinks>[number]) => string | null | undefined} replacer 替换回调。
 * @returns {string} 替换后的完整文本。
 */
export function replaceMarkdownLinks(markdown, replacer) {
  const source = String(markdown ?? '')
  const links = findMarkdownLinks(source)
  if (links.length === 0) return source

  let output = ''
  let lastEnd = 0
  for (const link of links) {
    const replacement = replacer(link)
    if (typeof replacement === 'string' && replacement !== link.full) {
      output += source.slice(lastEnd, link.start) + replacement
      lastEnd = link.end
    }
  }
  output += source.slice(lastEnd)
  return output
}
