import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import fs from 'node:fs'
import http from 'node:http'
import net from 'node:net'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { createSitePaths, isPathInside } from '../core/model.mjs'

const SITE_ROOT = path.resolve(import.meta.dirname, '..')
const DEFAULT_OUT_DIR = path.join(SITE_ROOT, '.cache', 'visual-shots')

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon'
}

// —— 1. 零外部依赖的最小 RFC 6455 WebSocket 客户端（供 Chrome DevTools Protocol 使用，兼容 Node 20/22+ 且无实验性警告） ——

function connectCdpWebSocket(wsUrl) {
  const url = new URL(wsUrl)
  const port = Number(url.port || 80)
  const host = url.hostname
  const reqPath = `${url.pathname}${url.search}`
  const wsKey = crypto.randomBytes(16).toString('base64')

  return new Promise((resolve, reject) => {
    const socket = net.createConnection({ host, port })
    let upgraded = false
    let headerBuf = Buffer.alloc(0)
    let frameBuf = Buffer.alloc(0)
    let fragOpcode = 0
    let fragChunks = []
    let nextId = 0
    const pending = new Map()
    const listeners = new Map()

    const failAll = (err) => {
      for (const { reject: rej } of pending.values()) rej(err)
      pending.clear()
    }

    const sendFrame = (opcode, payloadBuf) => {
      const len = payloadBuf.length
      const mask = crypto.randomBytes(4)
      let header
      if (len < 126) {
        header = Buffer.alloc(6)
        header[0] = 0x80 | opcode
        header[1] = 0x80 | len
        mask.copy(header, 2)
      } else if (len < 65536) {
        header = Buffer.alloc(8)
        header[0] = 0x80 | opcode
        header[1] = 0x80 | 126
        header.writeUInt16BE(len, 2)
        mask.copy(header, 4)
      } else {
        header = Buffer.alloc(14)
        header[0] = 0x80 | opcode
        header[1] = 0x80 | 127
        header.writeBigUInt64BE(BigInt(len), 2)
        mask.copy(header, 10)
      }
      const masked = Buffer.allocUnsafe(len)
      for (let i = 0; i < len; i += 1) masked[i] = payloadBuf[i] ^ mask[i & 3]
      socket.write(Buffer.concat([header, masked]))
    }

    const handleTextMessage = (text) => {
      const msg = JSON.parse(text)
      if (msg.id && pending.has(msg.id)) {
        const { resolve: res, reject: rej } = pending.get(msg.id)
        pending.delete(msg.id)
        if (msg.error) rej(new Error(`CDP ${msg.error.message || JSON.stringify(msg.error)}`))
        else res(msg.result)
        return
      }
      if (msg.method && listeners.has(msg.method)) {
        for (const fn of [...listeners.get(msg.method)]) fn(msg.params)
      }
    }

    const drainFrames = () => {
      while (frameBuf.length >= 2) {
        const b0 = frameBuf[0]
        const b1 = frameBuf[1]
        const fin = (b0 & 0x80) !== 0
        const opcode = b0 & 0x0f
        const masked = (b1 & 0x80) !== 0
        let payloadLen = b1 & 0x7f
        let offset = 2

        if (payloadLen === 126) {
          if (frameBuf.length < 4) return
          payloadLen = frameBuf.readUInt16BE(2)
          offset = 4
        } else if (payloadLen === 127) {
          if (frameBuf.length < 10) return
          payloadLen = Number(frameBuf.readBigUInt64BE(2))
          offset = 10
        }
        const maskLen = masked ? 4 : 0
        if (frameBuf.length < offset + maskLen + payloadLen) return

        const payload = Buffer.from(frameBuf.subarray(offset + maskLen, offset + maskLen + payloadLen))
        if (masked) {
          const m = frameBuf.subarray(offset, offset + 4)
          for (let i = 0; i < payload.length; i += 1) payload[i] ^= m[i & 3]
        }
        frameBuf = frameBuf.subarray(offset + maskLen + payloadLen)

        if (opcode === 0x8) {
          socket.end()
          return
        }
        if (opcode === 0x9) {
          sendFrame(0xA, payload)
          continue
        }
        if (opcode === 0xA) continue

        if (opcode !== 0x0) {
          fragOpcode = opcode
          fragChunks = [payload]
        } else {
          fragChunks.push(payload)
        }
        if (fin && fragOpcode === 0x1) {
          const text = Buffer.concat(fragChunks).toString('utf8')
          fragChunks = []
          fragOpcode = 0
          handleTextMessage(text)
        }
      }
    }

    socket.on('connect', () => {
      socket.write(
        `GET ${reqPath} HTTP/1.1\r\n`
        + `Host: ${host}:${port}\r\n`
        + `Upgrade: websocket\r\n`
        + `Connection: Upgrade\r\n`
        + `Sec-WebSocket-Key: ${wsKey}\r\n`
        + `Sec-WebSocket-Version: 13\r\n\r\n`
      )
    })

    socket.on('data', (chunk) => {
      if (!upgraded) {
        headerBuf = Buffer.concat([headerBuf, chunk])
        const idx = headerBuf.indexOf('\r\n\r\n')
        if (idx < 0) return
        const headText = headerBuf.subarray(0, idx).toString('utf8')
        if (!headText.startsWith('HTTP/1.1 101')) {
          reject(new Error(`WebSocket 握手失败：${headText.split('\r\n')[0]}`))
          socket.destroy()
          return
        }
        upgraded = true
        frameBuf = headerBuf.subarray(idx + 4)
        headerBuf = Buffer.alloc(0)

        const client = {
          send(method, params = {}) {
            return new Promise((res, rej) => {
              nextId += 1
              pending.set(nextId, { resolve: res, reject: rej })
              sendFrame(0x1, Buffer.from(JSON.stringify({ id: nextId, method, params }), 'utf8'))
            })
          },
          on(method, fn) {
            const set = listeners.get(method) ?? new Set()
            set.add(fn)
            listeners.set(method, set)
            return () => set.delete(fn)
          },
          once(method, timeoutMs = 15000) {
            let cancel = () => {}
            const promise = new Promise((res, rej) => {
              const timer = setTimeout(() => {
                off()
                rej(new Error(`等待 CDP 事件超时：${method}`))
              }, timeoutMs)
              const off = client.on(method, (params) => {
                clearTimeout(timer)
                off()
                res(params)
              })
              cancel = () => {
                clearTimeout(timer)
                off()
              }
            })
            promise.cancel = cancel
            return promise
          },
          close() {
            try { sendFrame(0x8, Buffer.alloc(0)) } catch {}
            socket.end()
          }
        }
        resolve(client)
        drainFrames()
        return
      }
      frameBuf = Buffer.concat([frameBuf, chunk])
      drainFrames()
    })

    socket.on('error', (err) => {
      if (!upgraded) reject(err)
      else failAll(err)
    })
    socket.on('close', () => failAll(new Error('CDP 连接已关闭')))
  })
}

