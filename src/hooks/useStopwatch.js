import { useCallback, useEffect, useState } from 'react'
import { createStopwatch } from '../lib/stopwatch'

export function useStopwatch() {
  const [engine] = useState(createStopwatch)
  const [snapshot, setSnapshot] = useState(() => engine.snapshot())
  const refresh = useCallback(() => setSnapshot(engine.snapshot()), [engine])
  const start = useCallback(() => { engine.start(); refresh() }, [engine, refresh])
  const pause = useCallback(() => { engine.pause(); refresh() }, [engine, refresh])
  const resume = useCallback(() => { engine.resume(); refresh() }, [engine, refresh])
  const reset = useCallback(() => { engine.reset(); refresh() }, [engine, refresh])
  const finish = useCallback(() => { engine.finish(); refresh(); return engine.snapshot() }, [engine, refresh])

  useEffect(() => {
    if (snapshot.status !== 'running') return
    // Refresh the display while reading. The stopwatch calculates the actual time.
    const timer = window.setInterval(refresh, 200)
    return () => window.clearInterval(timer)
  }, [snapshot.status, refresh])

  return { ...snapshot, start, pause, resume, reset, finish }
}
