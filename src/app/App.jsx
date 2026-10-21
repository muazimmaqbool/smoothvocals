import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RouteErrorBoundary } from "../components/ui/RouteErrorBoundary/RouteErrorBoundary";
import { AppShell } from "../components/layout/AppShell";
import { PlaceholderPage } from "../components/ui/PlaceholderPage/PlaceholderPage";
import { HomePage } from "../features/home/HomePage";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { ExerciseLibraryPage } from "../features/exercises/ExerciseLibraryPage";
import { GuidedPracticePage } from "../features/exercises/GuidedPracticePage";
import { ReadingPage } from "../features/reading/ReadingPage";
import { RecordingsPage } from "../features/recordings/RecordingsPage";
import { ProgressPage } from "../features/progress/ProgressPage";

// BrowserRouter handles the URL. Routes chooses a page, and AppShell supplies its layout.
export default function App() {
  return (
    <BrowserRouter>
      {/* used to catch rendering errors */}
      <RouteErrorBoundary>
        <Routes>
          {/* Shared layout; child pages render inside AppShell's boundary */}
          <Route element={<AppShell />}>
            {/* index route means default page */}
            <Route index element={<HomePage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="exercises" element={<ExerciseLibraryPage />} />
            {/* Dynamic route: exerciseId identifies the selected exercise */}
            <Route path="practice/:exerciseId" element={<GuidedPracticePage />}/>
            <Route path="reading" element={<ReadingPage />} />
            <Route path="recordings" element={<RecordingsPage />} />
            <Route path="progress" element={<ProgressPage />} />
            {/* Fallback page for URLs that don't match any route */}
            <Route
              path="*"
              element={
                <PlaceholderPage
                  title="Page not found"
                  description="This address doesn't match a SmoothVocals page."
                  message="Use the navigation to return to your practice space."
                />
              }
            />
          </Route>
        </Routes>
      </RouteErrorBoundary>
    </BrowserRouter>
  );
}
