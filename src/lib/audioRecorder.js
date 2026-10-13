import { createId } from './id.js'
export function selectAudioMimeType(Recorder) {
  const candidates = ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm', 'audio/ogg']
  return candidates.find((type) => Recorder.isTypeSupported?.(type)) ?? ''
}

export function recordingSupportMessage(environment = globalThis) {
  if (!environment.isSecureContext) return 'Microphone recording requires localhost or HTTPS. On a phone, an HTTP Wi-Fi address (such as http://192.168.x.x) is blocked. Open a trusted HTTPS address instead; changing microphone permissions cannot enable recording over HTTP.'
  if (!environment.navigator?.mediaDevices?.getUserMedia || typeof environment.MediaRecorder !== 'function') return 'This browser does not support microphone recording. Try a current browser with MediaRecorder and microphone support. Saved recordings are still available below.'
  return ''
}

export function microphoneErrorMessage(error) {
  switch (error?.name) {
    case 'NotAllowedError': case 'SecurityError': return 'Microphone access was denied. Allow microphone access in your browser site settings, then choose Record again.'
    case 'NotFoundError': case 'DevicesNotFoundError': return 'No microphone was found. Connect or enable a microphone, then try again.'
    case 'NotReadableError': case 'TrackStartError': return 'The microphone could not be opened. Check whether another app is using it, then try again.'
    case 'NotSupportedError': return 'This browser could not record audio in a supported format. Try a different browser.'
    case 'AbortError': return 'Microphone recording was interrupted. Check your device and try again.'
    default: return 'Recording could not start or was interrupted. Check your microphone and browser permissions, then try again.'
  }
}

/** Owns microphone resources; no permission request happens until record(). */
export function createAudioRecorder({ getUserMedia, Recorder, onChange, onError, now = () => performance.now(), wallNow = () => new Date().toISOString() }) {
  let alive = true
  let generation = 0
  let status = 'idle'
  let stream = null
  let recorder = null
  let chunks = []
  let elapsedMs = 0
  let started = 0
  let createdAt = null
  let preview = null
  let ticker = null
  let removeRecorderListeners = () => {}
  let removeTrackListeners = () => {}
  const snapshot = () => ({ status, elapsedMs: status === 'recording' ? Math.max(0, now() - started) : elapsedMs, preview })
  const publish = () => { if (alive) onChange(snapshot()) }
  function clearTicker() { clearInterval(ticker); ticker = null }
  function stopTracks() { removeTrackListeners(); removeTrackListeners = () => {}; stream?.getTracks().forEach((track) => track.stop()); stream = null }
  function release() {
    clearTicker()
    removeRecorderListeners(); removeRecorderListeners = () => {}
    const previous = recorder
    recorder = null
    if (previous?.state !== 'inactive') { try { previous?.stop() } catch { /* Already stopped. */ } }
    stopTracks()
    chunks = []
  }
  function fail(error) { release(); status = 'idle'; preview = null; elapsedMs = 0; if (alive) onError(microphoneErrorMessage(error)); publish() }

  function stop() {
    if (!alive || status !== 'recording') return false
    elapsedMs = Math.max(0, now() - started)
    clearTicker()
    status = 'stopping'
    publish()
    try { recorder.stop(); stopTracks() } catch (error) { fail(error) }
    return true
  }

  return {
    snapshot,
    async record() {
      if (!alive || status !== 'idle') return false
      const request = ++generation
      status = 'requesting'; elapsedMs = 0; preview = null
      onError(''); publish()
      try {
        const requestedStream = await getUserMedia({ audio: true })
        if (!alive || request !== generation) { requestedStream.getTracks().forEach((track) => track.stop()); return false }
        stream = requestedStream
        const mimeType = selectAudioMimeType(Recorder)
        try { recorder = mimeType ? new Recorder(stream, { mimeType }) : new Recorder(stream) } catch { recorder = new Recorder(stream) }
        chunks = []
        const currentRecorder = recorder
        const onData = (event) => { if (event.data?.size > 0) chunks.push(event.data) }
        const onStop = () => {
          if (!alive) return
          if (status === 'recording') elapsedMs = Math.max(0, now() - started)
          const audio = new Blob(chunks, { type: currentRecorder.mimeType || chunks[0]?.type || '' })
          release()
          if (audio.size === 0 || elapsedMs <= 0) { status = 'idle'; onError('No audio was captured. Try recording for a little longer and check your microphone.'); publish(); return }
          preview = { id: createId(), blob: audio, createdAt, durationSeconds: elapsedMs / 1000 }
          status = 'preview'; publish()
        }
        const onFailure = (event) => fail(event.error)
        currentRecorder.addEventListener('dataavailable', onData)
        currentRecorder.addEventListener('stop', onStop)
        currentRecorder.addEventListener('error', onFailure)
        removeRecorderListeners = () => {
          currentRecorder.removeEventListener('dataavailable', onData)
          currentRecorder.removeEventListener('stop', onStop)
          currentRecorder.removeEventListener('error', onFailure)
        }
        const onEnded = () => { if (status === 'recording') { onError('The microphone disconnected. Preview any audio captured before it stopped.'); stop() } }
        const tracks = stream.getTracks()
        tracks.forEach((track) => track.addEventListener('ended', onEnded))
        removeTrackListeners = () => tracks.forEach((track) => track.removeEventListener('ended', onEnded))
        started = now(); createdAt = wallNow()
        currentRecorder.start(1000)
        status = 'recording'
        ticker = setInterval(publish, 200)
        publish()
        return true
      } catch (error) { if (alive && request === generation) fail(error); return false }
    },
    stop,
    cancelRequest() { if (status !== 'requesting') return; generation++; status = 'idle'; publish() },
    discard() { if (!alive || status !== 'preview') return; preview = null; elapsedMs = 0; status = 'idle'; publish() },
    dispose() { alive = false; generation++; release(); preview = null; status = 'idle' },
  }
}
