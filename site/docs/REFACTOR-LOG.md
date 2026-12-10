# 博客系统完整重构记录（2026-12-09）

本文件记录本次系统重构的问题根因、顶层设计原则、模块结构、数据迁移核验、代码质量整改对照和性能实测数据。简洁版本见 [重点修改历史](CHANGELOG.md)。

---

## 一、重构前的真实问题与根因总结

### 1. 性能瓶颈实测
在重构前对 176 篇已发布文章 + 40 个分类做实测拆解，发现：
- 176 篇文章原始 Markdown 合计 **1.24 MB**；
- 目录扫描耗时 **0.084 秒（84 ms）**；
- 使用 `markdown-it` + KaTeX 从零渲染全部 176 篇文章正文耗时 **3.14 秒**，产出 **44.28 MB** 静态 HTML；
- 一次 `vitepress build` 实际耗时 **194–239 秒**，输出 **169.29 MB**（其中 HTML 72.64 MB、JavaScript 57.07 MB、其余静态资源 39.58 MB）。
- **根因**：VitePress 把 44.28 MB 纯静态数学公式 HTML 送进 Vue 模板编译器与 Rollup 打包两遍（客户端 + 服务端 SSR），再执行回静态 HTML，且不支持单篇增量构建——修改 1 篇文章的 1 个字符也要重编其余 175 篇未改动文章。

### 2. 架构与数据模型问题
1. **分类双源同步与过度防御**：分类层级、名称和顺序同时存在 `category-tree.yml` 与 40 个三层嵌套目录 `content/categories/<a>/<b>/<c>/<c>.md` 中，再外加 `.category-history/state.json`。为了弥补三层目录整体搬运的风险，旧 `scripts/categories.mjs` 膨胀到 1,090 行，包含全目录 SHA-256 哈希、逐篇哈希、4 套临时备份恢复目录和 Windows 目录置换逻辑。
2. **预览后台偷写磁盘逼出跨进程锁**：旧 `config.mjs` 的开发监听在作者保存文件时通过 `spawnSync` 偷偷改写分类树和分类页，导致必须维护跨进程排他写锁、PID 存活检测和 5 层定时刷新补丁。
3. **第三方主题样式暗中覆写**：VitePress 默认主题 `vp-doc.css` 第 111 行存在高优先级规则 `.vp-doc blockquote > p { margin: 0; font-size: 16px; }`，静默覆盖了自定义样式 `.vp-doc p { margin: 0 0 1rem; }` 与 `site.yml` 的字号变量，造成引用块多段无段距且字号无法缩放。
4. **规则散落与代码写作缺陷**：`/articles/` 路由拼装散落 6 个文件、`/categories/` 散落 5 个文件、`.draft` 判定散落 6 个文件、大小写折叠散落 6 个文件、目录遍历手写 6 遍、反斜杠转义判断复制 3 遍；6 个文件互相通过 `spawnSync` 和环境变量暗传开关；YAML 修改混用脆性正则与破坏注释的 `matter.stringify`；存在 14 个 50–158 行的超长函数、10 处空 `catch {}`、`clean-generated.mjs` 串行轮询 42 个端口，以及模块级可变全局变量 `currentArticleId`。

---

## 二、新架构的顶层设计原则与模块清单

### 顶层原则
1. **依赖跟踪增量计算**：每个可缓存的编译任务通过只读上下文记录实际读过的全部依赖（自身文件、编译器版本、嵌入文件、引用目标路由、TikZ 缓存图）及其内容哈希，依赖未变直接复用单任务缓存文件，任一依赖变化自动重算。
2. **身份 / 位置 / 展示 / 网址四维分离**：
   - 文章身份由文章文件夹名确定（允许大小写、空格、中文，不区分大小写判重），存放位置可自由分组，展示名由 `title` 决定，网址由唯一路由函数派生（可选 `slug` 覆盖）；
   - 分类身份由全局唯一的分类 `id` 确定，父子层级与顺序仅存于 `category-tree.yml`，介绍正文与附件平铺存于 `content/categories/<id>/<id>.md`。
3. **自主规格与外部隔离**：脱离 VitePress 默认主题与打包链；保留独立可控的 `markdown-it` + KaTeX + TikZ 编译管线，明确隔离最新版 MPE 的 `[X]` 复选框错误与 `dvi2html` 的 `<` 未转义错误。
4. **严格代码边界**：核心模块只做计算与明确 I/O，不调用 `process.exit()`、不读 `process.env`、不直接打印日志；`import` 零副作用；结构化修改 YAML 统一用 `YAML.parseDocument`。

### 新代码目录结构

