import assert from 'node:assert/strict'
import { test } from 'node:test'
import { filterSessionHistory, localDateKey, summarizeProgress } from './progress.js'

process.env.TZ = 'Asia/Kolkata'
const now = new Date(2026, 9, 10, 12)
const session = (id, day, seconds, extra = {}) => ({ id, kind: 'exercise', exerciseId: 'breathing', completedAt: new Date(2026, 9, day, 0, 0).toISOString(), durationSeconds: seconds, ...extra })

test('empty progress has seven calendar days of zero and no rating averages', () => {
  const result = summarizeProgress([], [], now)
  assert.equal(result.completedSessions, 0)
  assert.equal(result.durationSeconds, 0)
  assert.equal(result.confidence, null)
  assert.equal(result.comfort, null)
  assert.deepEqual(result.days.map(day => day.dateKey), ['2026-10-04', '2026-10-05', '2026-10-06', '2026-10-07', '2026-10-08', '2026-10-09', '2026-10-10'])
  assert.ok(result.days.every(day => day.minutes === 0 && day.sessions === 0 && day.confidence === null))
})

test('actual seconds are summed before rounding; reading and unknown exercises remain included', () => {
  const result = summarizeProgress([
    session('a', 10, 30.25), session('b', 10, 30.25, { kind: 'reading', passageTitle: 'My passage' }),
    session('c', 3, 120, { exerciseId: 'retired-exercise', exerciseTitle: 'An older exercise' }),
    session('d', 9, 0), session('e', 9, NaN), session('f', 9, 90, { completedAt: 'bad' }),
  ], [], now)
  assert.equal(result.completedSessions, 3)
  assert.equal(result.durationSeconds, 180.5)
  assert.equal(result.days[6].minutes, 60.5 / 60)
  assert.equal(result.days[6].sessions, 2)
  assert.equal(result.categories.find(c => c.id === 'reading-aloud').durationSeconds, 30.25)
  assert.equal(result.categories.find(c => c.id === 'other').durationSeconds, 120)
  assert.equal(result.history.find(s => s.id === 'b').title, 'My passage')
  assert.equal(result.categories.reduce((sum, c) => sum + c.durationSeconds, 0), result.durationSeconds)
})

test('missing, invalid, and unrelated ratings never lower averages; notes stay plain text', () => {
  const result = summarizeProgress([session('a', 10, 60), session('b', 10, 60), session('c', 9, 60)], [
    { sessionId: 'a', confidenceRating: 4, comfortRating: 1, notes: '<b>plain text</b>' },
    { sessionId: 'b', comfortRating: 5, confidenceRating: 0 },
    { sessionId: 'c', confidenceRating: 6, comfortRating: '2' },
    { sessionId: 'deleted', confidenceRating: 1, comfortRating: 1 },
  ], now)
  assert.equal(result.confidence, 4)
  assert.equal(result.confidenceCount, 1)
  assert.equal(result.comfort, 3)
  assert.equal(result.comfortCount, 2)
  assert.equal(result.days[6].confidence, 4)
  assert.equal(result.days[5].confidence, null)
  assert.equal(result.history.find(s => s.id === 'a').notes, '<b>plain text</b>')
})

test('history combines category and inclusive local dates without changing aggregates', () => {
  const result = summarizeProgress([session('a', 10, 60), session('b', 9, 60), session('c', 10, 60, { kind: 'reading' })], [], now)
  assert.deepEqual(filterSessionHistory(result.history, { category: 'breathing', from: '2026-10-10', to: '2026-10-10' }).map(s => s.id), ['a'])
  assert.equal(filterSessionHistory(result.history, { to: '2026-10-09' }).length, 1)
  assert.equal(filterSessionHistory(result.history, { from: '2026-10-11', to: '2026-10-01' }).length, 0)
  assert.equal(result.completedSessions, 3)
  assert.equal(localDateKey(new Date('2026-10-09T18:30:00Z')), '2026-10-10')
})

test('removing a session recalculates minutes, counts, category totals, and averages', () => {
  const sessions = [session('a', 10, 120), session('b', 10, 60, { kind: 'reading' })]
  const reflections = [{ sessionId: 'a', confidenceRating: 1 }, { sessionId: 'b', confidenceRating: 5 }]
  const before = summarizeProgress(sessions, reflections, now)
  const after = summarizeProgress(sessions.filter(s => s.id !== 'a'), reflections.filter(r => r.sessionId !== 'a'), now)
  assert.equal(before.confidence, 3)
  assert.equal(after.confidence, 5)
  assert.equal(after.completedSessions, 1)
  assert.equal(after.durationSeconds, 60)
  assert.equal(after.days[6].minutes, 1)
  assert.equal(after.categories.find(c => c.id === 'breathing').durationSeconds, 0)
})

