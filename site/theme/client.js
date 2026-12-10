(() => {
  const basePath = document.documentElement.dataset.basePath || '/'

  // 1. 左侧树形目录折叠/展开
  for (const btn of document.querySelectorAll('.sidebar-caret')) {
    btn.addEventListener('click', () => {
      const node = btn.closest('.sidebar-node')
      if (!node) return
      const collapsed = node.classList.toggle('is-collapsed')
      btn.setAttribute('aria-expanded', String(!collapsed))
    })
  }

  // 2. 移动端侧边栏抽屉与本文目录弹层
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
    if (event.target.closest('a')) outlinePanel.classList.remove('is-open')
  })

  // 3. 右侧文章目录滚动高亮与竖线激活标记
  const outlineContainer = document.querySelector('.doc-aside .doc-aside-outline')
  const outlineMarker = outlineContainer?.querySelector('.outline-marker') ?? null
  const outlineLinks = [...document.querySelectorAll('.doc-aside .outline-link')]
  if (outlineLinks.length) {
    const targets = outlineLinks
      .map((link) => {
        const hash = link.getAttribute('href') || ''
        if (!hash.startsWith('#')) return null
        try {
          const el = document.getElementById(decodeURIComponent(hash.slice(1)))
          return el ? { link, el } : null
        } catch {
          return null
        }
      })
      .filter(Boolean)

    const updateActiveHeading = () => {
      const offset = 110
      let current = targets[0]
      for (const item of targets) {
        if (item.el.getBoundingClientRect().top <= offset) current = item
        else break
      }
      for (const item of targets) item.link.classList.toggle('active', item === current)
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

  // 4. 行内长公式自适应横向滚动检测（仅在加载和窗口尺寸变化时执行）
  const checkInlineMathOverflow = () => {
    const formulas = document.querySelectorAll('.vp-doc .katex')
    for (const formula of formulas) {
      if (formula.closest('.katex-display')) continue
      formula.classList.remove('math-overflow')
      const available = formula.parentElement?.clientWidth ?? 0
      if (available && formula.scrollWidth > available + 1) {
        formula.classList.add('math-overflow')
      }
    }
  }
  window.addEventListener('resize', checkInlineMathOverflow)
  checkInlineMathOverflow()

  // 5. 标签页交互筛选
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
        if (show) visible += 1
      }
      for (const btn of buttons) {
        btn.classList.toggle('active', (btn.dataset.tag || '') === selected)
      }
      if (summary) {
        summary.textContent = `${selected ? `标签「${selected}」` : '全部文章'}：${visible} 篇`
      }
      if (syncUrl) {
        const url = new URL(location.href)
        if (selected) url.searchParams.set('tag', selected)
        else url.searchParams.delete('tag')
        history.replaceState({}, '', url)
      }
    }

    for (const btn of buttons) {
      btn.addEventListener('click', () => applyTag(btn.dataset.tag || '', true))
    }
    const initialTag = new URLSearchParams(location.search).get('tag') || ''
    if (initialTag) applyTag(initialTag, false)
  }

  // 6. 本地全文搜索弹窗（首次打开时按需加载搜索索引）
  const searchModal = document.querySelector('.search-modal')
  const searchInput = document.querySelector('.search-input')
  const searchResults = document.querySelector('.search-results')
  let searchIndex = null
  let loadingIndex = null

  const tokenize = (value) => {
    const tokens = []
    const segments = String(value).toLowerCase().match(/[a-z0-9]+|[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]+/gu) || []
    for (const segment of segments) {
      if (!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(segment)) {
        tokens.push(segment)
        continue
      }
      const chars = [...segment]
      if (chars.length === 1) tokens.push(segment)
      else for (let i = 0; i < chars.length - 1; i += 1) tokens.push(chars.slice(i, i + 2).join(''))
    }
    return tokens
  }

  const ensureIndex = async () => {
    if (searchIndex) return searchIndex
    if (!loadingIndex) {
      loadingIndex = fetch(`${basePath}assets/search-index.json`)
        .then((res) => res.text())
        .then((jsonText) => {
          searchIndex = window.MiniSearch.loadJSON(jsonText, {
            fields: ['title', 'titles', 'text'],
            storeFields: ['title', 'titles'],
            tokenize
          })
          return searchIndex
        })
    }
    return loadingIndex
  }

  const escapeHtml = (text) => String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

  const renderSearch = async () => {
    if (!searchResults || !searchInput) return
    const query = searchInput.value.trim()
    if (!query) {
      searchResults.innerHTML = '<div class="search-empty">输入标题、标签或正文关键词搜索</div>'
      return
    }
    try {
      const idx = await ensureIndex()
      const hits = idx.search(query, { prefix: true, fuzzy: 0.2 }).slice(0, 20)
      if (!hits.length) {
        searchResults.innerHTML = '<div class="search-empty">没有找到相关内容</div>'
        return
      }
      searchResults.innerHTML = hits.map((hit, i) => {
        const lineage = Array.isArray(hit.titles) && hit.titles.length ? hit.titles.join(' / ') : ''
        return `<a class="search-result-item${i === 0 ? ' is-selected' : ''}" href="${escapeHtml(hit.id)}">${lineage ? `<span class="search-result-lineage">${escapeHtml(lineage)}</span>` : ''}<span class="search-result-title">${escapeHtml(hit.title)}</span></a>`
      }).join('')
    } catch {
      searchResults.innerHTML = '<div class="search-empty">搜索索引加载失败</div>'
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
    if (event.target === searchModal) closeSearch()
  })
  searchInput?.addEventListener('input', renderSearch)
  searchInput?.addEventListener('keydown', (event) => {
    const items = [...(searchResults?.querySelectorAll('.search-result-item') ?? [])]
    if (!items.length) return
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

  // 7. 本地预览热刷新（仅在 server 模式下由页面启用）
  if (document.documentElement.dataset.liveReload === 'true') {
    const source = new EventSource('/__blog_events')
    source.onmessage = (event) => {
      if (event.data === 'reload') location.reload()
    }
  }
})()
