import { getDB } from './db'

/** Save session + reflection atomically. Stable IDs make retries idempotent. */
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
  window.dispatchEvent(new Event('practice-session-saved'))
}

export async function getTodaySummary(now = new Date()) {
  const db = await getDB()
  const sessions = await db.getAll('sessions')
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime()
  const completed = sessions.filter((session) => {
    const time = Date.parse(session.completedAt)
    return time >= start && time < end && Number.isFinite(session.durationSeconds) && session.durationSeconds > 0
  })
  return { durationSeconds: completed.reduce((total, session) => total + session.durationSeconds, 0), completedActivities: completed.length }
}
