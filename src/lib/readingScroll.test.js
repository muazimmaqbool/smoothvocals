import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readingScrollOffset } from './readingScroll.js'
import { createCountdown } from './countdown.js'

test('scroll position follows active time through pause, resume, timer expiry and reset', () => {
  let time = 0
  const timer = createCountdown(10, () => time, () => time)
  const position = () => readingScrollOffset(timer.snapshot().elapsedMs, 20, 1000)
  timer.start(); time = 2000; assert.equal(position(), 40)
  timer.pause(); time = 7000; assert.equal(position(), 40)
  timer.resume(); time = 9000; assert.equal(position(), 80)
  time = 30000; assert.equal(position(), 200)
  timer.reset(); assert.equal(position(), 0)
})
test('scroll position clamps to passage end and rejects invalid dimensions', () => {
  assert.equal(readingScrollOffset(10000, 100, 120), 120)
  assert.equal(readingScrollOffset(1000, 20, -1), 0)
  assert.equal(readingScrollOffset(-1, 20, 100), 0)
  assert.equal(readingScrollOffset(NaN, 20, 100), 0)
})
