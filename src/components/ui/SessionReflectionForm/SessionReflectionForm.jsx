import { useRef, useState } from 'react'
import { savePracticeSession } from '../../../lib/sessions'
import { Button } from '../Button/Button'
import styles from './SessionReflectionForm.module.css'

export function SessionReflectionForm({ session, onSaved, onSavingChange, submitLabel = 'Save session' }) {
  const [notes, setNotes] = useState('')
  const [comfort, setComfort] = useState('')
  const [confidence, setConfidence] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  // A ref changes immediately, blocking repeat clicks before React redraws the button.
  const inFlight = useRef(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (inFlight.current) return
    inFlight.current = true
    setSaving(true)
    onSavingChange?.(true)
    setError('')
    try {
      // Leave skipped ratings undefined so they are excluded from progress averages.
      await savePracticeSession(session, { notes: notes.trim(), comfortRating: comfort ? Number(comfort) : undefined, confidenceRating: confidence ? Number(confidence) : undefined })
      onSaved(session)
    } catch {
      setError('Your session could not be saved. Your reflection is still here. Please try again; browser storage may be unavailable or full.')
    } finally {
      inFlight.current = false
      setSaving(false)
      onSavingChange?.(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form} aria-labelledby="reflection-title">
      <h2 id="reflection-title">A moment to reflect</h2>
      <p className={styles.intro}>All reflections are optional. Ratings are self-reported feelings, not an evaluation of your speech. Save with or without a note.</p>
      <fieldset disabled={saving} className={styles.fields}>
        <legend className={styles.legend}>Session reflection</legend>
        <div className={styles.ratings}>
          <div><label htmlFor="comfort">Speaking comfort (self-reported, 1-5)</label><select id="comfort" value={comfort} onChange={(event) => setComfort(event.target.value)}><option value="">Prefer not to rate</option>{[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value}{value === 1 ? ' - Not comfortable' : value === 5 ? ' - Very comfortable' : ''}</option>)}</select></div>
          <div><label htmlFor="confidence">Confidence (self-reported, 1-5)</label><select id="confidence" value={confidence} onChange={(event) => setConfidence(event.target.value)}><option value="">Prefer not to rate</option>{[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value}{value === 1 ? ' - Not confident' : value === 5 ? ' - Very confident' : ''}</option>)}</select></div>
        </div>
        <label htmlFor="reflection-notes">Short reflection (optional, up to 1000 characters)</label>
        <textarea id="reflection-notes" rows={4} maxLength={1000} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="A small win, a thought, or how you felt..." />
      </fieldset>
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <div><Button type="submit" disabled={saving}>{saving ? 'Saving session...' : submitLabel}</Button></div>
    </form>
  )
}
