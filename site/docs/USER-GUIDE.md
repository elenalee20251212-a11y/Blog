# 博客使用说明

本说明适用于位于 `D:\Vibe Coding\Blog\Hexo\site` 的博客项目。下文约定如下：
- **命令行窗口**：指 PowerShell、Windows 命令提示符、Git Bash 或 VS Code 集成终端。
- **路径基准**：文中所有相对路径（如 `content/articles/`、`category-tree.yml`、`site.yml`、`dist/`、`.cache/logs/`）均以 `site` 目录（`D:\Vibe Coding\Blog\Hexo\site`）为起点。
- **命令记号**：尖括号 `<...>` 表示按实际名称替换的必填占位符，输入命令时省略尖括号本身；方括号 `[...]` 表示按需填写的可选部分，输入时同样省略方括号本身。文件名或参数包含空格时请用双引号 `"..."` 包裹。

---

## 一、全部命令速查

全部博客命令均在 `site` 目录下执行：

| 目的 | 完整命令 | 等价简写 | 执行结果 |
|---|---|---|---|
| 启动本地预览 | `node blog.mjs server` | `node blog.mjs s` | 启动严格只读的本地热更新预览（绝不改写源文件或 `category-tree.yml`） |
| 发布线上博客 | `node blog.mjs deploy [-m "<说明>"] [--dry-run]` | `node blog.mjs d` | 检查仓库与冲突、同步分类、正式构建验证并提交推送触发 GitHub Actions |
| 新建文章或草稿 | `node blog.mjs new [draft] [<分组>/]<文章名>` | `node blog.mjs n` | 建立文章文件夹与同名主 Markdown 文件，默认归入待分类系列 |
| 查找文章位置 | `node blog.mjs find <关键词>` | `node blog.mjs f` | 按标题、文件名、标签、分类名或路径列出匹配文章及磁盘路径（搜索以 `-` 开头的词请写成 `find -- -h`） |
| 列出全部文章 | `node blog.mjs list [关键词] [--drafts]` | `node blog.mjs ls` | 按三级分类列出全部文章；加 `--drafts` 仅列草稿 |
| 列出全部草稿 | `node blog.mjs drafts` | — | 列出全部处于草稿状态的文章及其磁盘路径 |
| 公开草稿文章 | `node blog.mjs publish <文章名>` | — | 删除文章开头的 `draft: true` 标记，使其在公开网页中显示 |
| 同步分类改动 | `node blog.mjs update` | `node blog.mjs u` | 统一同步 `category-tree.yml` 中的分类改动与文章归属变化，并汇报明细 |
| 撤销分类同步 | `node blog.mjs undo [步数]` | — | 撤销最近 1 次（或指定 1–10 次）分类同步，发现手工冲突时停止保护原稿 |
| 重命名文章 | `node blog.mjs rename <原文章名> <新文章名>` | — | 在原分组目录内同步重命名文章文件夹、主 `.md` 及全站相对与站内引用 |
| 移动本地分组 | `node blog.mjs group <文章名> <本地分组\|.>` | — | 将文章整包移入指定本地分组（`.` 表示根目录），网址不变并同步更新引用 |
| 生成静态网站 | `node blog.mjs generate [--production] [--skip-taxonomy]` | `node blog.mjs g` | 按依赖增量编译输出纯静态网站到 `dist/`（加 `--production` 使用正式路径前缀） |
| 静态预览产物 | `node blog.mjs preview [--production]` | — | 严格只读预览已生成的 `dist/`（加 `--production` 按 `/Blog/` 等正式前缀提供服务） |
| 停止本地服务 | `node blog.mjs close` | — | 仅关闭属于当前项目目录的本地预览或静态预览服务，不误关其他目录服务 |
| 只读健康检查 | `node blog.mjs check [--math]` | — | 严格只读核对配置、分类、命名、大小写与本地资源；加 `--math` 扫描全部 KaTeX 公式 |
| 清理派生缓存 | `node blog.mjs clean` | — | 清理 `dist/`、增量编译缓存与预览缓存，完整保留文章、附件与 `.cache/tikz/` |
| 查看命令帮助 | `node blog.mjs help [命令]` | `node blog.mjs h` | 显示总帮助，或指定命令的完整用法与执行效果 |

---

## 二、打开项目与启动本地预览

打开命令行窗口，切换到 `site` 目录：

```text
PowerShell:       Set-Location -LiteralPath 'D:\Vibe Coding\Blog\Hexo\site'
Windows 命令提示符: cd /d "D:\Vibe Coding\Blog\Hexo\site"
Git Bash:         cd '/d/Vibe Coding/Blog/Hexo/site'
```

在项目首次下载、复制到新电脑或 `package-lock.json` 更新后，在 `site` 目录运行一次：

```text
npm ci
```

