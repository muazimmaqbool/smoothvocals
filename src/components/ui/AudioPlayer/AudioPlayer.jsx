import { useEffect, useState } from 'react'
import { getRecordingAudio } from '../../../lib/recordings'
import styles from './AudioPlayer.module.css'

export function AudioPlayer({ blob, recordingId, label }) {
  const [state, setState] = useState({ url: '', error: '' })
  useEffect(() => {
    let active = true
    let url = ''
    Promise.resolve().then(() => blob ?? getRecordingAudio(recordingId)).then((audio) => {
      if (!active) return
      // Give the audio element a temporary local URL; nothing is uploaded.
      url = URL.createObjectURL(audio)
      setState({ url, error: '' })
    }).catch(() => { if (active) setState({ url: '', error: 'This audio could not be loaded. It may be missing, or browser storage may be unavailable.' }) })
    // Free the temporary URL when the audio changes or the player is removed.
    return () => { active = false; if (url) URL.revokeObjectURL(url) }
  }, [blob, recordingId])
  if (state.error) return <p role="alert" className={styles.message}>{state.error}</p>
  if (!state.url) return <p className={styles.message}>Loading audio...</p>
  return <audio className={styles.player} controls preload="metadata" src={state.url} aria-label={label} onError={() => setState((previous) => ({ ...previous, error: 'This browser cannot play this recording format, or the audio is damaged. Try the browser used to record it.' }))} />
}
