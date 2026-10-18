// Use local midnight to local midnight, rather than UTC or a fixed 24-hour window.
export function summarizeToday(sessions, now = new Date()) {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime()
  const completed = sessions.filter((session) => {
    const time = Date.parse(session.completedAt)
    return time >= start && time < end && Number.isFinite(session.durationSeconds) && session.durationSeconds > 0
  })
  return { durationSeconds: completed.reduce((total, session) => total + session.durationSeconds, 0), completedActivities: completed.length }
}
