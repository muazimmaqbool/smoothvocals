import { useCallback, useEffect, useRef, useState } from 'react'
import { createAudioRecorder } from '../lib/audioRecorder'

export function useAudioRecorder() {
  const controller = useRef(null)
  const [state, setState] = useState({ status: 'idle', elapsedMs: 0, preview: null })
  const [error, setError] = useState('')
  useEffect(() => {
    const instance = createAudioRecorder({ getUserMedia: (constraints) => navigator.mediaDevices.getUserMedia(constraints), Recorder: globalThis.MediaRecorder, onChange: setState, onError: setError })
    controller.current = instance
    // Cancel pending permission and stop the microphone when navigating away.
    const stopOnLeave = () => { instance.cancelRequest(); instance.stop() }
    window.addEventListener('pagehide', stopOnLeave)
    return () => { window.removeEventListener('pagehide', stopOnLeave); instance.dispose(); controller.current = null }
  }, [])
  const record = useCallback(() => { void controller.current?.record() }, [])
  const stop = useCallback(() => controller.current?.stop(), [])
  const cancelRequest = useCallback(() => controller.current?.cancelRequest(), [])
  const discard = useCallback(() => controller.current?.discard(), [])
  return { ...state, error, record, stop, cancelRequest, discard }
}
