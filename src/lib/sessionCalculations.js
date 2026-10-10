/** Calendar boundaries use the device's local timezone, including DST days. */
export function summarizeToday(sessions, now = new Date()) {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime()
  const completed = sessions.filter((session) => {
    const time = Date.parse(session.completedAt)
    return time >= start && time < end && Number.isFinite(session.durationSeconds) && session.durationSeconds > 0
  })
  return { durationSeconds: completed.reduce((total, session) => total + session.durationSeconds, 0), completedActivities: completed.length }
}
