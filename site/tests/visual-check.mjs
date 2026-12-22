/**
 * @fileoverview 无头浏览器（Chrome/Edge CDP）视觉排版、交互与选区公式复制端到端验收工具。
 *
 * 最后修改：第 116 轮对话（2026-12-22 06:59）
 *
 * 保障覆盖的全部验收项：
 * - 直接复用 `core/site.mjs` 的 `startStaticPreviewServer`（不再维护第二份静态服务器）；
 * - 同时监听 `Runtime.exceptionThrown`、`Network.responseReceived`（>=400）与 `Network.loadingFailed`；
 * - 无头浏览器启动超时或建连失败时强制清理子进程与临时配置目录，零泄漏；
 * - 不写死真实站点文章名，使用自包含确定性测试站点覆盖：
 *   1) `2048×984` 超宽屏、`1440×760` 桌面、`1024×800` 平板、`390×844` 手机与 `contentSize=20px` 最大字号；
 *   2) `/` 与 `/Blog/` 双部署前缀零资源加载失败，且搜索结果链接无 `//` 双斜杠；
 *   3) 单字中文搜索（搜“群”命中“有限群”）、AND 优先标题加权、标签筛选、侧栏超长无空格词折行；
 *   4) 文章主标题 `$p$` 公式渲染与 `<title>` 纯文本、脚注排版、引用块半透明选区、平板锚点不被顶栏与副栏遮挡、
 *      `1024×800` 无目录页面不出现 44px 空白条、滚到底部高亮最后一节目录；
 *   5) 手机端小/宽交换图缩放与超宽行内公式自动加 `.math-overflow` 不撑破视口；
 *   6) 选区复制干净 Markdown + LaTeX 全部 6 种边界（完整行内+独立公式、单独只选独立公式内部、
 *      只选半个行内公式、横跨正文与代码块、多段落保留空行、含 `50\%` + `% 注释` + `\int` 换行 `a` 且不复制隐藏 HTML 注释）。
 */
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import fs from 'node:fs'
import net from 'node:net'
import path from 'node:path'
import { spawn } from 'node:child_process'
import YAML from 'yaml'
import { createSitePaths } from '../core/model.mjs'
import { buildSite, startStaticPreviewServer } from '../core/site.mjs'
import { createTheme } from '../theme/templates.mjs'

const SITE_ROOT = path.resolve(import.meta.dirname, '..')
const DEFAULT_OUT_DIR = path.join(SITE_ROOT, '.cache', 'visual-check', 'shots')

// ============================================================================
// 1. 零外部依赖最小 RFC 6455 WebSocket 客户端（供 CDP 通信）
// 保障功能：兼容 Node 20/22+ 无实验性警告，支持大帧、分片、Ping/Pong 与可靠超时取消。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

