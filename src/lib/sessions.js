import { summarizeToday } from './sessionCalculations'
import { getDB } from './db'

// Save the session and reflection together: either both succeed or neither is kept.
// Reusing the same IDs lets a retry update the same records instead of adding copies.
export async function savePracticeSession(session, reflection) {
  if (!Number.isFinite(session.durationSeconds) || session.durationSeconds <= 0 || !session.completedAt) {
    throw new Error('A completed session with active practice time is required.')
  }
  const db = await getDB()
  const tx = db.transaction(['sessions', 'reflections'], 'readwrite')
  await Promise.all([
    tx.objectStore('sessions').put(session),
    tx.objectStore('reflections').put({ ...reflection, id: `reflection-${session.id}`, sessionId: session.id, createdAt: session.completedAt }),
    tx.done,
  ])
  // Tell open dashboard and progress components to reload their totals.
  window.dispatchEvent(new Event('practice-session-saved'))
}

export async function getTodaySummary(now = new Date()) {
  const db = await getDB()
  const sessions = await db.getAll('sessions')
  return summarizeToday(sessions, now)
}

// Read sessions and reflections together so they describe the same saved state.
export async function getPracticeHistory() {
  const db = await getDB()
  const tx = db.transaction(['sessions', 'reflections'], 'readonly')
  const [sessions, reflections] = await Promise.all([tx.objectStore('sessions').getAll(), tx.objectStore('reflections').getAll()])
  await tx.done
  return { sessions, reflections }
}

export async function deletePracticeSession(id) {
  const db = await getDB()
  const tx = db.transaction(['sessions', 'reflections'], 'readwrite')
  // Remove the matching reflection too, so no note is left without its session.
  const reflections = await tx.objectStore('reflections').getAll()
  await Promise.all([
    tx.objectStore('sessions').delete(id),
    ...reflections.filter(reflection => reflection.sessionId === id).map(reflection => tx.objectStore('reflections').delete(reflection.id)),
    tx.done,
  ])
  window.dispatchEvent(new Event('practice-session-saved'))
}
