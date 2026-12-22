# 项目开发与架构文档

本文档面向本博客项目的维护者（人类开发者与后续接手维护的智能体），完整说明项目的目录范围、设计架构、四层单向依赖规则、全部代码文件的职责与黑盒接口、缓存与撤销数据格式、关键特殊实现的原因、常见修改的唯一入口以及自动化测试与视觉验收体系。

---

## 零、项目目录范围与文档总览

### 1. 仓库物理目录与路径起点
- **Git 仓库顶层目录**（`D:\Vibe Coding\Blog\Hexo`）：存放 `.git/` 与 GitHub Pages 自动部署工作流 [deploy-blog.yml](../../.github/workflows/deploy-blog.yml)。
- **当前网站工程目录**（`D:\Vibe Coding\Blog\Hexo\site`，下文简称 `site/`）：整个博客系统基于独立的 Node.js ESM 静态站点生成器。**本文档中所有相对路径（如 `core/compiler.mjs`、`content/articles/`、`category-tree.yml`、`site.yml`、`.cache/`）均以 `site/` 为起点；所有命令均在 `site/` 目录下运行。**

### 2. `site/docs/` 与项目根文档总览

| 文档路径（相对于 `site/`） | 性质 | 具体用途与何时阅读 |
|---|---|---|
| [README.md](../README.md) | **当前生效** | 项目概览、维护红线、常用命令速查与文档入口 |
| [docs/ENGINEERING-STANDARDS.md](ENGINEERING-STANDARDS.md) | **当前生效** | 通用思考方式、分步工作与检查流程、文档写作要求及软件工程准则 |
| [docs/CODE-STYLE-STANDARDS.md](CODE-STYLE-STANDARDS.md) | **当前生效** | JavaScript/ESM 代码风格规范（所有控制流带 `{}`、常量优先、严格相等、具名导出等） |
| [docs/LOGGING-AND-VERSION-PROTECTION.md](LOGGING-AND-VERSION-PROTECTION.md) | **当前生效** | 无损版本回退、小步独立提交、变更日志与运行日志落盘规范 |
| [docs/DEVELOPMENT.md](DEVELOPMENT.md)（本文档） | **当前生效** | 四层模块架构、文件职责、数据格式、特殊实现说明与测试体系 |
| [docs/USER-GUIDE.md](USER-GUIDE.md) | **当前生效** | 作者日常使用说明书、Git 账号与线上未更新排障指南 |
| [CHANGELOG.md](../CHANGELOG.md) | **当前生效** | 按 Keep a Changelog 体例记录的架构重构与功能变更历史 |
| [docs/PROJECT-REQUIREMENTS.md](PROJECT-REQUIREMENTS.md) | **历史只读归档** | 用户原始需求与工作规范的原文分类整理稿（不随意修改） |
| [docs/PROJECT-REQUIREMENTS-RAW-2026-10-03.md](PROJECT-REQUIREMENTS-RAW-2026-10-03.md) / [docs/PROJECT-REQUIREMENTS-RAW-ADDENDUM.md](PROJECT-REQUIREMENTS-RAW-ADDENDUM.md) | **不可变原始底稿** | `U-001` 至 `U-202` 用户原始消息逐字记录（严禁修改） |

### 3. 维护红线与一键验证命令
- **绝不触碰的红线**：严禁擅自修改作者文章（`content/articles/**`）、本机 VS Code / MPE 设置、不可变原始需求底稿；KaTeX 始终保持 `macros: {}`；未经明确要求不执行 `git push`。
- **一键验证命令**（均在 `site/` 下执行）：
  - `npm test`：运行全库脚本语法检查、四层单向无环依赖检查、CLI 命令与文档一致性检查、文档相对链接存在性检查，以及全部 8 套单元与端到端测试；
  - `npm run test:visual`：启动独立无头浏览器（Chrome/Edge CDP），在自包含测试站点上验收 `2048×984`、`1440×760`、`1024×800`、`390×844`、`contentSize=20px`、`/` 与 `/Blog/`、单字搜索、标签筛选以及 6 种选区公式复制边界；
  - `node blog.mjs check --math`：严格只读检查全部文章的结构、大小写、资源与 KaTeX 公式；
  - `node blog.mjs d --dry-run`：严格只读验证仓库状态、内容与 TikZ 缓存完备性（零写盘）。

---

## 一、核心设计原则与三级错误分级