随后启动本地只读预览：

```text
node blog.mjs s
```

- 启动后在浏览器打开终端显示的网址（默认 `http://127.0.0.1:5173/`）即可查看完整网页效果；若默认端口被其他程序占用，会自动顺延至 `5173–5193` 内首个空闲端口。
- **预览保持严格只读**：`server` 绝不会在后台擅自改写你的文章或 `category-tree.yml`。如果你在文章开头临时填了一个还没写入 `category-tree.yml` 的新三级分类，预览会在内存中临时生成该分类页面供查看，并在终端提醒你稍后运行 `node blog.mjs u` 正式保存。
- 编辑并保存文章、附件、`content/public/`、`site.yml` 或 `category-tree.yml` 后，预览自动按依赖增量重编并刷新浏览器；若此时另一终端正运行写入命令持有写锁，预览会自动延后 300 毫秒等待其完成后再重编。
- 若某张 TikZ 交换图语法有误，预览会在该图位置显示显眼的红色占位框并打印警告，其余文章照常预览。
- 按 `Ctrl+C` 或在另一终端执行 `node blog.mjs close` 即可停止当前项目的预览服务。

---

## 三、创建、组织与编辑文章

### 1. 新建文章与草稿

```text
node blog.mjs n <文章文件名>
node blog.mjs n "<本地分组>/<文章文件名>"
node blog.mjs n draft "<本地分组>/<文章文件名>"
```
（示例：`node blog.mjs n "代数几何/Scholze AG 1"`、`node blog.mjs n draft "随笔/草稿 笔记"`）

- **命名规则**：文章文件夹与同名主 `.md` 文件允许使用大小写英文字母、数字、中文、空格以及常规符号（禁止 Windows 非法字符 `< > : " / \ | ? * [ ]`、连续空格、首尾空格与 `CON`/`NUL` 等系统保留名），在全站范围内忽略大小写保持唯一。含空格时在命令行用双引号括起。
- **生成结构**：
  ```text
  content/articles/[<本地分组>/]<文章文件名>/
  ├─ <文章文件名>.md
  └─ <图片、PDF 或其他附件>
  ```
- **固定公开网址**：默认公开网址为 `/articles/<URL 编码后的文章文件名>/`（可在 frontmatter 中用 `slug` 单独自定义）。无论文章放进哪一层本地分组目录，公开网址保持不变。
- **草稿完全隔离**：带有 `draft: true` 的文章不生成公开网页、不进入分类计数、左侧树、标签页、搜索索引、站点地图或公开文章的嵌入（公开文章尝试引用或嵌入草稿目录内的任何文件都会被拦住），草稿里的未写完公式或临时坏链接也不会阻断公开文章构建；执行 `node blog.mjs d` 时，草稿源文件仍会随仓库一起推送到 GitHub。删掉 `draft: true` 或运行 `node blog.mjs publish "<文章文件名>"` 即可公开。

### 2. 文章顶部属性区块（Frontmatter）

主 Markdown 文件顶部由两行 `---` 包裹的 YAML 区块用于声明文章元数据（文章名直接由文件夹与同名 `.md` 文件决定）：

```yaml
---
title: "有限群与 $p$-进 Hodge 理论"
date: 2026-12-22
tags: [群论, 代数]
category: math/alg/finite-groups
order: 1
categoryNote: 可选的分类页简短说明
slug: 可选的自定义网址末尾段
draft: true
---
```

| 字段 | 作用 |
|---|---|
| `title` | 网页显示的文章标题；**支持在标题中写 `$...$` 行内数学公式**（浏览器标签页 `<title>` 保持纯文本） |
| `date` | 文章日期 `YYYY-MM-DD`（首页最近更新按此倒序排列） |
| `tags` | 归入标签页的关键词列表（可选，自动去首尾空格并去重） |
| `category` | 文章归属的三级分类路径 `<一级>/<二级>/<三级>` |
| `order` | 同一第三级系列内的排序序号，数值越小越靠前（可选；留空不视为 `0`） |
| `categoryNote` | 展示在分类页文章标题旁的简短说明（可选） |
| `slug` | 可选自定义网址末尾段；不填时直接使用文章文件名 |
| `draft` | 设为 `true` 时作为草稿隐藏（可选） |

### 3. 本地分组、重命名与删除

- **移动本地分组**：`node blog.mjs group "<文章文件名>" "<本地分组>"`（目标写 `.` 表示移回 `content/articles/` 根目录），自动重算受影响的相对引用并保持原有文件换行符（CRLF/LF）。
- **重命名文章**：`node blog.mjs rename "<原文章文件名>" "<新文章文件名>"`，在原本地分组目录内同步重命名文件夹、主 `.md` 及全站引用（含辅助 `.md`、相对链接与带 `/Blog/` 的站内链接；支持仅改大小写重命名，且自动拦截同名辅助 `.md` 或 `slug` 冲突）。
- **删除文章**：直接在文件管理器或 Git 中删除文章文件夹即可，下一次预览、生成或部署会自动将其从全部页面、分类、标签与搜索中移除。

