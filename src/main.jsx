import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './app/App'
import { applyTheme, getInitialTheme } from './lib/theme'
import { initializeHistoryGuard } from './lib/navigationGuard'

// Set the theme before React draws the page to avoid a flash of the wrong colors.
applyTheme(getInitialTheme())
//See how theme change works inside theme.js file

// Register history protection before React Router starts listening for Back/Forward.
initializeHistoryGuard()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
