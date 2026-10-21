import styles from './ThemeToggle.module.css'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../../hooks/useTheme'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const Icon = isDark ? Sun : Moon
  const label = `Switch to ${isDark ? 'light' : 'dark'} theme`

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={styles.button}
    >
      <Icon size={18} aria-hidden="true" />
      <span>{isDark ? 'Light theme' : 'Dark theme'}</span>
    </button>
  )
}