### 1. 五条核心架构设定
1. **文章独立内容包**：每篇文章是 `content/articles/`（或其任意层级中英文分组目录）下的独立文件夹 `<文章名>/`，内含精确同名的 `<文章名>.md` 与全部所属图片/PDF 等附件。文章名允许大小写、空格和中文，公开网址默认 `/articles/<encodeURIComponent(文章名)>/`（可由 `slug` 覆盖），忽略大小写全站唯一。
2. **单一事实来源**：
   - 站点标题、头像、流式字号、默认分类与发布目标只来自 `site.yml`；
   - 三级分类树结构、名称与顺序只来自 `category-tree.yml`；
   - 文章属性（标题、日期、标签、分类、排序、`slug`、`draft`）只来自文章开头 YAML frontmatter；
   - 磁盘文件夹位置决定文章的存在与本地分组。
3. **严格只读与写锁隔离**：纯只读命令（`find`/`list`/`drafts`/`check`/`help`/`preview`/`close`/`deploy --dry-run`）绝不建 `.cache/logs/` 也绝不改写源文件；本地开发预览 `server` 同样绝不改写源文件或 `category-tree.yml`（遇到文章新分类只在内存中临时补建并提醒运行 `u`）；所有写入型命令由最外层 `cli/commands.mjs` 统一持跨进程排他写锁 `.cache/.write-lock` 并记录运行日志。
4. **本地与线上编译缓存共享**：编译期统一写入 `BASE_PATH_PLACEHOLDER`（`\u0000BASE\u0000`），输出 HTML 前浅拷贝替换成 `/` 或 `/Blog/`；`tikz-fonts.css` 采用相对路径 `./tikz-fonts/*.ttf`；`search-index.json` 存不带前缀的标准路由。由此 `/` 与 `/Blog/` 完全共用 `.cache/build-graph/`，切换部署前缀时重编篇数为 `0`。`.cache/tikz/*.svg` 随仓库提交，供无本机 `xelatex` 的 GitHub Actions 直接复用。
5. **公开内容与草稿彻底隔离**：全站统一用 `isPublished(article)` 过滤所有公开出口（网页、首页、分类计数、左侧树、标签页、搜索索引、站点地图、公开嵌入、公开 TikZ 渲染），并同时按 `lookupTarget` 与 `lookupAssetOwner` 拦住草稿主文件与草稿目录下全部辅助文件（`.md`/`.txt`/`.pdf`/`.png`）且不回显草稿路径。

### 2. 三级错误分级
- **一级（立即中止，不写盘不上传）**：配置文件或已发布文章 YAML 语法错/缺必填项（带文件名一次列全）；分类树非三级/循环/重名；文章目录名或 `slug` 冲突（忽略大小写）；路径越界、写锁超时 5 秒、Git 合并冲突（`UU`/`AA`/`DD`/`AU`/`UA`/`DU`/`UD`）、错分支、远端不符、暂存区夹带 `site/` 与 `.github/workflows/` 外文件；`node_modules` 缺失 KaTeX 样式/字体、MiniSearch 或被引用的 TikZ 字体；已发布文章引用的本地文件存在但磁盘大小写拼写不一致（Linux 线上会 404）。
- **二级（单篇降级，不拖垮其余文章）**：单篇 KaTeX 公式语法错（原位红字提示，`check --math` 集中列出）；单张 TikZ 在本地预览 `server` 或非正式 `generate` 中显示红色占位框并打警告（`deploy` 与 `generate --production` 则报一级硬错）；已发布文章正文指向不存在页面或不存在/越界本地资源（记入警告列表并保持 `.is-missing` 样式）。
- **三级（草稿容错）**：`draft: true` 文章缺标题、临时坏链接、未写完公式或 `order` 重复仅在 `check` 中带 `[草稿]` 提醒，绝不阻断公开构建。

---

## 二、四层单向模块结构与全部文件职责一览

依赖方向严格从上往下单向调用，由 [tests/run-all.mjs](../tests/run-all.mjs) 在每次 `npm test` 时静态扫描（含静态 `import`/`export` 与动态 `import()`，剥离注释并拦截未登记的 `core/` 新文件与任意循环依赖）：