/**
 * 内部辅助：建立连接到无头浏览器 CDP WebSocket 端点的轻量客户端。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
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
      for (const { reject: rej } of pending.values()) {
        rej(err)
      }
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
      for (let i = 0; i < len; i += 1) {
        masked[i] = payloadBuf[i] ^ mask[i & 3]
      }
      socket.write(Buffer.concat([header, masked]))
    }

    const handleTextMessage = (text) => {
      const msg = JSON.parse(text)
      if (msg.id && pending.has(msg.id)) {
        const { resolve: res, reject: rej } = pending.get(msg.id)
        pending.delete(msg.id)
        if (msg.error) {
          rej(new Error(`CDP ${msg.error.message || JSON.stringify(msg.error)}`))
        } else {
          res(msg.result)
        }
        return
      }
      if (msg.method && listeners.has(msg.method)) {
        for (const fn of [...listeners.get(msg.method)]) {
          fn(msg.params)
        }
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
          if (frameBuf.length < 4) {
            return
          }
          payloadLen = frameBuf.readUInt16BE(2)
          offset = 4
        } else if (payloadLen === 127) {
          if (frameBuf.length < 10) {
            return
          }
          payloadLen = Number(frameBuf.readBigUInt64BE(2))
          offset = 10
        }
        const maskLen = masked ? 4 : 0
        if (frameBuf.length < offset + maskLen + payloadLen) {
          return
        }

        const payload = Buffer.from(frameBuf.subarray(offset + maskLen, offset + maskLen + payloadLen))
        if (masked) {
          const m = frameBuf.subarray(offset, offset + 4)
          for (let i = 0; i < payload.length; i += 1) {
            payload[i] ^= m[i & 3]
          }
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
        if (opcode === 0xA) {
          continue
        }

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
        + 'Upgrade: websocket\r\n'
        + 'Connection: Upgrade\r\n'
        + `Sec-WebSocket-Key: ${wsKey}\r\n`
        + 'Sec-WebSocket-Version: 13\r\n\r\n'
      )
    })

    socket.on('data', (chunk) => {
      if (!upgraded) {
        headerBuf = Buffer.concat([headerBuf, chunk])
        const idx = headerBuf.indexOf('\r\n\r\n')
        if (idx < 0) {
          return
        }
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
            try {
              sendFrame(0x8, Buffer.alloc(0))
            } catch {
              // 忽略已断开的底层套接字
            }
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
      if (!upgraded) {
        reject(err)
      } else {
        failAll(err)
      }
    })
    socket.on('close', () => failAll(new Error('CDP 连接已关闭')))
  })
}

// ============================================================================
// 2. 无头浏览器启动与零泄漏回收
// 保障功能：启动失败或超时时立即终止浏览器子进程并清理临时 profile 目录。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

/**
 * 内部辅助：定位本机已安装的 Chrome 或 Edge 可执行文件。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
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
    if (fs.existsSync(candidate)) {
      return candidate
    }
  }
  throw new Error('找不到 Chrome 或 Edge 浏览器可执行文件，可通过环境变量 CHROME_PATH 指定。')
}

/**
 * 内部辅助：轮询临时目录中的 `DevToolsActivePort` 文件直到浏览器监听就绪。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
async function waitForDevToolsPort(profileDir, timeoutMs = 15000) {
  const portFile = path.join(profileDir, 'DevToolsActivePort')
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    if (fs.existsSync(portFile)) {
      const lines = fs.readFileSync(portFile, 'utf8').trim().split(/\r?\n/)
      const port = Number(lines[0])
      if (Number.isInteger(port) && port > 0) {
        return port
      }
    }
    await new Promise((r) => setTimeout(r, 100))
  }
  throw new Error('无头浏览器启动超时，未生成 DevToolsActivePort。')
}

/**
 * 内部辅助：安全清理无头浏览器子进程与临时用户数据目录（含重试应对 Windows 文件句柄释放延迟）。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
async function cleanupBrowserProcess(child, cdp, profileDir) {
  if (cdp) {
    try {
      await cdp.send('Browser.close')
    } catch {
      // 忽略浏览器已退出的错误
    }
    try {
      cdp.close()
    } catch {
      // 忽略关闭错误
    }
  }
  if (child && child.exitCode === null) {
    await new Promise((resolve) => {
      const timer = setTimeout(() => {
        try {
          child.kill()
        } catch {
          // 忽略已退出进程
        }
        resolve()
      }, 2000)
      child.once('exit', () => {
        clearTimeout(timer)
        resolve()
      })
      if (!cdp) {
        try {
          child.kill()
        } catch {
          clearTimeout(timer)
          resolve()
        }
      }
    })
  }
  for (let i = 0; i < 8; i += 1) {
    try {
      fs.rmSync(profileDir, { recursive: true, force: true })
      break
    } catch {
      await new Promise((r) => setTimeout(r, 150))
    }
  }
}

/**
 * 内部辅助：启动独立无头浏览器实例并开启 Page/Runtime/Network 域；任何初始化异常立即回收进程与目录。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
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

  let cdp = null
  try {
    const port = await waitForDevToolsPort(profileDir)
    const targetRes = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })
    const target = await targetRes.json()
    cdp = await connectCdpWebSocket(target.webSocketDebuggerUrl)
    await cdp.send('Page.enable')
    await cdp.send('Runtime.enable')
    await cdp.send('Network.enable')
  } catch (error) {
    await cleanupBrowserProcess(child, cdp, profileDir)
    throw error
  }

  return {
    cdp,
    close: () => cleanupBrowserProcess(child, cdp, profileDir)
  }
}

// ============================================================================
// 3. 确定性测试夹具构建与 CDP 页面交互辅助
// 保障功能：完全不依赖真实站点文章名，构造覆盖全部响应式、搜索、排版、TikZ 与 6 种公式复制边界的测试站点。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

/**
 * 内部辅助：在临时目录中构造自包含视觉验收站点并分别构建 `/` 与 `/Blog/` 版本。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
async function buildFixtureSites(fixtureRoot, { contentDesktop = 18 } = {}) {
  const paths = createSitePaths(fixtureRoot)
  fs.mkdirSync(paths.articleRoot, { recursive: true })
  fs.mkdirSync(paths.categoryRoot, { recursive: true })
  fs.mkdirSync(paths.publicRoot, { recursive: true })

  fs.mkdirSync(path.join(paths.publicRoot, 'brand'), { recursive: true })
  fs.writeFileSync(
    path.join(paths.publicRoot, 'brand', 'avatar.svg'),
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="#c46f98"/></svg>',
    'utf8'
  )

  fs.writeFileSync(
    paths.siteConfigPath,
    YAML.stringify({
      title: "Visual Test Blog",
      description: '确定性无头浏览器验收站点',
      brand: { image: '/brand/avatar.svg', imageAlt: '测试头像', imageFit: 'contain' },
      typography: {
        contentSize: { mobile: Math.min(16, contentDesktop), desktop: contentDesktop },
        homeSize: { mobile: 16, desktop: 18 }
      },
      content: { defaultCategory: 'math/alg/finite-groups' },
      deploy: {
        repository: 'https://github.com/example/blog',
        branch: 'main',
        basePath: '/Blog/',
        siteUrl: 'https://example.github.io/Blog/'
      }
    }),
    'utf8'
  )

  fs.writeFileSync(
    paths.treeConfigPath,
    YAML.stringify({
      changes: [],
      tree: [
        {
          id: 'math',
          title: '数学',
          children: [
            {
              id: 'alg',
              title: '代数与数论',
              children: [
                { id: 'finite-groups', title: '有限群' },
                { id: 'long-word', title: 'VeryLongSpacelessMathCategoryIdentifierWithoutBreaks' }
              ]
            }
          ]
        }
      ]
    }),
    'utf8'
  )

  // 1. 完整特性文章：主标题公式、多级目录、脚注、^block-id、引用块、超宽行内公式、小图与宽图 TikZ、6 种复制边界与短尾节
  const fullArtDir = path.join(paths.articleRoot, 'Finite Group Notes')
  fs.mkdirSync(fullArtDir, { recursive: true })
  fs.writeFileSync(
    path.join(fullArtDir, 'Finite Group Notes.md'),
    [
      '---',
      'title: "$p$-进 Hodge 理论与有限群"',
      'date: 2026-12-22',
      'category: math/alg/finite-groups',
      'tags: [有限群, 代数]',
      'order: 1',
      '---',
      '',
      '## 第一节：选区复制与引用块',
      '',
      '<!-- HIDDEN_SECRET_MD_DO_NOT_COPY -->',
      '',
      '混合选区测试<!-- HIDDEN_SECRET_MD_DO_NOT_COPY -->：若 $D,D\'$ 是 $W$ 中的两个格，则取推前可得$$',
      '\\int',
      'a + 50\\% % 注释不应吞掉下一行',
      '\\;+\\;1',
      '$$继续正文说明[^1]。 ^blk-copy',
      '',
      '第二段独立内容，含行内公式 $\\alpha + \\beta + \\gamma$ 与后续说明。',
      '',
      '```js',
      'const price = "$100"',
      '  return price + "\\n"',
      '```',
      '',
      '> 引用块第一段，包含公式 $B_1 = A[X]/f$。',
      '>',
      '> 引用块第二段，验证半透明选区颜色与正文联动字号。',
      '>',
      '> 引用块第三段。',
      '',
      '## 第二节：手机端公式与交换图',
      '',
      '超宽行内公式测试：$\\begin{pmatrix} a_{11} & a_{12} & a_{13} & a_{14} & a_{15} & a_{16} & a_{17} & a_{18} & a_{19} & a_{1,10} & a_{1,11} & a_{1,12} \\end{pmatrix}$ 结束。',
      '',
      '```tikz',
      '\\begin{tikzcd}',
      'A \\arrow[r] & B',
      '\\end{tikzcd}',
      '```',
      '',
      '```tikz',
      '\\begin{tikzcd}',
      'A_1 \\arrow[r] & A_2 \\arrow[r] & A_3 \\arrow[r] & A_4 \\arrow[r] & A_5',
      '\\end{tikzcd}',
      '```',
      '',
      '## 第三节：短尾节高亮验证',
      '',
      '这是文章最后很短的一节，用来验证页面滚到底部时右侧目录会自动高亮本节。',
      '',
      '[^1]: 这是脚注一的说明正文。'
    ].join('\n'),
    'utf8'
  )

  // 2. 无二级标题文章（验证 1024x800 平板不出现空白 44px 副栏与 1440px 左对齐）
  const noTocDir = path.join(paths.articleRoot, 'No Toc Note')
  fs.mkdirSync(noTocDir, { recursive: true })
  fs.writeFileSync(
    path.join(noTocDir, 'No Toc Note.md'),
    [
      '---',
      'title: 无目录短笔记',
      'date: 2026-12-21',
      'category: math/alg/long-word',
      'tags: [代数]',
      'order: 1',
      '---',
      '',
      '这篇文章没有任何二级标题，用于在平板视口验证不会出现空的 44px 副导航条。'
    ].join('\n'),
    'utf8'
  )

  const mockTikzRenderer = async (tex) => {
    if (tex.includes('A_5')) {
      return '<svg width="720" viewBox="0 0 540 80"><g><text font-size="10" x="10" y="40">Wide</text><path d="M0 40L540 40" stroke="#222"/></g></svg>'
    }
    return '<svg width="140" viewBox="0 0 105 55"><g><text font-size="10" x="10" y="30">Small</text><path d="M0 30L105 30" stroke="#222"/></g></svg>'
  }

  const distRoot = path.join(fixtureRoot, 'dist-root')
  const distBlog = path.join(fixtureRoot, 'dist-blog')
  const theme = createTheme()
  await buildSite({
    paths,
    outDir: distRoot,
    basePath: '/',
    theme,
    strictTikz: true,
    renderTikzFn: mockTikzRenderer
  })
  await buildSite({
    paths,
    outDir: distBlog,
    basePath: '/Blog/',
    siteUrl: 'https://example.github.io/Blog/',
    theme,
    strictTikz: true,
    renderTikzFn: mockTikzRenderer
  })
  return { paths, distRoot, distBlog }
}

/**
 * 内部辅助：在无头浏览器当前页面中执行表达式并返回 JSON 结果。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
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

/**
 * 内部辅助：设置视口、导航到目标地址并等待 load、字体就绪、图片解码与两帧排版稳定。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
async function navigateAndWaitReady(cdp, url, { width, height, mobile = false }) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile
  })
  const loadPromise = cdp.once('Page.loadEventFired', 20000)
  const navRes = await cdp.send('Page.navigate', { url })
  if (navRes?.loaderId) {
    await loadPromise
  } else {
    loadPromise.cancel()
  }

  await evalJs(cdp, `(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const imgs = [...document.querySelectorAll('img')];
    await Promise.all(imgs.map((img) => {
      if (img.loading === 'lazy') { img.loading = 'eager'; }
      if (img.complete) { return img.decode ? img.decode().catch(() => {}) : Promise.resolve(); }
      return new Promise((r) => {
        img.addEventListener('load', r, { once: true });
        img.addEventListener('error', r, { once: true });
      });
    }));
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  })()`)
}

/**
 * 内部辅助：滚动页面并等待两帧排版和滚动高亮结算。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
async function scrollAndSettle(cdp, y) {
  await evalJs(cdp, `(async () => {
    window.scrollTo(0, ${Number(y)});
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  })()`)
}

/**
 * 内部辅助：截取当前视口 PNG 截图。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
async function captureShot(cdp, outDir, name) {
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' })
  const file = path.join(outDir, `${name}.png`)
  fs.writeFileSync(file, Buffer.from(data, 'base64'))
  return file
}

/**
 * 内部辅助：读取页面核心布局几何指标。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 */
