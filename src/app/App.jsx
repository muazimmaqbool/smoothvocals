import { RouterProvider } from 'react-router-dom'
import { router } from './router'

// React Router chooses the page that matches the current URL.
export default function App() {
  return <RouterProvider router={router} />
}