```text
第 1 层（零本地依赖）  : core/fs-safe.mjs | core/logger.mjs | core/markdown-scan.mjs | core/search-tokenizer.mjs
第 2 层（仅调第 1 层）  : core/build-graph.mjs | core/model.mjs | core/rewrite.mjs
第 3 层（仅调 1–2 层）  : core/compiler.mjs | core/taxonomy.mjs
第 3.5 层（构建装配）   : core/site.mjs（仅调 1–2 层与 compiler.mjs，禁调 taxonomy.mjs 与第 4 层）
第 4 层（主题与命令）   : theme/templates.mjs | theme/style.css | theme/client.js | cli/articles.mjs | cli/server-control.mjs | cli/deploy.mjs | cli/commands.mjs | blog.mjs
```

### 全部生产文件职责与对外黑盒接口

| 层级 | 文件路径（相对于 `site/`） | 核心职责与固定对外接口 |
|---|---|---|
| 第 1 层 | [core/fs-safe.mjs](../core/fs-safe.mjs) | 跨平台路径归一化/大小写折叠/越界检查、逐段路由编解码、Windows 改名重试、临时文件替换写盘、跨进程目录独占写锁（支持同进程重入与 2 秒初始化宽限期）、多文件内存回滚事务 `FileTransaction`、原换行符保真与本地日期 |
| 第 1 层 | [core/logger.mjs](../core/logger.mjs) | 运行日志记录器（只读关闭时零写盘、盘满/目录被删时自动降级到 stderr）、按 ASCII 顺序淘汰最旧 `.log`、异步外部子进程实时输出与按行落盘 `runSubprocessLogged` |
| 第 1 层 | [core/markdown-scan.mjs](../core/markdown-scan.mjs) | 全站唯一的代码块（围栏含 4 反引号、引用/列表内围栏、4 空格缩进块、行内代码）、数学公式区以及支持 `[...]` 说明文字与嵌套图片的链接扫描器 |
| 第 1 层 | [core/search-tokenizer.mjs](../core/search-tokenizer.mjs) | 全站唯一的中英文单字+双字搜索分词器（仅导出 `tokenizeSearchText`，零 Node 依赖，Node 构建端与浏览器端直接共用同一份代码） |
| 第 2 层 | [core/build-graph.mjs](../core/build-graph.mjs) | 按依赖跟踪的持久化增量编译缓存 `BuildGraphCache`（使用临时文件替换写盘、保留外部文件磁盘精确大小写键、损坏或版本变更自动重建） |
| 第 2 层 | [core/model.mjs](../core/model.mjs) | 加载并校验 `site.yml`、`category-tree.yml` 与文章内容包（支持预览专用的纯内存 `allowVirtualCategories`）、三级错误分级、读目录真实项查 Linux 大小写不一致、提供唯一 `articleRoute`/`categoryRoute`/`withBasePath`/`isPublished` |
| 第 2 层 | [core/rewrite.mjs](../core/rewrite.mjs) | 6 个固定接口：无损修改/删除 YAML frontmatter（保留注释、引号与 CRLF/LF、删光不写 `{}`）、解析/扫描双括号引用（修复 `\![[...]]`、`[[#标题]]`、标题含 `#`）以及多步串联路由与相对链接批量重写 `rewriteLinksForMove` |
| 第 3 层 | [core/compiler.mjs](../core/compiler.mjs) | 5 个固定接口（`COMPILER_VERSION`、`BASE_PATH_PLACEHOLDER`、`extractAllTikzBlocks`、`ensureTikzCache`、`createCompiler`）：MPE 公式解析、标题单次渲染与主标题 `$...$`、锚点与跨目录嵌入（基准目录栈、3 层上限、循环拦截、草稿主/辅助文件全拦、`link_open`/图片/HTML `<img>` 统一改写、隔离 `childEnv` 与脚注计数器）以及 TikZ 预渲染流水线 |
| 第 3 层 | [core/taxonomy.mjs](../core/taxonomy.mjs) | 三级分类同步与多步撤销引擎（合并统一主流程、改名按旧路径保住同级顺序、多步网址串联、同步辅助 `.md`、目录冲突预检与失败倒序回滚、无改动零写盘、最多保留 10 步撤销记录且每步核对文件哈希防覆盖手工编辑） |
| 第 3.5 层 | [core/site.mjs](../core/site.mjs) | 3 个固定接口（`BLOG_SERVER_ID`、`buildSite`、`startStaticPreviewServer`）：串联增量编译、占位符替换为 `/` 或 `/Blog/`、复制 `_embedded/` 非文章嵌入附件、强校验 KaTeX/MiniSearch/TikZ 字体运行依赖、生成无前缀 `search-index.json` 与相对路径 `tikz-fonts.css`，并提供全站唯一的本地热更新与静态只读预览服务器（支持 `/Blog/`、`.mjs` 响应头、写锁延后 300ms、优雅关闭与 `Origin` 防跨站关闭） |
| 第 4 层 | [theme/templates.mjs](../theme/templates.mjs) | 唯一导出 `createTheme`：渲染首页、文章页（含主标题公式 HTML 与 `.top-path-bar` 顶部路径栏）、分类页（统一用 `categoryRoute()`）、标签页、404 页，并输出 `style.css`、`client.js` 与 `search-tokenizer.mjs` |
| 第 4 层 | [theme/style.css](../theme/style.css) | 独立浅色 Kerodon + OI Wiki 三栏样式：包含脚注排版、`.block-id` 与平板 `120px` 滚动顶部留白、`960–1199px` 无目录隐藏空白副栏、侧栏超长词 `overflow-wrap: anywhere`、半透明选区、`.is-missing` 虚线下划线与 `.katex-display { font-size: 0.92em }` |
| 第 4 层 | [theme/client.js](../theme/client.js) | ES Module 浏览器脚本：共用 `search-tokenizer.mjs`、AND 优先加权搜索与失败重试、批量读写 `.math-overflow`、滚到底部高亮末节目录、基于 KaTeX `<annotation>` 的选区复制干净 Markdown + LaTeX（6 种边界）与开发 SSE 热刷新 |
| 第 4 层 | [cli/articles.mjs](../cli/articles.mjs) | 5 个文章业务接口：新建、发布、改名、移分组、搜索（本地日期、拦截 `slug`/重名/辅助 `.md`/分组大小写冲突，全程 `FileTransaction` 失败回滚） |
| 第 4 层 | [cli/server-control.mjs](../cli/server-control.mjs) | 端口探测、按 `siteRoot` 隔离多项目目录服务、带 `Origin` 请求头安全关闭本项目服务 |
| 第 4 层 | [cli/deploy.mjs](../cli/deploy.mjs) | 唯一导出 `runDeploy`：异步 Git 子进程记日志、严格只读 `--dry-run`、拦合并冲突/错分支/错远端/范围外暂存、仅暂存 `site/` 与 `.github/workflows/`、未推送提交只读核对后直接续推 |
| 第 4 层 | [cli/commands.mjs](../cli/commands.mjs) | 唯一导出 `runCli`：唯一命令登记表、按读写属性自动配锁与开关日志、每命令独立 `valueOptions` 与 `--` 参数防误判、锁外探测真实运行端口 |
| 第 4 层 | [blog.mjs](../blog.mjs) | 极简命令行启动入口，转调 `cli/commands.mjs` 并统一捕获顶层报错 |