| 目录 / 文件 | 职责 |
|---|---|
| `blog.mjs` | 唯一薄入口，转发参数给 `cli/commands.mjs` 并统一捕获顶层错误 |
| `core/model.mjs` | 唯一实体与路径规则：读取与校验 `site.yml`、分类树、文章包发现、名称校验、路由编解码、`isPublished()`、统一路径与遍历辅助函数 |
| `core/build-graph.mjs` | 依赖跟踪增量缓存（轻量 `index.json` + 按任务拆分的载荷文件 `tasks/<hash>.json`） |
| `core/compiler.mjs` | 唯一 MPE 兼容编译边界：`markdown-it`、数学优先切分、GFM 列表项复选框限制、KaTeX（关闭中文标点警告）、TikZ 预渲染与 `<` 转义修复、Shiki 代码高亮、一次解析产出 `{ html, toc, wikilinks, tikzHashes, searchText }` |
| `core/rewrite.mjs` | 唯一源文件改写：`writeFileAtomic`、`renameCaseSafe`、`YAML.parseDocument` 无损修改/删除单个 frontmatter 字段、含空格相对链接自动加 `<...>`、按偏移改写 `[[wikilink]]` 与站内编码/未编码路由 |
| `core/taxonomy.mjs` | 分类树变更规划与执行（支持 `rename`/`move`/`merge` 合并链/`remove` 及文章新分类自动补建）、平铺分类目录改名、轻量撤销（`.cache/last-taxonomy-undo.json`） |
| `core/site.mjs` | 静态站点增量构建、附件与字体复制、MiniSearch 搜索索引、`sitemap.xml`、过期产物清理、原生 Node HTTP + SSE 只读本地预览服务 |
| `theme/style.css` | 独立完整样式表（承接现有 Kerodon + OI Wiki 视觉配色与响应式布局，剔除 VitePress `vp-doc.css`，修复引用块段距与字号联动） |
| `theme/client.js` | 轻量原生前端交互（左侧目录折叠、移动端抽屉与本文目录弹层、右侧目录滚动高亮、行内长公式横向滚动检测、标签筛选、按需加载 MiniSearch 搜索弹窗、本地预览 SSE 热刷新） |
| `theme/templates.mjs` | 首页、文章页、分类页、标签页与 404 页纯 HTML 模板（服务端直接展开当前页所属侧边栏分支并输出含渲染公式的目录） |
| `cli/commands.mjs` | 唯一命令登记表（同时驱动命令分发、简称映射与帮助文案），分离程序测试 `npm test` 与文章体检 `node blog.mjs check [--math]` |
| `cli/articles.mjs` | 文章新建（不写入冗余 `articleId`）、重命名、本地分组移动与检索 |
| `cli/deploy.mjs` | 前置仓库校验、按文章/分类/其他汇总待发布变动、自动分类同步与增量构建、无变化跳过空构建、Git 提交与推送 |
| `cli/server-control.mjs` | 并发探测并关闭本项目的本地预览与静态预览端口 |
| `tests/run-all.mjs`、`tests/core.test.mjs`、`tests/cli-e2e.test.mjs` | 全库自动语法检查、核心模块单元测试、CLI 与只读预览服务沙盒端到端测试 |

---

## 三、数据迁移与文件清理明细

### 1. 无损数据迁移（正文 0 字节损失）
- **分类平铺化**：将 40 个分类从三层嵌套目录迁至 `content/categories/<id>/<id>.md`，剥离重复的 `title`/`layout`/`category`/`order` 头字段与自动生成的首行标题；全部 38 份手写分类介绍正文逐字核验一致。
- **清理冗余 `articleId`**：使用 `YAML.parseDocument` 移除已有文章头部的 `articleId:` 字段，逐篇校验全部文章正文 0 字节改动；仅 `travel-notes.md` 内 4 条指向旧嵌套分类 `.md` 的双链引用自动更新为新平铺路径。
- **删除占位目录**：移除 VitePress 动态路由占位目录 `content/articles/[__article_page]` 与 `content/categories/[__category_path]`。

### 2. 删除的旧代码与废弃产物
- 删除 `site/scripts/`（全部 19 个旧脚本，含 1,090 行 `categories.mjs`、跨进程锁 `fs-utils.mjs`、旧 `content-store.mjs` 等）；
- 删除 `site/content/.vitepress/`（含 VitePress 配置、Vue 组件、被 Git 跟踪的两个生成 CSS 文件与构建缓存）；
- 删除 `site/scaffolds/`、`site/content/index.md`、`site/content/tags/`、`site/.category-history/`、`.cache/content-store.json`；
- 移除 `package.json` 中的 `vitepress` 依赖（`npm install` 共净移除 114 个不再使用的包），显式声明 `markdown-it`、`shiki`、`jsdom`、`svgo`；
- 更新 `.github/workflows/deploy-blog.yml`，改为直接执行 `node blog.mjs generate --production` 并上传 `site/dist`。

### 3. 保持未动的文件
- [ENGINEERING-STANDARDS.md](ENGINEERING-STANDARDS.md) 及全部原始需求归档文件未作任何修改；
- [USER-GUIDE.md](USER-GUIDE.md) 与 [DEVELOPMENT.md](DEVELOPMENT.md) 待用户确认后再按新架构同步更新。

---

## 四、验收实测结果（前后对比）

