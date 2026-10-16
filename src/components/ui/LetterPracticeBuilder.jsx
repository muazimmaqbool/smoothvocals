import { useId, useState } from 'react'
import { Button } from './Button'
import { generateLetterPractice, loadLetterPreferences, practiceAlphabet, saveLetterPreferences } from '../../lib/letterPractice'
import styles from './LetterPracticeBuilder.module.css'

export function LetterPracticeBuilder({ kind = 'paragraph', disabled = false, onUse }) {
  const id = useId()
  const [preferences, setPreferences] = useState(loadLetterPreferences)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  function change(next) {
    if (disabled) return
    setPreferences(next); setResult(null); setNotice('')
    setError(saveLetterPreferences(next) ? '' : 'Your letter choices could not be saved. They will still work for this visit.')
  }
  function useText() {
    if (disabled || !result) return
    onUse(kind === 'twisters' ? result.twisters : result.paragraph)
    setNotice('Practice text added to your custom draft. You can edit it before starting.')
  }
  return (
    <details className={styles.builder}>
      <summary className={styles.summary}>Practice letters you choose</summary>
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
        <Button disabled={disabled || !preferences.letters.length} onClick={() => { setResult(generateLetterPractice(preferences.letters, preferences.position)); setNotice('') }}>Create practice text</Button>
        {disabled && <p className={styles.help}>Reset or start a new session to change your practice text.</p>}
        {error && <p role="alert" className={styles.help}>{error}</p>}
        {result && <div className={styles.result}>
          <p role="status" className={styles.help}>Practice text for {result.letters.join(', ')}: {result.position === 'beginning' ? 'beginning of each sentence' : 'anywhere in sentences'}. {result.position === 'beginning' ? 'Every sentence starts with a selected letter; other words may use different letters.' : 'Words starting with your selected letters appear throughout the sentences.'}</p>
          <h3>{kind === 'twisters' ? 'Tongue twisters' : 'Reading paragraph'}</h3>
          <p className={styles.preview}>{kind === 'twisters' ? result.twisters : result.paragraph}</p>
          <Button disabled={disabled} variant="secondary" onClick={useText}>{kind === 'twisters' ? 'Use these tongue twisters' : 'Use this paragraph'}</Button>
        </div>}
        {notice && <p role="status" className={styles.help}>{notice}</p>}
      </div>
    </details>
  )
}
