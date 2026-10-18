import { useCallback, useEffect, useRef, useState } from 'react'
import { getPracticeHistory } from '../lib/sessions'

export function usePracticeHistory() {
  const [state, setState] = useState({ sessions: [], reflections: [], loading: true, error: '' })
  // Ignore results after leaving the page; only the newest load may update the list.
  const active = useRef(false)
  const latest = useRef(0)
  const refresh = useCallback(async () => {
    const request = ++latest.current
    try {
      const data = await getPracticeHistory()
      if (active.current && request === latest.current) setState({ ...data, loading: false, error: '' })
    } catch {
      if (active.current && request === latest.current) setState(previous => ({ ...previous, loading: false, error: 'Saved practice could not be loaded. Your browser storage may be unavailable. Please try again.' }))
    }
  }, [])
  useEffect(() => {
    active.current = true
    void Promise.resolve().then(refresh)
    // Reload after saves or deletions, and when the user returns to the page.
    window.addEventListener('practice-session-saved', refresh)
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    const interval = window.setInterval(refresh, 60000)
    return () => {
      active.current = false

      window.removeEventListener('practice-session-saved', refresh)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
      window.clearInterval(interval)
    }
  }, [refresh])
  return { ...state, refresh }
}