---

## 四、数学公式、选区复制、搜索、TikZ-CD 与站内引用

### 1. 数学公式与网页端选区复制 LaTeX

- 数学公式在构建期由 KaTeX 渲染，启用 `mhchem` 扩展，始终保持 `macros: {}`（与本地 MPE 保持一致）。
- 支持段尾紧接 `$$` 的多行公式、引用块内的多行 `> $$` 公式、列表内多行公式以及标题中的 `$...$` 公式；单篇文章若出现 KaTeX 公式语法错，只在出错位置显示红字提示，绝不拖垮全站其余文章，可随时运行 `node blog.mjs check --math` 集中排查。
- **网页端复制干净 Markdown + LaTeX**：在网页正文中选中文字和公式后按 `Ctrl+C`，剪贴板会自动把行内公式还原为 `$...$`、独立公式还原为 `$$...$$`，多段落保留段落空行，代码块内的 `$` 与缩进原样保留，公式内的换行安全拼为空格（不会把 `\int` 与下一行 `a` 黏成 `\inta`），正确保留 `50\%` 并剥离未转义的 `%` 注释，同时绝不复制 HTML 注释等隐藏源码。

### 2. 全站本地搜索

- 点击顶栏搜索框或按 `Ctrl+K` 打开站内搜索。
- 英文与数字按词切分，中文同时索引单个字和相邻双字（例如只输入“群”即可搜到“有限群”），优先展示同时命中全部关键词的结果并按标题加权排序。

### 3. TikZ 与 TikZ-CD 交换图

在正文中使用 `tikz` 代码围栏（支持反引号与波浪线，支持 `{embedFontCss=true}`、`{tikzLibraries="..."}`、`{addToPreamble="..."}` 以及块内 `\begin{document}` 前的自定义宏与库设置）：

````markdown
```tikz {embedFontCss=true}
\begin{tikzcd}
A \arrow[r] & B
\end{tikzcd}
```
````

新增或变动的交换图会编译为 SVG 并安全缓存到 `.cache/tikz/`（含中文或非 ASCII 字符时自动调用本机 `xelatex + dvisvgm`）。因为 GitHub Actions 的 Linux 环境没有本机 `xelatex`，`.cache/tikz/` 会随代码提交进 Git 仓库供线上直接复用。

### 4. 站内 `[[引用]]` 与 `![[嵌入]]`

- 支持相对路径（如 `[[../目标文章/目标文章|显示文字]]`）、站点根路径（如 `[[/content/articles/...]]`）与同文章跳转（`[[#小节标题]]`、`[[^段落编号]]`）。
- 在段尾空一格写 `^段落编号`（多行段落中间行行尾同样生效）即可建立段落锚点。
- 需要输出字面文本而不触发嵌入或链接时，写 `\![[...]]` 或 `\[[...]]`。
- 支持最多 3 层跨目录嵌入（自动拦截循环嵌入与草稿目录泄漏），被嵌入文档里的图片、PDF、CSV 与相对 `.md` 链接会自动按被嵌入文件自身所在目录正确解析。

---

## 五、维护三级分类

网站采用固定三级分类：**一级大类 → 二级主题 → 三级系列 → 文章**。[category-tree.yml](../category-tree.yml) 是维护分类层级、显示名称与同级顺序的唯一入口。

- **分类介绍页**：若想为某个分类编写介绍正文或放置分类图片，可在 `content/categories/<分类标识>/<分类标识>.md`（平铺目录）或嵌套路径下建立介绍文件；不写介绍文件时分类页仍会自动正常生成。
- **改名、移动、合并或删除现有分类**：在 `category-tree.yml` 的 `changes` 列表中按顺序写明操作，同时把 `tree` 改成最终结构：
  ```yaml
  changes:
    - rename: { from: <原完整路径>, to: <新完整路径> }
    - move:   { category: <当前完整路径>, under: <新上级完整路径> }
    - merge:  { from: <来源三级路径>, into: <目标三级路径> }
    - remove: { category: <空分类或空分支完整路径> }
  ```
- **执行同步与多步撤销**：
  - 运行 `node blog.mjs u` 执行分类同步（改名按旧路径保住同级顺序、多步改动串联算出最终网址后一次性替换、同步更新辅助 `.md`、无改动时不改写 `category-tree.yml` 以保留注释）。
  - 运行 `node blog.mjs undo` 撤销最近一次同步，或运行 `node blog.mjs undo 3` 连续撤销最近 3 次（最多保存最近 10 步撤销记录）。每步撤销前都会核对受影响文章与分类目录是否被手工修改过，发现冲突立即停止保护原稿。