async function readLayoutMetrics(cdp) {
  return evalJs(cdp, `(() => {
    const rect = (sel) => {
      const el = document.querySelector(sel);
      if (!el) { return null; }
      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') { return null; }
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), right: Math.round(r.right), bottom: Math.round(r.bottom) };
    };
    return {
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      scrollY: Math.round(window.scrollY),
      header: rect('.site-header'),
      search: rect('.search-trigger'),
      sidebar: rect('.site-sidebar'),
      content: rect('.doc-content-container'),
      aside: rect('.doc-aside'),
      mobileBar: rect('.mobile-local-nav')
    };
  })()`)
}

// ============================================================================
// 4. 完整多视口、`/` 与 `/Blog/`、`contentSize=20px` 与 6 种选区公式复制验收主流程
// 保障功能：一次覆盖全部阶段 8 验收标准，零未捕获异常、零加载失败、零进程/目录泄漏。
// 最后修改：第 115 轮对话（2026-12-22 05:37）
// ============================================================================

async function main() {
  const browserPath = findHeadlessBrowser()
  const sandboxRoot = path.join(SITE_ROOT, '.cache', 'visual-check', `run-${process.pid}-${Date.now()}`)
  const profileDir = path.join(sandboxRoot, 'chrome-profile')
  fs.mkdirSync(DEFAULT_OUT_DIR, { recursive: true })
  fs.mkdirSync(sandboxRoot, { recursive: true })

  let rootServer = null
  let blogServer = null
  let bigFontServer = null
  let browser = null

  try {
    const stdFixtures = await buildFixtureSites(path.join(sandboxRoot, 'std-site'), { contentDesktop: 18 })
    const bigFixtures = await buildFixtureSites(path.join(sandboxRoot, 'big-site'), { contentDesktop: 20 })

    rootServer = await startStaticPreviewServer({
      paths: stdFixtures.paths,
      outDir: stdFixtures.distRoot,
      port: 0,
      basePath: '/',
      watch: false
    })
    blogServer = await startStaticPreviewServer({
      paths: stdFixtures.paths,
      outDir: stdFixtures.distBlog,
      port: 0,
      basePath: '/Blog/',
      watch: false
    })
    bigFontServer = await startStaticPreviewServer({
      paths: bigFixtures.paths,
      outDir: bigFixtures.distRoot,
      port: 0,
      basePath: '/',
      watch: false
    })

    const rootBaseUrl = `http://127.0.0.1:${rootServer.port}`
    const blogBaseUrl = `http://127.0.0.1:${blogServer.port}/Blog`
    const bigBaseUrl = `http://127.0.0.1:${bigFontServer.port}`

    browser = await launchHeadlessChrome(browserPath, profileDir)
    const { cdp } = browser

    const pageErrors = []
    const failedRequests = []
    cdp.on('Runtime.exceptionThrown', (params) => {
      pageErrors.push(params.exceptionDetails?.exception?.description || params.exceptionDetails?.text || 'Unknown JS error')
    })
    cdp.on('Network.responseReceived', (params) => {
      if (params.response.status >= 400) {
        failedRequests.push(`${params.response.status} ${params.response.url}`)
      }
    })
    cdp.on('Network.loadingFailed', (params) => {
      if (!params.canceled) {
        failedRequests.push(`FAILED(${params.errorText || 'network'}) ${params.type || ''}`)
      }
    })

    const checks = [
      {
        name: '01_ultrawide_2048_and_title_math_and_footnotes',
        async run() {
          await navigateAndWaitReady(cdp, `${rootBaseUrl}/articles/Finite%20Group%20Notes/`, { width: 2048, height: 984 })
          const m = await readLayoutMetrics(cdp)
          assert.ok(m.scrollWidth <= m.innerWidth + 1, `2048px 超宽屏不得横向溢出：${m.scrollWidth} > ${m.innerWidth}`)
          assert.equal(m.search.x, m.content.x, `2048px 搜索框 (${m.search.x}) 与正文左缘 (${m.content.x}) 应严格对齐`)
          assert.ok(m.aside && m.aside.h > 20)

          const details = await evalJs(cdp, `(() => {
            const titleText = document.title;
            const h1Katex = Boolean(document.querySelector('h1.article-title .katex'));
            const topPathBar = Boolean(document.querySelector('.top-path-bar'));
            const oldBreadcrumb = Boolean(document.querySelector('.blog-breadcrumbs'));
            const footnotes = document.querySelector('.vp-doc .footnotes');
            const footnoteFont = footnotes ? parseFloat(getComputedStyle(footnotes).fontSize) : 0;
            const bodyFont = parseFloat(getComputedStyle(document.querySelector('.vp-doc')).fontSize);
            const sidebarOverflow = document.querySelector('.site-sidebar').scrollWidth > document.querySelector('.site-sidebar').clientWidth + 2;
            const bqP = document.querySelector('.vp-doc blockquote p');
            const selBg = bqP ? getComputedStyle(bqP, '::selection').backgroundColor : '';
            return { titleText, h1Katex, topPathBar, oldBreadcrumb, hasFootnotes: Boolean(footnotes), footnoteFont, bodyFont, sidebarOverflow, selBg };
          })()`)
          assert.ok(details.titleText.includes('$p$-进 Hodge'), '<title> 必须保持纯文本')
          assert.equal(details.h1Katex, true, '文章主标题 h1 必须渲染出 KaTeX 公式')
          assert.equal(details.topPathBar, true, '必须使用新的 .top-path-bar 顶部路径栏')
          assert.equal(details.oldBreadcrumb, false, '不应残留旧 .blog-breadcrumbs 类名')
          assert.equal(details.hasFootnotes, true)
          assert.ok(details.footnoteFont > 0 && details.footnoteFont < details.bodyFont, '脚注字号应略小于正文')
          assert.equal(details.sidebarOverflow, false, '侧栏超长无空格词条必须折行，不得横向溢出')
          assert.match(details.selBg, /^rgba\(/, '引用块选区背景应保持半透明 rgba')
          await captureShot(cdp, DEFAULT_OUT_DIR, '01_ultrawide_2048')
        }
      },
      {
        name: '02_last_section_toc_highlight_1440',
        async run() {
          await navigateAndWaitReady(cdp, `${rootBaseUrl}/articles/Finite%20Group%20Notes/`, { width: 1440, height: 760 })
          const maxY = await evalJs(cdp, 'document.documentElement.scrollHeight')
          await scrollAndSettle(cdp, maxY)
          const activeText = await evalJs(cdp, `(() => {
            const active = document.querySelector('.doc-aside .outline-link.active');
            return active ? active.textContent.trim() : '';
          })()`)
          assert.ok(activeText.includes('短尾节高亮验证'), `滚到底部时必须高亮最后一节目录，实际：${activeText}`)
        }
      },
      {
        name: '03_tablet_1024_no_blank_bar_and_anchor_clearance',
        async run() {
          // 3a. 无目录文章在 1024x800 下不得出现空白 44px 副栏
          await navigateAndWaitReady(cdp, `${rootBaseUrl}/articles/No%20Toc%20Note/`, { width: 1024, height: 800 })
          const noTocMetrics = await readLayoutMetrics(cdp)
          assert.equal(noTocMetrics.mobileBar, null, '1024px 无目录页面不得显示空的 44px 副导航条')
          assert.ok(noTocMetrics.scrollWidth <= noTocMetrics.innerWidth + 1)

          // 3b. 有目录文章在 1024x800 下跳锚点不被顶栏+副栏（108px）遮挡
          await navigateAndWaitReady(cdp, `${rootBaseUrl}/articles/Finite%20Group%20Notes/`, { width: 1024, height: 800 })
          const anchorTop = await evalJs(cdp, `(async () => {
            const h2 = document.querySelectorAll('.vp-doc h2')[1];
            location.hash = '#' + encodeURIComponent(h2.id);
            await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
            const scrollPad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
            const h2Rect = h2.getBoundingClientRect();
            const barRect = document.querySelector('.mobile-local-nav').getBoundingClientRect();
            return { scrollPad, h2Top: Math.round(h2Rect.top), barBottom: Math.round(barRect.bottom) };
          })()`)
          assert.ok(anchorTop.scrollPad >= 108, `平板 scroll-padding-top 必须 >= 108px，实际 ${anchorTop.scrollPad}px`)
          assert.ok(anchorTop.h2Top >= anchorTop.barBottom, `平板锚点跳转后标题顶部 (${anchorTop.h2Top}) 不得被副栏底部 (${anchorTop.barBottom}) 遮挡`)
          await captureShot(cdp, DEFAULT_OUT_DIR, '03_tablet_1024')
        }
      },
      {
        name: '04_mobile_390_tikz_and_inline_math_overflow',
        async run() {
          await navigateAndWaitReady(cdp, `${rootBaseUrl}/articles/Finite%20Group%20Notes/`, { width: 390, height: 844, mobile: true })
          const m = await readLayoutMetrics(cdp)
          assert.equal(m.header.h, 56, '手机端顶栏高度应为 56px')
          assert.ok(m.mobileBar && m.mobileBar.h === 44)
          assert.ok(m.scrollWidth <= m.innerWidth + 1, `手机端不得横向溢出：${m.scrollWidth} > ${m.innerWidth}`)

          const mobileInfo = await evalJs(cdp, `(() => {
            const overflowCount = document.querySelectorAll('.vp-doc .katex.math-overflow').length;
            const inlineDebug = [...document.querySelectorAll('.vp-doc .katex')]
              .filter((el) => !el.closest('.katex-display'))
              .map((el) => ({
                w: Math.round(el.getBoundingClientRect().width),
                htmlW: Math.round(el.querySelector('.katex-html')?.getBoundingClientRect().width || 0),
                parentW: el.parentElement?.clientWidth || 0,
                cls: el.className
              }));
            const tikzWidths = [...document.querySelectorAll('.tikz-svg')].map((el) => Math.round(el.getBoundingClientRect().width));
            return { overflowCount, inlineDebug, tikzWidths, viewport: window.innerWidth };
          })()`)
          assert.ok(mobileInfo.overflowCount >= 1, `手机端超宽行内公式必须自动加上 .math-overflow，调试信息：${JSON.stringify(mobileInfo.inlineDebug)}`)
          assert.equal(mobileInfo.tikzWidths.length, 2)
          assert.ok(mobileInfo.tikzWidths[0] > 40 && mobileInfo.tikzWidths[0] < 220, `小交换图应保持合理自然宽度：${mobileInfo.tikzWidths[0]}`)
          assert.ok(mobileInfo.tikzWidths[1] > 200 && mobileInfo.tikzWidths[1] <= mobileInfo.viewport, `宽交换图应自适应收缩不越界：${mobileInfo.tikzWidths[1]}`)
          await captureShot(cdp, DEFAULT_OUT_DIR, '04_mobile_390')
        }
      },
      {
        name: '05_max_content_size_20px_1440',
        async run() {
          await navigateAndWaitReady(cdp, `${bigBaseUrl}/articles/Finite%20Group%20Notes/`, { width: 1440, height: 760 })
          const m = await readLayoutMetrics(cdp)
          const bodyFont = await evalJs(cdp, 'parseFloat(getComputedStyle(document.querySelector(".vp-doc")).fontSize)')
          assert.equal(bodyFont, 20, `contentSize=20px 时正文计算字号应为 20px，实际 ${bodyFont}px`)
          assert.ok(m.scrollWidth <= m.innerWidth + 1, `contentSize=20px 不得横向溢出：${m.scrollWidth} > ${m.innerWidth}`)
          assert.equal(m.search.x, m.content.x)
        }
      },
      {
        name: '06_single_char_search_tags_and_blog_basepath',
        async run() {
          // 在 `/Blog/` 前缀下验证全站资源 0 失败、单字搜“群”命中“有限群”、链接无双斜杠、标签筛选正常
          await navigateAndWaitReady(cdp, `${blogBaseUrl}/`, { width: 1440, height: 760 })
          const hiddenSubheadings = await evalJs(cdp, 'document.querySelectorAll(".home-section-heading p").length')
          assert.equal(hiddenSubheadings, 0, '首页应已删除原本被 display:none 隐藏的无用副标题')

          const searchRes = await evalJs(cdp, `(async () => {
            document.querySelector('.search-trigger').click();
            const input = document.querySelector('.search-input');
            input.value = '群';
            input.dispatchEvent(new Event('input', { bubbles: true }));
            const deadline = Date.now() + 5000;
            while (Date.now() < deadline) {
              if (document.querySelectorAll('.search-result-item').length >= 1) { break; }
              await new Promise((r) => setTimeout(r, 40));
            }
            const items = [...document.querySelectorAll('.search-result-item')].map((a) => ({
              title: a.querySelector('.search-result-title')?.textContent?.trim() || '',
              href: a.getAttribute('href') || ''
            }));
            // 继续检验 AND 优先标题加权：两篇测试文章均含“代数”，仅第一篇含“有限群”，AND 命中后只应排入第一篇而不退回 OR
            input.value = '有限群 代数';
            input.dispatchEvent(new Event('input', { bubbles: true }));
            await new Promise((r) => setTimeout(r, 120));
            const andItems = [...document.querySelectorAll('.search-result-item')].map((a) => ({
              title: a.querySelector('.search-result-title')?.textContent?.trim() || '',
              href: a.getAttribute('href') || ''
            }));
            return { singleItems: items, andItems };
          })()`)
          assert.ok(searchRes.singleItems.length >= 1, '单字搜索“群”必须命中“有限群”相关文章或分类')
          assert.ok(searchRes.singleItems.some((item) => item.title.includes('有限群')), `搜索“群”结果应包含有限群：${JSON.stringify(searchRes.singleItems)}`)
          for (const item of searchRes.singleItems) {
            assert.ok(item.href.startsWith('/Blog/'), `在 /Blog/ 前缀下搜索结果链接应以 /Blog/ 开头：${item.href}`)
            assert.ok(!item.href.includes('//'), `搜索结果链接绝不能出现双斜杠：${item.href}`)
          }
          assert.ok(searchRes.andItems.length >= 1, '双词搜索“有限群 代数”必须命中包含两词的文章')
          assert.ok(searchRes.andItems[0].title.includes('有限群'), `AND 优先标题加权应将含标题词的文章排在首位：${JSON.stringify(searchRes.andItems)}`)
          assert.equal(
            searchRes.andItems.some((item) => item.title.includes('无目录短笔记')),
            false,
            `AND 命中时不应把仅含单个词的文章混入结果：${JSON.stringify(searchRes.andItems)}`
          )

          await navigateAndWaitReady(cdp, `${blogBaseUrl}/tags/`, { width: 1440, height: 760 })
          const tagRes = await evalJs(cdp, `(() => {
            const btn = document.querySelector('.tag-cloud button[data-tag="有限群"]');
            btn.click();
            const visible = [...document.querySelectorAll('.tag-results li')].filter((li) => li.style.display !== 'none').length;
            return { visible, summary: document.querySelector('.tag-result-summary')?.textContent?.trim() || '' };
          })()`)
          assert.equal(tagRes.visible, 1)
          assert.ok(tagRes.summary.includes('有限群'))
        }
      },
      {
        name: '07_copy_latex_6_edge_cases',
        async run() {
          await navigateAndWaitReady(cdp, `${rootBaseUrl}/articles/Finite%20Group%20Notes/`, { width: 1440, height: 800 })
          const copyResults = await evalJs(cdp, `(() => {
            const runCopy = (range) => {
              const sel = window.getSelection();
              sel.removeAllRanges();
              sel.addRange(range);
              const dt = new DataTransfer();
              const ev = new ClipboardEvent('copy', { clipboardData: dt, bubbles: true, cancelable: true });
              document.dispatchEvent(ev);
              return { prevented: ev.defaultPrevented, text: dt.getData('text/plain') };
            };

            const paragraphs = [...document.querySelectorAll('.vp-doc > p')];
            const mixedP = paragraphs.find((p) => p.textContent.includes('混合选区测试'));
            const secondP = paragraphs.find((p) => p.textContent.includes('第二段独立内容'));
            const preEl = document.querySelector('.vp-doc pre');

            // 1. 完整行内 + 独立公式（含 50\\%、% 注释、\\int 换行 a）且不复制隐藏 HTML 注释
            const r1 = document.createRange();
            r1.selectNodeContents(mixedP);
            const c1 = runCopy(r1);

            // 2. 单独只选独立公式内部
            const displayEl = mixedP.querySelector('.katex-display');
            const r2 = document.createRange();
            r2.selectNodeContents(displayEl.querySelector('.katex-html'));
            const c2 = runCopy(r2);

            // 3. 只选半个行内公式（\\alpha + \\beta + \\gamma 的第一个可见子节点）
            const inlineEl = secondP.querySelector('.katex');
            const inlineHtml = inlineEl.querySelector('.katex-html');
            const walker = document.createTreeWalker(inlineHtml, NodeFilter.SHOW_TEXT);
            const firstTextNode = walker.nextNode();
            const r3 = document.createRange();
            r3.setStart(firstTextNode, 0);
            r3.setEnd(firstTextNode, firstTextNode.nodeValue.length);
            const c3 = runCopy(r3);

            // 4. 横跨正文（含公式）与 <pre><code> 代码块
            const r4 = document.createRange();
            r4.setStart(secondP.firstChild, 0);
            r4.setEnd(preEl, preEl.childNodes.length);
            const c4 = runCopy(r4);

            // 5. 多段落选区（mixedP 到 secondP）
            const r5 = document.createRange();
            r5.setStart(mixedP.firstChild, 0);
            r5.setEnd(secondP, secondP.childNodes.length);
            const c5 = runCopy(r5);

            // 6. 从独立公式内部起选拖到紧随其后的正文文本节点
            const displayInnerText = document.createTreeWalker(displayEl.querySelector('.katex-html'), NodeFilter.SHOW_TEXT).nextNode();
            const trailingText = [...mixedP.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && (n.nodeValue || '').includes('继续正文说明'));
            const r6 = document.createRange();
            r6.setStart(displayInnerText, 0);
            r6.setEnd(trailingText, trailingText.nodeValue.length);
            const c6 = runCopy(r6);

            return { c1, c2, c3, c4, c5, c6 };
          })()`)

          // 1: 完整行内+独立公式 + 50\% + % 注释 + \int 换行 a + 选区内部隐藏 HTML 注释零泄漏
          assert.equal(copyResults.c1.prevented, true)
          assert.ok(copyResults.c1.text.includes("$D,D'$"), `行内公式 1 应还原为 $D,D'$，实际：${copyResults.c1.text}`)
          assert.ok(copyResults.c1.text.includes('$W$'))
          assert.ok(copyResults.c1.text.includes('$$\\int a + 50\\% \\;+\\;1$$'), `行间公式必须安全处理 \\int 换行 a、50\\% 与 % 注释，实际：${copyResults.c1.text}`)
          assert.ok(!copyResults.c1.text.includes('\\inta'), '绝不能把 \\int 与下一行 a 黏连成 \\inta')
          assert.ok(!copyResults.c1.text.includes('注释不应吞掉'), '未转义 % 注释应安全剥离以免注释掉后续公式')
          assert.ok(!copyResults.c1.text.includes('HIDDEN_SECRET_MD'), '选区内的隐藏 HTML 注释绝不能被复制到剪贴板')

          // 2: 单独只选独立公式内部
          assert.equal(copyResults.c2.prevented, true)
          assert.equal(copyResults.c2.text, '$$\\int a + 50\\% \\;+\\;1$$', `单独只选独立公式内部应输出完整 $$...$$，实际：${copyResults.c2.text}`)

          // 3: 只选半个行内公式 -> 不擅自扩张成整条公式、不混入 MathML 重复
          assert.equal(copyResults.c3.prevented, true)
          assert.ok(!copyResults.c3.text.includes('\\gamma') && !copyResults.c3.text.includes('$'), `只选半个行内公式不得扩张成整条公式：${copyResults.c3.text}`)
          assert.ok(copyResults.c3.text.length >= 1 && copyResults.c3.text.length <= 4, `半个行内公式选区应只复制选中的局部字符：${copyResults.c3.text}`)

          // 4: 横跨正文与代码块 -> 公式还原且代码块内 "$100" 与缩进换行原样保留，无残留空行空格
          assert.equal(copyResults.c4.prevented, true)
          assert.ok(copyResults.c4.text.includes('$\\alpha + \\beta + \\gamma$'))
          assert.ok(copyResults.c4.text.includes('const price = "$100"\n  return price + "\\n"'), `代码块内的 $100 与缩进换行必须原样保留：${copyResults.c4.text}`)
          assert.equal(/\n[ \t]+\n/.test(copyResults.c4.text), false, `正文与代码块之间不得夹带纯空格行：${JSON.stringify(copyResults.c4.text)}`)

          // 5: 多段落选区保留干净段落空行，不得出现 `\n\n \n\n`
          assert.equal(copyResults.c5.prevented, true)
          assert.equal(/\n[ \t]+\n/.test(copyResults.c5.text), false, `多段落选区不得出现纯空格行：${JSON.stringify(copyResults.c5.text)}`)
          assert.ok(copyResults.c5.text.includes('\n\n第二段独立内容'), `多段落选区必须保留段落空行：${JSON.stringify(copyResults.c5.text)}`)

          // 6: 从独立公式内部拖选到后续正文 -> 自动扩到整条 $$...$$ 而不丢失公式源码
          assert.equal(copyResults.c6.prevented, true)
          assert.ok(copyResults.c6.text.includes('$$\\int a + 50\\% \\;+\\;1$$继续正文说明'), `从独立公式内部拖到后续正文应完整还原公式与正文：${JSON.stringify(copyResults.c6.text)}`)
        }
      }
    ]

    for (const check of checks) {
      await check.run()
      console.log(`  PASS  ${check.name}`)
    }
    assert.equal(pageErrors.length, 0, `页面存在未捕获 JS 异常：\n${pageErrors.join('\n')}`)
    assert.equal(failedRequests.length, 0, `页面存在加载失败的资源：\n${failedRequests.join('\n')}`)
    console.log(`\n无头浏览器视觉、交互与选区公式复制校验全部通过（共 ${checks.length} 项，截图位于 ${path.relative(SITE_ROOT, DEFAULT_OUT_DIR)}）。`)
  } finally {
    if (browser) {
      await browser.close()
    }
    if (rootServer) {
      await rootServer.close()
    }
    if (blogServer) {
      await blogServer.close()
    }
    if (bigFontServer) {
      await bigFontServer.close()
    }
    fs.rmSync(sandboxRoot, { recursive: true, force: true })
  }
}

main().catch((error) => {
  console.error(`\n视觉测试失败：${error.message}`)
  process.exit(1)
})
