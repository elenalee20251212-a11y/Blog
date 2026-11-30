# 项目开发与架构文档

本文档面向本博客项目的维护者（人类开发者与后续接手维护的智能体），完整说明项目的目录范围、设计理念、累积产品要求、全部代码文件的具体职责、数据结构、关键特殊实现的原因（使新接手或隔了很久重新维护的人在阅读任何具体代码文件时，都能直接看懂每一处实现为什么这样写）、常见修改的唯一入口以及自动化测试体系。

---

## 零、项目目录范围与文档总览（快速接手入口）

### 1. 仓库物理目录与路径起点
- **Git 仓库顶层目录**（`D:\Vibe Coding\Blog\Hexo`）：存放 Git 版本库 `.git/` 与 GitHub Pages 自动部署配置 `.github/workflows/`。该顶层目录中早年遗留的旧 Hexo 文件（`_config.yml`、`_config.landscape.yml`、`db.json`、`source/`、`themes/`、`public/`、`.deploy_git/`）已停止使用，不参与当前网站的运行与构建。
- **当前实际使用的网站工程目录**（`D:\Vibe Coding\Blog\Hexo\site`，下文简称 `site/`）：当前 VitePress 博客系统的全部程序代码、文章、分类、配置、测试与文档均保存在 `site/` 目录下。**本文档中出现的所有相对路径（如 `content/articles/`、`scripts/content-store.mjs`、`category-tree.yml`、`site.yml`、`.cache/`）均以 `site/` 目录为起点；所有日常与维护命令均在 `site/` 目录下运行。**

### 2. `site/docs/` 目录下的文档分类与用途

| 文档路径（相对于 `site/`） | 当前状态与性质 | 具体用途与何时阅读 |
|---|---|---|
| [docs/ENGINEERING-STANDARDS.md](ENGINEERING-STANDARDS.md) | **当前生效文档** | 通用思考方式、分步工作与检查流程、文档写作要求及软件工程准则；接手任何任务、思考方案、写代码、做检查或改文档时按其中第二节的查找表翻看对应章节 |
| [docs/DEVELOPMENT.md](DEVELOPMENT.md)（本文档） | **当前生效文档** | 本博客的架构设计、全部代码文件职责表、数据格式、特殊代码实现说明、修改位置查找表与测试体系 |
| [docs/USER-GUIDE.md](USER-GUIDE.md) | **当前生效文档** | 面向博客作者的日常操作说明书（启动本地预览、新建与归档文章、数学公式与站内引用、维护三级分类、发布上线） |
| [docs/PROJECT-REQUIREMENTS.md](PROJECT-REQUIREMENTS.md) | **历史只读归档** | 用户原始需求与工作规范的原文分类整理稿；用于查阅历史原话与完整使用情境，日常维护中不随意改动 |
| [docs/PROJECT-REQUIREMENTS-RAW-2026-10-03.md](PROJECT-REQUIREMENTS-RAW-2026-10-03.md) | **不可变原始底稿** | `U-001` 至 `U-155` 用户原始消息逐字记录（具有固定 SHA-256 校验值，严禁修改） |
| [docs/PROJECT-REQUIREMENTS-RAW-ADDENDUM.md](PROJECT-REQUIREMENTS-RAW-ADDENDUM.md) | **不可变原始底稿** | `U-156` 至 `U-202` 用户原始消息逐字补充记录（严禁修改） |
| `docs/PROJECT-REQUIREMENTS-AUDIT.md` / `docs/PROJECT-REQUIREMENTS-ORDERING-RECORDS.md` / `docs/BLOG-REDESIGN-PROPOSAL.md` / `docs/MPE-vs-Blog-md-rendering-diff.md` | **历史核验与调研归档** | 早期的原话核验记录、条目排序追溯、改造方案草稿与 MPE 渲染差异对比档案（仅作历史参考，不随意修改） |

### 3. 维护边界红线与一键检查命令
- **绝不触碰的红线**：在维护博客程序、架构或工程文档时，严禁修改作者写好的文章内容（`content/articles/**`），严禁修改本机 VS Code 或 Markdown Preview Enhanced（简称 MPE）的全局及工作区设置，严禁修改上述不可变原始需求底稿，严禁在 KaTeX 配置中自行添加作者未要求的自定义宏（始终保持 `macros: {}`）。
- **一键验证命令**：
  - 在 `site/` 目录下运行 `node blog.mjs check`：全程只读运行脚本语法检查、MPE 扩展与数学公式渲染测试、站内引用测试、`ContentStore` 缓存测试、分类同步事务沙盒测试、命令行端到端沙盒测试以及全站内容结构校验；
  - 在 `site/` 目录下运行 `node blog.mjs d --dry-run`：按线上正式部署子路径 `/Blog/` 跑通完整的静态网站生产构建与远端仓库核对（不执行实际提交与推送）。

---

## 一、核心设计思路与累积产品要求

### 1. 统领全站的四条核心设定

整个博客的文件存放方式、数据读取流程、网页生成规则与操作命令，都由以下四条基本设定直接决定：

1. **每篇文章是一个包含同名 Markdown 与所属附件的独立文件夹（内容包）**：
   - 每篇文章保存在一个以 `<articleId>` 命名的独立文件夹 `<articleId>/` 中，文件夹内的 `<articleId>.md` 是该文章的主文档，该文用到的图片、PDF 和附件子目录全部放在同一个 `<articleId>/` 文件夹内。
   - 文章文件夹可以直接放在 `content/articles/` 根目录下，也可以放在 `content/articles/` 下面任意层级的本地分组子目录（支持中文和英文目录名）中以便归档整理；无论放在哪一层本地分组目录下，文章生成的网页地址固定为 `/articles/<articleId>/`，只由全站唯一（忽略大小写）的 `<articleId>` 决定。
2. **每一项信息在系统中只有唯一的文件来源**：
   - **文章是否存在及其磁盘分组位置**：只由 `content/articles/` 目录树下的文章文件夹决定（在文件管理器里直接删掉某篇文章的文件夹，下次预览或构建时该文就会自动从网站分类、标签、搜索和路由中移除）。
   - **文章的标题、日期、标签、所属三级分类、同系列排序与是否为草稿**：只由文章主文档开头两行 `---` 之间的 YAML 属性字段（`title`、`date`、`tags`、`articleId`、`category`、`order`、`categoryNote`、`draft`）决定。
   - **三级分类树的结构、网页显示名称与同级先后顺序**：只由 `category-tree.yml` 决定；每一级分类页面上的介绍正文与所属附件保存在 `content/categories/<分类路径>/<节点名>.md` 及其同目录下。
   - **网站标题、首页简介、左上角头像、手机与电脑端字号、新建文章默认归属的待分类路径以及 GitHub 发布地址**：只由 `site.yml` 决定。
