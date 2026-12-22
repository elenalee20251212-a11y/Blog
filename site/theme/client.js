/**
 * @fileoverview 静态博客浏览器端交互模块（ES Module，直接复用 `search-tokenizer.mjs`）。
 *
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 *
 * 本模块保障的全部浏览器端交互功能：
 * 1. 左侧全站分类树折叠/展开与移动端抽屉/本文目录弹层切换；
 * 2. 右侧文章目录随滚动高亮（含滚到底部时准确高亮最后一节）与滑动竖线标记；
 * 3. 行内超宽公式批量测量（等字体加载完先统一读 `getBoundingClientRect().width` 再统一加 `.math-overflow`，避免布局抖动）；
 * 4. 标签页点击筛选与地址栏同步；
 * 5. 本地全文搜索：与构建端共用同一份中英文单字+双字分词器、防双斜杠拼接部署前缀、先按全部词命中加标题权重检索再退回任意词检索、加载失败后自动重置状态允许重试；
 * 6. 选区复制干净 Markdown + LaTeX：基于 KaTeX `<annotation encoding="application/x-tex">`，支持完整行内/独立公式、单独只选独立公式内部、只选半个行内公式不重复隐式 MathML、跨正文与代码块、多段落保留换行、以及 `50\%` / `% 注释` / `\int` 换行 `a` 源码安全拼合，且绝不复制隐藏注释；
 * 7. 本地开发预览 SSE 热刷新。
 */
import { tokenizeSearchText } from './search-tokenizer.mjs'

const rawBasePath = document.documentElement.dataset.basePath || '/'
const normalizedBase = rawBasePath.endsWith('/') ? rawBasePath : `${rawBasePath}/`

/**
 * 内部辅助：把不带前缀的站内路由与当前部署前缀安全拼成完整链接，避免出现 `//` 双斜杠。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function joinBaseUrl(route) {
  const cleaned = String(route ?? '').replace(/^\/+/, '')
  return `${normalizedBase}${cleaned}`
}

/**
 * 内部辅助：转义 HTML 特殊字符。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function escapeHtml(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

// ============================================================================
// 1. 左侧树形目录与移动端弹层控制
// 保障功能：支持左侧多级目录折叠/展开与小屏侧边栏/目录弹层互斥开关。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

for (const btn of document.querySelectorAll('.sidebar-caret')) {
  btn.addEventListener('click', () => {
    const node = btn.closest('.sidebar-node')
    if (!node) {
      return
    }
    const collapsed = node.classList.toggle('is-collapsed')
    btn.setAttribute('aria-expanded', String(!collapsed))
  })
}

const sidebar = document.querySelector('.site-sidebar')
const backdrop = document.querySelector('.sidebar-backdrop')
const sidebarBtn = document.querySelector('[data-action="toggle-sidebar"]')
const outlineBtn = document.querySelector('[data-action="toggle-outline"]')
const outlinePanel = document.querySelector('.mobile-outline-panel')

const closeOverlays = () => {
  sidebar?.classList.remove('is-open')
  backdrop?.classList.remove('is-open')
  outlinePanel?.classList.remove('is-open')
}

sidebarBtn?.addEventListener('click', () => {
  outlinePanel?.classList.remove('is-open')
  const open = sidebar?.classList.toggle('is-open')
  backdrop?.classList.toggle('is-open', Boolean(open))
})

outlineBtn?.addEventListener('click', () => {
  sidebar?.classList.remove('is-open')
  backdrop?.classList.remove('is-open')
  outlinePanel?.classList.toggle('is-open')
})

backdrop?.addEventListener('click', closeOverlays)
outlinePanel?.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    outlinePanel.classList.remove('is-open')
  }
})

// ============================================================================
// 2. 右侧文章目录滚动高亮（含滚到底部高亮最后一节）
// 保障功能：实时同步当前阅读章节并驱动粉色竖线标记，页面滚到底部时必定高亮最后一节。
// 最后修改：第 116 轮对话（2026-12-22 06:59）
// ============================================================================

const outlineContainer = document.querySelector('.doc-aside .doc-aside-outline')
const outlineMarker = outlineContainer?.querySelector('.outline-marker') ?? null
const outlineLinks = [...document.querySelectorAll('.doc-aside .outline-link')]
if (outlineLinks.length) {
  const targets = outlineLinks
    .map((link) => {
      const hash = link.getAttribute('href') || ''
      if (!hash.startsWith('#')) {
        return null
      }
      try {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)))
        return el ? { link, el } : null
      } catch {
        return null
      }
    })
    .filter(Boolean)

  const updateActiveHeading = () => {
    if (!targets.length) {
      return
    }
    const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
    let current = targets[0]
    if (atBottom) {
      current = targets[targets.length - 1]
    } else {
      const offset = 110
      for (const item of targets) {
        if (item.el.getBoundingClientRect().top <= offset) {
          current = item
        } else {
          break
        }
      }
    }
    for (const item of targets) {
      item.link.classList.toggle('active', item === current)
    }
    if (outlineMarker && outlineContainer && current) {
      const containerRect = outlineContainer.getBoundingClientRect()
      const linkRect = current.link.getBoundingClientRect()
      const top = Math.max(0, linkRect.top - containerRect.top + 4)
      outlineMarker.style.top = `${top}px`
      outlineMarker.style.opacity = '1'
    }
  }

  window.addEventListener('scroll', updateActiveHeading, { passive: true })
  window.addEventListener('resize', updateActiveHeading)
  updateActiveHeading()
}

// ============================================================================
// 3. 行内超宽公式自适应横向滚动（批量读后再批量写，并在字体加载完复算）
// 保障功能：避免交替读写引发布局抖动，确保窄屏超宽行内公式不撑破页面宽度（即使嵌套在行内标签如 <strong>/<a> 内也能找到真实块级容器宽度）。
// 最后修改：第 116 轮对话（2026-12-22 06:59）
// ============================================================================

let mathOverflowRaf = 0

/**
 * 内部辅助：向上查找行内公式所在最近拥有非零 `clientWidth` 的容器宽度（避免直接父元素是 `<strong>`/`<em>`/`<a>` 等行内元素时 `clientWidth` 为 0）。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 */
