/** Pixels traveled use active time only; the text stops at its last readable position. */
export function readingScrollOffset(elapsedMs, speed, maximum) {
  if (![elapsedMs, speed, maximum].every(Number.isFinite)) return 0
  return Math.min(Math.max(0, maximum), Math.max(0, elapsedMs) / 1000 * Math.max(0, speed))
}

/** Keep natural word order while avoiding a final row with only one or two words. */
export function readingRows(text) {
  const words = text.trim().split(/\s+/).filter(Boolean)
  const rows = []
  let index = 0
  while (index < words.length) {
    const remaining = words.length - index
    // Use four words per row, or split six remaining words into two rows of three.
    const size = remaining <= 5 ? remaining : remaining === 6 ? 3 : 4
    rows.push(words.slice(index, index + size).join(' '))
    index += size
  }
  return rows
}
