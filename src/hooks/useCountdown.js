import { useCallback, useEffect, useState } from 'react'
import { createCountdown } from '../lib/countdown'

export function useCountdown(initialSeconds) {
  // Create one timer for this mounted component and keep it between renders.
  const [engine] = useState(() => createCountdown(initialSeconds))
  const [snapshot, setSnapshot] = useState(() => engine.snapshot())
  const refresh = useCallback(() => setSnapshot(engine.snapshot()), [engine])
  const start = useCallback((seconds) => { engine.setDuration(seconds); engine.start(); refresh() }, [engine, refresh])
  const pause = useCallback(() => { engine.pause(); refresh() }, [engine, refresh])
  const resume = useCallback(() => { engine.resume(); refresh() }, [engine, refresh])
  const finish = useCallback(() => { engine.finish(); refresh() }, [engine, refresh])
  const reset = useCallback(() => { engine.reset(); refresh() }, [engine, refresh])

  useEffect(() => {
    if (snapshot.status !== 'running') return
    // These ticks only redraw the display; the timer itself uses timestamps.
    const interval = window.setInterval(refresh, 200)
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearInterval(interval)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [snapshot.status, refresh])

  return { ...snapshot, start, pause, resume, finish, reset }
}
