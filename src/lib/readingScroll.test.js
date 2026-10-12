import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readingRows, readingScrollOffset } from './readingScroll.js'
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

test('reading rows contain three to five words without dropping or rearranging text', () => {
  for (let count = 3; count <= 100; count++) {
    const words = Array.from({ length: count }, (_, i) => 'word' + i)
    const rows = readingRows(words.join('  '))
    assert.ok(rows.every(row => row.split(' ').length >= 3 && row.split(' ').length <= 5))
    assert.equal(rows.join(' '), words.join(' '))
  }
  assert.deepEqual(readingRows(' \n '), [])
  assert.deepEqual(readingRows('one'), ['one'])
  assert.deepEqual(readingRows('one two'), ['one two'])
  assert.deepEqual(readingRows('<b>plain text</b> stays plain'), ['<b>plain text</b> stays plain'])
})
