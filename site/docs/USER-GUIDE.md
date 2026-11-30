# 博客使用说明

本说明适用于位于 `D:\Vibe Coding\Blog\Hexo\site` 的博客项目。下文约定如下：
- **命令行窗口**：指 PowerShell、Windows 命令提示符、Git Bash 或 VS Code 集成终端。
- **路径基准**：文中所有相对路径（如 `content/articles/`、`category-tree.yml`、`site.yml`、`.trash/`）均以 `site` 目录（`D:\Vibe Coding\Blog\Hexo\site`）为起点。
- **命令记号**：尖括号 `<...>` 表示按实际名称替换的必填占位符，输入命令时省略尖括号本身；方括号 `[...]` 表示按需填写的可选部分，输入时同样省略方括号本身。

---

## 一、常用操作速查

全部博客命令均在 `site` 目录下执行：

| 目的 | 完整命令 | 等价简写 | 执行结果 |
|---|---|---|---|
| 启动本地预览 | `node blog.mjs server` | `node blog.mjs s` | 同步分类与文章后启动本地预览网站，保存文件自动刷新网页 |
| 停止本地服务 | `node blog.mjs close` | — | 仅关闭本项目启动的本地预览或静态预览服务 |
| 发布线上博客 | `node blog.mjs deploy` | `node blog.mjs d` | 同步、构建并验证网站，随后提交并推送源码以触发线上发布 |
| 新建文章 | `node blog.mjs new <文章文件名>` | `node blog.mjs n <文章文件名>` | 建立文章文件夹与同名主 Markdown 文件，默认归入待分类系列 |
| 查找文章位置 | `node blog.mjs find <关键词>` | `node blog.mjs f <关键词>` | 按标题、文件名、标签、分类名或路径列出匹配文章及磁盘路径 |
| 列出全部文章 | `node blog.mjs list` | `node blog.mjs ls` | 按三级分类列出全部文章的标题、文件名与磁盘路径 |
| 查看命令帮助 | `node blog.mjs help [命令]` | `node blog.mjs h [命令]` | 显示总帮助，或指定命令的完整用法与执行效果 |

---

## 二、打开项目与启动本地预览

打开命令行窗口，切换到 `site` 目录：

```text
PowerShell:       Set-Location -LiteralPath 'D:\Vibe Coding\Blog\Hexo\site'
Windows 命令提示符: cd /d "D:\Vibe Coding\Blog\Hexo\site"
Git Bash:         cd '/d/Vibe Coding/Blog/Hexo/site'
```

在项目刚下载、复制到当前电脑，或依赖锁定文件 `package-lock.json` 发生更新后，在 `site` 目录执行一次：

```text
npm ci
```

该命令按照 `package-lock.json` 记录的精确版本，将本地预览与构建网站所需的程序安装到 `node_modules` 目录中。

随后在 `site` 目录启动本地预览：

```text
node blog.mjs s
```

命令先同步分类树与文章元数据，再启动本地网站并在命令行窗口中输出实际访问地址（默认为 <http://127.0.0.1:5173/>；当端口被其他程序占用时，顺延至 5173–5193 内首个空闲端口）。在浏览器打开该地址，即可查看与线上 GitHub Pages 使用同一套内容、样式与渲染引擎生成的完整博客（包含首页、三级分类页、标签页、站内全文搜索、桌面端左右双目录与移动端抽屉目录）。编辑并保存文章、文章同目录附件、分类介绍、`category-tree.yml` 或 `site.yml` 后，已打开的本地网页会自动更新。

在运行服务的命令行窗口按 `Ctrl+C`，或在另一命令行窗口中执行 `node blog.mjs close`，即可停止本项目运行中的服务。

---

## 三、创建、组织与编辑文章

### 1. 新建文章与草稿

```text
node blog.mjs n <文章文件名>
node blog.mjs n <本地分组>/<文章文件名>
node blog.mjs n draft <文章文件名>
node blog.mjs n draft <本地分组>/<文章文件名>
```

- **命名规则**：`<文章文件名>` 仅使用英文字母、数字和连字符 `-`（连字符用于分隔词段），在全站范围内忽略大小写保持唯一。
- **生成结构**：执行后在 `content/articles/`（或其下的 `<本地分组>` 目录）中建立独立文件夹及同名主文档：
  ```text
  content/articles/[<本地分组>/]<文章文件名>/
  ├─ <文章文件名>.md
  └─ <图片、PDF 或其他附件>
  ```
