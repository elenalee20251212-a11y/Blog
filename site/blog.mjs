#!/usr/bin/env node
import { runCli } from './cli/commands.mjs'

try {
  await runCli(process.argv.slice(2))
} catch (error) {
  console.error(`\n操作失败：${error instanceof Error ? error.message : String(error)}`)
  process.exitCode = 1
}
