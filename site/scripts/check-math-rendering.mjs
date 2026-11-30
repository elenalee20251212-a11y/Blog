import { createMarkdownRenderer } from 'vitepress'
import { markdownPreviewEnhancedCore } from '../content/.vitepress/markdown-mpe-core.mjs'
import { markdownPreviewEnhancedMath } from '../content/.vitepress/markdown-mpe-math.mjs'
import { readAllArticles } from './site-lib.mjs'

let currentArticleId = ''
const failures = []

const renderer = await createMarkdownRenderer(process.cwd(), {
  math: false,
  breaks: true,
  typographer: false,
  linkify: false,
  config(md) {
    markdownPreviewEnhancedCore(md)
    markdownPreviewEnhancedMath(md, {
      onError(error) {
        failures.push(`${currentArticleId}: ${String(error)}`)
      }
    })
  }
})

const articles = readAllArticles({ includeDrafts: true, refresh: true, persist: false })
for (const article of articles) {
  currentArticleId = article.id
  renderer.render(article.content, { path: article.file })
}

if (failures.length) {
  for (const failure of failures) console.error(`ERROR: ${failure}`)
  console.error(`\nMath rendering check failed: ${failures.length} formula(s).`)
  process.exit(1)
}

console.log(`Math rendering check passed: ${articles.length} article(s).`)
