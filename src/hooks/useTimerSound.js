import { useCallback, useEffect, useRef, useState } from 'react'
import { createTimerSound } from '../lib/timerSound'

export function useTimerSound(status, completionReason) {
  const controller = useRef(null)
  const played = useRef(false)
  const [enabled, setEnabled] = useState(true)
  useEffect(() => {
    const sound = createTimerSound()
    controller.current = sound
    return () => { sound.dispose(); controller.current = null }
  }, [])
  useEffect(() => {
    if (status === 'idle') played.current = false
    if (status === 'finished' && !played.current) {
      played.current = true
      if (enabled && completionReason === 'timer') controller.current?.play()
    }
  }, [status, completionReason, enabled])
  const prepare = useCallback(() => { if (enabled) void controller.current?.prepare() }, [enabled])
  const stop = useCallback(() => controller.current?.stop(), [])
  const changeEnabled = useCallback(value => {
    setEnabled(value)
    if (value) void controller.current?.prepare()
    else controller.current?.stop()
  }, [])
  return { enabled, changeEnabled, prepare, stop }
}
