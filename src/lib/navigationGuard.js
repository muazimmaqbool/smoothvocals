let activeGuard = null
let listening = false

// Start before BrowserRouter so a cancelled Back/Forward cannot unmount unsaved work first.
export function initializeHistoryGuard(target = window) {
  if (listening) return
  target.addEventListener('popstate', event => activeGuard?.(event))
  listening = true
}

export function registerHistoryGuard(guard) {
  activeGuard = guard
  return () => { if (activeGuard === guard) activeGuard = null }
}