3. **全站共用同一份持久化增量内容索引（`ContentStore`）**：
   - 网站的所有功能（动态页面路由、首页、三级分类页、左侧分类树、面包屑导航、文章前后篇、标签页、站内全文搜索、站内 `[[引用]]` 解析、TikZ 交换图预渲染、删除文章前的反向引用检查、`find` 与 `list` 查找命令）全部通过 [scripts/content-store.mjs](../scripts/content-store.mjs) 读取数据。
   - `ContentStore` 将解析结果保存在 `site/.cache/content-store.json` 中，每次启动时比对每个源文件的最后修改时间（`mtimeMs`）与文件大小（`size`）：未发生变化的源文件直接复用缓存，只重新解析新增或改过的文件。
4. **本地 MPE 预览与线上网页采用完全相同的编译和引用机制**：
   - 正文 Markdown 扩展语法、构建期 KaTeX 数学公式渲染、TikZ-CD 交换图预渲染以及 `[[wikilink]]` / `![[embed]]` 站内引用，均研究并沿用本地 VS Code 预览扩展 **Markdown Preview Enhanced（底层渲染库为 Crossnote）** 的真实源码机制。
   - 本地开发预览（`node blog.mjs s`）、本地静态产物预览（`node blog.mjs preview`）与推送到 GitHub Pages 后的线上构建，共用同一套配置和渲染流程。

### 2. 必须持续保持的累积产品要求

后续任何修改或功能迭代，都必须同时保持以下所有既有产品行为正常：

1. **视觉风格与自定义头像**：固定使用浅色主题，页面排版保持克制、清晰、高可读性（整体视觉气质与分类序列参照数学参考网站 Kerodon，左右目录组织参照 OI Wiki）；左上角品牌图像由 `site.yml` 的 `brand.image` 指定（图片放在 `content/public/brand/` 下），支持 `contain`（完整显示）与 `cover`（裁切铺满）。
2. **内生固定三级分类**：全站固定为“一级大类 → 二级主题 → 三级系列 → 文章”三级分类结构。每一级分类本身都是一个真实的网页（可以写分类介绍正文、放同目录图片附件），分类的网页显示名称保持纯文本（不含无意义的 `Part` 或自动编号前缀），在 `category-tree.yml` 中统一编辑。
3. **左右双目录与跨屏幕尺寸适配**：电脑端页面左侧常驻全站分类目录树（支持折叠/展开、长标题自然换行且折叠箭头完整显示、直接访问深层网址或刷新后保持展开定位），右侧常驻当前文章的章节目录（支持渲染章节标题里的数学公式）；手机端左右目录默认收起为顶部可随时展开的抽屉。页面布局在电脑端（`2048×984`）、平板/半屏窗口与手机端（`390×844`）下均保持正常。
4. **文章新建、本地分组与 `draft: true` 草稿状态**：新建文章默认归入 `site.yml` 中 `content.defaultCategory` 指定的待分类三级节点，允许空正文占位；支持用 `content/articles/` 下的多层本地分组文件夹归档文章；文章开头设置 `draft: true` 时在网页端隐藏（不生成公开网页、不进入分类树/标签/搜索与嵌入，默认不触发构建期 TikZ 预渲染），但执行 `node blog.mjs d` 时草稿源文件仍会随整个 Git 仓库一起推送到 GitHub；删掉 `draft: true` 或执行 `node blog.mjs publish <文章文件名>` 后即在网页中公开显示。
5. **数学公式、TikZ-CD 交换图与缺失引用行为**：
   - KaTeX 启用 `mhchem` 扩展，保持 `macros: {}`（作者在本地用编辑器自动补全工具展开标准 TeX，网站直接渲染源文件中的标准公式）。
   - 行内公式保持正文自然行流，只有当单个公式实际宽度超过父容器宽度时才对该公式开启局部横向滚动；独立公式超宽时只在公式自己的容器内横向滚动，不撑破整页。
   - TikZ-CD 交换图在构建期编译为内联 SVG 并缓存到 `.cache/tikz/`，网页端按 SVG 的 `viewBox` 和字号换算 `em` 宽度自适应缩放，使图内文字大小与正文及独立公式自然协调。
   - 指向当前尚不存在的文件或页面的 `[[引用]]`，构建时正常通过并生成可点击链接；线上点击该缺失页面链接时由 GitHub Pages 返回 404 页面。
6. **响应式字号联动**：`site.yml` 中的 `typography.contentSize`（文章正文）与 `typography.homeSize`（首页）分别设置 `390px` 手机屏幕和 `1440px` 电脑屏幕下的字号（取值范围 `13–22` px），中间屏幕宽度通过 CSS `clamp()` 平滑过渡，行高与间距按比例同步缩放。
7. **Hexo 风格命令、热更新与端口处理**：公开命令统一通过 `node blog.mjs <命令>` 调用并提供 Hexo 风格单字母/短简写（`s/g/d/n/f/ls/u/h`），在 PowerShell、Windows 命令提示符、Git Bash 和 VS Code 终端下均可运行；本地预览默认使用 `5173` 端口（被占用时自动顺延至 `5173–5193` 内首个空闲端口），静态预览默认使用 `4173` 端口（顺延范围 `4173–4193`），`node blog.mjs close` 仅关闭本项目启动的服务进程；预览期间保存正文自动热更新，保存分类或元数据改动自动同步刷新。

---

## 二、分层结构与全部代码文件职责一览表

### 1. 模块单向调用关系

代码分为三层，严格按从下到上的方向单向调用，底层文件绝不反向引用上层文件：
1. **底层纯函数与文件系统基础层**：`scripts/markdown-utils.mjs`、`scripts/internal-references.mjs`、`scripts/fs-utils.mjs`
2. **中间持久化索引与数据汇总层**：`scripts/content-store.mjs` → `scripts/site-lib.mjs` / `scripts/render-tikz.mjs`
3. **上层命令操作与 VitePress 网页适配层**：`blog.mjs`、`scripts/blog.mjs`、`scripts/categories.mjs`、`scripts/check-*.mjs`、`scripts/deploy.mjs`、`content/.vitepress/**`