test('seven-day windows use calendar arithmetic across daylight saving and year boundaries', () => {
  process.env.TZ = 'America/New_York'
  try {
    for (const [month, day] of [[2, 10], [10, 3]]) {
      const today = new Date(2026, month, day, 12)
      const entries = Array.from({ length: 7 }, (_, i) => ({ id: String(i), durationSeconds: 60, completedAt: new Date(2026, month, day - i, 23, 59, 59).toISOString() }))
      const result = summarizeProgress(entries, [], today)
      assert.equal(new Set(result.days.map(d => d.dateKey)).size, 7)
      assert.ok(result.days.every(d => d.minutes === 1 && d.sessions === 1))
    }
    const result = summarizeProgress([], [], new Date(2027, 0, 2))
    assert.equal(result.days[0].dateKey, '2026-12-27')
    assert.equal(result.days[6].dateKey, '2027-01-02')
  } finally { process.env.TZ = 'Asia/Kolkata' }
})

test('removed activities retain their saved sessions and totals under Other practice', () => {
  const result = summarizeProgress([
    session('existing', 10, 60),
    session('jaw', 10, 90, { exerciseId: 'relaxed-jaw-release', exerciseCategory: 'mouth-jaw', exerciseTitle: 'Previously saved activity' }),
    session('archived-jaw', 10, 30, { exerciseId: 'retired-jaw-activity', exerciseCategory: 'mouth-jaw' }),
  ], [], now)
  assert.equal(result.completedSessions, 3)
  assert.equal(result.durationSeconds, 180)
  assert.equal(result.days[6].minutes, 3)
  assert.equal(result.categories.find(category => category.id === 'other').durationSeconds, 120)
  assert.equal(filterSessionHistory(result.history, { category: 'other' }).length, 2)
  assert.equal(result.history.find(item => item.id === 'jaw').title, 'Previously saved activity')
  assert.equal(result.categories.find(category => category.id === 'breathing').durationSeconds, 60)
})

test('legacy tongue twister sessions keep their category and saved title after consolidation', () => {
  const result = summarizeProgress([session('legacy', 10, 60, { exerciseId: 'little-lambs', exerciseTitle: 'Little lambs and lemon leaves' })], [], now)
  assert.equal(result.history[0].category, 'tongue-twisters')
  assert.equal(result.history[0].title, 'Little lambs and lemon leaves')
  assert.equal(result.categories.find(item => item.id === 'tongue-twisters').durationSeconds, 60)
})

test('both replaced reading exercises retain their history titles and category', () => {
  const result = summarizeProgress([
    session('old-paragraph', 10, 60, { exerciseId: 'reading-aloud', exerciseTitle: 'A quiet morning' }),
    session('old-dialogue', 10, 90, { exerciseId: 'reading-conversation', exerciseTitle: 'Two friendly voices' }),
  ], [], now)
  assert.equal(result.categories.find(item => item.id === 'reading-aloud').durationSeconds, 150)
  assert.equal(filterSessionHistory(result.history, { category: 'reading-aloud' }).length, 2)
  assert.ok(result.history.some(item => item.title === 'A quiet morning'))
  assert.ok(result.history.some(item => item.title === 'Two friendly voices'))
})

test('merged mirror activities preserve older session categories and titles', () => {
  const result = summarizeProgress([
    session('intro', 10, 60, { exerciseId: 'mirror-speaking', exerciseTitle: 'A friendly introduction' }),
    session('story', 10, 90, { exerciseId: 'mirror-story', exerciseTitle: 'Tell a small story' }),
  ], [], now)
  assert.equal(result.categories.find(item => item.id === 'mirror-speaking').durationSeconds, 150)
  assert.equal(filterSessionHistory(result.history, { category: 'mirror-speaking' }).length, 2)
  assert.ok(result.history.some(item => item.title === 'Tell a small story'))
})

// These records came from the earlier timed version and must remain in saved history.
test('communication activities share one category and keep their selected activity in history', () => {
  const saved = session('communication-1', 10, 90, {
    exerciseId: 'everyday-communication',
    exerciseCategory: 'communication',
    exerciseTitle: 'Everyday communication: Set comfortable boundaries',
    communicationActivity: 'boundaries',
  })
  const result = summarizeProgress([saved], [], now)
  assert.equal(result.completedSessions, 1)
  assert.equal(result.durationSeconds, 90)
  assert.equal(result.days[6].minutes, 1.5)
  assert.equal(result.categories.find(category => category.id === 'communication').durationSeconds, 90)
  assert.equal(filterSessionHistory(result.history, { category: 'communication' }).length, 1)
  assert.equal(result.history[0].communicationActivity, 'boundaries')
  assert.equal(result.history[0].title, saved.exerciseTitle)
  assert.equal(summarizeProgress([], [], now).categories.find(category => category.id === 'communication').durationSeconds, 0)
})