- **独立内容包**：文章使用的图片、PDF 与其他附件直接存放在该文章文件夹（或其子目录）中，正文使用相对路径（如 `![<图片说明>](<图片文件名>)`、`[<附件名称>](<附件文件名>)`）引用；本地 VS Code 预览扩展 **Markdown Preview Enhanced（简称 MPE）** 与网站读取同一份源文件与附件。
- **固定公开网址**：文章的公开网址恒为 `/articles/<文章文件名>/`，由 `<文章文件名>` 唯一决定。
- **默认分类归属**：新建文章默认以 `<文章文件名>` 为初始标题，归入 `site.yml` 中 `content.defaultCategory` 指定的待分类第三级系列。
- **草稿状态与发布**：使用 `n draft` 创建的文章会在文件顶部写入 `draft: true`。带有 `draft: true` 的文章不会在网站中显示（不生成公开网页，也不进入分类树、标签页与全文搜索），可通过 `node blog.mjs drafts`、`node blog.mjs ls --drafts` 或 `node blog.mjs f <关键词>` 查看；执行 `node blog.mjs d` 时草稿的 `.md` 源文件仍会随整个仓库一起推送到 GitHub。删除 `draft: true` 这一行或执行 `node blog.mjs publish <文章文件名>` 后，文章即在网页中公开显示。

### 2. 文章顶部属性区块（Frontmatter）

主 Markdown 文件最顶部由上下两行 `---` 包裹的 YAML 区块称为 **Frontmatter**，用于声明文章的页面信息与分类归属：

```yaml
---
title: <文章标题>
date: <YYYY-MM-DD>
tags: [<标签一>, <标签二>]
articleId: <文章文件名>
category: <一级分类文件名>/<二级分类文件名>/<三级分类文件名>
order: <正整数>
categoryNote: <分类页列表中的简短说明>
draft: true
---
```

| 字段 | 作用 |
|---|---|
| `title` | 网页显示的文章标题 |
| `date` | 网页显示的文章日期，格式为 `YYYY-MM-DD`（首页最近更新与标签页按此排序） |
| `tags` | 归入标签页的关键词列表（可选） |
| `articleId` | 与文章文件夹及主 `.md` 文件名保持一致，决定文章公开网址末尾段 |
| `category` | 文章归属的三级分类完整路径；修改并保存后自动更新网页归属，若所填路径尚不存在则自动补建对应分类 |
| `order` | 同一第三级系列内的排序序号，数值越小排在越前面（可选） |
| `categoryNote` | 展示在分类页文章标题旁的简短说明（可选） |
| `draft` | 设为 `true` 时在网页端不显示（不生成公开页面，也不进入分类树、标签页与搜索；执行 `deploy` 时源文件仍随仓库推送）；省略或设为 `false` 时公开显示（可选） |

### 3. 本地分组归档与快速查找

当文章数量增多或需要按书目/专题整理磁盘文件夹时，可在 `content/articles/` 下创建任意层级的 `<本地分组>` 目录（支持中英文目录名，例如 `<一级分组>/<二级分组>`）。本地分组仅用于整理磁盘存放位置，文章公开网址始终保持 `/articles/<文章文件名>/`：

```text
node blog.mjs group <文章文件名> <本地分组>    # 将完整文章文件夹移入指定本地分组，并自动更新受影响的相对站内引用
node blog.mjs group <文章文件名> .            # 将完整文章文件夹移回 content/articles/ 根目录，并同步更新相对站内引用
node blog.mjs f <关键词>                      # 按中文标题、英文文件名、标签、分类名或路径检索文章并输出完整磁盘路径
node blog.mjs ls [关键词] [--drafts]          # 按三级分类列出全部文章；附加关键词可过滤，附加 --drafts 仅列草稿
node blog.mjs drafts                          # 列出全部处于草稿状态的文章及其磁盘路径
```

### 4. 重命名、移入回收区与恢复

