import assert from 'node:assert/strict'
import { test } from 'node:test'
import { summarizeToday } from './sessionCalculations.js'

// Each Node test file runs in its own process. A non-UTC zone catches UTC-day bugs.
process.env.TZ = 'Asia/Kolkata'

test('local-day totals include reading and exercise sessions at the correct boundaries', () => {
  const now = new Date(2026, 9, 10, 12)
  const start = new Date(2026, 9, 10).getTime()
  const end = new Date(2026, 9, 11).getTime()
  const sessions = [
    { kind: 'reading', durationSeconds: 35.25, completedAt: new Date(start).toISOString() },
    { kind: 'exercise', durationSeconds: 125.5, completedAt: new Date(end - 1).toISOString() },
    { kind: 'exercise', durationSeconds: 500, completedAt: new Date(start - 1).toISOString() },
    { kind: 'reading', durationSeconds: 500, completedAt: new Date(end).toISOString() },
    { durationSeconds: 90 },
    { durationSeconds: 90, completedAt: 'invalid' },
    { durationSeconds: 0, completedAt: now.toISOString() },
    { durationSeconds: -5, completedAt: now.toISOString() },
    { durationSeconds: NaN, completedAt: now.toISOString() },
  ]
  assert.equal(new Date(start).toISOString().slice(0, 10), '2026-10-09')
  assert.deepEqual(summarizeToday(sessions, now), { durationSeconds: 160.75, completedActivities: 2 })
  assert.deepEqual(summarizeToday([], now), { durationSeconds: 0, completedActivities: 0 })
})

test('spring and autumn daylight-saving days use calendar midnight, not 24-hour arithmetic', () => {
  process.env.TZ = 'America/New_York'
  try {
    for (const [month, day, hours] of [[2, 8, 23], [10, 1, 25]]) {
      const start = new Date(2026, month, day)
      const end = new Date(2026, month, day + 1)
      assert.equal((end - start) / 3600000, hours)
      const sessions = [
        { durationSeconds: 10, completedAt: new Date(end.getTime() - 1).toISOString() },
        { durationSeconds: 999, completedAt: end.toISOString() },
      ]
      assert.deepEqual(summarizeToday(sessions, start), { durationSeconds: 10, completedActivities: 1 })
    }
  } finally { process.env.TZ = 'Asia/Kolkata' }
})