---

## 六、站点外观与发布配置（`site.yml`）

[site.yml](../site.yml) 集中管理以下配置，修改保存后本地预览自动生效：
- `title` 与 `description`：网站标题与首页简介；
- `brand.image`、`brand.imageAlt`、`brand.imageFit`（`contain` / `cover`）与 `brand.mark`：品牌头像或文字徽标（图片放于 `content/public/brand/`，注意文件名大小写须与磁盘完全一致）；
- `typography.contentSize` 与 `typography.homeSize`：手机（`390px`）与电脑（`1440px`）字号（`13–22` px）；
- `content.defaultCategory`：新建文章默认归入的三级待分类路径；
- `deploy`：目标 GitHub 仓库地址（`repository`）、发布分支（`branch`）、线上路径前缀（`basePath`，当前 `/Blog/`）与完整公开网址（`siteUrl`）。

---

## 七、生成静态网站、线上发布与故障排查

### 1. 日常生成与发布

```text
node blog.mjs g                    # 本地路径 / 增量生成到 site/dist/
node blog.mjs g --production       # 按 site.yml 的正式前缀（/Blog/）生成到 site/dist/
node blog.mjs preview              # 只读静态预览 site/dist/（加 --production 模拟 /Blog/）
node blog.mjs d --dry-run          # 严格只读演练（不改任何文件、不改 .cache/tikz/、不提交）
node blog.mjs d -m "<提交说明>"     # 同步分类、正式校验构建并提交推送到 GitHub
```

- **本地与线上缓存共享**：连续执行 `node blog.mjs g`（`/`）与 `node blog.mjs g --production`（`/Blog/`）共用同一份 `.cache/build-graph/`，第二次无需重编全部文章。
- **限定范围提交**：`node blog.mjs d` 只会暂存并提交 `site/` 与 `.github/workflows/` 范围内的变动，不会把仓库外的其他文件顺带传上去；如果暂存区此前已手工暂存了范围外文件，`deploy` 会直接拦住提醒你先 `git reset`。
- **上次推送网络中断如何续推**：如果上次 `node blog.mjs d` 已经完成了本地提交，但 `git push` 因网络超时中断，下次直接再次运行 `node blog.mjs d` 即可——程序检测到工作区没有新变动、只有未推送提交时，会先跑一遍只读校验与 TikZ 缓存完备核对，通过后直接续推，不必重新编译整站。

### 2. Git 账号权限与线上未更新排查

1. **首次启用 GitHub Pages**：打开仓库 `Settings → Pages`，将 `Source` 设为 `GitHub Actions`（对应工作流 `../.github/workflows/deploy-blog.yml`）。
2. **Git 账号与推送权限**：
   - 本机通过 Git 凭据管理器保存 GitHub 账号或 Personal Access Token（需具备仓库 `repo` 写权限）；
   - 若 `git push` 报 `403`、`Authentication failed` 或 `Could not resolve host`，检查系统代理/网络，或在命令行运行 `git remote -v` 确认 `origin` 指向 `site.yml` 中的仓库，再重新登录 Git Credential Manager。
3. **排查“跑完 `deploy` 但线上网页没更新”**：
   - 第一步：看终端最后几行是否真的打印了 `上传完成` 或 `续推完成`；若中途报错，打开提示的 `.cache/logs/<时间戳>-<序号>-deploy-<PID>.log` 查看完整 `git` 输出。
   - 第二步：在 `site/` 下运行 `git status` 与 `git log --oneline origin/main..HEAD`，确认是否还有未推送的本地提交（若有，直接再运行一次 `node blog.mjs d` 续推）。
   - 第三步：打开终端输出的 `发布进度` 链接（仓库的 `Actions` 页面），查看最新一次 `Deploy blog to GitHub Pages` 工作流是否绿勾完成（通常 1–2 分钟）；若失败，点开 `build` 步骤日志查看具体报错（常见原因是新增了含中文的 TikZ 图但未在本地把 `.cache/tikz/*.svg` 一起推送，或本地图片文件名大小写与正文拼写不一致）。
   - 第四步：若文章开头仍留着 `draft: true`，草稿源文件虽已推到 GitHub，但按设计不会生成公开网页，执行 `node blog.mjs publish "<文章名>"` 并重新 `node blog.mjs d` 即可上线。
4. **查看运行日志**：所有写入、构建、预览与发布命令都会自动记录带时间戳的完整运行日志到 `.cache/logs/`（最多保留最近 30 份自动淘汰旧日志）；纯只读命令（`check`/`find`/`list`/`drafts`/`preview`/`close`/`help`/`deploy --dry-run`）绝不创建日志目录。