---

## 三、关键持久化数据与缓存格式

1. **增量编译缓存（`.cache/build-graph/index.json` 与 `.cache/build-graph/tasks/<20位哈希>.json`，已 gitignore）**：
   - `index.json` 保存任务索引，`tasks/<20位哈希>.json` 按 `article:<id>` 与 `category:<id>` 存储每个任务的 `deps`（`compiler:version`、磁盘精确大小写的 `file:<absPath>`、折叠键 `route:<foldedPath>`、`tikz:<hash>`）及编译结果（内含 `BASE_PATH_PLACEHOLDER`，不含具体 `basePath`）。
   - 任何版本升级、JSON 损坏或依赖哈希变动都会精准触发对应任务重编；写盘均采用“先写临时文件再替换”的方式（`writeFileAtomic`）防止写入中断导致文件损坏。
2. **预渲染交换图缓存（`.cache/tikz/<20位哈希>.svg`，提交进 Git）**：
   - 哈希由 `[TIKZ_RENDER_VERSION, options, normalizedTex]` 经 SHA-256 截断 20 位生成；写盘采用“先写临时文件再替换”（`writeFileAtomic`）；按全部文章（含草稿）与分类当前引用的哈希自动清理废弃 SVG；`clean` 与只读命令绝不碰此目录。
3. **分类同步多步撤销记录（`.cache/taxonomy-undo-history.json`，已 gitignore）**：
   - 保存最近最多 10 步分类同步快照（每步记录改前/改后文件哈希与目录重命名清单），支持 `undo [步数]`，并在回退前逐项核对磁盘内容哈希，发现手工编辑冲突立即中止。
4. **运行日志（`.cache/logs/<YYYYMMDD-HHMMSS-mmm>-<序号>-<命令>-<PID>.log`，已 gitignore）**：
   - 仅写入、构建、服务与正式发布命令写盘，超过 30 份自动按 ASCII 文件名升序淘汰最旧日志（保护当前活跃日志）。

