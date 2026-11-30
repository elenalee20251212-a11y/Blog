import fs from 'node:fs'
import { readCategoryDefinitions, rebaseMarkdownResources } from '../../../scripts/site-lib.mjs'
import './version.mjs'

export default {
  paths() {
    return readCategoryDefinitions({ refresh: true }).definitions.map((category) => ({
      params: { __category_path: category.path },
      // VitePress 动态路由需要包含原始 frontmatter 的完整文本，因此直接读取原文件而不是剥离过 frontmatter 的 category.content。
      content: rebaseMarkdownResources(
        fs.readFileSync(category.file, 'utf8'),
        `categories/${category.path}/index.md`,
        category.file
      )
    }))
  }
}