| 指标 | 重构前（VitePress 1.6.4） | 重构后（纯静态增量生成器） |
|---|---|---|
| 代码规模（不含测试） | 39 个业务文件，~7,310 行（含 Vue 组件与 VitePress 胶水代码） | 14 个业务文件，5,884 行（其中核心引擎 + CLI + 模板 12 个 JS 文件共 4,394 行，独立样式 `style.css` 1,257 行，前端脚本 `client.js` 233 行；另附 3 个测试文件 437 行） |
| 176 篇文章全量冷构建耗时 | 194–239 秒 | **5.46 秒**（`/Blog/` 生产版 **5.53 秒**，216 篇全编译，复用 TikZ 缓存） |
| 增量热缓存构建耗时 | 194–239 秒（无法增量） | **2.79 秒**（复用 216 篇缓存，仅改动单篇时只重编改动篇及关联嵌入篇） |
| 静态构建输出总大小 | 169.29 MB（含 57.07 MB JS） | **98.24 MB**（0 MB Vue/Rollup 打包 JS） |
| npm 依赖数量 | 321 个包（含 VitePress/Vue/Rollup 依赖树） | **207 个包**（净移除 114 个包） |
| 程序代码测试与文章公式检查 | 混在 `npm run check`，被文章 `\lhook` 阻断后续 5 套测试 | 彻底分离：`npm test` 独立全绿，`node blog.mjs check --math` 单独汇报公式提示 |
| 引用块多段段距与字号联动 | 被 `vp-doc.css` 抹平段距并锁死 `16px` | 独立样式表彻底修复，段距 `1rem` 且随 `site.yml` 字号联动 |
| 最新版 MPE `[X]` 复选框错误 | 风险存在（若直接接入 Crossnote 会复制 bug） | 数学优先切分 + 严格列表项复选框，已写入 `core.test.mjs` 回归测试 |
| 文章名支持大小写与空格 | 强制 `-` 连接，放开需改 6+ 文件 | 原生支持大小写、空格与中文，规则收口在唯一 `core/model.mjs`，含空格链接与重命名均通过端到端测试 |

---

## 五、二次全系统普查与补充修复（2026-12-10）

在按 [ENGINEERING-STANDARDS.md](ENGINEERING-STANDARDS.md) 对全部子系统做平等、逐模块重查后，额外发现并修复了以下 10 项真实缺陷与遗漏（全部已补充自动化回归测试，并在浏览器中实测交互状态）：

1. **修复行间公式闭合 `$$` 后同行正文被静默吞掉（影响 8 篇文章共 16 处证明段落）**：`core/compiler.mjs` 的 `mpeMathBlock` 在闭合 `$$` 同一行后方存在正文（如 `$$...$$同理……`、`\end{aligned}$$事实上……`）时，将同行剩余正文续接为独立行内段落继续解析，恢复了 `notes-on-p-adic-hodge-theory-7`、`notes-on-serre-s-local-fields-3`、`FF-curve-report` 等 8 篇文章中被吞掉的段落。
2. **统一 TikZ 预提取与渲染期词法分析**：`extractAllTikzBlocks` 改用 `markdown-it` 原生块级解析，消除列表项内缩进 TikZ 代码块（4 张图）的哈希不一致问题，并在 `ensureTikzCache` 中按全站（含草稿）引用集合自动清理 `.cache/tikz/` 废弃 SVG。
3. **修复 `node blog.mjs preview` 覆写 `dist/` 与缺少路径边界/缓存头**：`startStaticPreviewServer` 在 `watch: false` 静态预览模式下改为严格只读不重编，补齐目录越界拦截与 `Cache-Control: no-store`。
4. **补全 `validateSiteModel` 校验项**：新增 `frontmatter.slug` 合法性校验与非代码区损坏本地图片/附件链接检查；`transformOutsideCode` 补齐 CommonMark 4 空格缩进代码块隔离。
5. **修复 HTML 注释与草稿双链边界**：`renderMathInsideHtmlBlock` 与 `extractSearchableText` 保护/剔除 `<!-- ... -->` 注释区；公开文章内指向草稿的 `[[wikilink]]` 按缺页链接处理，不再暴露草稿磁盘路径。
6. **补齐分类同步与撤销边界**：`core/taxonomy.mjs` 同步改写分类介绍页内的站内链接，`undoTaxonomyUpdate` 同步检查 `site.yml` 手工修改冲突。
7. **恢复历史命令**：在 `cli/commands.mjs` 与 `cli/articles.mjs` 中补回 `node blog.mjs publish <文章文件名>` 与 `node blog.mjs drafts`。
8. **修复界面与交互细节**：对照 `site/docs/screenshots/` 恢复 `64px` 顶栏、1520px 宽屏三栏对齐、搜索按钮位置、左侧栏分组线与粉色激活竖条、正文与外围组件分离；补齐搜索弹窗 `ArrowDown` / `ArrowUp` / `Enter` 键盘切换；将 `::selection` 从不透明浅粉改为柔和半透明淡蓝灰 `rgba(110, 155, 200, 0.26)`，彻底消除 `\bar`、`\ne` 等叠放公式在选中时被遮断的问题。
