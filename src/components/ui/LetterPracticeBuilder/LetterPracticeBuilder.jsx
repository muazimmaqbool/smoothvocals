import { useId, useState } from 'react'
import { Button } from '../Button/Button'
import { generateLetterPractice, loadLetterPreferences, saveLetterPreferences, practiceAlphabet } from '../../../lib/letterPractice'
import styles from './LetterPracticeBuilder.module.css'

export function LetterPracticeBuilder({ disabled = false, onChange }) {
  const id = useId()
  const [preferences, setPreferences] = useState(loadLetterPreferences)
  const [kind, setKind] = useState('paragraph')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  function change(next) {
    if (disabled) return
    // Changing choices clears the old text so practice cannot start with mismatched letters.
    setPreferences(next); setResult(null); onChange(null)
    setError(saveLetterPreferences(next) ? '' : 'Your letter choices could not be saved. They will still work for this visit.')
  }
  function createText() {
    if (disabled || !preferences.letters.length) return
    // Build text from the local examples and pass the same text to the session page.
    const generated = generateLetterPractice(preferences.letters, preferences.position)
    const next = { text: kind === 'twisters' ? generated.twisters : generated.paragraph, letters: generated.letters, position: generated.position, kind }
    setResult(next); onChange(next)
  }
  return (
    <section className={styles.builder} aria-labelledby={id + '-title'}>
      <h2 id={id + '-title'} className={styles.summary}>Create your practice text</h2>
      <div className={styles.content}>
        <p className={styles.help}>Choose letters you find difficult or want to practice. These choices are self-reported; the app does not detect or assess stammering. Written letters can sound different in different words.</p>
        <fieldset className={styles.fieldset} disabled={disabled}>
          <legend>Letters to practice (choose one or more)</legend>
          <div className={styles.letters}>{practiceAlphabet.map(letter => <button type="button" key={letter} className={styles.letter} aria-label={'Practice letter ' + letter} aria-pressed={preferences.letters.includes(letter)} onClick={() => change({ ...preferences, letters: preferences.letters.includes(letter) ? preferences.letters.filter(item => item !== letter) : [...preferences.letters, letter].sort() })}>{letter}</button>)}</div>
          <p className={styles.help}>Selected letters: {preferences.letters.length ? preferences.letters.join(', ') : 'None yet'}</p>
          <button type="button" className={styles.clear} disabled={!preferences.letters.length || disabled} onClick={() => change({ ...preferences, letters: [] })}>Clear letters</button>
        </fieldset>
        <fieldset className={styles.fieldset} disabled={disabled}>
          <legend>Where should words starting with these letters appear?</legend>
          <label className={styles.option}><input type="radio" name={id + '-position'} value="beginning" checked={preferences.position === 'beginning'} onChange={() => change({ ...preferences, position: 'beginning' })} />Beginning of each sentence</label>
          <label className={styles.option}><input type="radio" name={id + '-position'} value="anywhere" checked={preferences.position === 'anywhere'} onChange={() => change({ ...preferences, position: 'anywhere' })} />Anywhere in sentences</label>
        </fieldset>
        <div><label htmlFor={id + '-format'}>Practice format</label><select id={id + '-format'} aria-label="Practice format" value={kind} disabled={disabled} onChange={event => { setKind(event.target.value); setResult(null); onChange(null) }}><option value="paragraph">Paragraph</option><option value="twisters">Tongue twisters</option></select></div>
        <Button disabled={disabled || !preferences.letters.length} onClick={createText}>Create practice text</Button>
        {disabled && <p className={styles.help}>Reset or start a new session to change your practice text.</p>}
        {error && <p role="alert" className={styles.help}>{error}</p>}
        {result && <div className={styles.result}>
          <p role="status" className={styles.help}>Practice text for {result.letters.join(', ')}: {result.position === 'beginning' ? 'beginning of each sentence' : 'anywhere in sentences'}.</p>
          <h3>{result.kind === 'twisters' ? 'Tongue twisters' : 'Reading paragraph'}</h3>
          <p id="letter-practice-text" className={styles.preview}>{result.text}</p>
        </div>}
      </div>
    </section>
  )
}