- **重命名文章**：执行 `node blog.mjs rename <原文章文件名> <新文章文件名>`，在原本地分组目录内同步修改文章文件夹名、主 `.md` 文件名、`articleId`、公开网址，以及全站其他文档中指向该文章的站内引用。
- **移入回收区**：执行 `node blog.mjs remove <文章文件名> [--yes]` 会先列出全站指向该文章的站内引用；在交互提示中确认（或附加 `--yes` 跳过交互确认）后，将完整文章文件夹移入 `site/.trash/` 并记录原先的本地分组路径。
- **查看与恢复**：执行 `node blog.mjs trash` 查看回收区中的全部条目；执行 `node blog.mjs restore article` 按编号选择条目并将其恢复回原先的本地分组路径。
- **直接删除文件夹**：在文件管理器中直接删除文章文件夹后，下一次本地预览、同步或构建会自动将其从分类成员、标签、页面路由与全文搜索中移除。

---

## 四、数学公式、TikZ-CD 与站内引用

正文的 Markdown 扩展（脚注、上下标、定义列表、高亮等）、行内与独立数学公式、TikZ-CD 交换图以及站内引用均遵循本地 **Markdown Preview Enhanced（MPE，底层引擎为 Crossnote）** 的原生语法与解析机制。

### 1. TikZ 与 TikZ-CD 交换图