### 2. 全部代码文件职责表（项目内无任何未知用途文件）

#### （1）命令行入口与 `site/scripts/` 目录下的全部脚本

| 文件路径（相对于 `site/`） | 该文件负责的具体工作、核心函数与读写的磁盘文件 |
|---|---|
| [blog.mjs](../blog.mjs) | **命令行总入口**：解析终端传入的命令与参数，将简写（`s`、`g`、`d`、`n`、`f`、`ls`、`u`、`h`）映射到完整命令，输出离线帮助文本，并调用 `scripts/` 下对应的实现脚本 |
| [scripts/markdown-utils.mjs](../scripts/markdown-utils.mjs) | **零本地依赖的无磁盘读写纯函数库**：定义项目各目录绝对路径与标识正则常量（`SITE_ROOT`、`CONTENT_ROOT`、`ARTICLE_ROOT`、`CATEGORY_ROOT`、`CACHE_ROOT`、`TREE_CONFIG_PATH`、`SLUG_ID_RE`）；提供安全目录边界判断 `isPathInsideDirectory()`、跳过围栏/引用块/列表/独立缩进代码块与行内代码的扫描器 `transformMarkdownOutsideCode()` 与 `forEachLineOutsideCodeFence()`、支持尖括号含空格路径的资源重算 `rebaseMarkdownResources()`、全文搜索纯文本提取 `searchableTextFromBody()`、TikZ 代码围栏提取 `extractTikzBlocksFromBody()`、TikZ 缓存哈希计算 `tikzCacheKey()` 以及 VitePress 围栏属性保护规则 `preserveTikzFenceInfo()` |
| [scripts/internal-references.mjs](../scripts/internal-references.mjs) | **MPE 站内引用解析纯函数库**：复用 `markdown-utils.mjs` 的代码区扫描器，按照 Crossnote/MPE 源码规则拆分 `[[目标\|显示文字]]` 与 `![[嵌入目标]]`，识别 `#章节标题` 与 `^段落标识`，计算相对路径（含多级 `..`）与 `/` 工作区根路径对应的目标文件，提取被引用的章节或段落正文，并通过 `rewriteReferencesForMove()` 在文章改名、整包移动本地分组或分类改名/移动/合并时统一重算受影响的引用路径 |
| [scripts/fs-utils.mjs](../scripts/fs-utils.mjs) | **原子写文件与共享写锁基础库**：提供先写同目录临时文件再改名替换的 `writeFileAtomic()`、针对 Windows 句柄占用重试的 `renameWithRetry()`，以及供文章命令与分类同步共用的独占写锁 `.category-history/lock`（`acquireWriteLock()`、`releaseWriteLock()`、`withWriteLock()`） |
| [scripts/content-store.mjs](../scripts/content-store.mjs) | **全站持久化内容索引层（`ContentStore`）**：递归扫描 `content/articles/` 与 `content/categories/`，提供主文件判定函数 `isMainArticleFile()` 与 `isMainCategoryFile()`；按文件的 `mtimeMs + size` 增量更新并读写磁盘缓存 `.cache/content-store.json`；在内存中建立文章、草稿、分类、路由、TikZ 块、站内引用和搜索文本的快速查询索引，提供单文件热更新 `refreshFile()`、反向引用查找 `findBacklinks()` 与关键词检索 `searchArticles()` |
| [scripts/site-lib.mjs](../scripts/site-lib.mjs) | **供构建、部署与页面组件调用的数据汇总与配置校验模块**：读取 `ContentStore`、`site.yml` 与 `category-tree.yml`，组装生成首页、左侧分类树、分类详情页、面包屑、文章前后篇导航和标签页所需的完整目录结构 `buildCatalogData()`；集中提供 `validateSiteDeploy()` 与 `parseDeploymentConfig()`，供本地 `deploy.mjs`、`check-content.mjs` 与 GitHub Actions 自动部署流程读取同一套 `site.yml` 发布配置 |
| [scripts/blog.mjs](../scripts/blog.mjs) | **文章日常管理命令实现**：所有写入型操作均通过共享写锁与内存事务 `Transaction`（先登记回滚再调用 `writeFileAtomic()` 原子写文件，校验失败时干净回滚并显式报告回滚异常）执行；实现新建文章/草稿（`new` / `n`）、查找（`find` / `f`）、列表（`list` / `ls` / `drafts`）、发布草稿（`publish`）、迁移本地分组并双向更新相对引用（`group`）、重命名并更新全站引用（`rename`）、移入 `.trash/` 回收区（`remove`）、查看回收区（`trash`）与恢复（`restore`） |
| [scripts/categories.mjs](../scripts/categories.mjs) | **三级分类同步、事务备份与撤销引擎**：与 `blog.mjs` 共用 `.category-history/lock` 独占写锁；读取 `category-tree.yml` 的 `tree` 与 `changes` 以及文章 `category` 字段，在单个事务 `SyncTransaction` 内按顺序完成验证、`.category-history/` 备份、原子写回文件与分类目录替换；支持 `--quiet-unchanged` 参数供开发服务器按需静默调用；启动时若发现上次同步或撤销中途中断残留的备份目录，停止并提示备份路径，绝不擅自自动覆盖用户当前文件；撤销命令 `undo` 提供基于文件哈希的防覆盖冲突保护 |
| [scripts/render-tikz.mjs](../scripts/render-tikz.mjs) | **TikZ 交换图增量预渲染与废弃缓存清理脚本**：从 `ContentStore` 获取全站已发布文档中的全部 `tikz` 代码块，仅对 `.cache/tikz/<hash>.svg` 尚不存在的新图表调用 `node-tikzjax` 编译生成 SVG；按全站文章（含草稿）与分类页当前引用的图表集合自动清理 `.cache/tikz/` 中不再被引用的废弃 SVG 文件；同时扫描全部已用 SVG 引用的 TeX 字体名称，按需生成 `content/.vitepress/theme/tikz-fonts.generated.css` |
| [scripts/render-site-settings.mjs](../scripts/render-site-settings.mjs) | **响应式字号样式生成脚本**：读取 `site.yml` 中的手机与电脑端字号设置，计算 CSS `clamp()` 线性插值表达式并写入 `content/.vitepress/theme/site-settings.generated.css` |
| [scripts/dev-server.mjs](../scripts/dev-server.mjs) | **本地开发预览服务与统一控制接口脚本（`server` / `s`）**：导出 `registerBlogLifecycleMiddleware()` 在本地回环地址注册 `/__blog_status`、`/__blog_close` 与 `/__blog_refresh` 控制接口（通过 `BLOG_SERVER_ID` 识别本项目服务，不依赖 PID 文件），并提供端口探测、按端口发送刷新通知以及仅关闭本项目服务的 `closeBlogServers()`；在 `5173–5193` 端口范围内寻找首个空闲端口启动 VitePress 开发服务器 |
| [scripts/preview-server.mjs](../scripts/preview-server.mjs) | **静态产物预览脚本（`preview`）**：复用 `dev-server.mjs` 的 `registerBlogLifecycleMiddleware()`，在 `4173–4193` 端口范围内启动已生成静态网站的本地预览服务器，可被 `node blog.mjs close` 统一识别并关闭 |
| [scripts/deploy.mjs](../scripts/deploy.mjs) | **正式构建验证与线上发布脚本（`deploy` / `d`）**：通过 `site-lib.mjs` 的 `parseDeploymentConfig()` 读取 `site.yml` 中的 `deploy` 配置（仓库地址、分支、子路径 `basePath`、完整网址 `siteUrl`），先执行完整同步、全站内容校验与带 `basePath` 的生产构建；验证全部通过后执行 `git add -A`、`git commit` 与 `git push`（传入 `--dry-run` 时仅完成正式构建与状态核对，不提交不推送）。仓库顶层的 `.github/workflows/deploy-blog.yml` 也调用同一个 `parseDeploymentConfig()` 读取线上构建参数 |
| [scripts/clean-generated.mjs](../scripts/clean-generated.mjs) | **派生缓存清理脚本（`clean`）**：清理前先检查 `5173–5193` 开发预览端口和 `4173–4193` 静态预览端口是否运行着本项目服务；确认未运行后删除 VitePress 构建输出目录 `content/.vitepress/dist`、VitePress 缓存目录 `content/.vitepress/cache` 以及内容索引缓存 `.cache/content-store.json`（保留全部源文档与编译耗时的 `.cache/tikz/` SVG 缓存） |
| [scripts/check-syntax.mjs](../scripts/check-syntax.mjs) | **自动发现脚本语法检查工具**：递归查找 `blog.mjs`、`scripts/`、`content/.vitepress/` 以及两个动态路由目录下的全部 `.mjs` 文件并逐一执行 `node --check` |
| [scripts/check-content.mjs](../scripts/check-content.mjs) | **只读全站内容与结构校验脚本**：以只读模式（`persist: false`）加载 `ContentStore`，全面检查 `site.yml`（包括 `brand`、`typography`、`content` 与 `deploy` 区块）、`category-tree.yml`、命名不规范的文章文件夹、重复的 `articleId`、缺失的必填字段、无效的分类归属以及正文中（非代码区）损坏的本地图片/附件链接 |
| [scripts/check-math-rendering.mjs](../scripts/check-math-rendering.mjs) | **只读全站数学公式渲染检查脚本**：以只读模式遍历全部文章中的行内与独立数学公式，通过 `markdown-mpe-math.mjs` 提供的 `onError` 回调直接收集 KaTeX 渲染错误 |
| `scripts/test-*.mjs`（6 个测试脚本） | **自动化测试套件**：`test-math-compat.mjs`、`test-mpe-core.mjs`、`test-internal-references.mjs`、`test-content-store.mjs`、`test-categories-sync.mjs`、`test-cli-e2e.mjs`（各文件覆盖范围见第七节） |

