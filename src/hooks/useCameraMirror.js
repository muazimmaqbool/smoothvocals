import { useCallback, useEffect, useRef, useState } from 'react'
import { cameraSupportMessage, createCameraMirror } from '../lib/cameraMirror'

export function useCameraMirror() {
  const controller = useRef(null)
  const [state, setState] = useState({ status: 'closed', pending: false, stream: null })
  const [error, setError] = useState('')
  const supportMessage = cameraSupportMessage()
  useEffect(() => {
    const instance = createCameraMirror({ getUserMedia: constraints => navigator.mediaDevices.getUserMedia(constraints), onChange: setState, onError: setError })
    controller.current = instance
    // Stop the camera when the page is hidden for navigation or this component unmounts.
    const closeOnLeave = () => instance.close()
    window.addEventListener('pagehide', closeOnLeave)
    return () => { window.removeEventListener('pagehide', closeOnLeave); instance.dispose(); controller.current = null }
  }, [])
  const open = useCallback(() => { if (!cameraSupportMessage()) void controller.current?.open() }, [])
  const close = useCallback(() => controller.current?.close(), [])
  const previewFailed = useCallback(() => controller.current?.previewFailed(), [])
  return { ...state, error, supportMessage, open, close, previewFailed }
}