function findAvailableContainerWidth(el) {
  let cur = el.parentElement
  while (cur) {
    if (cur.clientWidth > 0) {
      return cur.clientWidth
    }
    if (cur.classList.contains('vp-doc')) {
      break
    }
    cur = cur.parentElement
  }
  const doc = el.closest('.vp-doc')
  return doc ? doc.clientWidth : 0
}

/**
 * 内部辅助：先统一清除 `.math-overflow`，再单趟读取全部几何宽度，最后批量写回需要横向滚动的公式节点。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 */
function checkInlineMathOverflow() {
  const inlineFormulas = [...document.querySelectorAll('.vp-doc .katex')]
    .filter((el) => !el.closest('.katex-display'))
  if (!inlineFormulas.length) {
    return
  }
  for (const el of inlineFormulas) {
    el.classList.remove('math-overflow')
  }
  const overflowing = []
  for (const el of inlineFormulas) {
    const available = findAvailableContainerWidth(el)
    const measured = el.getBoundingClientRect().width
    if (available > 0 && measured > available + 1) {
      overflowing.push(el)
    }
  }
  for (const el of overflowing) {
    el.classList.add('math-overflow')
  }
}

const scheduleMathOverflowCheck = () => {
  if (mathOverflowRaf) {
    cancelAnimationFrame(mathOverflowRaf)
  }
  mathOverflowRaf = requestAnimationFrame(() => {
    mathOverflowRaf = 0
    checkInlineMathOverflow()
  })
}

window.addEventListener('resize', scheduleMathOverflowCheck)
checkInlineMathOverflow()
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(scheduleMathOverflowCheck).catch(() => {})
}

// ============================================================================
// 4. 标签页交互筛选
// 保障功能：按标签筛选文章并同步更新统计文案与 URL 查询参数。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

const tagCloud = document.querySelector('.tag-cloud')
if (tagCloud) {
  const buttons = [...tagCloud.querySelectorAll('button[data-tag]')]
  const items = [...document.querySelectorAll('.tag-results li[data-tags]')]
  const summary = document.querySelector('.tag-result-summary')

  const applyTag = (selected, syncUrl = true) => {
    let visible = 0
    for (const li of items) {
      const tags = JSON.parse(li.dataset.tags || '[]')
      const show = !selected || tags.includes(selected)
      li.style.display = show ? '' : 'none'
      if (show) {
        visible += 1
      }
    }
    for (const btn of buttons) {
      btn.classList.toggle('active', (btn.dataset.tag || '') === selected)
    }
    if (summary) {
      summary.textContent = `${selected ? `标签「${selected}」` : '全部文章'}：${visible} 篇`
    }
    if (syncUrl) {
      const url = new URL(location.href)
      if (selected) {
        url.searchParams.set('tag', selected)
      } else {
        url.searchParams.delete('tag')
      }
      history.replaceState({}, '', url)
    }
  }

  for (const btn of buttons) {
    btn.addEventListener('click', () => applyTag(btn.dataset.tag || '', true))
  }
  const initialTag = new URLSearchParams(location.search).get('tag') || ''
  if (initialTag) {
    applyTag(initialTag, false)
  }
}

