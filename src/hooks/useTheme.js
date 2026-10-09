import { useState } from 'react'
import { applyTheme, getInitialTheme, saveTheme } from '../lib/theme'

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    applyTheme(nextTheme)
    saveTheme(nextTheme)
    setTheme(nextTheme)
  }

  return { theme, toggleTheme }
}