#### （2）`site/content/` 目录下的 VitePress 配置、渲染插件与页面组件

| 文件路径（相对于 `site/`） | 该文件负责的具体工作 |
|---|---|
| [content/.vitepress/config.mjs](../content/.vitepress/config.mjs) | **VitePress 总配置文件**：加载 `buildCatalogData()` 注入主题配置；通过 `srcExclude` 屏蔽原始文章与分类源文件的直接路由；注册 MPE Markdown 插件链、站内引用插件、TikZ 代码围栏渲染器与 `registerBlogLifecycleMiddleware()`；使用中文双字切词 + 英文按词切词构建 MiniSearch 本地全文搜索索引；监听文章、分类与 `category-tree.yml` 改动，按需静默触发 `categories.mjs sync --quiet-unchanged`、仅在存在未缓存新图表时调用 `renderAllTikz()`，并在 `reloadCatalog()` 中同步刷新左侧导航栏 `themeConfig.sidebar` 与 `/@siteData` |
| [content/.vitepress/markdown-mpe-core.mjs](../content/.vitepress/markdown-mpe-core.mjs) | **MPE 基础语法扩展插件**：在 `markdown-it` 中启用 Crossnote 默认开启的扩展插件（脚注 `footnote`、下标 `sub`、上标 `sup`、定义列表 `deflist`、缩写 `abbr`、高亮 `mark`）以及与 MPE 完全一致的章节标题 `slugify` 锚点生成算法 |
| [content/.vitepress/markdown-mpe-math.mjs](../content/.vitepress/markdown-mpe-math.mjs) | **MPE 数学公式解析与构建期 KaTeX 渲染插件**：在 `markdown-it` 内置的下划线标题规则（`lheading`）和转义规则（`escape`）之前注册 `$$...$$` 与 `$...$` 解析规则，在构建期调用 KaTeX 渲染为静态 HTML，并处理 Vue 模板花括号转义与 HTML 块内嵌套标签保护 |
| [content/.vitepress/markdown-internal-references.mjs](../content/.vitepress/markdown-internal-references.mjs) | **站内 `[[引用]]` 与 `![[嵌入]]` 渲染插件**：在 Markdown 渲染阶段通过 `ContentStore` 以 $O(1)$ 复杂度查询目标文章或分类路由，将 `[[...]]` 渲染为带站点 `base` 前缀的网页链接，将 `![[...]]` 展开为图片或被嵌入文档的相应内容片段 |
| [content/articles/[__article_page]/index.paths.mjs](../content/articles/%5B__article_page%5D/index.paths.mjs) | **文章页面动态路由入口**：VitePress 构建时调用该文件，从 `ContentStore.publishedArticles` 读取全部非草稿文章，将正文中的同目录相对资源路径重算为 `/articles/<articleId>/...` 后，统一生成 `/articles/<articleId>/` 页面 |
| [content/categories/[__category_path]/index.paths.mjs](../content/categories/%5B__category_path%5D/index.paths.mjs) | **三级分类页面动态路由入口**：从 `ContentStore` 读取全部一级、二级、三级分类节点及其介绍正文，统一生成 `/categories/<分类路径>/` 页面 |
| `content/.vitepress/theme/` | **前端页面组件与样式**：`Layout.vue`（桌面端左右双目录、移动端抽屉导航、超宽行内公式局部横向滚动检测）、`HomeCategories.vue`（首页分类总览与最近更新）、`CategoryIndex.vue`（各级分类页内容与下属系列/文章列表）、`Breadcrumbs.vue`（顶部层级面包屑）、`ArticleMeta.vue`（文章日期、分类、标签与前后篇导航）、`TagIndex.vue`（标签聚合页）以及 `custom.css`（全站浅色 Kerodon 风格样式与响应式断点规则） |

