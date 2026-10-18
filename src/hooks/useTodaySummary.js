import { useEffect, useState } from 'react'
import { getTodaySummary } from '../lib/sessions'

export function useTodaySummary() {
  const [summary, setSummary] = useState({ durationSeconds: 0, completedActivities: 0, loading: true, error: '' })
  useEffect(() => {
    // Ignore a finished load if the page closed or a newer load has already started.
    let active = true
    let latest = 0
    async function refresh() {
      const request = ++latest
      try {
        const result = await getTodaySummary()
        if (active && request === latest) setSummary({ ...result, loading: false, error: '' })
      } catch {
        if (active && request === latest) setSummary((previous) => ({ ...previous, loading: false, error: 'Saved practice could not be loaded. Please try reloading this page.' }))
      }
    }
    void refresh()
    window.addEventListener('practice-session-saved', refresh)
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    // Refresh periodically so an open dashboard catches a new local calendar day.
    const interval = window.setInterval(refresh, 60000)
    return () => {
      active = false
      window.removeEventListener('practice-session-saved', refresh)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
      window.clearInterval(interval)
    }
  }, [])
  return summary
}
