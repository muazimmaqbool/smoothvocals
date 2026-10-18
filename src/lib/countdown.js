import { createStopwatch } from './stopwatch.js'

// Calculate time from the clock, not from how many times an interval runs.
export function createCountdown(initialSeconds, now = () => performance.now(), wallNow = () => Date.now()) {
  const stopwatch = createStopwatch(now)
  let durationMs
  let startedAt = null
  let completedAt = null
  let deadline = null
  let completionReason = null

  function setDuration(seconds) {
    if (!Number.isInteger(seconds) || seconds < 1 || seconds > 3600) throw new Error('Choose a whole number of seconds from 1 to 3600.')
    if (stopwatch.snapshot().status !== 'idle') return false
    durationMs = seconds * 1000
    return true
  }
  setDuration(initialSeconds)

  function snapshot() {
    let state = stopwatch.snapshot()
    if (state.status === 'running' && state.elapsedMs >= durationMs) {
      stopwatch.finish()
      // Use the planned end time even if the browser checks the timer late.
      completedAt = new Date(deadline).toISOString()
      completionReason = 'timer'
      state = stopwatch.snapshot()
    }
    const elapsedMs = Math.min(state.elapsedMs, durationMs)
    return { status: state.status, elapsedMs, remainingMs: Math.max(0, durationMs - elapsedMs), durationSeconds: durationMs / 1000, startedAt, completedAt, completionReason }
  }

  return {
    snapshot,
    setDuration,
    start() {
      if (snapshot().status !== 'idle') return
      startedAt = new Date(wallNow()).toISOString()
      deadline = wallNow() + durationMs
      stopwatch.start()
    },
    pause() { if (snapshot().status === 'running') stopwatch.pause() },
    resume() {
      const state = snapshot()
      if (state.status !== 'paused') return
      // Move the end time forward so the pause does not use up practice time.
      deadline = wallNow() + state.remainingMs
      stopwatch.resume()
    },
    finish() {
      const state = snapshot()
      if (state.status !== 'running' && state.status !== 'paused') return
      stopwatch.finish()
      completedAt = new Date(wallNow()).toISOString()
      completionReason = 'early'
    },
    reset() { stopwatch.reset(); startedAt = null; completedAt = null; deadline = null; completionReason = null },
  }
}
