# Elena Blog

基于 VitePress 的个人与数学笔记静态博客，部署于 GitHub Pages。每篇文章以独立文件夹保存同名主 Markdown 与所属图片、PDF 等附件（支持在 `content/articles/` 下使用任意层级的本地分组目录归档整理），提供固定三级分类、标签页、本地全文搜索、`draft: true` 草稿状态、电脑端左右双目录、手机端抽屉目录、构建期 KaTeX 数学公式与 TikZ-CD 交换图预渲染，以及持久化增量内容索引缓存。

## 仓库目录结构与维护边界

- **当前实际使用的网站工程目录**：`D:\Vibe Coding\Blog\Hexo\site`（即本文件所在的 `site/` 目录）。所有日常操作命令、程序代码、文章、分类、测试和文档都在 `site/` 目录下。外层父目录 `D:\Vibe Coding\Blog\Hexo` 除了 Git 版本库 `.git/` 和线上部署工作流 `.github/workflows/` 之外，顶层留存的旧 Hexo 文件（`_config.yml`、`source/`、`themes/`、`db.json` 等）已停止使用。
- **维护边界红线**：在维护博客程序、样式或工程文档时，保持作者写好的文章内容（`content/articles/**`）、本机 VS Code 与 Markdown Preview Enhanced（MPE）设置、以及 `docs/PROJECT-REQUIREMENTS-RAW-*.md` 原始需求底稿原封不动。

## 常用命令

所有命令均在 `site/` 目录下执行（项目刚下载或复制到当前电脑、或者依赖锁定文件 `package-lock.json` 更新后，先在 `site/` 目录下执行一次 `npm ci`）。命令中用尖括号 `<...>` 括起的是按实际名称替换的必填占位符，用方括号 `[...]` 括起的是可选项，输入命令时都省略括号本身：

```text
node blog.mjs s                           # 同步分类与文章并启动本地预览（默认 http://127.0.0.1:5173/）
node blog.mjs d                           # 按正式配置构建验证，通过后提交并推送至 GitHub Pages
node blog.mjs n [<本地分组>/]<文章文件名>   # 新建文章（在 n 后面加 draft 可建立带 draft: true 的草稿）
node blog.mjs f <关键词>                   # 按中文标题、英文文件名、分类、标签或路径查找文章及磁盘位置
node blog.mjs group <文章文件名> <分组|.>   # 移动文章所在的本地分组目录（填 . 移回根目录）并自动更新相对引用
node blog.mjs u / undo                    # 同步分类树与文章归属改动 / 撤销最近一次成功的分类同步
node blog.mjs check / close               # 只读运行全部检查与测试 / 停止本项目启动的本地预览服务
node blog.mjs h                           # 查看全部命令、简写与详细用法
```

## 文档列表与阅读指南

### 当前生效的项目文档
1. **[通用工程与思维工作规范](docs/ENGINEERING-STANDARDS.md)** — 思考问题、拆解任务、设计方案、编写代码、做检查以及写文档时的基本工作准则。接手任何任务或进入任何一个具体步骤时，先按该文档第一节确定当前任务，并按第二节的查找表翻看对应章节的要求。
2. **[项目开发与架构文档](docs/DEVELOPMENT.md)** — 面向开发与维护者的完整技术文档，包含项目目录范围、四条核心设定、累积产品要求、全部代码文件职责一览表、缓存与事务数据格式、**关键特殊实现说明（解释为什么代码中会这样写，消除读代码时的意外和困惑）**、常见修改的唯一位置查找表以及自动化测试体系。
3. **[博客使用说明](docs/USER-GUIDE.md)** — 面向博客作者的日常使用说明书（启动本地预览、新建与归档文章、数学公式与站内引用写法、维护三级分类、生成与发布网站）。

### 历史需求与核验记录归档（只读参考，不随意修改）
- [博客原始要求整理](docs/PROJECT-REQUIREMENTS.md) — 用户原始需求与工作规范的原文分类整理稿。
- [原始消息底稿（U-001 至 U-155）](docs/PROJECT-REQUIREMENTS-RAW-2026-10-03.md) 与 [补充底稿（U-156 至 U-202）](docs/PROJECT-REQUIREMENTS-RAW-ADDENDUM.md) — 不可变历史原话记录。
- 早期核验与调研档案：[PROJECT-REQUIREMENTS-AUDIT.md](docs/PROJECT-REQUIREMENTS-AUDIT.md)、[PROJECT-REQUIREMENTS-ORDERING-RECORDS.md](docs/PROJECT-REQUIREMENTS-ORDERING-RECORDS.md)、[BLOG-REDESIGN-PROPOSAL.md](docs/BLOG-REDESIGN-PROPOSAL.md)、[MPE-vs-Blog-md-rendering-diff.md](docs/MPE-vs-Blog-md-rendering-diff.md)。
