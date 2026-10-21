import { useEffect, useId, useRef, useState } from 'react'
import { BookOpen, X } from 'lucide-react'
import { Button } from '../Button/Button'
import styles from './ExerciseGuide.module.css'

export function ExerciseGuide({ exercise }) {
  const id = useId()
  const dialogRef = useRef(null)
  const triggerRef = useRef(null)
  const previousOverflow = useRef('')
  const [step, setStep] = useState(0)
  useEffect(() => {
    const dialog = dialogRef.current
    const desktop = window.matchMedia('(min-width: 1024px)')
    // Close the mobile dialog if resizing reveals the desktop instructions.
    const closeOnDesktop = () => { if (desktop.matches && dialog.open) dialog.close() }
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
      if (dialog.open) { dialog.close(); document.body.style.overflow = previousOverflow.current }
    }
  }, [])
  function open() {
    if (dialogRef.current.open) return
    setStep(0)
    // Remember the page scroll setting so closing the guide restores it.
    previousOverflow.current = document.body.style.overflow
    dialogRef.current.showModal()
    document.body.style.overflow = 'hidden'
  }
  // Restore page scrolling and return keyboard focus to the guide button.
  function closed() {
    document.body.style.overflow = previousOverflow.current
    if (triggerRef.current?.isConnected && window.matchMedia('(max-width: 1023px)').matches) triggerRef.current.focus()
  }
  return <>
    <div className={styles.mobileGuide}><button type="button" className={styles.trigger} ref={triggerRef} onClick={open} aria-haspopup="dialog" aria-controls={id}><BookOpen size={16} aria-hidden="true" />A gentle guide</button></div>
    <dialog ref={dialogRef} id={id} className={styles.dialog} aria-labelledby={id + '-title'} onClose={closed}>
      <div className={styles.header}><h2 id={id + '-title'}>A gentle guide</h2><button className={styles.close} type="button" aria-label="Close gentle guide" onClick={() => dialogRef.current.close()}><X size={20} aria-hidden="true" /></button></div>
      <p className={styles.exerciseTitle}>{exercise.title}</p>
      <ol className={styles.fullGuide}>{exercise.instructions.map((instruction, index) => <li key={index}>{instruction}</li>)}</ol>
      <div className={styles.shortGuide}>
        <div aria-live="polite" aria-atomic="true"><p className={styles.stepCount}>Step {step + 1} of {exercise.instructions.length}</p><p className={styles.stepText}>{exercise.instructions[step]}</p></div>
        <div className={styles.stepControls}><Button variant="secondary" disabled={step === 0} onClick={() => setStep(value => value - 1)}>Previous</Button><Button onClick={() => { if (step === exercise.instructions.length - 1) dialogRef.current.close(); else setStep(value => value + 1) }}>{step === exercise.instructions.length - 1 ? 'Done' : 'Next'}</Button></div>
      </div>
      <div className={styles.done}><Button onClick={() => dialogRef.current.close()}>Got it</Button></div>
    </dialog>
  </>
}

export function InlineExerciseGuide({ exercise, defaultOpen = true }) {
  return <details open={defaultOpen} className={styles.desktopGuide}>
    <summary className={styles.summary}>A gentle guide</summary>
    <ol>{exercise.instructions.map((instruction, index) => <li key={index}>{instruction}</li>)}</ol>
  </details>
}