// —— 2. 查找无头浏览器与启动独立只读静态服务 ——

function findHeadlessBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  ].filter(Boolean)
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate
  }
  throw new Error('找不到 Chrome 或 Edge 浏览器可执行文件，可通过环境变量 CHROME_PATH 指定。')
}

async function startReadonlyStaticServer(distDir) {
  if (!fs.existsSync(path.join(distDir, 'index.html'))) {
    throw new Error(`找不到已生成的静态网站：${distDir}，请先执行 node blog.mjs g。`)
  }
  const server = http.createServer((req, res) => {
    const rawPath = (req.url ?? '/').split('?')[0]
    let decoded = rawPath
    try { decoded = decodeURIComponent(rawPath) } catch {}
    let filePath = path.resolve(distDir, decoded.replace(/^\/+/, ''))
    if (!isPathInside(distDir, filePath)) {
      res.writeHead(403)
      res.end('Forbidden')
      return
    }
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html')
    } else if (!fs.existsSync(filePath) && fs.existsSync(`${filePath}.html`)) {
      filePath = `${filePath}.html`
    }
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      const notFound = path.join(distDir, '404.html')
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' })
      res.end(fs.existsSync(notFound) ? fs.readFileSync(notFound) : '404 Not Found')
      return
    }
    const ext = path.extname(filePath).toLowerCase()
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] ?? 'application/octet-stream',
      'Cache-Control': 'no-store'
    })
    fs.createReadStream(filePath).pipe(res)
  })
  await new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', resolve)
  })
  const { port } = server.address()
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    close: () => new Promise((resolve) => server.close(resolve))
  }
}

