/**
 * @fileoverview 全站唯一的中英文搜索分词器（依赖图第 1 层，零外部与本地依赖，供 Node 构建端与浏览器端直接共用同一份源码）。
 *
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 *
 * 本模块作为固定边界的黑盒模块对外只暴露唯一接口 `tokenizeSearchText`：
 * - 英文与数字按连续词段小写切分；
 * - 中日韩文字同时输出每个单字与相邻双字词元，保证“群”“环”“域”“层”等单字搜索必然命中，
 *   同时保留双字词元以维持多字词组（如“有限群”“局部域”）的高精度排序。
 */

const TOKEN_SEGMENT_RE = /[a-z0-9]+|[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]+/gu
const CJK_RE = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u

/**
 * 将输入文本切分为供 MiniSearch 建索引与检索共用的词元数组。
 * 最后修改：第 115 轮对话（2026-12-22 05:37）
 *
 * @param {string} value 待分词的标题、路径、正文或查询字符串。
 * @returns {string[]} 词元列表（英文数字整词、CJK 单字与相邻双字）。
 */
export function tokenizeSearchText(value) {
  const tokens = []
  const segments = String(value ?? '').toLowerCase().match(TOKEN_SEGMENT_RE) ?? []
  for (const segment of segments) {
    if (!CJK_RE.test(segment)) {
      tokens.push(segment)
      continue
    }
    const chars = [...segment]
    for (const ch of chars) {
      tokens.push(ch)
    }
    for (let i = 0; i < chars.length - 1; i += 1) {
      tokens.push(`${chars[i]}${chars[i + 1]}`)
    }
  }
  return tokens
}
