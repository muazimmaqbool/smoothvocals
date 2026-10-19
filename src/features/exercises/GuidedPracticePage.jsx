import { createId } from '../../lib/id'
import { useEffect, useRef, useState } from 'react'
import { Navigate, useBlocker, useParams, useSearchParams } from 'react-router-dom'
import { Check, Pause, Play, RotateCcw } from 'lucide-react'
import { LetterPracticeBuilder } from '../../components/ui/LetterPracticeBuilder'
import { ExerciseGuide, InlineExerciseGuide } from '../../components/ui/ExerciseGuide'
import { PracticePurpose } from '../../components/ui/PracticePurpose'
import { PageHeading } from '../../components/ui/PageHeading'
import { PlaceholderPage } from '../../components/ui/PlaceholderPage'
import { Button } from '../../components/ui/Button'
import { ButtonLink } from '../../components/ui/ButtonLink'
import { CameraMirror } from '../../components/ui/CameraMirror'
import { SessionReflectionForm } from '../../components/ui/SessionReflectionForm'
import { exerciseCategories, exercises } from '../../data/exercises'
import { ScrollingReading } from './ScrollingReading'
import { communicationActivities } from '../../data/communicationActivities'
import { CommunicationActivityPicker } from './CommunicationActivityPicker'
import { mirrorActivities } from '../../data/mirrorActivities'
import { scrollingPassages } from '../../data/scrollingPassages'
import { TongueTwisterPicker } from './TongueTwisterPicker'
import { tongueTwisters, loadTongueTwisterDraft, saveTongueTwisterDraft } from '../../data/tongueTwisters'
import { practiceDurationSeconds } from '../../lib/practiceDuration'
import { useCountdown } from '../../hooks/useCountdown'
import { formatElapsed } from '../../lib/stopwatch'
import styles from './GuidedPracticePage.module.css'

export function GuidedPracticePage() {
  const { exerciseId } = useParams()
  const [searchParams] = useSearchParams()
  // Keep old exercise links working after exercises were merged.
  if (exerciseId === 'mirror-story') return <Navigate to="/practice/mirror-speaking?activity=story" replace />
  if (['reading-aloud', 'reading-conversation'].includes(exerciseId)) return <Navigate to="/practice/scrolling-reading" replace />
  if (exerciseId === 'little-lambs') return <Navigate to="/practice/tongue-twisters" replace />
  const exercise = exercises.find((item) => item.id === exerciseId)
  if (!exercise) return <PlaceholderPage title="Guided Practice" description="Find a comfortable activity in the exercise library." emptyTitle="Exercise not found" message="This exercise is not in the library. Choose an available activity to begin." actionLabel="Back to exercise library" />
  // A new exercise ID creates a fresh timer and form instead of reusing the last exercise.
  return <PracticeSession key={exercise.id} exercise={exercise} initialMirrorActivity={searchParams.get('activity') === 'story' ? 'story' : 'introduction'} />
}