---

## 三、持久化内容索引层（`ContentStore`）的运行机制与数据格式

### 1. 识别“文章内容包”与“本地分组目录”的唯一规则
`ContentStore` 在递归扫描 `content/articles/` 目录树（跳过名称带 `[` 的动态路由模板目录 `[__article_page]`）时，对每个子目录 `D` 按一条简单规则判断：
- **如果目录 `D` 里面直接存在与该目录同名的 `<目录D名称>.md` 文件**：则判定 `D` 是一个**文章内容包**（文章标识 `id` 为该目录名，本地分组路径 `group` 为 `D` 的父目录相对于 `content/articles/` 的路径；直接放在 `content/articles/` 下时 `group` 为空字符串 `""`）。一旦判定为文章内容包，立即停止向 `D` 内部的子目录继续扫描，从而把文章自己携带的附件子目录完整保护在包内。
- **如果目录 `D` 里面没有同名的 `.md` 文件**：则判定 `D` 是一个用于整理磁盘文件的**本地分组目录**（支持多层中英文目录嵌套），继续向下扫描它的子目录；如果发现该分组目录里直接散落着其他名字的 `.md` 文件，则将其记录到 `malformedArticleDirs` 列表中，由 `check-content.mjs` 报错提示。
- 全站所有文章的 `id` 在整棵 `content/articles/` 目录树下忽略大小写必须唯一；若出现重名，记录到 `duplicateArticleIds` 列表中报错拦截。

### 2. `.cache/content-store.json` 缓存文件的字段结构与自愈机制
缓存文件保存在 `site/.cache/content-store.json`（已列入 `.gitignore`），结构如下：

```json
{
  "schemaVersion": 2,
  "parserVersion": "2026-11-25-v2",
  "files": {
    "content/articles/<可选本地分组>/<articleId>/<articleId>.md": {
      "mtimeMs": 1785575233553.6,
      "size": 4096,
      "hash": "<文件内容 SHA-256 前 20 位>",
      "kind": "article",
      "frontmatter": {
        "title": "文章标题",
        "date": "2026-10-01",
        "tags": ["标签"],
        "articleId": "<articleId>",
        "category": "<一级>/<二级>/<三级>",
        "order": 1,
        "draft": false
      },
      "searchText": "<去除代码块与标签后的可搜索纯文本>",
      "tikzBlocks": [
        { "tex": "\\begin{tikzcd}...\\end{tikzcd}", "info": "tikz {embedFontCss=true}", "hash": "<20 位缓存哈希>" }
      ],
      "internalRefs": [],
      "localLinks": [],
      "articleRouteIds": [],
      "id": "<articleId>",
      "group": "<可选本地分组，根目录为空字符串>",
      "draft": false,
      "date": "2026-10-01"
    }
  }
}
```

（说明：分类文件条目在 `"files"` 下以 `content/categories/<路径>/<节点名>.md` 为键，`"kind"` 为 `"category"`，将文章专属的 `group`、`draft`、`date` 替换为 `ids`、`categoryPath`、`parentPath`、`depth`、`summary`。）

- **双版本号控制**：`schemaVersion`（对应代码中 `STORE_SCHEMA_VERSION`）代表 JSON 存储结构版本；`parserVersion`（对应 `STORE_PARSER_VERSION`）代表 Markdown 字段、TikZ 块、站内引用和搜索文本的提取算法版本。只要任意一个版本号发生改变、或者缓存 JSON 文件损坏无法解析，程序会自动清空旧缓存并从源文件全量重新生成。
- **增量命中与原子写入**：每次刷新时只对每个 `.md` 文件调用 `statSync` 读取 `mtimeMs` 和 `size`，与缓存一致时直接跳过文件读取和语法解析。需要更新缓存文件时，先写入同目录下的 `.tmp` 临时文件，再通过带 Windows 文件锁重试的 `renameSync` 原子替换原缓存文件。

---

## 四、三级分类同步事务、崩溃恢复与防覆盖撤销（`categories.mjs`）

当运行 `node blog.mjs u`（或在启动预览 `s`、生成 `g`、部署 `d` 时自动触发同步）时，[scripts/categories.mjs](../scripts/categories.mjs) 在单个事务对象 `SyncTransaction` 内按以下五步完成分类树与文章归属的同步：

