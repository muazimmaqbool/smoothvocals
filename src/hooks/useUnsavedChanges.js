import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { registerHistoryGuard } from '../lib/navigationGuard'

// BrowserRouter does not use React Router's data-router blocking API.
// Keep warnings shared across exercise, reading, and recording pages instead.
export function useUnsavedChanges({ when, onLeave, message, saving = false }) {
  const location = useLocation()
  const currentIndex = useRef(window.history.state?.idx)
  const restoring = useRef(false)

  // BrowserRouter numbers its history entries. Remember the entry for the rendered page.
  useEffect(() => { currentIndex.current = window.history.state?.idx }, [location.key])

  useEffect(() => {
    if (!when) return

    function confirmLeave() {
      onLeave()
      if (saving) {
        window.alert('Please wait until saving has finished before leaving.')
        return false
      }
      return window.confirm(message)
    }

    function handleLink(event) {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
      const link = event.target.closest?.('a[href]')
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return
      const url = new URL(link.href, window.location.href)
      // Reloads and external pages already have the page's beforeunload warning.
      if (url.origin !== window.location.origin || url.pathname === location.pathname) return
      if (!confirmLeave()) { event.preventDefault(); event.stopPropagation() }
    }

    function handleHistory(event) {
      if (restoring.current) {
        // Cancel the return trip's event too, keeping the existing React page and its data.
        restoring.current = false
        event.stopImmediatePropagation()
        return
      }
      if (window.location.pathname === location.pathname) return
      const nextIndex = window.history.state?.idx
      if (!Number.isInteger(nextIndex) || !Number.isInteger(currentIndex.current)) return
      const distance = nextIndex - currentIndex.current
      if (!distance || confirmLeave()) return
      // Back/Forward changes the URL first. Return to this entry before React handles the event.
      event.stopImmediatePropagation()
      restoring.current = true
      window.history.go(-distance)
    }

    document.addEventListener('click', handleLink, true)
    const unregisterHistoryGuard = registerHistoryGuard(handleHistory)
    return () => {
      document.removeEventListener('click', handleLink, true)
      unregisterHistoryGuard()
    }
  }, [when, onLeave, message, saving, location.pathname])
}