在正文中使用 `tikz` 代码围栏（支持反引号 ```` ```tikz ```` 与波浪线 `~~~tikz`，支持在围栏首行附加 `{embedFontCss=true}`、`{tikzLibraries="..."}` 等 MPE 原生选项）：

````markdown
```tikz {embedFontCss=true}
\begin{tikzcd}
A \arrow[r] & B
\end{tikzcd}
```
````

构建与本地预览时，系统会将新增或变动的交换图编译为内联 SVG 并缓存于 `.cache/tikz/`；网页端按正文容器宽度自适应缩放，并使图内字号与独立数学公式保持协调。

### 2. 站内 `[[引用]]` 与 `![[嵌入]]`

站内引用支持两种路径起点：
- **相对路径**：以当前 Markdown 文件所在的文件夹为起点；`..` 表示向上进入一层父目录，跨越多层本地分组目录时连续使用（如 `../../`）。
- **根目录路径**：以 `/` 开头，在 VS Code 直接打开 `site` 目录作为工作区时，`/` 表示 `site` 根目录（如 `[[/content/articles/<目标文章路径>.md|<显示文字>]]`）。

常用写法：

```markdown
[[../<目标文章文件名>/<目标文章文件名>.md|<网页显示的文字>]]
[[../<目标文章文件名>/<目标文章文件名>.md#<标题>|<网页显示的文字>]]
[[../<目标文章文件名>/<目标文章文件名>.md^<段落标识>|<网页显示的文字>]]
![[<同目录图片或相对路径文档>]]
```

- **显示文字**：省略 `|<网页显示的文字>` 时，按目标路径、目标标题或段落标识自动生成链接文字。
- **段落标识**：在目标文档对应段落的末尾空一格写上 `^<段落标识>`，即可被 `^<段落标识>` 形式精确引用。
- **内容嵌入**：在开头加上 `!`（即 `![[...]]`）可将目标图片、文本文件、整篇 Markdown 或指定标题/段落直接嵌入当前位置。
- **目标尚不存在时**：仍生成可点击链接；线上访问该缺失地址时，由 GitHub Pages 返回 404 页面。

---

## 五、维护三级分类

网站采用固定的三级分类结构：**一级大类 → 二级主题 → 三级系列 → 文章**。每一级分类节点均对应一个独立分类目录与同名介绍文件（`content/categories/<分类路径>/<节点名>.md`），正文用于撰写该级分类介绍，同目录及其子目录可存放该分类页面的图片与附件。

`site` 目录下的 [category-tree.yml](../category-tree.yml) 是维护分类层级、显示名称与同级顺序的纯文本入口。其中 `id` 为目录与网址使用的英文文件名标识，`title` 为网页显示的纯文本名称：

```yaml
changes: []
tree:
  - id: <一级分类文件名>
    title: <一级显示名称>
    children:
      - id: <二级分类文件名>
        title: <二级显示名称>
        children:
          - id: <三级分类文件名>
            title: <三级显示名称>
```

- **新增分类、修改显示名称或调整同级顺序**：直接编辑 `tree` 中的对应节点与数组先后顺序。
- **改名、移动、合并或删除现有分类**：在 `changes` 列表中按执行顺序写明操作，同时将 `tree` 编辑为最终目标结构（下述 `<完整路径>` 对一级分类取 `<一级>`，对二级分类取 `<一级>/<二级>`，对三级分类取 `<一级>/<二级>/<三级>`）：
  ```yaml
  changes:
    - rename: { from: <原完整路径>, to: <新完整路径> }
    - move:   { category: <当前完整路径>, under: <新上级完整路径> }
    - merge:  { from: <来源三级路径>, into: <目标三级路径> }
    - remove: { category: <空分类或空分支完整路径> }
  ```
- **执行同步与撤销**：运行 `node blog.mjs u`（完整命令 `update`，兼容名 `sync`；执行 `s`、`g`、`d` 时也会自动完成同一次同步）。同步会先完成整体验证，通过后一次性更新分类目录、分类页元数据、受影响文章的 `category` 字段与相关链接，清空 `changes` 并逐项报告实际变更；若校验或写入中途出错，系统自动恢复至同步前原状。运行 `node blog.mjs undo` 可完整撤销最近一次成功同步造成的分类结构与文章归属改动；若同步后曾手工编辑过受影响文件，`undo` 会列出冲突文件并停止，以保护手工修改。

---

## 六、站点外观与发布配置（`site.yml`）

`site` 目录下的 [site.yml](../site.yml) 集中管理以下全站配置，修改保存后本地预览自动生效：
- **站点信息**：`title`（站点标题）与 `description`（首页简介）。
- **品牌头像**：`brand.image`（指向 `content/public/brand/` 内的图片路径）、`brand.imageAlt`（图片说明文字）与 `brand.imageFit`（`contain` 完整显示或 `cover` 铺满裁切）。
- **响应式字号**：`typography.contentSize`（文章正文）与 `typography.homeSize`（首页），各自设置 `mobile`（`390px` 手机视口）与 `desktop`（`1440px` 桌面视口）字号，取值范围 `13–22`（单位 `px`），中间屏幕宽度自动平滑过渡。
- **内容默认值**：`content.defaultCategory`（新建文章默认归入的待分类三级路径）。
- **线上发布目标**：`deploy` 区块记录目标 Git 仓库地址（`repository`）、推送分支（`branch`，当前为 `main`）、线上部署子路径（`basePath`，当前为 `/Blog/`）与完整网站网址（`siteUrl`）。

---

## 七、生成静态网站与线上发布

| 命令 | 执行结果 |
|---|---|
| `node blog.mjs g` / `generate` | 同步分类与文章，并在 `content/.vitepress/dist` 生成完整静态网站文件 |
| `node blog.mjs preview` | 在本地启动已生成的静态网站预览（默认 <http://127.0.0.1:4173/>，端口占用时顺延至 4193） |
| `node blog.mjs d` / `deploy` | 按 `site.yml` 配置的 `deploy.basePath` 子路径构建并验证网站，随后提交全部变更并推送至 `deploy.branch` 分支 |
| `node blog.mjs d -m "<提交说明>"` | 使用指定的 Git 提交说明执行同一构建与推送流程 |
| `node blog.mjs d --dry-run` | 执行正式子路径构建与目标仓库核对，并输出待提交文件列表，不执行实际提交与推送 |
| `node blog.mjs check` | 只读检查脚本语法、公式渲染、MPE 兼容、内容索引、分类事务、CLI 流程与本地资源 |
| `node blog.mjs clean` | 清理 VitePress 构建缓存与内容索引缓存，保留全部文章、附件与 `.cache/tikz/` 图表缓存 |

在目标 GitHub 仓库初次启用线上发布时，前往仓库的 `Settings → Pages` 将 `Source` 设为 `GitHub Actions`（仓库内置的自动构建与发布工作流）。此后每次执行 `node blog.mjs d` 将变更推送至 `site.yml` 指定的分支后，GitHub Actions 会自动以相同配置构建并发布至 <https://elenalee20251212-a11y.github.io/Blog/>；Git 推送身份验证由本机 Git 凭据管理器保存。