async function waitForDevToolsPort(profileDir, timeoutMs = 15000) {
  const portFile = path.join(profileDir, 'DevToolsActivePort')
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    if (fs.existsSync(portFile)) {
      const lines = fs.readFileSync(portFile, 'utf8').trim().split(/\r?\n/)
      const port = Number(lines[0])
      if (Number.isInteger(port) && port > 0) return port
    }
    await new Promise((r) => setTimeout(r, 100))
  }
  throw new Error('无头浏览器启动超时，未生成 DevToolsActivePort。')
}

async function launchHeadlessChrome(browserPath, profileDir) {
  fs.mkdirSync(profileDir, { recursive: true })
  const child = spawn(browserPath, [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--disable-background-networking',
    '--hide-scrollbars=false',
    '--remote-debugging-port=0',
    `--user-data-dir=${profileDir}`,
    'about:blank'
  ], { stdio: 'ignore' })

  const port = await waitForDevToolsPort(profileDir)
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json()
  const cdp = await connectCdpWebSocket(target.webSocketDebuggerUrl)
  await cdp.send('Page.enable')
  await cdp.send('Runtime.enable')
  await cdp.send('Network.enable')

  const close = async () => {
    try { await cdp.send('Browser.close') } catch {}
    cdp.close()
    await new Promise((resolve) => {
      const timer = setTimeout(() => {
        try { child.kill() } catch {}
        resolve()
      }, 2500)
      child.once('exit', () => {
        clearTimeout(timer)
        resolve()
      })
    })
    for (let i = 0; i < 6; i += 1) {
      try {
        fs.rmSync(profileDir, { recursive: true, force: true })
        break
      } catch {
        await new Promise((r) => setTimeout(r, 150))
      }
    }
  }

  return { cdp, close }
}

// —— 3. 确定性页面就绪等待（load + 字体就绪 + 图片解码 + 两帧排版稳定） ——

async function evalJs(cdp, expression) {
  const res = await cdp.send('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true
  })
  if (res.exceptionDetails) {
    throw new Error(`页面脚本执行异常：${res.exceptionDetails.exception?.description || res.exceptionDetails.text}`)
  }
  return res.result?.value
}

async function navigateAndWaitReady(cdp, url, { width, height, mobile = false }) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile
  })
  const loadPromise = cdp.once('Page.loadEventFired', 20000)
  const navRes = await cdp.send('Page.navigate', { url })
  // 同一页面内的 #锚点 跳转不会重新触发 loadEventFired（CDP 不返回 loaderId）。
  if (navRes?.loaderId) {
    await loadPromise
  } else {
    loadPromise.cancel()
  }

  await evalJs(cdp, `(async () => {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const imgs = [...document.querySelectorAll('img')];
    await Promise.all(imgs.map((img) => {
      if (img.loading === 'lazy') img.loading = 'eager';
      if (img.complete) return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
      return new Promise((r) => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); });
    }));
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  })()`)
}

async function scrollAndSettle(cdp, y) {
  await evalJs(cdp, `(async () => {
    window.scrollTo(0, ${Number(y)});
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  })()`)
}

async function captureShot(cdp, outDir, name) {
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' })
  const file = path.join(outDir, `${name}.png`)
  fs.writeFileSync(file, Buffer.from(data, 'base64'))
  return file
}

