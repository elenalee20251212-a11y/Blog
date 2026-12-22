/**
 * @fileoverview 第一阶段黑盒接口回归测试（覆盖 fs-safe、logger、build-graph 的全部对外功能与异常边界）。
 *
 * 保障覆盖的全部场景：
 * - 换行符保留、本地日期时间、跨平台路径与逐段网址解码工具；
 * - 单文件临时替换写盘、Windows 句柄占用重试、Linux 仅大小写不同独立文件防覆盖（按 dev + ino 核对）；
 * - 同步/异步排他写锁（同链重入、并行互斥、跨进程竞争与过期锁安全接管）；
 * - `FileTransaction` 写盘/建目录/改名失败回滚与防覆盖保护；
 * - 命令与子进程日志落盘、只读关闭零写盘、自动清理旧日志、目录删除重建与永久写盘失败降级告警；
 * - `BuildGraphCache` 大小写保真依赖、版本号失效、畸形项防假命中与只读模式零写盘。
 *
 * 最后修改：第 112 轮对话（2026-12-21 07:45）
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'
import {
  decodeLocalPath,
  detectEol,
  FileTransaction,
  findCaseInsensitiveEntry,
  foldKey,
  foldPath,
  getWriteLockDir,
  isPathInside,
  isPidAlive,
  isWriteLocked,
  localDateString,
  localDateTimeString,
  normalizeEol,
  posixPath,
  renameCaseSafe,
  splitRouteSegments,
  stripBasePath,
  walkFiles,
  withWriteLock,
  withWriteLockAsync,
  writeFileAtomic
} from '../core/fs-safe.mjs'
import { createCommandLogger, getLogsDir, pruneOldLogs, runSubprocessLogged } from '../core/logger.mjs'
import { BUILD_CACHE_VERSION, BuildGraphCache, hashFileContent } from '../core/build-graph.mjs'

const SITE_ROOT = path.resolve(import.meta.dirname, '..')
const sandbox = path.join(SITE_ROOT, '.cache', `test-fs-safe-${process.pid}-${Date.now()}`)

try {
  fs.mkdirSync(sandbox, { recursive: true })

  // ============================================================================
  // 1. 换行符、本地日期时间与跨平台路径/网址段基础工具
  // 保障功能：验证第 1 层唯一路径与逐段解码工具（含 `+`/`&`/`#`、`%2F` 段隔离、`..note.md` 不误判越界、大小写目录项查找）。
  // 最后修改：第 112 轮对话（2026-12-21 07:25）
  // ============================================================================
  assert.equal(detectEol('a\r\nb\r\n'), '\r\n')
  assert.equal(detectEol('a\nb\n'), '\n')
  assert.equal(normalizeEol('a\nb\r\nc', '\r\n'), 'a\r\nb\r\nc')
  const fixedLocal = new Date(2026, 0, 5, 1, 2, 3)
  assert.equal(localDateString(fixedLocal), '2026-01-05')
  assert.equal(localDateTimeString(fixedLocal), '2026-01-05 01:02:03')
  assert.equal(posixPath('a\\b\\c.md'), 'a/b/c.md')
  assert.equal(foldKey('A+B'), 'a+b')
  assert.equal(foldPath(path.join(sandbox, 'Sub', 'F.md')), foldPath(path.join(sandbox, 'sub', 'f.md')))
  assert.equal(isPathInside(sandbox, path.join(sandbox, '..note.md')), true)
  assert.equal(isPathInside(sandbox, path.join(sandbox, '..', 'escape.md')), false)
  assert.equal(decodeLocalPath('foo\\(1\\)%20%2B.png'), 'foo(1) +.png')
  assert.deepEqual(splitRouteSegments('/categories/math/alg/c%2B%2B/'), ['categories', 'math', 'alg', 'c++'])
  assert.deepEqual(splitRouteSegments('/categories/math/alg%2Fsub/'), ['categories', 'math', 'alg/sub'])
  assert.equal(stripBasePath('/Blog/categories/a/', '/Blog/'), '/categories/a/')
  assert.equal(stripBasePath('/Blog', '/Blog/'), '/')

  // 模拟 Linux 区分大小写文件系统上存在两个仅大小写不同的独立文件（不同 ino）：
  // renameCaseSafe 与 FileTransaction.rename 都必须拒绝静默覆盖！
  const linuxCaseFile = path.join(sandbox, 'LinuxFoo.md')
  fs.writeFileSync(linuxCaseFile, 'upper\n', 'utf8')
  const foundEntry = findCaseInsensitiveEntry(sandbox, 'linuxfoo.md')
  assert.equal(foundEntry?.name, 'LinuxFoo.md')
  const origLstatSync = fs.lstatSync
  const origExistsSync = fs.existsSync
  const fakeTarget = path.join(sandbox, 'linuxfoo.md')
  fs.existsSync = (p) => (path.resolve(String(p)) === path.resolve(fakeTarget) ? true : origExistsSync(p))
  fs.lstatSync = (p, opts) => {
    const resolved = path.resolve(String(p))
    if (resolved === path.resolve(linuxCaseFile)) return { dev: 1n, ino: 1001n }
    if (resolved === path.resolve(fakeTarget)) return { dev: 1n, ino: 2002n }
    return origLstatSync(p, opts)
  }
  try {
    assert.throws(() => renameCaseSafe(linuxCaseFile, fakeTarget), /不同文件/)
    const linuxTx = new FileTransaction()
    assert.throws(() => linuxTx.rename(linuxCaseFile, fakeTarget), /禁止在事务中直接覆盖改名/)
  } finally {
    fs.lstatSync = origLstatSync
    fs.existsSync = origExistsSync
  }
  assert.equal(walkFiles(sandbox).some((f) => path.basename(f) === 'LinuxFoo.md'), true)

  // ============================================================================
  // 2. renameCaseSafe 参数校验、临时文件替换（含 Buffer 与自动建父目录）、失败保原文且无 .tmp 残留
  // 保障功能：校验非法重试次数与空内容入参、支持二进制 Buffer 写盘与自动建父目录、写盘失败保原文且不留 `.tmp` 垃圾、验证 Windows 句柄占用退避重试。
  // 最后修改：第 112 轮对话（2026-12-21 07:45）
  // ============================================================================
  assert.throws(() => renameCaseSafe(path.join(sandbox, 'a'), path.join(sandbox, 'b'), { attempts: 0 }), RangeError)
  assert.throws(() => writeFileAtomic(path.join(sandbox, 'bad.txt'), undefined), TypeError)
  assert.throws(() => writeFileAtomic(path.join(sandbox, 'bad.txt'), null), TypeError)

  const nestedTarget = path.join(sandbox, 'auto-parent', 'sub', 'sample.txt')
  writeFileAtomic(nestedTarget, '第一版\n')
  assert.equal(fs.readFileSync(nestedTarget, 'utf8'), '第一版\n')
  writeFileAtomic(nestedTarget, Buffer.from('二进制第二版\n', 'utf8'))
  assert.equal(fs.readFileSync(nestedTarget, 'utf8'), '二进制第二版\n')
  assert.equal(fs.readdirSync(path.dirname(nestedTarget)).filter((n) => n.endsWith('.tmp')).length, 0)

  // 目标已是目录导致替换失败：抛出原始异常且彻底删掉临时文件
  const dirTarget = path.join(sandbox, 'occupied-dir')
  fs.mkdirSync(dirTarget, { recursive: true })
  assert.throws(() => writeFileAtomic(dirTarget, 'should fail'), /EPERM|EISDIR|EEXIST|EACCES/)
  assert.equal(fs.readdirSync(sandbox).filter((name) => name.endsWith('.tmp')).length, 0, '写入失败后不得残留 .tmp 文件')

  // 验证 renameCaseSafe 遇到短暂 EPERM/EBUSY 时确实会重试并在恢复后成功
  const retrySrc = path.join(sandbox, 'retry-src.txt')
  const retryDst = path.join(sandbox, 'retry-dst.txt')
  fs.writeFileSync(retrySrc, 'retry-ok', 'utf8')
  const realRenameSync = fs.renameSync
  let transientCount = 0
  fs.renameSync = (from, to) => {
    if (from === retrySrc && transientCount < 2) {
      transientCount += 1
      const err = new Error('simulated transient busy')
      err.code = 'EBUSY'
      throw err
    }
    return realRenameSync(from, to)
  }
  try {
    renameCaseSafe(retrySrc, retryDst, { attempts: 5, delayMs: 10 })
    assert.equal(transientCount, 2, 'renameCaseSafe 必须对短暂 EBUSY 执行重试')
    assert.equal(fs.readFileSync(retryDst, 'utf8'), 'retry-ok')
  } finally {
    fs.renameSync = realRenameSync
  }

  // ============================================================================
  // 3. 仅改大小写的两步安全改名
  // 保障功能：验证在 Windows/macOS 大小写不敏感文件系统上通过临时中转路径真正修改磁盘真实大小写。
  // 最后修改：第 112 轮对话（2026-12-21 07:45）
  // ============================================================================
  const caseFile = path.join(sandbox, 'MixedCase.md')
  fs.writeFileSync(caseFile, 'content', 'utf8')
  const renamedCaseFile = path.join(sandbox, 'mixedcase.md')
  renameCaseSafe(caseFile, renamedCaseFile)
  assert.ok(fs.readdirSync(sandbox).includes('mixedcase.md'), '改名后磁盘真实文件名应变为小写')

  // ============================================================================
  // 4. 同步与异步排他写锁（重入、互斥与异常释放）
  // 保障功能：同链重入不死锁、异常/reject 必释放、重复释放不误解外层锁、同步回调拒返回 Promise、同进程并行异步严格互斥。
  // 最后修改：第 112 轮对话（2026-12-21 07:45）
  // ============================================================================
  //    同进程内两个并行独立异步任务严格互斥排队（绝不并发进临界区）
  const lockSite = path.join(sandbox, 'lock-site')
  fs.mkdirSync(lockSite, { recursive: true })
  assert.equal(isWriteLocked(lockSite), false)

  // 同步嵌套重入 + 内层退出不得解开外层锁 + 禁止在同步 withWriteLock 中返回 Promise
  const nestedSync = withWriteLock(lockSite, () => {
    assert.equal(isWriteLocked(lockSite), true)
    const inner = withWriteLock(lockSite, () => 'nested-sync-ok')
    assert.equal(isWriteLocked(lockSite), true, '内层重入退出后外层锁仍必须保持持有')
    assert.equal(fs.existsSync(getWriteLockDir(lockSite)), true)
    return inner
  })
  assert.equal(nestedSync, 'nested-sync-ok')
  assert.equal(isWriteLocked(lockSite), false)
  assert.equal(fs.existsSync(getWriteLockDir(lockSite)), false)

  assert.throws(() => withWriteLock(lockSite, () => Promise.resolve(1)), TypeError)
  assert.equal(isWriteLocked(lockSite), false, 'withWriteLock 拦截 Promise 后也必须释放写锁')

  assert.throws(() => withWriteLock(lockSite, () => { throw new Error('sync boom') }), /sync boom/)
  assert.equal(isWriteLocked(lockSite), false, '同步回调抛错后必须释放写锁')

  // 异步嵌套重入 + 异常 reject 释放
  const nestedAsync = await withWriteLockAsync(lockSite, async () => {
    assert.equal(isWriteLocked(lockSite), true)
    return await withWriteLockAsync(lockSite, async () => {
      await new Promise((r) => setTimeout(r, 20))
      return 'nested-async-ok'
    })
  })
  assert.equal(nestedAsync, 'nested-async-ok')
  assert.equal(isWriteLocked(lockSite), false)

  await assert.rejects(
    () => withWriteLockAsync(lockSite, async () => { throw new Error('async boom') }),
    /async boom/
  )
  assert.equal(isWriteLocked(lockSite), false, '异步回调 reject 后必须释放写锁')

  // 同进程两个并行的独立异步任务必须严格串行互斥（overlap 恒为 0）
  let activeInCritical = 0
  let maxConcurrentInCritical = 0
  const events = []
  await Promise.all([
    withWriteLockAsync(lockSite, async () => {
      activeInCritical += 1
      maxConcurrentInCritical = Math.max(maxConcurrentInCritical, activeInCritical)
      events.push('A-enter')
      await new Promise((r) => setTimeout(r, 80))
      events.push('A-exit')
      activeInCritical -= 1
    }, { waitMs: 3000, pollMs: 15 }),
    withWriteLockAsync(lockSite, async () => {
      activeInCritical += 1
      maxConcurrentInCritical = Math.max(maxConcurrentInCritical, activeInCritical)
      events.push('B-enter')
      await new Promise((r) => setTimeout(r, 40))
      events.push('B-exit')
      activeInCritical -= 1
    }, { waitMs: 3000, pollMs: 15 })
  ])
  assert.equal(maxConcurrentInCritical, 1, '同进程内两个并行独立异步任务不得同时进入写锁临界区')
  assert.equal(events.length, 4)
  assert.equal(isWriteLocked(lockSite), false)

  // ============================================================================
  // 5. 写锁过期接管与初始化宽限期保护
  // 保障功能：2 秒初始化宽限期内不误删新锁、外部清锁后其他进程新建空锁不被误删、过期空锁与死进程锁自动安全清理。
  // 最后修改：第 112 轮对话（2026-12-21 07:45）
  // ============================================================================
  //    清理持续失败也必须按 waitMs 超时（绝不死循环）
  const lockDir = getWriteLockDir(lockSite)

  // 模拟外部已删锁目录且另一进程刚建好新空锁目录：本进程退出 withWriteLock 时绝不能误删该空目录
  withWriteLock(lockSite, () => {
    fs.rmSync(lockDir, { recursive: true, force: true })
    fs.mkdirSync(lockDir, { recursive: true })
  })
  assert.equal(fs.existsSync(lockDir), true, '退出写锁时绝不能误删缺少匹配 token 的新空锁目录')
  assert.equal(isWriteLocked(lockSite, { initGraceMs: 2000 }), true)
  assert.throws(
    () => withWriteLock(lockSite, () => {}, { waitMs: 120, pollMs: 30, initGraceMs: 2000 }),
    /正在初始化/
  )
  assert.equal(fs.existsSync(lockDir), true, '宽限期内不得删掉其他进程正在初始化的锁目录')

  // 超过初始化宽限期的空锁目录应自动清理并抢锁成功
  const oldTime = new Date(Date.now() - 5000)
  fs.utimesSync(lockDir, oldTime, oldTime)
  withWriteLock(lockSite, () => {
    assert.equal(fs.existsSync(path.join(lockDir, 'owner.json')), true)
  }, { waitMs: 500, pollMs: 20, initGraceMs: 1000 })
  assert.equal(fs.existsSync(lockDir), false)

  // 存活 PID 应超时并报持有进程号；已死 PID 自动清理；清理失败时也必须在 waitMs 内超时退出
  fs.mkdirSync(lockDir, { recursive: true })
  fs.writeFileSync(path.join(lockDir, 'owner.json'), JSON.stringify({ pid: 999999, token: 't1', siteRoot: lockSite }), 'utf8')
  assert.throws(
    () => withWriteLock(lockSite, () => {}, { waitMs: 120, pollMs: 30, pidAliveCheck: () => true }),
    /持有进程号 999999/
  )

  // 模拟 renameSync 持续报 EBUSY 无法清理过期锁：必须受 waitMs 约束退出，绝不能死循环
  fs.renameSync = () => {
    const err = new Error('persistent busy')
    err.code = 'EBUSY'
    throw err
  }
  try {
    const t0 = Date.now()
    assert.throws(
      () => withWriteLock(lockSite, () => {}, { waitMs: 120, pollMs: 25, pidAliveCheck: () => false }),
      /等待写锁超时/
    )
    assert.ok(Date.now() - t0 < 2000, '过期锁清理持续失败时必须按 waitMs 超时退出')
  } finally {
    fs.renameSync = realRenameSync
  }

  withWriteLock(lockSite, () => {}, { waitMs: 500, pollMs: 20, pidAliveCheck: () => false })
  assert.equal(fs.existsSync(lockDir), false)

  // isPidAlive：当前进程存活，非正整数与极大的不存在 PID 为假，EPERM 视为存活
  assert.equal(isPidAlive(process.pid), true)
  assert.equal(isPidAlive(0), false)
  assert.equal(isPidAlive(-1), false)
  const realKill = process.kill
  process.kill = () => { const e = new Error('eperm'); e.code = 'EPERM'; throw e }
  try {
    assert.equal(isPidAlive(12345), true, 'process.kill 抛 EPERM 时必须视为进程存活')
  } finally {
    process.kill = realKill
  }

  // ============================================================================
  // 6. 真正跨进程并发排队
  // 保障功能：子进程持锁期间父进程阻塞等待直至锁释放，任何异常均先清理子进程不留孤儿。
  // 最后修改：第 112 轮对话（2026-12-21 07:45）
  // ============================================================================
  const holderScript = [
    `import { withWriteLockAsync } from ${JSON.stringify(new URL('../core/fs-safe.mjs', import.meta.url).href)};`,
    `await withWriteLockAsync(${JSON.stringify(lockSite)}, async () => {`,
    `  console.log('LOCKED');`,
    `  await new Promise((r) => setTimeout(r, 320));`,
    `});`
  ].join('\n')

  let parentLockChecked = false
  await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['--input-type=module', '-e', holderScript], {
      cwd: SITE_ROOT,
      stdio: ['ignore', 'pipe', 'pipe']
    })
    let stdoutBuf = ''
    let stderr = ''
    let parentError = null
    child.stderr.on('data', (chunk) => { stderr += chunk.toString() })
    child.stdout.on('data', (chunk) => {
      stdoutBuf += chunk.toString()
      if (parentLockChecked || !stdoutBuf.includes('LOCKED')) return
      parentLockChecked = true
      try {
        const t0 = Date.now()
        withWriteLock(lockSite, () => {
          const waited = Date.now() - t0
          assert.ok(waited >= 120, `父进程必须等待子进程释放锁，实际仅等待 ${waited}ms`)
        }, { waitMs: 3000, pollMs: 30 })
      } catch (err) {
        parentError = err
      }
    })
    child.on('error', reject)
    child.on('close', (code) => {
      if (parentError) reject(parentError)
      else if (code !== 0) reject(new Error(`持锁子进程异常退出 (${code}): ${stderr}`))
      else resolve()
    })
  })
  assert.equal(parentLockChecked, true, '跨进程测试必须真实执行父进程抢锁断言，不得静默跳过')

  // ============================================================================
  // 7. 内存回滚事务 FileTransaction
  // 保障功能：多步写入/新建/改名逆序回滚、拒绝覆盖已有目标、同文件二次写入恢复初版、保留非空父目录、回滚自身失败汇总报告。
  // 最后修改：第 112 轮对话（2026-12-21 07:45）
  // ============================================================================
  const txDir = path.join(sandbox, 'tx-test')
  const existingFile = path.join(txDir, 'keep.md')
  const nestedNewFile = path.join(txDir, 'deep', 'nested', 'created.md')
  const keepNonEmptyDir = path.join(txDir, 'shared-dir')
  const existingSibling = path.join(keepNonEmptyDir, 'sibling.md')
  const moveSrc = path.join(txDir, 'before.md')
  const moveDst = path.join(txDir, 'after.md')
  fs.mkdirSync(keepNonEmptyDir, { recursive: true })
  fs.writeFileSync(existingFile, '原文内容', 'utf8')
  fs.writeFileSync(existingSibling, '保留兄弟文件', 'utf8')
  fs.writeFileSync(moveSrc, '待改名文件', 'utf8')

  const tx = new FileTransaction()
  tx.writeFile(existingFile, '第一次修改')
  tx.writeFile(existingFile, '第二次修改')
  tx.writeFile(nestedNewFile, '新建文件')
  tx.writeFile(path.join(keepNonEmptyDir, 'extra.md'), '临时文件')
  // 拒绝直接改名覆盖已存在的不同路径文件
  assert.throws(() => tx.rename(moveSrc, existingFile), /目标路径已存在/)
  tx.rename(moveSrc, moveDst)

  tx.rollback()
  assert.equal(fs.readFileSync(existingFile, 'utf8'), '原文内容', '同一文件写两次后回滚必须恢复最初原文')
  assert.equal(fs.existsSync(nestedNewFile), false)
  assert.equal(fs.existsSync(path.join(txDir, 'deep')), false, '新建的空父目录必须删除')
  assert.equal(fs.existsSync(existingSibling), true, '非空父目录及其原有文件必须保留')
  assert.equal(fs.existsSync(moveSrc), true)
  assert.equal(fs.existsSync(moveDst), false)

  // 回滚自身失败分支：即使其中一步找不到待回滚文件，仍须继续回滚其余步骤并汇总报错提示用 Git 恢复
  const txPartial = new FileTransaction()
  txPartial.writeFile(existingFile, '会被恢复')
  txPartial.rename(moveSrc, moveDst)
  fs.unlinkSync(moveDst) // 故意破坏第二步待恢复文件，迫使该步回滚报错
  assert.throws(() => txPartial.rollback(), /回滚未完全成功[\s\S]*git status/)
  assert.equal(fs.readFileSync(existingFile, 'utf8'), '原文内容', '某一步回滚失败后仍必须继续恢复其余步骤')

  // ============================================================================
  // 8. 命令与子进程运行日志模块
  // 保障功能：只读关闭零写盘、开启缺 siteRoot 报错、同毫秒连建不撞名、按最旧顺序淘汰且保活跃与非 .log 文件、
  // 建目录/追加/清理旧日志遇到任意磁盘或权限异常均向 stderr 降级告警，绝不崩溃主命令。
  // 最后修改：第 112 轮对话（2026-12-21 07:45）
  // ============================================================================
  //    close({ ok: false })、子进程非零退出与 spawn 失败、运行中删日志目录不崩进程
  const readOnlySite = path.join(sandbox, 'readonly-log-site')
  fs.mkdirSync(readOnlySite, { recursive: true })
  const noopLogger = createCommandLogger({ siteRoot: readOnlySite, command: 'check', enabled: false })
  noopLogger.info('should not write')
  noopLogger.close({ ok: true })
  assert.equal(fs.existsSync(getLogsDir(readOnlySite)), false, '只读模式关闭日志时绝不能建 .cache/logs/')
  assert.throws(() => createCommandLogger({ enabled: true }), /siteRoot/)

  const logSite = path.join(sandbox, 'active-log-site')
  const logDir = getLogsDir(logSite)
  fs.mkdirSync(logDir, { recursive: true })
  fs.writeFileSync(path.join(logDir, 'keep-note.txt'), 'not a log', 'utf8')

  // 不加任何 sleep，同一毫秒内连续建 5 个日志器，验证绝不撞名且准确删掉 op-0、op-1、保留 op-2、op-3、op-4
  for (let i = 0; i < 5; i += 1) {
    const logger = createCommandLogger({ siteRoot: logSite, command: `op-${i}`, args: ['--flag'], enabled: true, maxFiles: 3 })
    logger.info(`step ${i}`)
    if (i === 4) {
      const subOk = await runSubprocessLogged(
        process.execPath,
        ['-e', 'console.log("HELLO_OUT"); console.error("HELLO_ERR");'],
        { cwd: SITE_ROOT, logger, streamToConsole: false, label: 'node-ok' }
      )
      assert.equal(subOk.status, 0)
      assert.ok(subOk.stdout.includes('HELLO_OUT'))
      assert.ok(subOk.stderr.includes('HELLO_ERR'))

      const subFail = await runSubprocessLogged(
        process.execPath,
        ['-e', 'console.error("FAIL_MSG"); process.exit(7);'],
        { cwd: SITE_ROOT, logger, streamToConsole: false, label: 'node-fail' }
      )
      assert.equal(subFail.status, 7)
      assert.ok(subFail.stderr.includes('FAIL_MSG'))

      await assert.rejects(
        () => runSubprocessLogged('definitely-nonexistent-binary-xyz-9876', [], {
          cwd: SITE_ROOT, logger, streamToConsole: false, label: 'bad-bin'
        })
      )
      logger.close({ ok: false, error: new Error('recorded-failure') })
    } else {
      logger.close({ ok: true })
    }
  }
  const survivingLogs = fs.readdirSync(logDir).filter((name) => name.endsWith('.log')).sort()
  assert.equal(survivingLogs.length, 3, '日志数量超过 maxFiles 时必须自动清理最旧日志')
  assert.ok(survivingLogs.every((name) => !name.includes('op-0') && !name.includes('op-1')), '最旧的 op-0 与 op-1 必须被淘汰')
  assert.ok(survivingLogs.some((name) => name.includes('op-2')) && survivingLogs.some((name) => name.includes('op-4')))
  assert.equal(fs.existsSync(path.join(logDir, 'keep-note.txt')), true, 'pruneOldLogs 不得误删非 .log 文件')
  assert.equal(pruneOldLogs(logDir, 0), 0, '非法 maxFiles 应安全返回 0')
  const latestLogText = fs.readFileSync(path.join(logDir, survivingLogs.at(-1)), 'utf8')
  assert.ok(latestLogText.includes('HELLO_OUT') && latestLogText.includes('HELLO_ERR'))
  assert.ok(latestLogText.includes('status=failed') && latestLogText.includes('recorded-failure'))

  // 子进程输出中途删掉日志目录：日志器必须自动重建，绝不崩进程
  const resilientLogger = createCommandLogger({ siteRoot: logSite, command: 'resilient', enabled: true })
  fs.rmSync(logDir, { recursive: true, force: true })
  const resAfterRm = await runSubprocessLogged(
    process.execPath,
    ['-e', 'console.log("SURVIVED");'],
    { cwd: SITE_ROOT, logger: resilientLogger, streamToConsole: false, label: 'resilient' }
  )
  assert.equal(resAfterRm.status, 0)
  assert.ok(resAfterRm.stdout.includes('SURVIVED'))
  resilientLogger.close({ ok: true })

  // 永久写盘失败降级分支：即使建目录后追加日志仍抛 ENOSPC，也只能降级向 stderr 告警且绝不抛错崩主命令
  const degradeLogger = createCommandLogger({ siteRoot: logSite, command: 'degrade', enabled: true })
  const origAppendFileSync = fs.appendFileSync
  const origStderrWrite = process.stderr.write
  const stderrChunks = []
  fs.appendFileSync = () => {
    const err = new Error('simulated permanent ENOSPC')
    err.code = 'ENOSPC'
    throw err
  }
  process.stderr.write = (chunk) => {
    stderrChunks.push(String(chunk))
    return true
  }
  try {
    degradeLogger.info('first line triggers permanent fallback')
    degradeLogger.warn('second line skipped silently after writeDisabled')
    degradeLogger.close({ ok: true })
  } finally {
    fs.appendFileSync = origAppendFileSync
    process.stderr.write = origStderrWrite
  }
  assert.equal(stderrChunks.length, 1, '永久写盘失败后应只输出一次降级告警并进入 writeDisabled 状态')
  assert.ok(stderrChunks[0].includes('simulated permanent ENOSPC'))

  // 启动建目录失败（ENOSPC）与 pruneOldLogs 读目录权限失败（EACCES）：均须降级不崩主命令
  const origMkdirSync = fs.mkdirSync
  const origReaddirSync = fs.readdirSync
  const initStderrChunks = []
  fs.mkdirSync = (dir, opts) => {
    if (String(dir).includes('mkdir-fail-site')) {
      const err = new Error('simulated mkdir ENOSPC')
      err.code = 'ENOSPC'
      throw err
    }
    return origMkdirSync(dir, opts)
  }
  process.stderr.write = (chunk) => {
    initStderrChunks.push(String(chunk))
    return true
  }
  let degradedInitLogger
  try {
    degradedInitLogger = createCommandLogger({ siteRoot: path.join(sandbox, 'mkdir-fail-site'), command: 'init-fail', enabled: true })
    degradedInitLogger.info('should not throw')
    degradedInitLogger.close({ ok: true })
  } finally {
    fs.mkdirSync = origMkdirSync
    process.stderr.write = origStderrWrite
  }
  assert.equal(degradedInitLogger.logFile, null, '建目录失败降级后 logFile 应为 null')
  assert.equal(initStderrChunks.length, 1, '建目录失败应向 stderr 输出一次降级告警')
  assert.ok(initStderrChunks[0].includes('simulated mkdir ENOSPC'))

  fs.readdirSync = (dir, opts) => {
    if (path.resolve(String(dir)) === path.resolve(logDir)) {
      const err = new Error('simulated readdir EACCES')
      err.code = 'EACCES'
      throw err
    }
    return origReaddirSync(dir, opts)
  }
  try {
    assert.equal(pruneOldLogs(logDir, 1), 0, 'pruneOldLogs 遇 readdirSync 权限异常时必须安全返回 0 而不抛错')
  } finally {
    fs.readdirSync = origReaddirSync
  }

  // ============================================================================
  // 9. BuildGraphCache 持久化增量编译缓存
  // 保障功能：真实缓存失效、保留依赖键大小写、版本号升级重建、畸形项防假命中/防崩溃、prune 清理、只读模式零写盘与 hashFileContent。
  // 最后修改：第 112 轮对话（2026-12-21 07:45）
  // ============================================================================
  assert.equal(hashFileContent(path.join(sandbox, 'not-exists.md')), 'missing')
  assert.match(hashFileContent(existingFile), /^[a-f0-9]{20}$/)

  // 只读模式 persist: false 绝不写盘
  const readOnlyCacheDir = path.join(sandbox, 'readonly-cache')
  const roCache = new BuildGraphCache(readOnlyCacheDir, { persist: false })
  roCache.run('task:ro', () => 'h1', (ctx) => { ctx.depend('k1'); return { ro: true } })
  roCache.prune(['task:ro'])
  roCache.save()
  assert.equal(fs.existsSync(readOnlyCacheDir), false, 'persist: false 时绝不能在磁盘创建任何缓存目录或文件')

  const cacheDir = path.join(sandbox, 'build-graph-test')
  const cache1 = new BuildGraphCache(cacheDir)
  assert.throws(() => cache1.run('task:undef', () => 'h', () => undefined), TypeError)

  let runs = 0
  const depValues = new Map([
    ['file:/Repo/MixedCase.md', 'hash-upper-1'],
    ['file:/Repo/mixedcase.md', 'hash-lower-1']
  ])
  const res1 = cache1.run('task:case', (k) => depValues.get(k) ?? 'missing', (ctx) => {
    runs += 1
    ctx.depend('file:/Repo/MixedCase.md')
    return { ok: true, runs }
  })
  cache1.run('task:obsolete', () => 'h', (ctx) => { ctx.depend('x'); return { old: 1 } })
  assert.equal(res1.hit, false)
  cache1.save()

  // 只改不同大小写的另一个键：不应误失效
  depValues.set('file:/Repo/mixedcase.md', 'hash-lower-2')
  const cache2 = new BuildGraphCache(cacheDir)
  const res2 = cache2.run('task:case', (k) => depValues.get(k) ?? 'missing', (ctx) => {
    runs += 1
    ctx.depend('file:/Repo/MixedCase.md')
    return { ok: true, runs }
  })
  assert.equal(res2.hit, true, '不同大小写的无关依赖键变化不应导致误失效')

  // 真正修改被依赖的 MixedCase.md 哈希：必须失效重算！
  depValues.set('file:/Repo/MixedCase.md', 'hash-upper-2')
  const cache2b = new BuildGraphCache(cacheDir)
  const res2b = cache2b.run('task:case', (k) => depValues.get(k) ?? 'missing', (ctx) => {
    runs += 1
    ctx.depend('file:/Repo/MixedCase.md')
    return { ok: true, runs }
  })
  assert.equal(res2b.hit, false, '真实依赖哈希变化后缓存必须失效重算')
  cache2b.save()

  // prune 清理已删除任务，且跳过 tasks/ 下意外子目录不报错
  fs.mkdirSync(path.join(cacheDir, 'tasks', 'unexpected-subdir'), { recursive: true })
  const taskFilesBeforePrune = fs.readdirSync(path.join(cacheDir, 'tasks')).filter((n) => n.endsWith('.json'))
  assert.equal(taskFilesBeforePrune.length, 2)
  cache2b.prune(['task:case'])
  cache2b.save()
  const taskFilesAfterPrune = fs.readdirSync(path.join(cacheDir, 'tasks')).filter((n) => n.endsWith('.json'))
  assert.equal(taskFilesAfterPrune.length, 1, 'prune() 必须删除不再活跃的旧任务载荷文件')

  // 版本号不匹配应自动重建
  const idxObj = JSON.parse(fs.readFileSync(path.join(cacheDir, 'index.json'), 'utf8'))
  fs.writeFileSync(path.join(cacheDir, 'index.json'), JSON.stringify({ ...idxObj, version: 'old-v0' }), 'utf8')
  const cacheVer = new BuildGraphCache(cacheDir)
  assert.equal(cacheVer.isUpToDate('task:case', (k) => depValues.get(k) ?? 'missing'), false, '版本号变更后必须失效重建')

  // 畸形字段防假命中与防崩溃：deps 为数字、payloadFile 为数字或带 ../ 路径穿越
  fs.writeFileSync(path.join(cacheDir, 'index.json'), JSON.stringify({
    version: BUILD_CACHE_VERSION,
    entries: {
      'task:bad-deps': { deps: 123, payloadFile: '0123456789abcdef0123.json' },
      'task:bad-file': { deps: { a: '1' }, payloadFile: '../escape.json' },
      'task:num-file': { deps: { a: '1' }, payloadFile: 999 }
    }
  }), 'utf8')
  const cacheMalformed = new BuildGraphCache(cacheDir)
  assert.equal(cacheMalformed.isUpToDate('task:bad-deps', () => 'anything'), false, 'deps 为数字绝不能虚假命中')
  assert.equal(cacheMalformed.isUpToDate('task:bad-file', () => '1'), false, '含路径穿越的 payloadFile 必须被拒绝')
  assert.equal(cacheMalformed.isUpToDate('task:num-file', () => '1'), false, '非字符串 payloadFile 必须被拒绝')

  // 空 index.json 与语法损坏 JSON 自动重建
  fs.writeFileSync(path.join(cacheDir, 'index.json'), '', 'utf8')
  const cacheEmpty = new BuildGraphCache(cacheDir)
  assert.equal(cacheEmpty.run('task:case', (k) => depValues.get(k) ?? 'missing', (ctx) => {
    ctx.depend('file:/Repo/MixedCase.md')
    return { rebuilt: true }
  }).hit, false)
  cacheEmpty.save()

  // 单个任务载荷 JSON 损坏后自动重算
  const savedIndex = JSON.parse(fs.readFileSync(path.join(cacheDir, 'index.json'), 'utf8'))
  const payloadFile = savedIndex.entries['task:case'].payloadFile
  fs.writeFileSync(path.join(cacheDir, 'tasks', payloadFile), 'NOT_JSON', 'utf8')
  const cacheCorruptPayload = new BuildGraphCache(cacheDir)
  assert.equal(cacheCorruptPayload.run('task:case', (k) => depValues.get(k) ?? 'missing', (ctx) => {
    ctx.depend('file:/Repo/MixedCase.md')
    return { rebuiltPayload: true }
  }).hit, false)

  console.log('FS-safe, write-lock (sync/async/cross-process), transaction rollback, logger & build-graph tests passed.')
} finally {
  fs.rmSync(sandbox, { recursive: true, force: true })
}
