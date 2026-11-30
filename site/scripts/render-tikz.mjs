import fs from 'node:fs'
import path from 'node:path'
import { JSDOM } from 'jsdom'
import { optimize as optimizeSvg } from 'svgo'
import tikzjax from 'node-tikzjax'
import { getContentStore } from './content-store.mjs'
import {
  CACHE_ROOT,
  CONTENT_ROOT,
  extractTikzBlocks,
  extractTikzOptions,
  isTikzFenceInfo,
  parseTikzFenceInfo,
  preserveTikzFenceInfo,
  tikzCacheKey
} from './markdown-utils.mjs'

export {
  extractTikzBlocks,
  isTikzFenceInfo,
  preserveTikzFenceInfo,
  tikzCacheKey
}

const cacheDir = path.join(CACHE_ROOT, 'tikz')
const tex2svg = tikzjax.default
fs.mkdirSync(cacheDir, { recursive: true })

// —— TikZ 渲染机制与 Markdown Preview Enhanced 对齐 ——
// 与 crossnote 的 renderTikz 保持一致：无条件加载 5 个基础宏包，并按内容
// 自动检测宏包，再把围栏属性作为选项交给 node-tikzjax 的 getTexPreamble 拼装。
const BASE_TEX_PACKAGES = { amsmath: '', amstext: '', amsfonts: '', amssymb: '', array: '' }

const DETECTED_TEX_PACKAGES = [
  { pattern: /\\begin\{tikzcd\}/, pkg: 'tikz-cd' },
  { pattern: /\\begin\{axis\}|\\begin\{semilogxaxis\}|\\begin\{semilogyaxis\}|pgfplots/, pkg: 'pgfplots' },
  { pattern: /\\begin\{circuitikz\}/, pkg: 'circuitikz' },
  { pattern: /\\chemfig|\\schemestart/, pkg: 'chemfig' },
  { pattern: /\\tdplotsetmaincoords|tdplot_/, pkg: 'tikz-3dplot' }
]

function detectPackages(source) {
  const packages = {}
  for (const { pattern, pkg } of DETECTED_TEX_PACKAGES) {
    if (pattern.test(source)) packages[pkg] = ''
  }
  return packages
}

function sanitizeRawTikzSvg(rawHtml) {
  // @prinsss/dvi2html emits raw '<' (e.g. i_1 < i_2) inside <text> without XML escaping
  // AND can leave unclosed <g> tags. Escape <text> contents FIRST, then run JSDOM + SVGO
  // just like node-tikzjax's dvi2svg.js does.
  const escapedText = rawHtml.replace(/(<text\b[^>]*>)([\s\S]*?)(<\/text>)/g, (_, open, body, close) => {
    const escaped = body
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('{', '&#123;')
      .replaceAll('}', '&#125;')
    return `${open}${escaped}${close}`
  })
  const dom = new JSDOM('<!DOCTYPE html>')
  const fragment = dom.window.document.createRange().createContextualFragment(escapedText)
  const svg = fragment.querySelector('svg')
  if (!svg) return escapedText
  return optimizeSvg(svg.outerHTML, {
    plugins: [{ name: 'preset-default', params: { overrides: { cleanupIds: false } } }]
  }).data
}

async function renderBlock(source, info) {
  const options = extractTikzOptions(parseTikzFenceInfo(info).attributes)
  const input = source.includes('\\begin{document}')
    ? source
    : `\\begin{document}\n${source}\n\\end{document}`
  const texOptions = {
    texPackages: { ...BASE_TEX_PACKAGES, ...detectPackages(input), ...(options.texPackages ?? {}) },
    tikzLibraries: options.tikzLibraries,
    addToPreamble: options.addToPreamble
  }
  try {
    return await tex2svg(input, texOptions)
  } catch (error) {
    if (error?.name !== 'SvgoParserError') throw error
    const raw = await tex2svg(input, { ...texOptions, disableSanitize: true })
    return sanitizeRawTikzSvg(raw)
  }
}

export async function renderAllTikz({ quiet = false, includeDrafts = false } = {}) {
  const store = getContentStore({ refresh: true, persist: true })
  const blocks = store.allTikzBlocks({ includeDrafts })

  let rendered = 0
  for (const [hash, block] of blocks) {
    const output = path.join(cacheDir, `${hash}.svg`)
    if (fs.existsSync(output)) continue
    if (!quiet) process.stdout.write(`Rendering TikZ ${hash} ... `)
    try {
      const svg = await renderBlock(block.tex, block.info)
      fs.writeFileSync(output, svg, 'utf8')
      rendered += 1
      if (!quiet) console.log('done')
    } catch (error) {
      if (!quiet) console.error('failed')
      console.error(`TikZ source: ${block.files[0]}`)
      throw error
    }
  }

  const fontNames = new Set()
  for (const hash of blocks.keys()) {
    const svg = fs.readFileSync(path.join(cacheDir, `${hash}.svg`), 'utf8')
    for (const match of svg.matchAll(/font-family="([a-z0-9]+)"/gi)) fontNames.add(match[1])
  }
  const fontCss = [...fontNames]
    .sort()
    .map((font) => `@font-face { font-family: ${font}; src: url('../../../node_modules/node-tikzjax/css/bakoma/ttf/${font}.ttf'); font-display: swap; }`)
    .join('\n')
  const fontCssFile = path.join(CONTENT_ROOT, '.vitepress', 'theme', 'tikz-fonts.generated.css')
  const nextFontCss = `${fontCss}\n`
  if (!fs.existsSync(fontCssFile) || fs.readFileSync(fontCssFile, 'utf8') !== nextFontCss) {
    fs.writeFileSync(fontCssFile, nextFontCss, 'utf8')
  }

  // Prune orphaned SVG cache files no longer referenced by any article (published or draft) or category.
  const allReferencedHashes = new Set(store.allTikzBlocks({ includeDrafts: true }).keys())
  let pruned = 0
  for (const entry of fs.readdirSync(cacheDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.svg')) continue
    const hash = entry.name.slice(0, -4)
    if (!allReferencedHashes.has(hash)) {
      try {
        fs.unlinkSync(path.join(cacheDir, entry.name))
        pruned += 1
      } catch {}
    }
  }

  if (!quiet) {
    const pruneNote = pruned ? `, ${pruned} orphaned removed` : ''
    console.log(`TikZ ready: ${blocks.size} diagram(s), ${rendered} newly rendered${pruneNote}.`)
  }
  return { diagrams: blocks.size, rendered, fonts: fontNames.size, pruned }
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename)) {
  await renderAllTikz()
}
