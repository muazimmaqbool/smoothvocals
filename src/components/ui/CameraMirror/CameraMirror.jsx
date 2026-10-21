import { useEffect, useRef } from 'react'
import { Camera, CameraOff } from 'lucide-react'
import { useCameraMirror } from '../../../hooks/useCameraMirror'
import { Button } from '../Button/Button'
import styles from './CameraMirror.module.css'

export function CameraMirror() {
  const camera = useCameraMirror()
  const videoRef = useRef(null)
  const panelRef = useRef(null)
  const { stream, previewFailed } = camera
  useEffect(() => {
    const video = videoRef.current
    if (!video || !stream) return
    let active = true
    // Set these properties before playback for mobile browsers that require inline video.
    video.muted = true
    video.defaultMuted = true
    video.playsInline = true
    video.srcObject = stream
    void video.play().catch(() => { if (active) previewFailed() })
    // Detach the preview here; the camera hook is responsible for stopping its tracks.
    return () => { active = false; video.srcObject = null }
  }, [stream, previewFailed])
  function close() { camera.close(); panelRef.current?.focus() }
  return (
    <section ref={panelRef} tabIndex={-1} className={styles.card} aria-labelledby="camera-mirror-title">
      <div className={styles.heading}><Camera size={21} aria-hidden="true" /><h2 id="camera-mirror-title">Optional camera mirror</h2></div>
      <p className={styles.description}>Use a live mirror if it feels helpful, or practice without a camera. Your instructions and timer stay available.</p>
      {stream ? <video ref={videoRef} className={styles.video} muted autoPlay playsInline aria-label="Live camera preview, horizontally mirrored" onError={previewFailed} /> : <div className={styles.placeholder} aria-hidden="true"><CameraOff size={32} /><span>Camera is off</span></div>}
      <p className={styles.privacy}>Live preview only. Nothing is recorded or uploaded.</p>
      <div className={styles.controls}>
        {camera.status === 'closed' && <Button onClick={camera.open} disabled={Boolean(camera.supportMessage) || camera.pending}>Open camera mirror</Button>}
        {camera.status !== 'closed' && <Button variant="secondary" onClick={close}>Close camera</Button>}
      </div>
      <p className={styles.help} role="status">{camera.status === 'opening' ? 'Opening camera… Please respond to your browser’s permission request. You can close the camera request here at any time.' : camera.pending ? 'Waiting for the previous permission request to finish. Any camera stream it opens will be stopped. Dismiss the browser prompt to try again.' : camera.status === 'open' ? 'Camera is on. The live image is flipped like a mirror.' : 'Camera is off. Opening it is always optional.'}</p>
      {camera.supportMessage ? <p className={styles.help}>{camera.supportMessage}</p> : <p className={styles.help}>Camera access requires HTTPS or localhost and your permission.</p>}
      {camera.error && <p role="alert" className={styles.help}>{camera.error}</p>}
    </section>
  )
}
