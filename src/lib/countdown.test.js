import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createCountdown } from './countdown.js'

function setup(seconds) {
  let time = 0
  let wall = Date.parse('2026-10-10T10:00:00Z')
  const timer = createCountdown(seconds, () => time, () => wall)
  return { timer, advance(ms) { time += ms; wall += ms }, wall: () => wall }
}

test('delayed refresh expires exactly at the duration, not the late tick', () => {
  const { timer, advance } = setup(5)
  timer.start(); advance(90000)
  const result = timer.snapshot()
  assert.equal(result.status, 'finished')
  assert.equal(result.elapsedMs, 5000)
  assert.equal(result.remainingMs, 0)
  assert.equal(result.completedAt, '2026-10-10T10:00:05.000Z')
  assert.equal(result.completionReason, 'timer')
  advance(90000)
  assert.deepEqual(timer.snapshot(), result)
})

test('paused time is excluded and resume moves the completion deadline', () => {
  const { timer, advance } = setup(10)
  timer.start(); advance(3000); timer.pause(); advance(60000)
  assert.equal(timer.snapshot().elapsedMs, 3000)
  assert.equal(timer.snapshot().remainingMs, 7000)
  timer.resume(); advance(7000)
  assert.equal(timer.snapshot().elapsedMs, 10000)
  assert.equal(timer.snapshot().completedAt, '2026-10-10T10:01:10.000Z')
})

test('finishing early from running or paused saves actual active time', () => {
  for (const paused of [true, false]) {
    const { timer, advance } = setup(120)
    timer.start(); advance(2250)
    if (paused) { timer.pause(); advance(30000) }
    timer.finish()
    assert.equal(timer.snapshot().elapsedMs, 2250)
    assert.equal(timer.snapshot().completionReason, 'early')
    advance(50000); timer.finish()
    assert.equal(timer.snapshot().elapsedMs, 2250)
  }
})

test('pausing or finishing after the deadline still records a timed completion', () => {
  for (const action of ['pause', 'finish']) {
    const { timer, advance } = setup(2)
    timer.start(); advance(7000); timer[action]()
    assert.equal(timer.snapshot().status, 'finished')
    assert.equal(timer.snapshot().elapsedMs, 2000)
    assert.equal(timer.snapshot().completionReason, 'timer')
  }
})

test('duration is validated and cannot change during practice; reset clears history', () => {
  for (const seconds of [0, -1, 1.5, 3601, NaN, Infinity]) assert.throws(() => createCountdown(seconds))
  const { timer, advance } = setup(10)
  assert.equal(timer.setDuration(3), true)
  timer.start(); advance(1000)
  assert.equal(timer.setDuration(5), false)
  timer.pause(); assert.equal(timer.setDuration(5), false)
  timer.reset()
  assert.equal(timer.snapshot().status, 'idle')
  assert.equal(timer.snapshot().elapsedMs, 0)
  assert.equal(timer.snapshot().startedAt, null)
  assert.equal(timer.snapshot().completedAt, null)
  assert.equal(timer.setDuration(5), true)
  timer.start(); advance(5000)
  assert.equal(timer.snapshot().elapsedMs, 5000)
})

test('repeated starts and resumes do not move the active interval', () => {
  const { timer, advance } = setup(10)
  timer.start(); advance(1000); timer.start(); advance(1000)
  assert.equal(timer.snapshot().elapsedMs, 2000)
  timer.pause(); advance(1000); timer.resume(); advance(1000); timer.resume()
  assert.equal(timer.snapshot().elapsedMs, 3000)
})