// ============================================================================
// 5. 本地全文搜索弹窗（共用单字+双字分词器、AND 优先加权、失败重置可重试）
// 保障功能：支持单字与多词精确检索，防双斜杠链接拼接，网络或脚本异常后再次打开可自动重试。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

const searchModal = document.querySelector('.search-modal')
const searchInput = document.querySelector('.search-input')
const searchResults = document.querySelector('.search-results')
let searchIndex = null
let loadingIndex = null

const ensureIndex = async () => {
  if (searchIndex) {
    return searchIndex
  }
  if (!loadingIndex) {
    loadingIndex = fetch(joinBaseUrl('assets/search-index.json'))
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`)
        }
        return res.text()
      })
      .then((jsonText) => {
        if (!window.MiniSearch) {
          throw new Error('MiniSearch 未就绪')
        }
        searchIndex = window.MiniSearch.loadJSON(jsonText, {
          fields: ['title', 'titles', 'text'],
          storeFields: ['title', 'titles'],
          tokenize: tokenizeSearchText
        })
        return searchIndex
      })
      .catch((error) => {
        loadingIndex = null
        throw error
      })
  }
  return loadingIndex
}

const renderSearch = async () => {
  if (!searchResults || !searchInput) {
    return
  }
  const query = searchInput.value.trim()
  if (!query) {
    searchResults.innerHTML = '<div class="search-empty">输入标题、标签或正文关键词搜索</div>'
    return
  }
  try {
    const idx = await ensureIndex()
    let hits = idx.search(query, {
      combineWith: 'AND',
      prefix: true,
      fuzzy: 0.2,
      boost: { title: 4, titles: 2 }
    })
    if (!hits.length) {
      hits = idx.search(query, {
        combineWith: 'OR',
        prefix: true,
        fuzzy: 0.2,
        boost: { title: 4, titles: 2 }
      })
    }
    const topHits = hits.slice(0, 20)
    if (!topHits.length) {
      searchResults.innerHTML = '<div class="search-empty">没有找到相关内容</div>'
      return
    }
    searchResults.innerHTML = topHits.map((hit, i) => {
      const lineage = Array.isArray(hit.titles) && hit.titles.length ? hit.titles.join(' / ') : ''
      const href = joinBaseUrl(hit.id)
      return `<a class="search-result-item${i === 0 ? ' is-selected' : ''}" href="${escapeHtml(href)}">${lineage ? `<span class="search-result-lineage">${escapeHtml(lineage)}</span>` : ''}<span class="search-result-title">${escapeHtml(hit.title)}</span></a>`
    }).join('')
  } catch {
    searchResults.innerHTML = '<div class="search-empty">搜索索引加载失败，请重试</div>'
  }
}

const openSearch = () => {
  closeOverlays()
  searchModal?.classList.add('is-open')
  searchInput?.focus()
  searchInput?.select()
  ensureIndex().catch(() => {})
  renderSearch()
}

const closeSearch = () => {
  searchModal?.classList.remove('is-open')
}

document.querySelector('[data-action="open-search"]')?.addEventListener('click', openSearch)
document.querySelector('[data-action="close-search"]')?.addEventListener('click', closeSearch)
searchModal?.addEventListener('click', (event) => {
  if (event.target === searchModal) {
    closeSearch()
  }
})
searchInput?.addEventListener('input', renderSearch)
searchInput?.addEventListener('keydown', (event) => {
  const items = [...(searchResults?.querySelectorAll('.search-result-item') ?? [])]
  if (!items.length) {
    return
  }
  const currentIndex = items.findIndex((el) => el.classList.contains('is-selected'))
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault()
    const delta = event.key === 'ArrowDown' ? 1 : -1
    const nextIndex = currentIndex < 0
      ? 0
      : (currentIndex + delta + items.length) % items.length
    items.forEach((el, i) => el.classList.toggle('is-selected', i === nextIndex))
    items[nextIndex].scrollIntoView({ block: 'nearest' })
  } else if (event.key === 'Enter') {
    const active = items[currentIndex >= 0 ? currentIndex : 0]
    if (active?.getAttribute('href')) {
      event.preventDefault()
      location.href = active.getAttribute('href')
    }
  }
})

window.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    openSearch()
    return
  }
  if (event.key === 'Escape') {
    closeSearch()
    closeOverlays()
  }
})

// ============================================================================
// 6. 选区复制干净 Markdown + LaTeX（基于 KaTeX annotation）
// 保障功能：
// - 完整选中正文与行内/独立公式时输出干净 `$...$` / `$$...$$`；
// - 单独只选独立公式内部时输出 `$$...$$`；
// - 只选半个行内公式时不混入隐藏 MathML 重复文本，也不擅自扩张成整条公式；
// - 横跨正文与 `<pre><code>` 时原样保留代码块的空格与换行，绝不改写代码内 `$`；
// - 多段落选区保留段落空行；安全剥离未转义 `%` 注释（保留 `50\%`）并将公式内换行改为空格防 `\int\na` 黏连成 `\inta`；
// - 忽略 HTML 注释与标题锚点 `#`，绝不把隐藏内容复制到剪贴板；支持从独立公式内部拖选到后续正文时自动补全完整 `$$...$$`。
// 最后修改：第 116 轮对话（2026-12-22 06:59）
// ============================================================================

const BLOCK_TAG_NAMES = new Set([
  'P', 'DIV', 'BLOCKQUOTE', 'PRE', 'UL', 'OL', 'LI',
  'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'TABLE', 'TR', 'HR', 'SECTION', 'FIGURE'
])

/**
 * 内部辅助：规范化单段 LaTeX 源码以安全拼成单行公式：
 * 1. 按行剔除未转义的 `%` 注释（保留 `50\%`、`\\ % ...` 中的 `\\`）；
 * 2. 把换行与前后缩进折叠为单个空格，保证 `\int` 换行 `a` 变成 `\int a` 而非 `\inta`。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function normalizeCopiedLatex(rawTex) {
  const lines = String(rawTex ?? '').replace(/\r\n?/g, '\n').split('\n')
  const cleanedLines = []
  for (const line of lines) {
    let cutAt = -1
    for (let i = 0; i < line.length; i += 1) {
      if (line[i] === '%') {
        let backslashes = 0
        for (let j = i - 1; j >= 0 && line[j] === '\\'; j -= 1) {
          backslashes += 1
        }
        if (backslashes % 2 === 0) {
          cutAt = i
          break
        }
      }
    }
    const piece = (cutAt >= 0 ? line.slice(0, cutAt) : line).trim()
    if (piece) {
      cleanedLines.push(piece)
    }
  }
  return cleanedLines.join(' ').trim()
}

/**
 * 内部辅助：从 KaTeX 容器节点中读取 `<annotation encoding="application/x-tex">` 源码。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function readKatexAnnotation(container) {
  const ann = container?.querySelector('annotation[encoding="application/x-tex"]')
  return ann ? normalizeCopiedLatex(ann.textContent || '') : ''
}

/**
 * 内部辅助：查找选区边界节点所在的最近祖先元素。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
function closestElement(node, selector) {
  const el = node && node.nodeType === Node.ELEMENT_NODE ? node : node?.parentElement
  return el ? el.closest(selector) : null
}

/**
 * 内部辅助：把克隆出的选区 DOM 片段序列化为干净的 Markdown + LaTeX 纯文本。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 */
function serializeCopyFragment(root) {
  const out = []

  const walk = (node, inPre) => {
    if (node.nodeType === Node.COMMENT_NODE) {
      return
    }
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.nodeValue || ''
      if (inPre) {
        out.push(text)
      } else {
        const clean = text.replace(/\r?\n/g, ' ')
        // Why: 段落或块级元素之间的源码缩进/换行在 DOM 中是纯空白文本节点，若紧跟在块级换行后推入空格会导致 `\n\n \n\n`。
        if (/^[ \t]*$/.test(clean) && (out.length === 0 || out[out.length - 1].endsWith('\n'))) {
          return
        }
        out.push(clean)
      }
      return
    }
    if (node.nodeType !== Node.ELEMENT_NODE) {
      return
    }

    const el = node
    if (el.classList.contains('katex-mathml') || el.classList.contains('header-anchor')) {
      return
    }
    if (!inPre && el.classList.contains('katex-display')) {
      const tex = readKatexAnnotation(el)
      if (tex) {
        out.push(`$$${tex}$$`)
        return
      }
    }
    if (!inPre && el.classList.contains('katex')) {
      const tex = readKatexAnnotation(el)
      if (tex) {
        out.push(`$${tex}$`)
        return
      }
    }

    const tag = el.tagName
    if (tag === 'BR') {
      out.push('\n')
      return
    }
    if (tag === 'PRE') {
      const codeText = (el.textContent || '').replace(/\r\n?/g, '\n')
      if (out.length > 0 && !out[out.length - 1].endsWith('\n')) {
        out.push('\n\n')
      }
      out.push(codeText)
      out.push('\n\n')
      return
    }

    const isBlock = !inPre && BLOCK_TAG_NAMES.has(tag)
    if (isBlock && out.length > 0 && !out[out.length - 1].endsWith('\n')) {
      out.push(tag === 'LI' || tag === 'TR' ? '\n' : '\n\n')
    }
    for (const child of el.childNodes) {
      walk(child, inPre || tag === 'PRE')
    }
    if (isBlock && out.length > 0 && !out[out.length - 1].endsWith('\n')) {
      out.push(tag === 'LI' || tag === 'TR' ? '\n' : '\n\n')
    }
  }

  for (const child of root.childNodes) {
    walk(child, false)
  }
  return out.join('').replace(/\n[ \t]+\n/g, '\n\n').replace(/\n{3,}/g, '\n\n').replace(/^\n+|\n+$/g, '')
}

/**
 * 内部辅助：根据当前选区生成干净的复制文本；若选区不位于文章正文或标题内则返回 `null` 交还浏览器默认复制。
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 */
function extractCleanCopyText(selection) {
  if (!selection || selection.isCollapsed || selection.rangeCount === 0) {
    return null
  }
  const range = selection.getRangeAt(0)
  const inArticleArea = closestElement(range.commonAncestorContainer, '.vp-doc, .article-title')
  if (!inArticleArea) {
    return null
  }

  // 若选区完全落在代码块内，直接交由浏览器原生复制，保持字节级原样。
  if (closestElement(range.commonAncestorContainer, 'pre')) {
    return null
  }

  // 情况 1：选区完全落在单个独立公式（.katex-display）内部 -> 直接复制完整 $$...$$。
  const displayKatex = closestElement(range.commonAncestorContainer, '.katex-display')
  if (displayKatex) {
    const tex = readKatexAnnotation(displayKatex)
    return tex ? `$$${tex}$$` : null
  }

  // 情况 2：选区完全落在单个行内公式（.katex）内部 -> 选中全公式输出 $...$，仅选局部切片只复制干净可见字符（剥离隐藏 MathML）。
  const inlineKatex = closestElement(range.commonAncestorContainer, '.katex')
  if (inlineKatex) {
    const fragment = range.cloneContents()
    for (const mathml of fragment.querySelectorAll('.katex-mathml')) {
      mathml.remove()
    }
    const selectedVisible = (fragment.textContent || '').replace(/\s+/g, '')
    const fullHtml = inlineKatex.querySelector('.katex-html')
    const fullVisible = (fullHtml?.textContent || '').replace(/\s+/g, '')
    if (fullVisible && selectedVisible.length >= fullVisible.length) {
      const tex = readKatexAnnotation(inlineKatex)
      if (tex) {
        return `$${tex}$`
      }
    }
    return fragment.textContent || ''
  }

  // 情况 3：跨公式/跨段落/跨代码块混合选区 -> 若起点或终点落在独立公式内部，仅在克隆范围上扩到整条 .katex-display（不改动用户可见选区）。
  const expanded = range.cloneRange()
  const startDisplay = closestElement(expanded.startContainer, '.katex-display')
  if (startDisplay) {
    expanded.setStartBefore(startDisplay)
  }
  const endDisplay = closestElement(expanded.endContainer, '.katex-display')
  if (endDisplay) {
    expanded.setEndAfter(endDisplay)
  }
  const fragment = expanded.cloneContents()
  const hasKatex = Boolean(fragment.querySelector('.katex, .katex-mathml'))
  if (!hasKatex) {
    return null
  }
  return serializeCopyFragment(fragment)
}

document.addEventListener('copy', (event) => {
  const selection = window.getSelection()
  const cleanText = extractCleanCopyText(selection)
  if (cleanText === null) {
    return
  }
  if (event.clipboardData) {
    event.clipboardData.setData('text/plain', cleanText)
    event.preventDefault()
  }
})

// ============================================================================
// 7. 本地开发预览 SSE 热刷新
// 保障功能：仅在 `server` 开发模式下监听 `/__blog_events` 并自动刷新页面。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

if (document.documentElement.dataset.liveReload === 'true') {
  const source = new EventSource('/__blog_events')
  source.onmessage = (event) => {
    if (event.data === 'reload') {
      location.reload()
    }
  }
}
