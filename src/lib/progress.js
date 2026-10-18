import { exerciseCategories, exercises } from '../data/exercises.js'

export function localDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
const rating = value => Number.isInteger(value) && value >= 1 && value <= 5 ? value : null
const average = values => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null

export function summarizeProgress(sessions, reflections, now = new Date()) {
  const reflectionsBySession = new Map(reflections.map(reflection => [reflection.sessionId, reflection]))
  const history = sessions.filter(session => Number.isFinite(session.durationSeconds) && session.durationSeconds > 0 && Number.isFinite(Date.parse(session.completedAt))).map(session => {
    const exercise = exercises.find(item => item.id === (session.exerciseId === 'mirror-story' ? 'mirror-speaking' : session.exerciseId === 'little-lambs' ? 'tongue-twisters' : ['reading-aloud', 'reading-conversation'].includes(session.exerciseId) ? 'scrolling-reading' : session.exerciseId))
    const reflection = reflectionsBySession.get(session.id)
    return {
      ...session,
      category: session.kind === 'reading' ? 'reading-aloud' : exercise?.category ?? (exerciseCategories.some(category => category.id === session.exerciseCategory) ? session.exerciseCategory : 'other'),
      title: session.kind === 'reading' ? session.passageTitle || 'Reading practice' : session.exerciseTitle || exercise?.title || 'Practice session',
      dateKey: localDateKey(new Date(session.completedAt)),
      confidence: rating(reflection?.confidenceRating),
      comfort: rating(reflection?.comfortRating),
      notes: typeof reflection?.notes === 'string' ? reflection.notes : '',
    }
  }).sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt) || String(a.id).localeCompare(String(b.id)))
  const days = Array.from({ length: 7 }, (_, index) => {
    // Calendar arithmetic keeps daylight-saving days and local midnight correct.
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + index)
    const dateKey = localDateKey(date)
    const entries = history.filter(session => session.dateKey === dateKey)
    return {
      dateKey,
      label: date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      minutes: entries.reduce((sum, session) => sum + session.durationSeconds, 0) / 60,
      sessions: entries.length,
      confidence: average(entries.map(session => session.confidence).filter(value => value !== null)),
      comfort: average(entries.map(session => session.comfort).filter(value => value !== null)),
    }
  })
  const categories = [...exerciseCategories, ...(history.some(session => session.category === 'other') ? [{ id: 'other', label: 'Other practice' }] : [])].map(category => ({
    ...category,
    durationSeconds: history.filter(session => session.category === category.id).reduce((sum, session) => sum + session.durationSeconds, 0),
  }))
  const confidence = history.map(session => session.confidence).filter(value => value !== null)
  const comfort = history.map(session => session.comfort).filter(value => value !== null)
  return {
    history, days, categories,
    durationSeconds: history.reduce((sum, session) => sum + session.durationSeconds, 0),
    completedSessions: history.length,
    confidence: average(confidence), confidenceCount: confidence.length,
    comfort: average(comfort), comfortCount: comfort.length,
  }
}

export function filterSessionHistory(history, { category = 'all', from = '', to = '' } = {}) {
  return history.filter(session => (category === 'all' || session.category === category) && (!from || session.dateKey >= from) && (!to || session.dateKey <= to))
}
