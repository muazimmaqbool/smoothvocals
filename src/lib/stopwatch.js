// Measure time with a steady clock that is not affected by changes to the device date.
export function createStopwatch(now = () => performance.now()) {
  let status = 'idle'
  let accumulated = 0
  let activeSince = null
  let startedAt = null
  // Add finished stretches of practice to the current stretch. Pauses add nothing.
  const elapsed = () => accumulated + (activeSince === null ? 0 : Math.max(0, now() - activeSince))
  return {
    snapshot: () => ({ status, elapsedMs: elapsed(), startedAt }),
    start() {
      if (status !== 'idle') return
      startedAt = new Date().toISOString()
      activeSince = now()
      status = 'running'
    },
    pause() {
      if (status !== 'running') return
      // Keep the time already practiced, then stop counting until resume().
      accumulated = elapsed()
      activeSince = null
      status = 'paused'
    },
    resume() {
      if (status !== 'paused') return
      activeSince = now()
      status = 'running'
    },
    finish() {
      if (status !== 'running' && status !== 'paused') return
      accumulated = elapsed()
      activeSince = null
      status = 'finished'
    },
    reset() { status = 'idle'; accumulated = 0; activeSince = null; startedAt = null },
  }
}

export function formatElapsed(elapsedMs) {
  const seconds = Math.floor(elapsedMs / 1000)
  const minutes = Math.floor(seconds / 60)
  return `${String(minutes).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
}
