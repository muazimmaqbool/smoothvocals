import { useEffect, useRef } from 'react'
import { ExternalLink, Mail, MessageCircle, X } from 'lucide-react'
import { Button } from '../ui/Button'
import styles from './DevelopmentNotice.module.css'

export function DevelopmentNotice() {
  const dialogRef = useRef(null)
  const previousOverflow = useRef('')

  useEffect(() => {
    const dialog = dialogRef.current
    previousOverflow.current = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.showModal()
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow.current
    }
  }, [])

  function handleClose() {
    // StrictMode may queue a close event before opening the dialog again.
    if (dialogRef.current.open) return
    document.body.style.overflow = previousOverflow.current
    document.getElementById('main-content')?.focus()
  }

  return (
    <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="development-title" aria-describedby="development-description" onClose={handleClose}>
      <button type="button" className={styles.close} onClick={() => dialogRef.current.close()} aria-label="Close welcome message"><X size={20} aria-hidden="true" /></button>
      <span className={styles.icon}><MessageCircle size={25} aria-hidden="true" /></span>
      <p className={styles.eyebrow}>Welcome to SmoothVocals</p>
      <h2 id="development-title">SmoothVocals is still under development.</h2>
      <p id="development-description" className={styles.description}>Your advice and feedback are welcome! Share your thoughts or suggestions to help make SmoothVocals better.</p>
      <div className={styles.actions}>
        <a className={styles.contact} href="https://www.linkedin.com/in/muazim-maqbool" target="_blank" rel="noopener noreferrer" aria-label="Contact developer on LinkedIn (opens in a new tab)">Contact developer <ExternalLink size={15} aria-hidden="true" /></a>
        <a className={styles.contact} href="mailto:muazimmaqbool7@gmail.com?subject=SmoothVocals%20feedback"><Mail size={16} aria-hidden="true" />Email me</a>
      </div>
      <div className={styles.continue}><Button onClick={() => dialogRef.current.close()}>Start practicing</Button></div>
    </dialog>
  )
}
