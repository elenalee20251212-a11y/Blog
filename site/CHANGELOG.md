# 变更日志（Changelog）

本文件记录本博客静态生成器的所有重要变更。
格式遵循 [Keep a Changelog 1.1.0](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循[语义化版本（Semantic Versioning 2.0.0）](https://semver.org/lang/zh-CN/)规范。

## [2.0.0] - 2026-12-22

### 新增（Added）
- **四层单向核心架构与自动依赖检查**：将博客程序拆分为严格自上而下调用的四层模块（第 1 层 `core/fs-safe.mjs`、`core/logger.mjs`、`core/markdown-scan.mjs`、`core/search-tokenizer.mjs` -> 第 2 层 `core/build-graph.mjs`、`core/model.mjs`、`core/rewrite.mjs` -> 第 3 层 `core/compiler.mjs`、`core/taxonomy.mjs` -> 第 3.5 层 `core/site.mjs` -> 第 4 层 `theme/` 与 `cli/`），由 `tests/run-all.mjs` 在每次测试时自动校验。
- **中英文单字+双字本地搜索**：新增第 1 层共享分词器 `core/search-tokenizer.mjs`，供 Node 构建端与浏览器 ES Module `theme/client.js` 共用，支持单字检索（如搜“群”命中“有限群”）、全部词优先加标题权重排序，以及索引加载失败后自动重置重试。
- **网页端选区复制干净 Markdown + LaTeX**：在 `theme/client.js` 中基于 KaTeX `<annotation>` 实现剪贴板复制，支持行内/独立公式混选、单独选中独立公式内部、从独立公式内部拖选到后续正文、只选半个行内公式不重复隐藏 MathML、横跨正文与代码块、多段落保留干净空行，以及安全处理 `50\%`、`%` 注释与 `\int` 换行 `a` 而不泄露 HTML 注释。
- **文章主标题数学公式渲染**：支持在文章标题 `title` 中使用 `$...$` 行内数学公式并渲染到页面 `<h1>`，同时保持浏览器标签页 `<title>` 为纯文本。
- **多步分类同步撤销**：新增 `node blog.mjs undo [步数]`，最多保留最近 10 步快照并在回退前逐项核对磁盘文件哈希，发现手工编辑冲突时立即中止保护原稿。
- **运行日志与外部子进程日志落盘**：新增 `core/logger.mjs`，为所有写入、构建、本地预览与正式发布命令在 `.cache/logs/` 写入完整运行日志与异步外部命令（`git`/`xelatex`/`dvisvgm`）输出，同时确保只读命令零写盘。
- **工程与版本保护规范文档**：新增 `docs/CODE-STYLE-STANDARDS.md` 与 `docs/LOGGING-AND-VERSION-PROTECTION.md`。
- **完整自动化测试与无头浏览器视觉验收**：新增 `tests/fs-safe.test.mjs`、`tests/model-scan.test.mjs`、`tests/rewrite-articles.test.mjs`、`tests/taxonomy.test.mjs`、`tests/compiler-build.test.mjs`、`tests/deploy-server.test.mjs`，升级无头 Chrome 端到端验收脚本 `tests/visual-check.mjs`，并在 `tests/run-all.mjs` 中加入 CLI 命令与文档一致性检查及文档相对链接存在性检查。

### 变更（Changed）
- **独立静态站点生成器与本地/线上缓存共享**：编译期统一写入 `BASE_PATH_PLACEHOLDER`，输出页面前再替换为 `/` 或 `/Blog/`；`tikz-fonts.css` 改用相对路径 `./tikz-fonts/`；`search-index.json` 改存不带前缀的标准路由，使 `/` 与 `/Blog/` 共用同一份 `.cache/build-graph/` 增量缓存。
- **本地预览严格只读**：`node blog.mjs server` 不再自动改写 `category-tree.yml` 或任何源文件；文章引用尚未写入分类树的新分类时仅在内存中临时生成预览页面并提示运行 `node blog.mjs u`。
- **发布流程与线上工作流加固**：`deploy --dry-run` 改为严格只读（零磁盘、零缓存、零 Git 修改）；正式发布仅暂存提交 `site/` 与 `.github/workflows/`；已有未推送本地提交时先通过只读校验与 TikZ 缓存完备核对再直接续推；`.github/workflows/deploy-blog.yml` 改用 `generate --production --skip-taxonomy`。
- **放宽文章命名约束**：文章文件夹与同名主 `.md` 文件允许大小写字母、空格和中文，公开网址按段安全编码并全站忽略大小写唯一。
- **同步重写生效文档与统一路径栏类名**：重写 `README.md`、`docs/USER-GUIDE.md`、`docs/DEVELOPMENT.md`，并将页面顶部路径栏 CSS 类名由 `.blog-breadcrumbs` 改为 `.top-path-bar`。

### 修复（Fixed）
- **修复 MPE 多行数学公式解析连锁崩坏**：将 `mpe_math_block` 的 `alt` 列表移出 `'paragraph'` 并改用 `bMarks + tShift` 逐行切片，将真实站点全部文章的 KaTeX 报错从 281 处降至 42 处（编译器自身解析崩坏清零）。
- **修复跨目录嵌入、相对链接与脚注串扰**：改用基准目录栈编译嵌入文档、独立构造 `childEnv` 与共享计数器隔离脚注状态、新增 `link_open` 相对链接改写，并将被嵌入的非文章公共附件复制到宿主目录 `_embedded/`。
- **加固 TikZ 预渲染流水线**：引入带版本号的缓存键、先写临时文件再替换写盘、保留块内 `\begin{document}` 前导定义、失败时读取 `diagram.log` 诊断、修正 `pt` 转 `px` 与 `dvisvgm --no-fonts` 尺寸缩放及 `style` 属性合并。
- **修复多视口排版与前端交互细节**：修复 `960px–1199px` 无目录页面残留 44px 空白副栏、平板 `scroll-padding-top` 锚点遮挡、侧栏超长无空格词横向溢出、脚注样式、行内嵌套公式容器宽度计算、批量 `.math-overflow` 检测与短尾节滚到底部目录高亮。

### 安全（Security）
- **草稿主文件与辅助文件全路径隔离**：在嵌入、链接解析与 TikZ 提取中前置双查 `lookupTarget` 与 `lookupAssetOwner`，拦截草稿目录下所有 `.md`/`.txt`/`.pdf`/`.png` 文件且错误提示不泄露草稿路径。
- **本地预览关闭接口防跨站调用与多目录隔离**：`POST /__blog_close` 强制校验本机环回 `Host` 与 `Origin`，`cli/server-control.mjs` 按 `siteRoot`（及 `preview` 时的 `basePath`）隔离多项目预览服务，防止误关其他目录服务。
- **发布前合并冲突与暂存区范围守卫**：发布命令拦截全部 7 种 Git 合并冲突状态码（`UU`/`AA`/`DD`/`AU`/`UA`/`DU`/`UD`）、错分支、错误远端地址及暂存区夹带的发布范围外文件，避免误提交或覆盖。

### 移除（Removed）
- 移除 VitePress 运行时依赖与旧版字符串正则辅助函数 `rebaseRelativeLinks`。
- 移除首页原本被 `display: none` 隐藏的无用分节副标题 `<p>` 元素。
