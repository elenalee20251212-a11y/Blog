import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import YAML from 'yaml'
import { createSitePaths } from '../core/model.mjs'
import { startStaticPreviewServer } from '../core/site.mjs'
import { createTheme } from '../theme/templates.mjs'

const SITE_ROOT = path.resolve(import.meta.dirname, '..')
const sandbox = path.join(SITE_ROOT, '.cache', `test-cli-e2e-${process.pid}-${Date.now()}`)

function runSandboxCli(args, { expectSuccess = true } = {}) {
  const res = spawnSync(process.execPath, ['blog.mjs', ...args], {
    cwd: sandbox,
    encoding: 'utf8'
  })
  const combined = `${res.stdout}\n${res.stderr}`.trim()
  if (expectSuccess && res.status !== 0) {
    throw new Error(`CLI 意外失败 (exit ${res.status}): node blog.mjs ${args.join(' ')}\n${combined}`)
  }
  if (!expectSuccess && res.status === 0) {
    throw new Error(`CLI 预期失败却成功: node blog.mjs ${args.join(' ')}\n${combined}`)
  }
  return { ...res, combined }
}

try {
  fs.mkdirSync(sandbox, { recursive: true })
  fs.copyFileSync(path.join(SITE_ROOT, 'blog.mjs'), path.join(sandbox, 'blog.mjs'))
  fs.copyFileSync(path.join(SITE_ROOT, 'package.json'), path.join(sandbox, 'package.json'))
  fs.cpSync(path.join(SITE_ROOT, 'core'), path.join(sandbox, 'core'), { recursive: true })
  fs.cpSync(path.join(SITE_ROOT, 'theme'), path.join(sandbox, 'theme'), { recursive: true })
  fs.cpSync(path.join(SITE_ROOT, 'cli'), path.join(sandbox, 'cli'), { recursive: true })
  // sandbox 位于 site/.cache/ 下，Node ESM 会自动向上解析 site/node_modules，无需创建符号链接。

  const paths = createSitePaths(sandbox)
  fs.mkdirSync(paths.articleRoot, { recursive: true })
  fs.mkdirSync(paths.categoryRoot, { recursive: true })
  fs.mkdirSync(paths.publicRoot, { recursive: true })

  fs.writeFileSync(
    paths.siteConfigPath,
    YAML.stringify({
      title: 'Sandbox Blog',
      description: 'E2E Test',
      typography: { contentSize: { mobile: 15, desktop: 18 }, homeSize: { mobile: 16, desktop: 18 } },
      content: { defaultCategory: 'misc/inbox/unclassified' }
    }),
    'utf8'
  )
  fs.writeFileSync(
    paths.treeConfigPath,
    YAML.stringify({
      changes: [],
      tree: [
        {
          id: 'math',
          title: '数学',
          children: [
            {
              id: 'alg',
              title: '代数',
              children: [{ id: 's1', title: '系列一' }, { id: 's2', title: '系列二' }]
            }
          ]
        },
        {
          id: 'misc',
          title: '杂项',
          children: [
            {
              id: 'inbox',
              title: '待整理',
              children: [{ id: 'unclassified', title: '待分类' }]
            }
          ]
        }
      ]
    }),
    'utf8'
  )

  // 1. 帮助与非法参数拦截
  assert.match(runSandboxCli(['h']).stdout, /高频日常/)
  assert.match(runSandboxCli(['h', 'd']).stdout, /deploy/)
  runSandboxCli(['unknown-cmd'], { expectSuccess: false })
  runSandboxCli(['n'], { expectSuccess: false })

  // 2. 新建带空格与中文的文章和草稿 + 仅大小写冲突拦截
  runSandboxCli(['n', 'Algebraic Geometry/Scholze AG 1'])
  runSandboxCli(['n', 'draft', '随笔/草稿 笔记'])
  runSandboxCli(['n', 'scholze ag 1'], { expectSuccess: false })
  runSandboxCli(['n', 'CON'], { expectSuccess: false })

  const ag1File = path.join(paths.articleRoot, 'Algebraic Geometry', 'Scholze AG 1', 'Scholze AG 1.md')
  const draftFile = path.join(paths.articleRoot, '随笔', '草稿 笔记', '草稿 笔记.md')
  assert.ok(fs.existsSync(ag1File))
  assert.ok(!fs.readFileSync(ag1File, 'utf8').includes('articleId:'), '新文章不应写入冗余的 articleId 字段')
  assert.ok(fs.readFileSync(draftFile, 'utf8').includes('draft: true'))

  // 3. find / list / --drafts
  assert.match(runSandboxCli(['f', 'Scholze']).stdout, /Scholze AG 1/)
  assert.match(runSandboxCli(['ls', '--drafts']).stdout, /草稿 笔记/)
  assert.doesNotMatch(runSandboxCli(['ls', '--drafts']).stdout, /Scholze AG 1/)

  // 4. group 与 rename（含仅改大小写 + 站内引用同步）
  runSandboxCli(['n', 'Ref Host'])
  const hostFile = path.join(paths.articleRoot, 'Ref Host', 'Ref Host.md')
  fs.appendFileSync(
    hostFile,
    '\n指向 [[../Algebraic Geometry/Scholze AG 1/Scholze AG 1|讲义1]] 以及 [链接](/articles/Scholze%20AG%201/)\n',
    'utf8'
  )
  runSandboxCli(['group', 'Scholze AG 1', '课程/第一学期'])
  assert.ok(fs.readFileSync(hostFile, 'utf8').includes('[[../课程/第一学期/Scholze AG 1/Scholze AG 1|讲义1]]'))

  runSandboxCli(['rename', 'Scholze AG 1', 'Scholze AG 01'])
  const renamedFile = path.join(paths.articleRoot, '课程', '第一学期', 'Scholze AG 01', 'Scholze AG 01.md')
  assert.ok(fs.existsSync(renamedFile))
  assert.ok(fs.readFileSync(hostFile, 'utf8').includes('[[../课程/第一学期/Scholze AG 01/Scholze AG 01|讲义1]]'))
  assert.ok(fs.readFileSync(hostFile, 'utf8').includes('/articles/Scholze%20AG%2001/'))

  // Windows 仅改大小写重命名
  runSandboxCli(['rename', 'Scholze AG 01', 'scholze ag 01'])
  assert.ok(fs.existsSync(path.join(paths.articleRoot, '课程', '第一学期', 'scholze ag 01', 'scholze ag 01.md')))

  // 5. 文章内改新分类 -> node blog.mjs u 自动补建树节点 + undo 撤销
  const currentText = fs.readFileSync(hostFile, 'utf8')
  fs.writeFileSync(hostFile, currentText.replace('misc/inbox/unclassified', 'math/alg/new-series'), 'utf8')
  const updateOut = runSandboxCli(['u'])
  assert.match(updateOut.stdout, /new-series/)
  assert.ok(fs.readFileSync(paths.treeConfigPath, 'utf8').includes('id: new-series'))
  runSandboxCli(['undo'])
  assert.ok(!fs.readFileSync(paths.treeConfigPath, 'utf8').includes('id: new-series'))

  // 6. drafts / publish + generate + check + 只读静态预览不覆写 dist + clean
  assert.match(runSandboxCli(['drafts']).stdout, /草稿 笔记/)
  runSandboxCli(['g'])
  assert.ok(fs.existsSync(path.join(paths.distRoot, 'index.html')))
  assert.ok(fs.existsSync(path.join(paths.distRoot, 'articles', 'scholze ag 01', 'index.html')))
  assert.ok(!fs.existsSync(path.join(paths.distRoot, 'articles', '草稿 笔记', 'index.html')))

  runSandboxCli(['publish', '草稿 笔记'])
  assert.ok(!fs.readFileSync(draftFile, 'utf8').includes('draft:'))
  runSandboxCli(['g'])
  assert.ok(fs.existsSync(path.join(paths.distRoot, 'articles', '草稿 笔记', 'index.html')), 'publish 后草稿应公开生成页面')
  runSandboxCli(['check', '--math'])

  // 写入标记检验 watch: false 静态预览绝不覆写已有 dist/
  const indexHtmlPath = path.join(paths.distRoot, 'index.html')
  const marker = '<!-- STATIC_PREVIEW_READONLY_MARKER -->'
  fs.appendFileSync(indexHtmlPath, marker, 'utf8')

  const serverHandle = await startStaticPreviewServer({
    paths,
    outDir: paths.distRoot,
    port: 5192,
    theme: createTheme(),
    watch: false
  })
  try {
    const resHome = await fetch('http://127.0.0.1:5192/')
    assert.equal(resHome.status, 200)
    assert.ok((await resHome.text()).includes(marker), '静态预览模式（watch: false）必须严格只读，不得覆写已有 dist/')
    const resSpace = await fetch('http://127.0.0.1:5192/articles/scholze%20ag%2001/')
    assert.equal(resSpace.status, 200)
    const res404 = await fetch('http://127.0.0.1:5192/articles/does-not-exist/')
    assert.equal(res404.status, 404)
  } finally {
    serverHandle.close()
  }

  runSandboxCli(['clean'])
  assert.ok(!fs.existsSync(paths.distRoot))

  console.log('CLI E2E tests passed (help, space/Chinese article names, case-only rename, group, wikilink & encoded route rewrite, taxonomy update/undo, generate, check, preview server HTTP 200/404, clean).')
} finally {
  fs.rmSync(sandbox, { recursive: true, force: true })
}