---

## 四、关键特殊实现说明（修改前必看）

| 序号 | 所在文件与位置 | 特殊写法 | 这样写的具体原因（切勿随手简化） |
|---|---|---|---|
| 1 | [core/compiler.mjs](../core/compiler.mjs) `mpe_math_block` | `alt` 设为 `['reference', 'blockquote', 'list']`（刻意不包含 `'paragraph'`），并用 `bMarks + tShift` 逐行切片 | 作者大量使用“文字：$$\n多行方程\n$$”写法；若列入 `'paragraph'`，闭合行 `$$` 会腰斩开放段落并在 23 篇 PDE 笔记里触发 239 处连锁公式崩坏；改用 `bMarks + tShift` 可自然剥离引用块 `> ` 与列表缩进 |
| 2 | [core/compiler.mjs](../core/compiler.mjs) `blog_headings_and_block_ids` | 标题行内内容只渲染一次并装入专用透传 token `blog_heading_html`（不用 `html_inline`），目录项用 `stripAnchorTags` 剥离内层 `<a>` | 既防止标题含坏公式时正文和目录各报一次错、避免目录项出现嵌套 `<a>`，又防止渲染阶段再次触发 `html_inline` 把嵌入标题里的 `_embedded/` 图片二次改写 |
| 3 | [core/compiler.mjs](../core/compiler.mjs) `renderEmbed` | 显式构造 `childEnv`（绝不 `{ ...env }` 浅拷贝）并使用共享对象 `__embedCounterBox` | `markdown-it-footnote` 等插件会直接修改 `env.footnotes`/`env.references`；浅拷贝会导致多层嵌入脚注跨文档串扰，基本类型计数器会导致不同分支撞出重复的 `emb2` 脚注 ID |
| 4 | [core/compiler.mjs](../core/compiler.mjs) `renderEmbed` & `link_open` | 任何扩展名分流之前先同时查 `lookupTarget` 与 `lookupAssetOwner` 的 `draft` 标记，且拦截文案不回显草稿路径 | 文章主文件表只索引同名主 `.md`，不覆盖草稿目录里的 `appendix.md`/`notes.txt`/`secret.pdf`；前置双查才能彻底封死草稿目录泄漏并登记 `route:` 依赖 |
| 5 | [core/compiler.mjs](../core/compiler.mjs) `mpe_wikilink` | 注册在 `md.inline.ruler.before('link', ...)`（位于 `escape` 之后、`link`/`image` 之前） | 位于 `escape` 之后确保 `\![[...]]` 被转义保留字面；位于 `link` 之前确保 `[[定理1]](见上文)` 不会先被普通链接规则破坏 |
| 6 | [core/site.mjs](../core/site.mjs) `createAssetOwnerLookup` & `startStaticPreviewServer` | 分类附件归属仅认 `cat.introLayout === 'flat'`；监听配置文件时监听 `siteRoot` 目录（非递归）并按文件名过滤 | 嵌套分类目录不会随分类页复制非 `.md` 文件，改走 `_embedded/` 才不会 404；Windows 上先写临时文件再替换覆盖配置会更换文件句柄，监听单文件会失效，监听父目录才能稳定捕获 |
| 7 | [theme/client.js](../theme/client.js) `checkInlineMathOverflow` & `extractCleanCopyText` | 先清类 -> 单趟批量读 `getBoundingClientRect().width` -> 批量写 `.math-overflow`；复制公式时逐行剔除未转义 `%` 注释再以空格拼行 | 对 `display: inline` 的 `.katex` 读 `scrollWidth` 在浏览器中恒为 0，必须读 `getBoundingClientRect().width` 且批量读写避免布局抖动；公式内换行转空格可防止 `\int\na` 黏连成 `\inta`，同时奇偶反斜杠判定保住 `50\%` |
| 8 | [core/fs-safe.mjs](../core/fs-safe.mjs) `acquireWriteLock` | 新建独占目录 `.cache/.write-lock`，同进程按引用计数可重入，过期判定留 2 秒初始化宽限期，清理过期锁先改名再删除 | 防止同进程内层再取锁自锁、防止并发进程刚建目录还没来得及写 `owner.json` 就被误当坏锁删掉，以及防止两个进程同时抢删同一过期锁误删新锁 |

---

## 五、常见修改的唯一位置查找表