1. **按顺序模拟分类结构变更并追踪多步合并链**：按照 `category-tree.yml` 中 `changes` 列表的顺序依次模拟 `rename`（改名）、`move`（移动上级）、`merge`（合并第三级系列）和 `remove`（删除空分类）。其中的 `buildIdentityMap()` 会一路追踪多步连续合并链（例如 `A` 合并到 `B`、`B` 又合并到 `C`，最终全部指向 `C`）并检查是否存在循环合并；如果某个合并的目标分类随后又被 `remove` 删除，则把所有并入它的来源分类一并标为已删除，交由 `validateFinalState()` 统一检查是否还有文章或 `site.yml` 的默认分类指向被删节点。
2. **完整保留分类文件夹内的图片与附件子目录**：在按新分类树重建 `content/categories/` 下的目录结构时，`copyCategoryResources()` 会把原分类节点目录下除同名主 `.md` 和下级分类文件夹之外的所有附件文件及嵌套附件子文件夹完整复制过去。
3. **两阶段变更合并为同一次事务，便于一次 `undo` 完整撤销**：如果同一次同步既修改了 `category-tree.yml` 的分类结构，又发现作者手工修改了某些文章里的 `category` 字段，两个阶段的修改共用同一个 `.category-history/pending-<时间戳>` 事务备份目录，并在完成后提交为唯一一份 `.category-history/latest/` 记录。这样运行一次 `node blog.mjs undo` 就能把分类树和相关文章同时退回到同步前的状态。
4. **原子写入、安全替换目录与中断残留保护**：
   - 所有改写文章、分类页、`site.yml`、`category-tree.yml` 的操作均通过 [scripts/fs-utils.mjs](../scripts/fs-utils.mjs) 的 `writeFileAtomic()` 先写同目录临时文件再改名替换，避免写入中途报错把原文件写残；替换 `content/categories/` 时，`replaceCategoryDirectory()` 先把旧目录移到 `.cache/categories-displaced-<时间戳>` 暂存，确认新目录就位后再删除暂存目录。
   - 每次获取共享写锁 `.category-history/lock` 之后，程序第一时间运行 `checkInterruptedTransactions()`：仅当 `content/categories/` 目录自身缺失且 `.cache/categories-displaced-*` 存在时把缺失目录归位；如果发现 `.category-history/` 中存在上次中途中断遗留的带 `committing` 标记备份目录（`pending-*` 或 `undo-rollback-*`），程序**不会擅自自动覆盖用户当前文件**，而是直接停下并告知备份目录路径，供作者结合当前文件与 Git 核对后手动删除该备份目录再继续。
5. **撤销前的哈希校验（防止覆盖同步后的手工编辑）**：`manifest.json` 中记录了同步刚完成时所有相关文件的 SHA-256 哈希（`postState`）以及每篇文章相对于 `content/articles/` 的实际路径（`articlePaths`，支持任意层级的本地分组）。执行 `node blog.mjs undo` 时，程序先逐个核对当前磁盘文件的哈希是否仍与 `postState` 一致；只要发现同步之后用户又手工改过其中某个文件，就立即中止撤销并列出冲突文件，绝不覆盖用户的手工修改。

---

## 五、关键特殊实现说明（为什么代码中会这样写）

下面列出代码库中所有因外部框架内部机制、解析器规则先后顺序、Windows 文件系统限制或恢复语义而写出的**特殊实现**。阅读或修改对应文件前请先看这一节，不要把它们误当成多余代码而随手删改简化：

