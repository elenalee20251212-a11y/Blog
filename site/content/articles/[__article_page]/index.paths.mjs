import fs from 'node:fs'
import { readAllArticles, rebaseMarkdownResources } from '../../../scripts/site-lib.mjs'
import './version.mjs'

export default {
  paths() {
    return readAllArticles({ includeDrafts: false, refresh: true }).map((article) => ({
      params: { __article_page: article.id },
      // VitePress 动态路由需要包含原始 frontmatter 的完整文本，因此直接读取原文件而不是剥离过 frontmatter 的 article.content。
      content: rebaseMarkdownResources(
        fs.readFileSync(article.file, 'utf8'),
        `articles/${article.id}/index.md`,
        article.file
      )
    }))
  }
}