| 需要修改的目标 | 唯一修改入口（相对于 `site/`） | 自动联动生效的下游 |
|---|---|---|
| 文章/分类命名校验、路由编解码、三级校验或 frontmatter 字段 | [core/model.mjs](../core/model.mjs)（改编译输出时同步升级 `core/compiler.mjs` 的 `COMPILER_VERSION`） | 全部 CLI 命令、增量缓存、模板链接、搜索索引与 `check` |
| MPE 公式、标题公式、锚点、跨目录嵌入或 TikZ 编译逻辑 | [core/compiler.mjs](../core/compiler.mjs)（改 TikZ 渲染时同步升级 `TIKZ_RENDER_VERSION`） | 本地预览、静态生成、正式构建、`check --math` 与 TikZ 缓存自动重建 |
| 搜索分词策略（中英文切词规则） | [core/search-tokenizer.mjs](../core/search-tokenizer.mjs) | 构建期 `search-index.json` 与浏览器端 `client.js` 同步生效 |
| 网页布局、配色、响应式断点、选区复制或前端交互 | [theme/templates.mjs](../theme/templates.mjs)、[theme/style.css](../theme/style.css)、[theme/client.js](../theme/client.js) | 全站静态页面与无头浏览器视觉验收 |
| 分类树同步规则、目录改名策略或多步 `undo` | [core/taxonomy.mjs](../core/taxonomy.mjs) | `update`/`u`、`undo`、`generate`/`g`、`deploy`/`d` |
| CLI 命令参数、写锁策略或日志开关 | [cli/commands.mjs](../cli/commands.mjs) | 命令行入口、帮助文本与文档一致性自动检查 |

---

## 六、自动化测试与视觉验收体系

在 `site/` 下运行 `npm test` 会依次执行：
1. **自动全库语法检查**：扫描 `blog.mjs`、`core/`、`theme/`、`cli/`、`tests/` 下全部 `.mjs`/`.js` 执行 `node --check`；
2. **四层单向无环依赖检查**：静态校验所有生产模块的静态/动态本地导入（先剥离注释，拦截未登记 `core/` 文件与任意越界或循环依赖）；
3. **CLI 命令与文档一致性 + 文档相对路径存在性检查**：核对 `cli/commands.mjs` 全部公开命令均已写入 `docs/USER-GUIDE.md`、无已移除旧命令残留，且 `README.md`、`docs/USER-GUIDE.md`、`docs/DEVELOPMENT.md` 内全部相对文件链接均真实存在；
4. **8 套隔离沙盒测试套件**（全部在 `site/.cache/test-*` 中运行并在 `finally` 彻底清理）：
   - [tests/fs-safe.test.mjs](../tests/fs-safe.test.mjs)：文件安全写入、跨进程/重入写锁、事务回滚、运行日志与增量缓存图；
   - [tests/model-scan.test.mjs](../tests/model-scan.test.mjs)：代码块/公式/链接扫描、模型加载、跨平台大小写校验与三级错误分级；
   - [tests/rewrite-articles.test.mjs](../tests/rewrite-articles.test.mjs)：无损 YAML、链接重写、文章管理五接口与 CLI 参数/锁/日志守卫；
   - [tests/taxonomy.test.mjs](../tests/taxonomy.test.mjs)：分类同步、保序改名、合并链、目录冲突回滚与多步 `undo [数字]`；
   - [tests/compiler-build.test.mjs](../tests/compiler-build.test.mjs)：MPE 公式、主标题公式、跨目录嵌入与 `link_open`、草稿辅助文件零泄漏、TikZ 加固与 `/` `/Blog/` 缓存共享；
   - [tests/deploy-server.test.mjs](../tests/deploy-server.test.mjs)：只读本地预览与内存虚拟分类、`/Blog/` 静态服务、跨站关闭拦截、多目录隔离、`deploy` 沙盒与 `--skip-taxonomy`；
   - [tests/core.test.mjs](../tests/core.test.mjs)：端到端核心回归与当前全部真实文章模型校验；
   - [tests/cli-e2e.test.mjs](../tests/cli-e2e.test.mjs)：子进程完整 CLI 流程与 `check --math` 真实报错检出。

此外，运行 `npm run test:visual` 执行 [tests/visual-check.mjs](../tests/visual-check.mjs) 无头 Chrome 端到端视觉与交互验收（覆盖 `2048×984`、`1440×760`、`1024×800`、`390×844`、`contentSize=20px`、`/` 与 `/Blog/`、单字搜索与 6 种选区公式复制边界）。
