/** Pixels traveled use active time only; the text stops at its last readable position. */
export function readingScrollOffset(elapsedMs, speed, maximum) {
  if (![elapsedMs, speed, maximum].every(Number.isFinite)) return 0
  return Math.min(Math.max(0, maximum), Math.max(0, elapsedMs) / 1000 * Math.max(0, speed))
}
