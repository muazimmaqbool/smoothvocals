// Keep the old storage key so existing users keep their chosen theme.
const STORAGE_KEY = 'smoothvocals-theme'

export function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEY)
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  } catch {
    // The theme still works when browser storage is unavailable.
  }
  // Use the device theme when the user has not saved a preference.
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Keep the selected theme for this visit if storage is unavailable.
  }
}
