export function cameraSupportMessage(environment = globalThis) {
  if (!environment.isSecureContext) return 'The camera requires HTTPS or localhost. On a phone, open an HTTPS address; an HTTP local-network address cannot use the camera. You can still practice without it.'
  if (typeof environment.navigator?.mediaDevices?.getUserMedia !== 'function') return 'This browser does not support a live camera preview. Try a current browser, or continue practicing without the camera.'
  return ''
}

export function cameraErrorMessage(error) {
  switch (error?.name) {
    case 'NotAllowedError': case 'SecurityError': return 'Camera permission was denied. Allow camera access in your browser site settings if you want to use the mirror. You can continue without it.'
    case 'NotFoundError': case 'DevicesNotFoundError': return 'No camera was found. Connect or enable a camera, or continue without the mirror.'
    case 'NotReadableError': case 'TrackStartError': return 'The camera could not be opened. It may be in use by another app. Close that app and try again, or continue without the camera.'
    case 'OverconstrainedError': case 'NotSupportedError': return 'This camera could not provide a supported live preview. Try another browser or continue without it.'
    case 'AbortError': return 'Opening the camera was interrupted. Try again when you are ready.'
    default: return 'The camera could not be opened. Check your camera and browser permissions, or continue without the mirror.'
  }
}

/** Owns a live stream only: no capture, recording, upload, or storage. */
export function createCameraMirror({ getUserMedia, onChange, onError }) {
  let alive = true
  // Each request gets a number. Closing the camera makes older requests invalid.
  let generation = 0
  let pending = false
  let status = 'closed'
  let stream = null
  let removeListeners = () => {}
  const snapshot = () => ({ status, pending, stream })
  const publish = () => { if (alive) onChange(snapshot()) }
  const stopStream = source => source?.getTracks().forEach(track => track.stop())
  function release() { removeListeners(); removeListeners = () => {}; stopStream(stream); stream = null }
  function close() { generation++; release(); status = 'closed'; publish() }
  function previewFailed() {
    close()
    if (alive) onError('The live preview could not be played. The camera has been stopped. Try reopening it, or continue without it.')
  }
  return {
    snapshot, close, previewFailed,
    async open() {
      // Do not open a second camera while a request or preview is already active.
      if (!alive || pending || stream) return false
      const request = ++generation
      pending = true
      status = 'opening'
      onError('')
      publish()
      let acquired
      try {
        acquired = await getUserMedia({ video: { facingMode: { ideal: 'user' } }, audio: false })
        // Permission can arrive late. Stop that stream if the user already closed or left.
        if (!alive || request !== generation) { stopStream(acquired); return false }
        if (!acquired.getVideoTracks().some(track => track.readyState === 'live')) {
          stopStream(acquired)
          throw Object.assign(new Error('No live video track'), { name: 'NotFoundError' })
        }
        stream = acquired
        // Watch for a disconnected camera and remove these listeners when it closes.
        const tracks = stream.getTracks()
        const ended = () => { close(); if (alive) onError('The camera disconnected or access ended. You can reopen it or continue without it.') }
        tracks.forEach(track => track.addEventListener('ended', ended))
        removeListeners = () => tracks.forEach(track => track.removeEventListener('ended', ended))
        status = 'open'
        return true
      } catch (error) {
        if (alive && request === generation) {
          release()
          status = 'closed'
          onError(cameraErrorMessage(error))
        }
        return false
      } finally {
        pending = false
        publish()
      }
    },
    dispose() { alive = false; generation++; release(); status = 'closed' },
  }
}
