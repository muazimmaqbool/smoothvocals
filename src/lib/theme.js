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

/*
->Theme switching works through these files:
    1. theme.js chooses and applies the theme:
        - getInitialTheme() checks the saved choice in localStorage. If none exists, it uses the device’s light/dark preference.
        - applyTheme() adds an attribute to the HTML element:<html data-theme="dark">
        - saveTheme() remembers the choice under smoothvocals-theme.

    2. useTheme.js handles switching
        When clicked, toggleTheme() chooses the opposite theme, applies it, saves it, and updates React’s state.

    3. ThemeToggle.jsx displays the button
        It calls toggleTheme() and updates the sun/moon icon and button text.

    4. index.css changes the colors
        Light colors are defined in :root. Dark colors over-ride them in:
        :root[data-theme="dark"] {
          --theme-canvas: #0f1320;
        }
        Components use these shared variables, so their colors change together.
  
  ->main.jsx applies the initial theme before rendering the app to avoid briefly showing the wrong colors.

*/