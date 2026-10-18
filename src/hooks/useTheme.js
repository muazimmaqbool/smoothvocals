import { useState } from 'react'
import { applyTheme, getInitialTheme, saveTheme } from '../lib/theme'

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  // Update the page colors now and remember the choice for the next visit.
  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    applyTheme(nextTheme)
    saveTheme(nextTheme)
    setTheme(nextTheme)
  }

  return { theme, toggleTheme }
}
