import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { RouteErrorPage } from '../components/ui/RouteErrorPage'
import { AppShell } from '../components/layout/AppShell'
import { PlaceholderPage } from '../components/ui/PlaceholderPage'
import { HomePage } from '../features/home/HomePage'
import { DashboardPage } from '../features/dashboard/DashboardPage'
import { ExerciseLibraryPage } from '../features/exercises/ExerciseLibraryPage'
import { GuidedPracticePage } from '../features/exercises/GuidedPracticePage'
import { ReadingPage } from '../features/reading/ReadingPage'
import { RecordingsPage } from '../features/recordings/RecordingsPage'
import { ProgressPage } from '../features/progress/ProgressPage'

// All pages share AppShell, which contains navigation, the header, and the footer.

// Create the router once so rendering App again does not reset navigation or practice.
const router = createBrowserRouter([
  {
    // AppShell is the shared layout. All the routes inside children render within it
    element: <AppShell />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'exercises', element: <ExerciseLibraryPage /> },
      { path: 'practice/:exerciseId', element: <GuidedPracticePage /> },
      { path: 'reading', element: <ReadingPage /> },
      { path: 'recordings', element: <RecordingsPage /> },
      { path: 'progress', element: <ProgressPage /> },
      {
        path: '*',
        element: <PlaceholderPage title="Page not found" description="This address doesn't match a SmoothVocals page." message="Use the navigation to return to your practice space." />,
      },
    ],
  },
])

// Show the page that matches the current browser address.
export default function App() {
  return <RouterProvider router={router} />
}