async function readLayoutMetrics(cdp) {
  return evalJs(cdp, `(() => {
    const rect = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), right: Math.round(r.right), bottom: Math.round(r.bottom) };
    };
    const navLink = document.querySelector('.site-nav-link:not(.active)');
    const navStyle = navLink ? getComputedStyle(navLink) : null;
    const nestedList = document.querySelector('.sidebar-node.level-2 > .sidebar-children');
    const nestedStyle = nestedList ? getComputedStyle(nestedList) : null;
    const ag1First13 = [...document.querySelectorAll('.sidebar-node.level-3 .sidebar-link')].slice(0, 13);
    const wrappedFirst13 = ag1First13
      .filter((a) => a.getBoundingClientRect().height > 32)
      .map((a) => ({ text: a.textContent.trim(), h: Math.round(a.getBoundingClientRect().height) }));
    return {
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      scrollY: Math.round(window.scrollY),
      header: rect('.site-header'),
      brand: rect('.site-brand'),
      search: rect('.search-trigger'),
      sidebar: rect('.site-sidebar'),
      content: rect('.doc-content-container'),
      aside: rect('.doc-aside'),
      mobileBar: rect('.mobile-local-nav'),
      navLinkStyle: navStyle ? { color: navStyle.color, fontSize: navStyle.fontSize, fontWeight: navStyle.fontWeight } : null,
      sidebarBorderLeft: nestedStyle ? nestedStyle.borderLeftWidth : null,
      wrappedFirst13
    };
  })()`)
}

// —— 4. 完整多视口 + 滚动 + 交互验收套件 ——

function parseCliOptions(argv) {
  const opts = { url: '', outDir: DEFAULT_OUT_DIR, only: '' }
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--url') { opts.url = argv[i + 1] ?? ''; i += 1 }
    else if (argv[i] === '--out') { opts.outDir = path.resolve(argv[i + 1] ?? DEFAULT_OUT_DIR); i += 1 }
    else if (argv[i] === '--only') { opts.only = argv[i + 1] ?? ''; i += 1 }
  }
  return opts
}

