import { useCallback, useEffect, useRef, useState } from 'react'
import { listRecordings } from '../lib/recordings'

export function useRecordings() {
  // Ignore results after leaving the page; only the newest load may update the list.
  const active = useRef(false)
  const request = useRef(0)
  const [state, setState] = useState({ recordings: [], loading: true, error: '' })
  const refresh = useCallback(async () => {
    const current = ++request.current
    try {
      const recordings = await listRecordings()
      if (active.current && current === request.current) setState({ recordings, loading: false, error: '' })
    } catch {
      if (active.current && current === request.current) setState((previous) => ({ ...previous, loading: false, error: 'Saved recordings could not be loaded. Browser storage may be unavailable. Try again.' }))
    }
  }, [])
  useEffect(() => { active.current = true; void Promise.resolve().then(() => { if (active.current) return refresh() }); return () => { active.current = false } }, [refresh])
  return { ...state, refresh }
}