function PracticeSession({ exercise, initialMirrorActivity }) {
  const [minutes, setMinutes] = useState(String(Math.floor(exercise.estimatedDurationSeconds / 60)))
  const [seconds, setSeconds] = useState(String(exercise.estimatedDurationSeconds % 60))
  const [mirrorActivity, setMirrorActivity] = useState(initialMirrorActivity)
  const selectedMirror = mirrorActivities.find(item => item.id === mirrorActivity)
  const isCommunication = exercise.id === 'everyday-communication'
  const [communicationActivity, setCommunicationActivity] = useState(communicationActivities[0].id)
  const selectedCommunication = communicationActivities.find(item => item.id === communicationActivity)
  // Show the selected activity's instructions in both the desktop guide and mobile dialog.
  let practiceExercise = exercise
  if (exercise.category === 'mirror-speaking') {
    practiceExercise = { ...exercise, instructions: selectedMirror.instructions, purpose: selectedMirror.purpose }
  } else if (isCommunication) {
    practiceExercise = { ...exercise, title: selectedCommunication.title, instructions: selectedCommunication.instructions, purpose: selectedCommunication.purpose }
  }
  // Keep one ID for this attempt so retrying a save cannot create another session.
  const [sessionId, setSessionId] = useState(() => createId())
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [twisterSelection, setTwisterSelection] = useState(tongueTwisters[0].id)
  const [customTwister, setCustomTwister] = useState(loadTongueTwisterDraft)
  const [draftError, setDraftError] = useState('')
  const isTwister = exercise.category === 'tongue-twisters'
  const selectedTwister = tongueTwisters.find(item => item.id === twisterSelection)
  const twisterText = twisterSelection === 'custom' ? customTwister : selectedTwister.text
  const isScrolling = exercise.id === 'scrolling-reading'
  const isLetterPractice = exercise.id === 'letter-practice'
  const [letterPractice, setLetterPractice] = useState(null)
  const [passageSelection, setPassageSelection] = useState(scrollingPassages[0].id)
  const [customReading, setCustomReading] = useState(() => { try { return localStorage.getItem('smoothvocals-scrolling-draft') ?? '' } catch { return '' } })
  const [readingDraftError, setReadingDraftError] = useState('')
  const [scrollSpeed, setScrollSpeed] = useState(24)
  const selectedPassage = scrollingPassages.find(item => item.id === passageSelection)
  const readingText = passageSelection === 'custom' ? customReading : selectedPassage.text
  const validText = (!isTwister || Boolean(twisterText.trim())) && (!isScrolling || Boolean(readingText.trim())) && (!isLetterPractice || Boolean(letterPractice?.text.trim()))
  const clock = useCountdown(exercise.estimatedDurationSeconds)
  const { pause } = clock
  const hasMirror = exercise.category === 'mirror-speaking'
  // Protect active or finished-but-unsaved practice until it is saved or reset.
  const locked = clock.status !== 'idle' && !saved
  const durationSeconds = practiceDurationSeconds(minutes, seconds)
  const validDuration = durationSeconds !== null
  const pageRef = useRef(null)
  const timerRef = useRef(null)
  const reflectionRef = useRef(null)
  const warningRef = useRef(null)
  const blocker = useBlocker(({ currentLocation, nextLocation }) => locked && currentLocation.pathname !== nextLocation.pathname)
  // Build a saveable session only after the timer finishes or the user finishes early.
  let session = null
  if (clock.status === 'finished') {
    let exerciseTitle = exercise.title
    if (hasMirror) {
      exerciseTitle = `${exercise.title}: ${selectedMirror.title}`
    } else if (isCommunication) {
      exerciseTitle = `${exercise.title}: ${selectedCommunication.title}`
    } else if (isLetterPractice) {
      const format = letterPractice.kind === 'twisters' ? 'Tongue twisters' : 'Paragraph'
      exerciseTitle = `${exercise.title}: ${letterPractice.letters.join(', ')} (${format})`
    } else if (isScrolling) {
      const passageTitle = passageSelection === 'custom' ? 'Your own text' : selectedPassage.title
      exerciseTitle = `Scrolling reading: ${passageTitle}`
    } else if (isTwister) {
      const phraseTitle = twisterSelection === 'custom' ? 'Your own phrase' : selectedTwister.title
      exerciseTitle = `Tongue twisters: ${phraseTitle}`
    }

    session = {
      id: sessionId,
      kind: 'exercise',
      exerciseId: exercise.id,
      exerciseTitle,
      exerciseCategory: exercise.category,
      startedAt: clock.startedAt,
      completedAt: clock.completedAt,
      durationSeconds: clock.elapsedMs / 1000,
      plannedDurationSeconds: clock.durationSeconds,
      completionReason: clock.completionReason,
      // Keep the chosen activity or text so history describes this particular attempt.
      ...(hasMirror ? { mirrorActivity: selectedMirror.id } : {}),
      ...(isCommunication ? { communicationActivity: selectedCommunication.id } : {}),
      ...(isLetterPractice ? {
        practiceText: letterPractice.text,
        focusLetters: letterPractice.letters,
        letterPosition: letterPractice.position,
        practiceFormat: letterPractice.kind,
        textSource: 'local-template',
      } : {}),
      ...(isScrolling ? {
        practiceText: readingText,
        passageId: passageSelection === 'custom' ? undefined : passageSelection,
        textSource: passageSelection === 'custom' ? 'custom' : 'built-in',
        scrollSpeed,
      } : {}),
      ...(isTwister ? {
        practiceText: twisterText,
        textSource: twisterSelection === 'custom' ? 'custom' : 'built-in',
      } : {}),
    }
  }

  useEffect(() => {
    // Reserve enough space for the fixed mobile timer so it does not cover the page.
    const panel = timerRef.current
    const update = () => pageRef.current?.style.setProperty('--practice-timer-height', panel.getBoundingClientRect().height + 'px')
    update()
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null
    observer?.observe(panel)
    window.addEventListener('resize', update)
    return () => { observer?.disconnect(); window.removeEventListener('resize', update) }
  }, [])

  function startPractice() {
    if (!validDuration || !validText) return
    clock.start(durationSeconds)
    if (isScrolling || hasMirror || isLetterPractice) requestAnimationFrame(() => document.getElementById(isScrolling ? 'scrolling-reader' : isLetterPractice ? 'letter-practice-text' : 'camera-panel')?.scrollIntoView({ block: 'start' }))
  }

  useEffect(() => {
    if (clock.status === 'finished') reflectionRef.current?.focus()
  }, [clock.status])

  useEffect(() => {
    // Pause practice before asking whether to leave an unsaved session.
    if (blocker.state === 'blocked') { pause(); warningRef.current?.focus() }
  }, [blocker.state, pause])

  useEffect(() => {
    if (!locked) return
    function warn(event) { event.preventDefault(); event.returnValue = '' }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [locked])

  function reset() {
    if (saving) return
    if (locked && !window.confirm('Reset this practice session? Unsaved time and reflections will be discarded.')) return
    clock.reset()
    // A reset starts a new attempt, which needs its own save ID.
    setSessionId(createId())
    setSaved(false)
  }

  const remaining = clock.status === 'idle' ? (validDuration ? durationSeconds * 1000 : 0) : clock.remainingMs
  const remainingDisplay = formatElapsed(Math.ceil(remaining / 1000) * 1000)

  return (
    <div ref={pageRef} className={`${styles.page} ${(isScrolling || hasMirror || isLetterPractice) && (clock.status === 'running' || clock.status === 'paused') ? styles.mobileActive : ''}`}>
      <PageHeading eyebrow={exerciseCategories.find((item) => item.id === exercise.category).label} title={exercise.title} description={exercise.description} />
      <div className={styles.pageActions}><ButtonLink to="/exercises" variant="secondary">Back to exercise library</ButtonLink><ExerciseGuide exercise={practiceExercise} /></div>
      <div className={`${styles.practiceLayout} ${hasMirror ? styles.withMirror : ''}`}>
        <div className={styles.practiceContent}>
          <div className={`${styles.columns} ${hasMirror ? styles.mirrorInformation : ''} ${isScrolling ? styles.scrollingColumns : ''}`}>
            <section className={`${styles.instructions} ${!isScrolling && !isTwister && !isLetterPractice && !hasMirror && !isCommunication ? styles.desktopInstructions : ''}`} aria-label="Exercise instructions">{hasMirror && <div className={styles.mirrorActivity}><label htmlFor="mirror-activity">Choose your activity</label><select id="mirror-activity" value={mirrorActivity} disabled={clock.status !== 'idle'} onChange={event => setMirrorActivity(event.target.value)}>{mirrorActivities.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select><p className={styles.note}>{selectedMirror.description}</p>{clock.status !== 'idle' && <p className={styles.note}>Reset or choose Practice again to change your activity.</p>}</div>}{isCommunication && <CommunicationActivityPicker activity={selectedCommunication} disabled={clock.status !== 'idle'} onSelect={setCommunicationActivity} />}<InlineExerciseGuide exercise={practiceExercise} defaultOpen={!isScrolling && !hasMirror && !isLetterPractice} />{isLetterPractice && <LetterPracticeBuilder disabled={clock.status !== 'idle'} onChange={setLetterPractice} />}{isTwister && <TongueTwisterPicker selection={twisterSelection} customText={customTwister} text={twisterText} disabled={clock.status !== 'idle'} error={draftError} onSelect={setTwisterSelection} onCustomText={value => { setCustomTwister(value); setDraftError(saveTongueTwisterDraft(value) ? '' : 'Your draft could not be saved. Keep a copy before leaving this page.') }} />}{isScrolling && <ScrollingReading selection={passageSelection} customText={customReading} text={readingText} disabled={clock.status !== 'idle'} error={readingDraftError} clock={clock} speed={scrollSpeed} onSelect={setPassageSelection} onCustomText={value => { setCustomReading(value); try { localStorage.setItem('smoothvocals-scrolling-draft', value); setReadingDraftError('') } catch { setReadingDraftError('Your draft could not be saved. Keep a copy before leaving.') } }} />}<p className={`${styles.note} ${styles.comfortNote}`}>Practice in a way that feels comfortable. You can pause, finish early, or take a break at any time.</p>{exercise.category === 'reading-aloud' && <ButtonLink to="/reading" variant="secondary">Explore more reading passages</ButtonLink>}</section>
            <section ref={timerRef} className={`${styles.timerPanel} ${isScrolling || isLetterPractice ? styles.scrollingTimer : ''}`} aria-labelledby="timer-title">
              <h2 id="timer-title">Your practice time</h2>
              {isScrolling && <div className={styles.scrollSettings}><label htmlFor="scroll-speed">Scroll speed: {scrollSpeed} pixels/second</label><input id="scroll-speed" type="range" min="5" max="100" step="1" value={scrollSpeed} disabled={clock.status !== 'idle'} onChange={event => setScrollSpeed(Number(event.target.value))} /><p className={styles.note}>Lower values move the text more slowly. Choose before starting; this is a scroll setting, not a measured reading speed.</p></div>}
              <fieldset className={styles.durationSettings} disabled={clock.status !== 'idle'} aria-describedby="duration-help">
                <legend>Practice duration</legend>
                <div className={styles.durationFields}>
                  <div><label htmlFor="practice-minutes">Minutes</label><input id="practice-minutes" type="number" inputMode="numeric" min="0" max="60" step="1" value={minutes} aria-invalid={!validDuration} onChange={event => setMinutes(event.target.value)} /></div>
                  <div><label htmlFor="practice-seconds">Seconds</label><input id="practice-seconds" type="number" inputMode="numeric" min="0" max="59" step="1" value={seconds} aria-invalid={!validDuration} onChange={event => setSeconds(event.target.value)} /></div>
                </div>
              </fieldset>
              <p id="duration-help" className={styles.note}>{validDuration ? `Suggested: ${Math.floor(exercise.estimatedDurationSeconds / 60)} minutes. Adjust before starting (1 second to 60 minutes).` : 'Choose whole numbers: minutes 0-60 and seconds 0-59, with a total from 1 second to 60 minutes.'}</p>
              <span className={styles.timeLabel}>Time remaining</span><span role="timer" aria-label={`Time remaining ${remainingDisplay}`} className={styles.time}>{remainingDisplay}</span>
              <p className={styles.activeTime}>Active practice: {formatElapsed(clock.elapsedMs)}</p>
              <div className={styles.controls}>
                {clock.status === 'idle' && <Button disabled={!validDuration || !validText} onClick={startPractice}><Play size={17} aria-hidden="true" />Start practice</Button>}
                {clock.status === 'running' && <Button onClick={clock.pause}><Pause size={17} aria-hidden="true" />Pause</Button>}
                {clock.status === 'paused' && <Button onClick={clock.resume}><Play size={17} aria-hidden="true" />Resume</Button>}
                {(clock.status === 'running' || clock.status === 'paused') && <Button disabled={clock.elapsedMs <= 0} variant="secondary" onClick={clock.finish}>Finish early</Button>}
                {clock.status !== 'idle' && <Button disabled={saving} variant="secondary" onClick={reset}><RotateCcw size={17} aria-hidden="true" />{saved ? 'Practice again' : 'Reset'}</Button>}
              </div>
              <p className={styles.status} role="status">{saved ? 'Session saved in this browser.' : clock.status === 'finished' ? clock.completionReason === 'timer' ? 'Your timer has ended. Save your practice below when you are ready.' : 'Practice finished early. Only your active practice time will be saved.' : clock.status === 'paused' ? 'Paused. This time does not count toward your practice.' : clock.status === 'running' ? 'Practice at your own pace. Pauses do not count.' : 'Ready when you are. Starting the timer does not save a session.'}</p>
            </section>
          </div>
          {session && !saved && <section ref={reflectionRef} tabIndex={-1} className={styles.reflection}><p className={styles.completionSummary}>Active practice to save: {(session.durationSeconds / 60).toLocaleString(undefined, { maximumFractionDigits: 2 })} minutes ({session.completionReason === 'timer' ? 'timer completed' : 'finished early'}).</p><SessionReflectionForm key={session.id} session={session} onSaved={() => setSaved(true)} onSavingChange={setSaving} /></section>}
          {saved && <section className={styles.success} role="status"><Check size={24} aria-hidden="true" /><div><h2>Practice session saved</h2><p>Your active practice time is included in today's dashboard totals.</p><ButtonLink to="/dashboard">View dashboard</ButtonLink></div></section>}
        </div>
        {hasMirror && <div id="camera-panel" className={styles.cameraColumn}><CameraMirror /></div>}
      </div>
      <PracticePurpose>{practiceExercise.purpose}</PracticePurpose>
      {blocker.state === 'blocked' && <div ref={warningRef} tabIndex={-1} role="alertdialog" aria-modal="false" aria-labelledby="leave-practice-title" className={styles.warning}><h2 id="leave-practice-title">Leave this unsaved session?</h2><p>Practice is paused or finished. Leaving discards the unsaved time and reflection.</p><div className={styles.controls}><Button disabled={saving} onClick={() => blocker.reset()}>Stay here</Button><Button disabled={saving} variant="secondary" onClick={() => blocker.proceed()}>Leave without saving</Button></div></div>}
    </div>
  )
}