| 序号 | 所在文件与函数名 | 代码中的特殊写法 | 这样写的具体原因（修改前必看，不可随手删改简化） |
|---|---|---|---|
| 1 | [scripts/render-tikz.mjs](../scripts/render-tikz.mjs) 与 [scripts/markdown-utils.mjs](../scripts/markdown-utils.mjs) 中的 `extractTikzBlocksFromBody()` | 预渲染脚本没有调用 VitePress 自带的 `createMarkdownRenderer` 来解析 Markdown，而是用独立编写的 CommonMark 围栏扫描函数提取 `tikz` 代码块 | VitePress 内部的 `createMarkdownRenderer(srcDir, options)` 会把 `JSON.stringify(options)` 当作全局缓存键来复用渲染器实例，而在 `JSON.stringify` 时，`options.config(md)` 这个函数属性会被直接丢弃。如果在预渲染脚本里先调用了 `createMarkdownRenderer`，同一进程随后的 VitePress 正式构建就会直接命中这个缓存键，导致 `config.mjs` 里配置的数学公式和站内引用插件被全部跳过。 |
| 2 | [content/.vitepress/config.mjs](../content/.vitepress/config.mjs) 与 [scripts/markdown-utils.mjs](../scripts/markdown-utils.mjs) 中的 `preserveTikzFenceInfo()` | 在 `markdown-it` 的 `curly_attributes` 规则之前专门插入一条核心规则，把代码块首行信息 `token.info` 备份到 `token.meta.tikzRawInfo` | VitePress 默认启用了 `markdown-it-attrs` 插件（规则名为 `curly_attributes`），它会在解析阶段把代码块首行形如 ```` ```tikz {tikzLibraries="arrows"} ```` 里的 `{...}` 属性从 `token.info` 中剥离掉。如果不赶在它剥离前把原始首行保存下来，网页渲染阶段算出的 `tikzCacheKey` 就会丢失大括号里的宏包和库属性，导致算出的哈希值与预渲染阶段不一致，从而找不到已编译好的 SVG 图表。 |
| 3 | [content/.vitepress/config.mjs](../content/.vitepress/config.mjs) 中的 `srcExclude` 配置项 | 排除源文件的通配符写成了 `articles/!(\\[__article_page\\])/**/*.md` 和 `categories/!(\\[__category_path\\])/**/*.md` | `content/articles/` 下的所有文章必须统一通过动态路由模板目录 `[__article_page]` 生成固定网址 `/articles/<articleId>/`。VitePress 底层使用的文件匹配库 `tinyglobby` 在处理带左方括号的字符类否定（如 `articles/[![]*/**/*.md`）时存在匹配缺陷，无法排除子目录里的 `.md` 文件。改用扩展通配符 `!(...)` 并对左右方括号做转义后，才能在包含任意层级中英文分组目录时准确屏蔽原始 `.md` 文件、仅放行动态路由模板目录。 |
| 4 | [content/.vitepress/markdown-mpe-math.mjs](../content/.vitepress/markdown-mpe-math.mjs) 中的 `escapeVueMustacheInMathHtml()` 与 `protectRenderedMathBlocks()` | KaTeX 渲染出 HTML 后，专门把 `<annotation>` 标签里的 `{` 和 `}` 替换成 `&#123;` 和 `&#125;`；并对 HTML 块内的 `.katex-display` 按 `<span>` 标签嵌套层数做配对保护 | 第一，VitePress 会把 Markdown 渲染出的 HTML 当作 Vue 组件模板继续编译，而 KaTeX 输出的 `<annotation>` 原始公式文本里常含有连续花括号 `{{` 或 `}}`，不转义会被 Vue 当成插值语法报错。第二，当作者在 HTML 表格或 HTML 块里写独立公式时，`markdown-it` 的 HTML 块扫描如果只找第一个闭合的 `</span>`，会在 KaTeX 内部第一层子 `<span>` 结束时就提前截断整块公式，因此必须通过计数嵌套 `<span>` 的开闭层数来完整保护整棵 `.katex-display` 节点。 |
| 5 | [scripts/categories.mjs](../scripts/categories.mjs) `SyncTransaction` 中的 `pre-sync-articles/` 与 `articles/` 两个备份子目录 | 在同一个分类同步事务备份目录里，同时保存了 `pre-sync-articles/` 和 `articles/` 两套文章备份 | 这两套备份分别服务于“同步中途出错回滚”和“同步成功后的 `undo` 撤销”两种不同场景：作者可能先在某篇文章里手工修改了 `category` 字段，然后运行 `sync`。如果这次 `sync` 因为别处的配置错误在中途失败，程序必须用 `pre-sync-articles/` 把磁盘恢复到同步刚启动时的样子（保住作者刚才手工改好的 `category` 字段）；而如果这次 `sync` 顺利成功了，之后作者想运行 `undo` 撤销这次分类变更，程序就应该用 `articles/` 把文章退回到本次改动之前的旧分类归属。 |
| 6 | [scripts/content-store.mjs](../scripts/content-store.mjs) 中的 `STORE_SCHEMA_VERSION` 与 `STORE_PARSER_VERSION` | 持久化缓存文件头部同时维护两个独立的版本常量 | `STORE_SCHEMA_VERSION` 用于标识缓存 JSON 文件的顶层字段结构版本；`STORE_PARSER_VERSION` 用于标识 frontmatter、TikZ 围栏、站内引用或搜索纯文本的提取逻辑版本。拆成两个常量后，每当维护者修改了正文提取或解析逻辑时，只需更新 `STORE_PARSER_VERSION` 字符串即可让下次运行自动重建缓存，同时保持 JSON 顶层结构版本号稳定。 |
| 7 | [scripts/test-categories-sync.mjs](../scripts/test-categories-sync.mjs) 与 [scripts/test-cli-e2e.mjs](../scripts/test-cli-e2e.mjs) 中的测试沙盒目录与 Windows 重试 | 隔离测试的临时沙盒目录统一建在 `site/.cache/test-*` 下，且文件改名与目录移动带有短暂退避重试 | 在 Windows 系统下，如果把测试沙盒建在系统临时目录（如 `AppData\Local\Temp`）并尝试创建指向 `node_modules` 的目录软链接，往往会因为系统权限限制报 `EPERM` 错误。把临时沙盒建在 `site/.cache/test-*` 下，测试进程里的脚本就能直接顺着父目录自动找到 `site/node_modules`，且测试结束时在 `finally` 块中彻底删掉该沙盒目录，对真实工作区零污染。同时 Windows 释放文件句柄有毫秒级延迟，对 `EBUSY`/`EPERM` 做短暂重试可保证原子替换稳定可靠。 |
| 8 | [scripts/check-math-rendering.mjs](../scripts/check-math-rendering.mjs) 对历史文章 `morrow-FF-curve-5` 的扫描结果 | 直接单独运行 `node scripts/check-math-rendering.mjs` 时，会在 `content/articles/morrow-FF-curve-5/morrow-FF-curve-5.md` 报告 1 处 `\lhook\joinrel\longrightarrow` 未定义控制序列 | 这篇既有文章中使用了传统 LaTeX 拼接钩箭头的两个宏 `\lhook` 与 `\joinrel`，而 KaTeX 默认未内置这两个宏。由于本项目严格遵守“不修改作者既有文章内容”和“不在 KaTeX 中注入自定义宏（作者本地使用编辑器片段工具直接展开）”两条红线，该处作为已知的历史原文原状保留，不视为新增程序故障。 |
| 9 | [scripts/categories.mjs](../scripts/categories.mjs) 中的 `rewriteCategoryPage()` 与 `updateArticleText()` | 改写正文时严格先执行 `rewriteReferencesForMove()`，再执行 `replaceCategoryLinks()` | 当文章或分类页同时包含路由链接 `/categories/a/b/c/` 与指向分类文件的引用 `[[.../categories/a/b/c/c.md]]` 时，若先执行路由字符串替换，会把 `[[...]]` 里的目录段改成 `c-new/` 而留下旧文件名 `c.md`，导致随后的 `rewriteReferencesForMove()` 无法匹配原目标路径 `.../c/c.md`。固定先重算 `[[...]]` 再替换纯路由可保证两者都精确更新。 |
| 10 | [scripts/markdown-utils.mjs](../scripts/markdown-utils.mjs) 中的 `categorySummary()` 与 `searchableTextFromBody()` | 两个函数通过可选参数 `stripRefs` 接收站内引用纯文本转换函数，而不在文件顶部 `import` `internal-references.mjs` | `internal-references.mjs` 依赖 `markdown-utils.mjs` 提供的唯一 CommonMark 代码区扫描器（`transformMarkdownOutsideCode` 与 `forEachLineOutsideCodeFence`）。保持 `markdown-utils.mjs` 零本地模块依赖、由 `content-store.mjs` 传入 `internalReferencesToText`，可维持模块间严格的单向无环调用关系。 |
| 11 | [content/articles/[__article_page]/index.paths.mjs](../content/articles/%5B__article_page%5D/index.paths.mjs) 与 [content/categories/[__category_path]/index.paths.mjs](../content/categories/%5B__category_path%5D/index.paths.mjs) | 两个动态路由入口直接用 `fs.readFileSync(file, 'utf8')` 读取源文件，而不是使用 `ContentStore` 中剥离过 frontmatter 的 `content` | VitePress 动态路由的 `content` 返回值需要保留文件顶部的 YAML frontmatter，以便 VitePress 正确解析页面标题与元数据。 |
| 12 | [content/.vitepress/theme/Layout.vue](../content/.vitepress/theme/Layout.vue) 中的 `refreshRenderedContent()` | 在调用 `syncOutlineMath()` 更新右侧章节目录中的公式之前先调用 `mutationObserver.disconnect()`，并在 `finally` 中重新监听 | `syncOutlineMath()` 会用 `link.replaceChildren(...)` 改写 `.VPContent` 内部的 DOM；如果不先暂停监听，该改写会立即再次触发 `MutationObserver`，导致每渲染一次都白白多排一次下一帧刷新。 |

---

## 六、常见修改的唯一位置查找表

当需要调整或扩展系统功能时，按下面表格直接定位唯一需要修改的文件：

| 需要修改的目标 | 唯一修改入口文件（相对于 `site/`） | 修改后自动跟着生效的下游功能 |
|---|---|---|
| 新增或调整文章开头（frontmatter）的属性字段 | [scripts/content-store.mjs](../scripts/content-store.mjs)（同时更新其中的 `STORE_PARSER_VERSION`）+ [scripts/site-lib.mjs](../scripts/site-lib.mjs) + [scripts/check-content.mjs](../scripts/check-content.mjs) | 缓存自动失效重建、页面目录数据、主题组件、全文搜索索引与全站内容校验 |
| 调整哪些文章允许公开显示（如草稿或准入过滤规则） | [scripts/content-store.mjs](../scripts/content-store.mjs) 中的 `publishedArticles` 与 `resolvePublishedTarget()` | 文章动态路由、首页、三级分类页、左侧分类树、标签页、全文搜索、TikZ 预渲染 |
| 调整站内 `[[引用]]` 或 `![[嵌入]]` 的语法与路径算法 | [scripts/internal-references.mjs](../scripts/internal-references.mjs) | `ContentStore` 引用索引、网页渲染插件、文章 `rename` 改名、文章 `group` 移分组、删除前反链检查 |
| 调整 TikZ 围栏识别规则或 TeX 宏包/库属性解析 | [scripts/markdown-utils.mjs](../scripts/markdown-utils.mjs) 与 [scripts/render-tikz.mjs](../scripts/render-tikz.mjs) | `ContentStore` TikZ 提取、构建期 SVG 预渲染、网页渲染期缓存查找与本地字体 CSS 生成 |
| 更换网页视觉风格、配色、字体排布或双目录界面交互 | `content/.vitepress/theme/` 目录下的 Vue 组件与 `custom.css` | 全部文章与分类文件、持久化缓存、动态路由、搜索索引及 `node blog.mjs` 命令均保持不变 |
| 调整三级分类树的同步规则、事务备份或撤销逻辑 | [scripts/categories.mjs](../scripts/categories.mjs) | `update`/`u`/`sync`、`undo`、`server`/`s`、`generate`/`g`、`deploy`/`d` |

---

## 七、自动化测试与一键验证体系

在 `site/` 目录下执行 `node blog.mjs check`，会按顺序运行以下全部只读检查与沙盒隔离测试（所有会写文件的测试均在 `site/.cache/test-*` 临时沙盒中运行，并在 `finally` 中彻底清除）：

| 检查或测试脚本（相对于 `site/`） | 具体检验的内容与用例数量 |
|---|---|
| [scripts/check-syntax.mjs](../scripts/check-syntax.mjs) | 自动发现并对 `blog.mjs`、`scripts/`、`content/.vitepress/` 及动态路由目录下的全部 `.mjs` 文件（当前 31 个模块）执行 Node.js 语法检查 |
| [scripts/test-math-compat.mjs](../scripts/test-math-compat.mjs) | 检验 MPE 行内公式、多行独立公式、引用块（`>`）内公式、转义美元符、代码块隔离与 Vue 花括号实体转义（11 组用例） |
| [scripts/check-math-rendering.mjs](../scripts/check-math-rendering.mjs) | 只读扫描全站文章中的全部数学公式在 KaTeX 下的渲染情况（通过 `onError` 回调直接收集报错） |
| [scripts/test-mpe-core.mjs](../scripts/test-mpe-core.mjs) | 检验 Crossnote 扩展插件（脚注、上下标、定义列表、高亮等）、HTML 表格内公式保护以及中文章节标题锚点 `slugify`（4 组用例） |
| [scripts/test-internal-references.mjs](../scripts/test-internal-references.mjs) | 检验 MPE `[[引用]]` 语法拆分、相对路径（含多级 `..`）与 `/` 根路径求解、`^段落标识`、`#章节标题`、`![[嵌入]]`、改名重算，以及引用块波浪线围栏/缩进代码块隔离、4 反引号外层围栏、代码块内 `#`/`^` 隔离与嵌入越界拦截 |
| [scripts/test-content-store.mjs](../scripts/test-content-store.mjs) | 检验 `.cache/content-store.json` 增量命中、版本号变更自动重建、损坏自愈、只读模式零写盘、四类 TikZ 围栏形态与 VitePress 渲染期哈希一致性、独立 4 空格缩进代码块隔离、含空格尖括号资源路径重算、同前缀目录名越界防护、HTML 块内多层嵌套 `<span>` 与转义 `\$` 的 KaTeX 保护（25+ 项断言） |
| [scripts/test-categories-sync.mjs](../scripts/test-categories-sync.mjs) | 在隔离沙盒中检验多步连续分类合并链（`A -> B -> C`）、合并后删除接收方、分类目录内嵌套附件子文件夹保留、双阶段单事务 `sync` 与一次 `undo` 完整还原、同步后手工修改冲突保护、未知分类路径自动补建、含 `$&` 分类标题与代码区隔离、分类 `[[引用]]` 同步、仅改大小写，以及遇到中断遗留 `pending-*`/`undo-rollback-*` 时停下不自动覆盖用户文件与缺失分类目录归位（10 组沙盒测试） |
| [scripts/test-cli-e2e.mjs](../scripts/test-cli-e2e.mjs) | 在隔离沙盒中通过真实子进程调用检验全部公开命令与简写、非法参数与 Windows 保留名拦截、中英文多层本地分组、`draft: true` 在真实 VitePress `resolveConfig` 下的页面排除与嵌入拦截、含 `$&` 标题/UTF-8 BOM/YAML 特殊标签、`restore` 路径穿越拦截与失败回滚保留 `.trash-meta.json`、同包辅助文档 `appendix.md` 随 `group`+`rename` 双向重算与代码区保护、`refreshFile` 忽略同包辅助 `.md`、章节嵌入在 bash `#` 注释处不截断、`deploy` 配置校验、失效锁清理与 `writeFileAtomic` 原子写入（12 组端到端测试） |
| [scripts/check-content.mjs](../scripts/check-content.mjs) | 只读检验当前真实站点的全部文章元数据、三级分类树、本地图片与附件链接、字号范围、品牌配置与 `deploy` 发布配置 |
