# Elena Blog

基于独立 Node.js 静态生成器的个人与数学笔记博客，部署于 GitHub Pages。每篇文章以独立文件夹保存同名主 Markdown 与所属图片、PDF 等附件（支持在 `content/articles/` 下使用任意层级的本地分组目录归档整理，文件夹与文件名允许大小写、空格和中文），提供固定三级分类、标签页、中英文单字+双字本地全文搜索、`draft: true` 草稿隔离、电脑端左右双目录、手机端抽屉目录、文章标题与正文 KaTeX 数学公式、选区复制干净 Markdown + LaTeX、TikZ-CD 交换图预渲染，以及本地与线上共享的按依赖增量编译缓存。

## 仓库目录结构与维护边界

- **当前实际使用的网站工程目录**：`D:\Vibe Coding\Blog\Hexo\site`（即本文件所在的 `site/` 目录）。所有日常命令、程序代码、文章、分类、测试和文档都在 `site/` 目录下。外层父目录 `D:\Vibe Coding\Blog\Hexo` 仅保存 Git 版本库 `.git/` 与 GitHub Pages 自动部署工作流 `../.github/workflows/deploy-blog.yml`。
- **维护边界红线**：在维护博客程序、样式或工程文档时，保持作者写好的文章内容（`content/articles/**`）、本机 VS Code 与 Markdown Preview Enhanced（MPE）设置、以及不可变原始需求底稿原封不动；KaTeX 始终保持 `macros: {}`。

## 常用命令

所有命令均在 `site/` 目录下执行（项目首次拉取或 `package-lock.json` 更新后先运行一次 `npm ci`）。尖括号 `<...>` 表示必填占位符，方括号 `[...]` 表示可选项，输入时省略括号本身：

```text
node blog.mjs s                               # 启动严格只读的本地预览（默认 http://127.0.0.1:5173/）
node blog.mjs d [-m "<说明>"] [--dry-run]     # 同步分类、正式构建验证并提交推送到 GitHub Pages
node blog.mjs n [draft] [<分组>/]<文章名>      # 新建文章或草稿（含空格请加引号）
node blog.mjs f <关键词>                       # 按标题、文件名、标签、分类或路径查找文章
node blog.mjs ls [关键词] [--drafts]           # 按分类列出全部文章或草稿（或使用 node blog.mjs drafts）
node blog.mjs publish <文章名>                 # 取消 draft: true 标记并公开文章
node blog.mjs rename <原文章名> <新文章名>     # 重命名文章目录与主文件并同步全站引用
node blog.mjs group <文章名> <本地分组|.>      # 移动文章到本地分组目录（填 . 移回根目录）
node blog.mjs u / undo [步数]                 # 同步分类树改动 / 撤销最近 1 至 10 次分类同步
node blog.mjs g [--production] [--skip-taxonomy]  # 增量生成静态网站到 site/dist/
node blog.mjs preview [--production]          # 只读预览已生成的 site/dist/
node blog.mjs check [--math]                  # 只读检查结构、大小写、资源与数学公式
node blog.mjs close / clean                   # 停止本项目本地预览 / 清理派生构建与增量缓存
node blog.mjs h [命令名]                       # 查看全部命令或单条命令帮助
```

## 文档列表与阅读指南

### 当前生效的项目文档
1. **[通用工程与思维工作规范](docs/ENGINEERING-STANDARDS.md)** — 思考问题、拆解任务、设计方案、编写代码、做检查以及写文档时的基本工作准则。
2. **[代码风格规范](docs/CODE-STYLE-STANDARDS.md)** — 编写与审查 JavaScript/ESM 代码的统一风格约束。
3. **[版本保护与运行日志规范](docs/LOGGING-AND-VERSION-PROTECTION.md)** — 保证任意版本可无损回退、清晰追溯改动与规范落盘运行日志的约束。
4. **[项目开发与架构文档](docs/DEVELOPMENT.md)** — 面向维护者的技术文档：四层单向模块架构、全部文件职责表、缓存与撤销格式、关键特殊实现说明、常见修改唯一入口及自动化测试体系。
5. **[博客使用说明](docs/USER-GUIDE.md)** — 面向作者的日常操作说明书（写作、预览、公式与复制、分类维护、发布与线上故障排查）。
6. **[变更日志](CHANGELOG.md)** — 按版本记录的功能新增、调整、修复与移除清单。

### 历史需求与核验记录归档（只读参考，不随意修改）
- [博客原始要求整理](docs/PROJECT-REQUIREMENTS.md) — 用户原始需求与工作规范的分类整理稿。
- [原始消息底稿（U-001 至 U-155）](docs/PROJECT-REQUIREMENTS-RAW-2026-10-03.md) 与 [补充底稿（U-156 至 U-202）](docs/PROJECT-REQUIREMENTS-RAW-ADDENDUM.md) — 不可变历史原话记录。
- 早期核验与调研档案：[PROJECT-REQUIREMENTS-AUDIT.md](docs/PROJECT-REQUIREMENTS-AUDIT.md)、[PROJECT-REQUIREMENTS-ORDERING-RECORDS.md](docs/PROJECT-REQUIREMENTS-ORDERING-RECORDS.md)、[BLOG-REDESIGN-PROPOSAL.md](docs/BLOG-REDESIGN-PROPOSAL.md)、[MPE-vs-Blog-md-rendering-diff.md](docs/MPE-vs-Blog-md-rendering-diff.md)。
