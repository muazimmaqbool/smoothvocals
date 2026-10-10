import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createStopwatch, formatElapsed } from './stopwatch.js'

test('only active intervals count, including finish while paused', () => {
  let time = 0
  const clock = createStopwatch(() => time)
  clock.start(); time = 2500; clock.pause(); time = 12000
  assert.equal(clock.snapshot().elapsedMs, 2500)
  clock.resume(); time = 15500; clock.pause(); time = 30000; clock.finish()
  assert.equal(clock.snapshot().elapsedMs, 6000)
  assert.equal(clock.snapshot().status, 'finished')
})

test('finish freezes time and reset clears prior time', () => {
  let time = 0
  const clock = createStopwatch(() => time)
  clock.start(); time = 1250; clock.finish(); time = 90000
  assert.equal(clock.snapshot().elapsedMs, 1250)
  clock.reset()
  assert.deepEqual(clock.snapshot(), { status: 'idle', elapsedMs: 0, startedAt: null })
  clock.start(); time = 91000
  assert.equal(clock.snapshot().elapsedMs, 1000)
})

test('repeated and invalid transitions do not lose or invent time', () => {
  let time = 0
  const clock = createStopwatch(() => time)
  clock.resume(); clock.pause(); clock.finish()
  assert.equal(clock.snapshot().status, 'idle')
  clock.start(); time = 1000; clock.start()
  assert.equal(clock.snapshot().elapsedMs, 1000)
  clock.pause(); clock.pause(); time = 5000; clock.resume(); clock.resume(); time = 6000
  clock.finish(); clock.finish(); clock.resume()
  assert.equal(clock.snapshot().elapsedMs, 2000)
})

test('display supports long sessions without rounding elapsed time up', () => {
  assert.equal(formatElapsed(0), '00:00')
  assert.equal(formatElapsed(59999), '00:59')
  assert.equal(formatElapsed(3661000), '61:01')
})
