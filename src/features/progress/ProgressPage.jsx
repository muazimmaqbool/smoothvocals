import { lazy, Suspense, useRef, useState } from 'react'
import { ChartNoAxesCombined, Trash2 } from 'lucide-react'
import { PageHeading } from '../../components/ui/PageHeading/PageHeading'
import { Button } from '../../components/ui/Button/Button'
import { ButtonLink } from '../../components/ui/ButtonLink/ButtonLink'
import { usePracticeHistory } from '../../hooks/usePracticeHistory'
import { deletePracticeSession } from '../../lib/sessions'
import { filterSessionHistory, summarizeProgress } from '../../lib/progress'
import styles from './ProgressPage.module.css'

// Load the chart package only when the progress page is visited.
const PracticeChart = lazy(() => import('./PracticeChart'))
const number = value => value.toLocaleString(undefined, { maximumFractionDigits: 2 })
const score = value => value === null ? 'Not rated' : `${number(value)} / 5`
const duration = seconds => `${Math.floor(seconds / 60)}m ${Math.floor(seconds % 60)}s`

export function ProgressPage() {
  const { sessions, reflections, loading, error, refresh } = usePracticeHistory()
  const [filters, setFilters] = useState({ category: 'all', from: '', to: '' })
  const [deleting, setDeleting] = useState(null)
  const [deleteError, setDeleteError] = useState('')
  const [notice, setNotice] = useState('')
  const busy = useRef(false)
  const historyHeading = useRef(null)
  // Build totals from all saved sessions; history filters do not change the totals.
  const progress = summarizeProgress(sessions, reflections)
  const invalidRange = filters.from && filters.to && filters.from > filters.to
  const history = invalidRange ? [] : filterSessionHistory(progress.history, filters)
  const weekMinutes = progress.days.reduce((sum, day) => sum + day.minutes, 0)
  const weekSessions = progress.days.reduce((sum, day) => sum + day.sessions, 0)

  async function removeSession(session) {
    if (busy.current || !window.confirm(`Delete "${session.title}" and its reflection? This cannot be undone.`)) return
    busy.current = true
    setDeleting(session.id)
    setDeleteError('')
    setNotice('')
    try {
      // Delete the saved data first, then refresh the visible totals and history.
      await deletePracticeSession(session.id)
      await refresh()
      setNotice('Session deleted. Practice totals have been updated.')
      historyHeading.current?.focus()
    } catch {
      setDeleteError('This session could not be deleted. Your saved data has been kept. Please try again.')
    } finally {
      busy.current = false
      setDeleting(null)
    }
  }

  return (
    <div className={styles.page}>
      <PageHeading title="Your progress" description="A gentle record of the time you have made for your voice. Only saved practice sessions appear here." />
      <p className={styles.help}>Dates use your local calendar. Standalone recordings do not count as practice. Data stays in this browser and may be lost if browser storage is cleared.</p>
      {loading ? <p role="status">Loading your saved practice…</p> : error ? <div className={styles.card}><p role="alert">{error}</p><Button onClick={refresh} variant="secondary">Try again</Button></div> : <>
        <section className={styles.stats} aria-label="All-time practice totals">
          <article className={styles.card}><h2>Total practice minutes</h2><p className={styles.value}>{number(progress.durationSeconds / 60)}</p><p className={styles.help}>All saved practice time</p></article>
          <article className={styles.card}><h2>Completed sessions</h2><p className={styles.value}>{progress.completedSessions}</p><p className={styles.help}>Exercises and reading sessions</p></article>
          <article className={styles.card}><h2>Self-reported confidence</h2><p className={styles.rating}>{score(progress.confidence)}</p><p className={styles.help}>Average of {progress.confidenceCount} rated {progress.confidenceCount === 1 ? 'session' : 'sessions'}</p></article>
          <article className={styles.card}><h2>Self-reported comfort</h2><p className={styles.rating}>{score(progress.comfort)}</p><p className={styles.help}>Average of {progress.comfortCount} rated {progress.comfortCount === 1 ? 'session' : 'sessions'}</p></article>
        </section>
        {!progress.completedSessions && <section className={styles.empty} aria-labelledby="empty-progress"><ChartNoAxesCombined size={32} aria-hidden="true" /><h2 id="empty-progress">A fresh page for your practice</h2><p>Your saved sessions will appear here. Try an exercise or read a passage at your own pace, then save your session.</p><ButtonLink to="/exercises">Choose an exercise</ButtonLink></section>}
        <section className={styles.card} aria-labelledby="week-title">
          <h2 id="week-title">Your last 7 days</h2>
          <p className={styles.help}>Daily practice minutes · {progress.days[0].label}–{progress.days[6].label}</p>
          <p className={styles.summary}>{number(weekMinutes)} minutes across {weekSessions} saved sessions. {progress.days.filter(day => day.sessions > 0).length} of 7 days had practice; days without sessions show zero.</p>
          <div className={styles.chart} aria-label="Daily practice minutes; the same data is available in the daily details below"><Suspense fallback={<p role="status">Loading chart…</p>}><PracticeChart days={progress.days} /></Suspense></div>
          <details className={styles.details}><summary>Daily details and self-reported rating trends</summary><p className={styles.help}>Ratings describe how you felt, not an evaluation of speech. Missing ratings are excluded from averages.</p><div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Scrollable daily practice and self-reported ratings table"><table><caption>Practice and self-reported daily averages (out of 5)</caption><thead><tr><th scope="col">Date</th><th scope="col">Minutes</th><th scope="col">Sessions</th><th scope="col">Confidence</th><th scope="col">Comfort</th></tr></thead><tbody>{progress.days.map(day => <tr key={day.dateKey}><th scope="row">{day.label}</th><td>{number(day.minutes)}</td><td>{day.sessions}</td><td>{score(day.confidence)}</td><td>{score(day.comfort)}</td></tr>)}</tbody></table></div></details>
        </section>
        <section className={styles.card} aria-labelledby="category-title"><h2 id="category-title">Time by activity</h2><p className={styles.help}>All saved practice time, including reading under Reading aloud.</p><ul className={styles.categories}>{progress.categories.map(category => <li key={category.id}><div className={styles.categoryLabel}><span>{category.label}</span><strong>{number(category.durationSeconds / 60)} min</strong></div><div className={styles.track} aria-hidden="true"><span style={{ width: `${progress.durationSeconds ? category.durationSeconds / progress.durationSeconds * 100 : 0}%` }} /></div></li>)}</ul></section>
        <section aria-labelledby="history-title">
          <h2 id="history-title" ref={historyHeading} tabIndex={-1}>Session history</h2>
          <p className={styles.help}>Filters apply to history only. Totals and charts above include all saved sessions.</p>
          <div className={`${styles.card} ${styles.filters}`}>
            <div><label htmlFor="history-category">Category</label><select id="history-category" value={filters.category} onChange={event => setFilters({ ...filters, category: event.target.value })}><option value="all">All activities</option>{progress.categories.map(category => <option key={category.id} value={category.id}>{category.label}</option>)}</select></div>
            <div><label htmlFor="history-from">From date</label><input type="date" id="history-from" value={filters.from} onChange={event => setFilters({ ...filters, from: event.target.value })} aria-invalid={Boolean(invalidRange)} aria-describedby={invalidRange ? 'date-error' : undefined} /></div>
            <div><label htmlFor="history-to">To date</label><input type="date" id="history-to" value={filters.to} onChange={event => setFilters({ ...filters, to: event.target.value })} aria-invalid={Boolean(invalidRange)} aria-describedby={invalidRange ? 'date-error' : undefined} /></div>
            <Button variant="secondary" onClick={() => setFilters({ category: 'all', from: '', to: '' })}>Clear filters</Button>
          </div>
          {invalidRange && <p id="date-error" role="alert">Choose an end date on or after the start date.</p>}
          {deleteError && <p role="alert">{deleteError}</p>}
          <p className={styles.help} role="status">{notice || `${history.length} saved ${history.length === 1 ? 'session' : 'sessions'} shown.`}</p>
          <div className={styles.history}>{history.map(session => <article className={styles.card} key={session.id}>
            <div className={styles.sessionHeading}><div><p className={styles.help}>{progress.categories.find(category => category.id === session.category)?.label}</p><h3>{session.title}</h3><p className={styles.help}><time dateTime={session.completedAt}>{new Date(session.completedAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</time></p></div><Button variant="secondary" disabled={deleting !== null} onClick={() => removeSession(session)} aria-label={`Delete session: ${session.title}`}><Trash2 size={16} aria-hidden="true" />{deleting === session.id ? 'Deleting…' : 'Delete'}</Button></div>
            <dl className={styles.sessionStats}><div><dt>Active time</dt><dd>{duration(session.durationSeconds)}</dd></div><div><dt>Self-reported confidence</dt><dd>{score(session.confidence)}</dd></div><div><dt>Self-reported comfort</dt><dd>{score(session.comfort)}</dd></div></dl>
            <p className={styles.notes}>{session.notes || 'No reflection added.'}</p>
          </article>)}</div>
          {!history.length && progress.completedSessions > 0 && !invalidRange && <div className={styles.empty}><h3>No sessions match these filters</h3><p>Try a different date range or clear the filters to see your saved practice.</p></div>}
        </section>
      </>}
    </div>
  )
}