async function main() {
  const opts = parseCliOptions(process.argv.slice(2))
  const paths = createSitePaths(SITE_ROOT)
  const browserPath = findHeadlessBrowser()

  fs.mkdirSync(opts.outDir, { recursive: true })
  const profileDir = path.join(paths.cacheRoot, `headless-profile-${process.pid}-${Date.now()}`)

  let ownedServer = null
  let baseUrl = opts.url.replace(/\/+$/, '')
  if (!baseUrl) {
    ownedServer = await startReadonlyStaticServer(paths.distRoot)
    baseUrl = ownedServer.baseUrl
  }

  const { cdp, close } = await launchHeadlessChrome(browserPath, profileDir)
  const pageErrors = []
  const failedRequests = []
  cdp.on('Runtime.exceptionThrown', (params) => {
    pageErrors.push(params.exceptionDetails?.exception?.description || params.exceptionDetails?.text || 'Unknown JS error')
  })
  cdp.on('Network.responseReceived', (params) => {
    if (params.response.status >= 400 && !params.response.url.includes('does-not-exist')) {
      failedRequests.push(`${params.response.status} ${params.response.url}`)
    }
  })

  const checks = [
    {
      name: '01_home_top_1440',
      async run() {
        await navigateAndWaitReady(cdp, `${baseUrl}/`, { width: 1440, height: 760 })
        const m = await readLayoutMetrics(cdp)
        assert.equal(m.header.h, 64, '桌面顶栏高度应为 64px')
        assert.ok(m.scrollWidth <= m.innerWidth + 1, `首页不应横向溢出：${m.scrollWidth} > ${m.innerWidth}`)
        assert.equal(m.navLinkStyle?.fontSize, '14px')
        assert.equal(m.navLinkStyle?.fontWeight, '500')
        assert.equal(m.navLinkStyle?.color, 'rgb(23, 25, 24)')
        await captureShot(cdp, opts.outDir, '01_home_top_1440')
      }
    },
    {
      name: '02_home_structure_1440',
      async run() {
        await navigateAndWaitReady(cdp, `${baseUrl}/#structure`, { width: 1440, height: 760 })
        const m = await readLayoutMetrics(cdp)
        assert.equal(m.content.w, 1152, `首页 Structure 宽度应为 1152px，实际 ${m.content.w}px`)
        assert.ok(m.scrollWidth <= m.innerWidth + 1)
        await captureShot(cdp, opts.outDir, '02_home_structure_1440')
        const recentFw = await evalJs(cdp, `(() => {
          const sec = document.querySelector('.home-recent');
          if (!sec) return null;
          sec.scrollIntoView({ block: 'start' });
          const link = sec.querySelector('a');
          return link ? getComputedStyle(link).fontWeight : null;
        })()`)
        assert.equal(recentFw, '400', `Recent changes 链接字重应为 400，实际 ${recentFw}`)
        await captureShot(cdp, opts.outDir, '02b_home_recent_1440')
      }
    },
    {
      name: '03_scholze_ag1_scrolled_1440',
      async run() {
        await navigateAndWaitReady(cdp, `${baseUrl}/categories/mathematics/algebraic-geometry/scholze-ag1/`, { width: 1440, height: 760 })
        await scrollAndSettle(cdp, 360)
        const m = await readLayoutMetrics(cdp)
        assert.ok(m.sidebar.w >= 296, `1440px 下侧栏不得缩窄：${m.sidebar.w}px`)
        assert.equal(m.search.x, m.content.x, `搜索框 (${m.search.x}) 与正文左缘 (${m.content.x}) 应严格对齐`)
        assert.ok(m.sidebar.right < m.content.x, '侧栏不得遮挡正文')
        assert.ok(m.aside && m.aside.y >= 64 && m.aside.y <= 120 && m.aside.h > 20, `滚动后右侧目录必须保持粘性可见：${JSON.stringify(m.aside)}`)
        assert.equal(m.sidebarBorderLeft, '0px', '侧栏子列表不应有灰色竖线')
        assert.equal(m.wrappedFirst13.length, 0, `Scholze AG1 第 1-13 讲在侧栏应保持单行：${JSON.stringify(m.wrappedFirst13)}`)
        await captureShot(cdp, opts.outDir, '03_scholze_ag1_scrolled_1440')
      }
    },
    {
      name: '04_scholze_ag1_scrolled_1264',
      async run() {
        await navigateAndWaitReady(cdp, `${baseUrl}/categories/mathematics/algebraic-geometry/scholze-ag1/`, { width: 1264, height: 760 })
        await scrollAndSettle(cdp, 360)
        const m = await readLayoutMetrics(cdp)
        assert.ok(m.sidebar.w >= 296, `1264px 下侧栏宽度应 >= 296px，实际 ${m.sidebar.w}px`)
        assert.equal(m.search.x, m.content.x)
        assert.ok(m.aside && m.aside.y >= 64 && m.aside.y <= 120 && m.aside.h > 20, `1264px 滚动后右侧目录应保持可见：${JSON.stringify(m.aside)}`)
        assert.ok(m.scrollWidth <= m.innerWidth + 1)
        await captureShot(cdp, opts.outDir, '04_scholze_ag1_scrolled_1264')
      }
    },
    {
      name: '05_scholze_ag1_scrolled_1920',
      async run() {
        await navigateAndWaitReady(cdp, `${baseUrl}/categories/mathematics/algebraic-geometry/scholze-ag1/`, { width: 1920, height: 920 })
        await scrollAndSettle(cdp, 360)
        const m = await readLayoutMetrics(cdp)
        assert.equal(m.sidebar.w, 496, `1920px 下含外部留白的侧栏总宽应为 496px，实际 ${m.sidebar.w}px`)
        assert.equal(m.search.x, m.content.x)
        assert.ok(m.aside && m.aside.y >= 64 && m.aside.y <= 120 && m.aside.h > 20)
        await captureShot(cdp, opts.outDir, '05_scholze_ag1_scrolled_1920')
      }
    },
    {
      name: '06_scholze_ag1_11_no_aside_1440',
      async run() {
        await navigateAndWaitReady(cdp, `${baseUrl}/articles/scholze-ag1-11/`, { width: 1440, height: 760 })
        await scrollAndSettle(cdp, 420)
        const m = await readLayoutMetrics(cdp)
        assert.equal(m.aside, null, '无二级标题文章不应渲染空白右侧目录')
        assert.equal(m.search.x, m.content.x, `无右侧目录文章正文左缘 (${m.content.x}) 必须仍与搜索框 (${m.search.x}) 对齐，不得右偏`)
        const tikzCount = await evalJs(cdp, `[...document.querySelectorAll('.tikz-svg')].filter((el) => el.getBoundingClientRect().width > 40).length`)
        assert.ok(tikzCount >= 1, '文章内 TikZ 交换图应正常渲染且宽度大于 40px')
        await captureShot(cdp, opts.outDir, '06_scholze_ag1_11_no_aside_1440')
      }
    },
    {
      name: '07_blockquote_selection_and_font_1440',
      async run() {
        await navigateAndWaitReady(cdp, `${baseUrl}/articles/notes-on-serre-s-local-fields-3/`, { width: 1440, height: 800 })
        const info = await evalJs(cdp, `(() => {
          const bq = [...document.querySelectorAll('.vp-doc blockquote')].find((el) => el.textContent.includes('完备DVR扩张'));
          if (!bq) return null;
          bq.scrollIntoView({ block: 'center' });
          const ps = [...bq.querySelectorAll('p')];
          const bodyP = document.querySelector('.vp-doc > p');
          const range = document.createRange();
          range.selectNodeContents(ps[1] || bq);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          const selBg = getComputedStyle(ps[1] || bq, '::selection').backgroundColor;
          return {
            pCount: ps.length,
            bqFontSize: getComputedStyle(ps[0]).fontSize,
            bodyFontSize: bodyP ? getComputedStyle(bodyP).fontSize : null,
            bqFirstMarginBottom: parseFloat(getComputedStyle(ps[0]).marginBottom),
            selBg
          };
        })()`)
        assert.ok(info, '应找到目标引用块')
        assert.ok(info.pCount >= 3, '引用块应保留多个独立段落')
        assert.equal(info.bqFontSize, info.bodyFontSize, '引用块字号必须与正文联动，不得被锁死')
        assert.ok(info.bqFirstMarginBottom >= 12, `引用块段落应有正常段距，实际 ${info.bqFirstMarginBottom}px`)
        assert.match(info.selBg, /^rgba\(/, `选中背景必须为半透明 rgba，避免遮断 KaTeX 叠放符号，实际 ${info.selBg}`)
        await captureShot(cdp, opts.outDir, '07_blockquote_selection_1440')
      }
    },
    {
      name: '08_search_keyboard_1440',
      async run() {
        await navigateAndWaitReady(cdp, `${baseUrl}/`, { width: 1440, height: 760 })
        const res = await evalJs(cdp, `(async () => {
          document.querySelector('.search-trigger').click();
          const input = document.querySelector('.search-input');
          input.value = 'Fulton';
          input.dispatchEvent(new Event('input', { bubbles: true }));
          const deadline = Date.now() + 5000;
          while (Date.now() < deadline) {
            if (document.querySelectorAll('.search-result-item').length >= 2) break;
            await new Promise((r) => setTimeout(r, 50));
          }
          const count = document.querySelectorAll('.search-result-item').length;
          input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
          const selectedIdx = [...document.querySelectorAll('.search-result-item')].findIndex((el) => el.classList.contains('is-selected'));
          return { count, selectedIdx, open: document.querySelector('.search-modal').classList.contains('is-open') };
        })()`)
        assert.equal(res.open, true)
        assert.ok(res.count >= 2, `搜索 Fulton 应至少返回 2 条结果，实际 ${res.count}`)
        assert.equal(res.selectedIdx, 1, '按 ArrowDown 后高亮应切至第 2 条结果')
        await captureShot(cdp, opts.outDir, '08_search_keyboard_1440')
        const closed = await evalJs(cdp, `(() => {
          window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
          return !document.querySelector('.search-modal').classList.contains('is-open');
        })()`)
        assert.equal(closed, true, '按 Escape 应关闭搜索弹窗')
      }
    },
    {
      name: '09_tags_filter_1440',
      async run() {
        await navigateAndWaitReady(cdp, `${baseUrl}/tags/`, { width: 1440, height: 760 })
        const res = await evalJs(cdp, `(() => {
          const total = document.querySelectorAll('.tag-results li').length;
          const btn = document.querySelector('.tag-cloud button[data-tag]:not([data-tag=""])');
          btn.click();
          const visible = [...document.querySelectorAll('.tag-results li')].filter((li) => li.style.display !== 'none').length;
          const badge = Number(btn.querySelector('span')?.textContent?.trim());
          return { total, visible, badge };
        })()`)
        assert.ok(res.total > res.visible && res.visible === res.badge, `标签筛选数量应与徽标一致：${JSON.stringify(res)}`)
        await captureShot(cdp, opts.outDir, '09_tags_filter_1440')
      }
    },
    {
      name: '10_mobile_article_390',
      async run() {
        await navigateAndWaitReady(cdp, `${baseUrl}/articles/notes-on-serre-s-local-fields-3/`, { width: 390, height: 844, mobile: true })
        const m = await readLayoutMetrics(cdp)
        assert.equal(m.header.h, 56, '手机端顶栏高度应为 56px')
        assert.ok(m.mobileBar && m.mobileBar.h === 44, '手机端应显示 44px 副导航栏')
        assert.ok(m.scrollWidth <= m.innerWidth + 1, `手机端不得横向溢出：${m.scrollWidth} > ${m.innerWidth}`)
        await captureShot(cdp, opts.outDir, '10_mobile_article_390')
      }
    },
    {
      name: '11_restored_stein_and_combinatorics_1440',
      async run() {
        await navigateAndWaitReady(cdp, `${baseUrl}/articles/stein-measure-theory-01-1-2/`, { width: 1440, height: 800 })
        const steinImgs = await evalJs(cdp, `(() => {
          const imgs = [...document.querySelectorAll('.vp-doc img')];
          return { total: imgs.length, loaded: imgs.filter((i) => i.complete && i.naturalWidth > 20).length };
        })()`)
        assert.ok(steinImgs.total >= 2 && steinImgs.loaded === steinImgs.total, `Stein 文章图片应全部正常加载：${JSON.stringify(steinImgs)}`)
        await navigateAndWaitReady(cdp, `${baseUrl}/articles/combinatorics-course-notes-12/`, { width: 1440, height: 800 })
        const tikzInfo = await evalJs(cdp, `(() => {
          const svgs = [...document.querySelectorAll('.tikz-svg')];
          if (svgs[0]) svgs[0].scrollIntoView({ block: 'center' });
          return {
            count: svgs.length,
            rendered: svgs.filter((el) => el.getBoundingClientRect().width > 40 && el.getBoundingClientRect().height > 20).length
          };
        })()`)
        assert.ok(tikzInfo.count >= 2 && tikzInfo.rendered === tikzInfo.count, `组合数学第 12 讲两幅中文 TikZ 图均应正常渲染：${JSON.stringify(tikzInfo)}`)
        await captureShot(cdp, opts.outDir, '11_combinatorics_12_tikz_1440')
      }
    }
  ]

  try {
    const selected = opts.only ? checks.filter((c) => c.name.includes(opts.only)) : checks
    if (!selected.length) throw new Error(`未匹配到任何视觉用例：${opts.only}`)
    for (const check of selected) {
      await check.run()
      console.log(`  PASS  ${check.name}`)
    }
    assert.equal(pageErrors.length, 0, `页面存在未捕获 JS 异常：\n${pageErrors.join('\n')}`)
    assert.equal(failedRequests.length, 0, `页面存在加载失败的资源：\n${failedRequests.join('\n')}`)
    console.log(`\n无头浏览器视觉与交互校验全部通过（共 ${selected.length} 项，截图已保存至 ${path.relative(SITE_ROOT, opts.outDir)}）。`)
  } finally {
    await close()
    if (ownedServer) await ownedServer.close()
  }
}

main().catch((error) => {
  console.error(`\n视觉测试失败：${error.message}`)
  process.exit(1)
})
