# SmoothVocals: a simple project guide

This guide explains what the project does, why its packages are needed, where files live, and how those files work together. You can read it without knowing every React term.

Reviewed against the source files on 21 October 2026.

## 1. Basic information

SmoothVocals is a speech practice companion that runs in a web browser. Users can choose an exercise, read a passage, record their voice, save a reflection, and review their practice history.

The main pages are:

| Address | What the user sees |
| --- | --- |
| `/` | Home: introduction, About section, feature links, and FAQs. |
| `/dashboard` | Dashboard: today's saved practice and suggested activities. |
| `/exercises` | Exercise library: search and filter the available exercises. |
| `/practice/:exerciseId` | One exercise: timed guided practice, or the untimed Everyday communication page. |
| `/reading` | Reading practice with built-in passages or the user's own text. |
| `/recordings` | Record, listen to, rename, and delete voice recordings. |
| `/progress` | Practice totals, charts, ratings, and session history. |

There are seven exercises across six categories. Six exercises use the countdown and optional reflection workflow. Everyday communication contains eight untimed activities with freely changeable choices; it does not create new saved sessions or practice minutes.

The app is frontend-only: there is no server that receives practice data, no login, and no cloud account. Saved information stays in this browser on this device.

The code uses **JavaScript**, not TypeScript. Styling uses normal CSS, with separate `.module.css` files for components and one shared global stylesheet. Tailwind is not used.

### A few words used in this guide

| Word | Simple meaning |
| --- | --- |
| Component | A reusable piece of the screen, such as a button, form, or whole page. |
| JSX | JavaScript that contains HTML-like descriptions of the screen. Files ending in `.jsx` use it. |
| Props | Information passed into a component, such as a button's label or a session to display. |
| State | Information React remembers while the app runs, such as a selected category or a running timer. State alone does not survive a reload. |
| Hook | A function that connects reusable behavior to React. Custom hook names start with `use`. |
| Route | A rule that connects a browser address to a page. |
| Helper | A function that does a task, such as calculating totals or saving a session. |
| Blob | A browser object holding file-like data. Here it holds recorded audio. |
| Metadata | Details about an item, such as a recording's name and creation date, rather than its audio bytes. |

## 2. Packages and their usage

`package.json` lists the packages the project needs. `npm install` downloads them into `node_modules`.

### Packages used by the app

| Package | Why it is here | Where it is used |
| --- | --- | --- |
| `react` | Builds the interface from components and updates it when state changes. | Page components, shared components, and hooks throughout `src`. |
| `react-dom` | Places the React interface inside the web page. | `src/main.jsx`, through `createRoot`. |
| `react-router-dom` | Connects addresses to pages and provides links between them. A separate useUnsavedChanges hook handles warnings before leaving unsaved work. | `app/App.jsx`, `AppShell.jsx`, links, and practice pages. |
| `lucide-react` | Supplies icons, such as the microphone, play button, and navigation icons. | Layout, pages, and shared interface components. |
| `recharts` | Draws the daily practice bar chart. | `features/progress/PracticeChart.jsx`. This chart is loaded when needed. |
| `idb` | Makes the browser's IndexedDB database easier to use from JavaScript. | `lib/db.js`; other storage helpers use that connection. |

### Packages used while developing

| Package | Why it is here |
| --- | --- |
| `vite` | Starts the development server and creates the production build. |
| `@vitejs/plugin-react` | Adds React support to Vite, including refreshing components while editing. |
| `wrangler` | Builds, validates, and deploys static assets to Cloudflare Workers. Only a deployment tool; no backend is added. |
| `oxlint` | Checks JavaScript and React code for likely mistakes and rule violations. |

CSS Modules are supported by Vite; they do not need another package here. Tests use Node.js's built-in test runner, so there is no separate Jest or Vitest dependency.

### Browser features that are not installed packages

- **IndexedDB** stores practice sessions, reflections, and audio in the browser.
- **localStorage** stores small text settings: the theme, sidebar preference, and custom text drafts.
- **getUserMedia** asks for camera or microphone permission, only after the user chooses to open or record.
- **MediaRecorder** turns microphone input into recorded audio.
- **Object URLs** give an audio Blob a temporary address so an audio player can play it. The app releases these addresses when finished.

Camera access and microphone recording need a trusted HTTPS address (or localhost on the same device), a supported browser, and permission. An HTTP LAN address on a phone cannot access either device. No package uploads recordings.

## 3. File structure

```text
smoothvocals/
|-- .gitignore
|-- .oxlintrc.json
|-- index.html
|-- package.json
|-- package-lock.json
|-- vite.config.js
|-- wrangler.json
|-- README.md
|-- PROJECT_GUIDE.md
|-- build/
|   `-- seoPlugin.js
|-- public/
|   |-- illustrations/
|   |-- favicon.svg
|   `-- og-image.png
|-- src/
|   |-- app/
|   |   `-- App.jsx
|   |-- assets/
|   |-- components/
|   |   |-- layout/
|   |   |   |-- AppFooter.jsx
|   |   |   |-- AppFooter.module.css
|   |   |   |-- AppShell.jsx
|   |   |   `-- AppShell.module.css
|   |   `-- ui/
|   |       |-- ActivityList/
|   |       |   |-- ActivityList.jsx
|   |       |   `-- ActivityList.module.css
|   |       |-- AudioPlayer/
|   |       |   |-- AudioPlayer.jsx
|   |       |   `-- AudioPlayer.module.css
|   |       |-- Button/
|   |       |   `-- Button.jsx
|   |       |-- ButtonLink/
|   |       |   |-- ButtonLink.jsx
|   |       |   `-- ButtonLink.module.css
|   |       |-- CameraMirror/
|   |       |   |-- CameraMirror.jsx
|   |       |   `-- CameraMirror.module.css
|   |       |-- ExerciseGuide/
|   |       |   |-- ExerciseGuide.jsx
|   |       |   `-- ExerciseGuide.module.css
|   |       |-- LetterPracticeBuilder/
|   |       |   |-- LetterPracticeBuilder.jsx
|   |       |   `-- LetterPracticeBuilder.module.css
|   |       |-- Logo/
|   |       |   |-- Logo.jsx
|   |       |   `-- Logo.module.css
|   |       |-- PageHeading/
|   |       |   |-- PageHeading.jsx
|   |       |   `-- PageHeading.module.css
|   |       |-- PlaceholderPage/
|   |       |   |-- PlaceholderPage.jsx
|   |       |   `-- PlaceholderPage.module.css
|   |       |-- PracticePurpose/
|   |       |   |-- PracticePurpose.jsx
|   |       |   `-- PracticePurpose.module.css
|   |       |-- RouteErrorBoundary/
|   |       |   `-- RouteErrorBoundary.jsx
|   |       |-- RouteErrorPage/
|   |       |   |-- RouteErrorPage.jsx
|   |       |   `-- RouteErrorPage.module.css
|   |       |-- SessionReflectionForm/
|   |       |   |-- SessionReflectionForm.jsx
|   |       |   `-- SessionReflectionForm.module.css
|   |       `-- ThemeToggle/
|   |           |-- ThemeToggle.jsx
|   |           `-- ThemeToggle.module.css
|   |-- data/
|   |   |-- .gitkeep
|   |   |-- communicationActivities.js
|   |   |-- exercises.js
|   |   |-- exercises.test.js
|   |   |-- faqs.js
|   |   |-- letterPractice.js
|   |   |-- mirrorActivities.js
|   |   |-- passages.js
|   |   |-- scrollingPassages.js
|   |   |-- routine.js
|   |   `-- tongueTwisters.js
|   |-- features/
|   |   |-- dashboard/
|   |   |   |-- DashboardPage.jsx
|   |   |   `-- DashboardPage.module.css
|   |   |-- exercises/
|   |   |   |-- CommunicationActivityPicker.jsx
|   |   |   |-- CommunicationActivityPicker.module.css
|   |   |   |-- CommunicationPractice.jsx
|   |   |   |-- CommunicationPractice.module.css
|   |   |   |-- ExerciseLibraryPage.jsx
|   |   |   |-- ExerciseLibraryPage.module.css
|   |   |   |-- GuidedPracticePage.jsx
|   |   |   |-- GuidedPracticePage.module.css
|   |   |   |-- ScrollingReading.jsx
|   |   |   |-- ScrollingReading.module.css
|   |   |   |-- TongueTwisterPicker.jsx
|   |   |   `-- TongueTwisterPicker.module.css
|   |   |-- home/
|   |   |   |-- HomePage.jsx
|   |   |   `-- HomePage.module.css
|   |   |-- progress/
|   |   |   |-- PracticeChart.jsx
|   |   |   |-- ProgressPage.jsx
|   |   |   `-- ProgressPage.module.css
|   |   |-- reading/
|   |   |   |-- ReadingPage.jsx
|   |   |   `-- ReadingPage.module.css
|   |   `-- recordings/
|   |       |-- RecordingCard.jsx
|   |       |-- RecordingCard.module.css
|   |       |-- RecordingsPage.jsx
|   |       `-- RecordingsPage.module.css
|   |-- hooks/
|   |   |-- .gitkeep
|   |   |-- useAudioRecorder.js
|   |   |-- useCameraMirror.js
|   |   |-- useCountdown.js
|   |   |-- useFavoriteExercises.js
|   |   |-- usePracticeHistory.js
|   |   |-- useRecordings.js
|   |   |-- useStopwatch.js
|   |   |-- useTheme.js
|   |   |-- useTodaySummary.js
|   |   `-- useUnsavedChanges.js
|   |-- lib/
|   |   |-- audioRecorder.js
|   |   |-- audioRecorder.test.js
|   |   |-- cameraMirror.js
|   |   |-- cameraMirror.test.js
|   |   |-- countdown.js
|   |   |-- countdown.test.js
|   |   |-- db.js
|   |   |-- favorites.js
|   |   |-- favorites.test.js
|   |   |-- id.js
|   |   |-- id.test.js
|   |   |-- letterPractice.js
|   |   |-- letterPractice.test.js
|   |   |-- navigationGuard.js
|   |   |-- navigationGuard.test.js
|   |   |-- practiceDuration.js
|   |   |-- practiceDuration.test.js
|   |   |-- progress.js
|   |   |-- progress.test.js
|   |   |-- readingScroll.js
|   |   |-- readingScroll.test.js
|   |   |-- recordings.js
|   |   |-- seo.js
|   |   |-- seo.test.js
|   |   |-- sessionCalculations.js
|   |   |-- sessionCalculations.test.js
|   |   |-- sessions.js
|   |   |-- stopwatch.js
|   |   |-- stopwatch.test.js
|   |   |-- theme.js
|   |-- styles/
|   |   `-- index.css
|   |-- types/
|   |   `-- index.js
|   `-- main.jsx
|-- artifacts/                     Optional showcase exports, outside the running app
|-- .certs/                         Optional private HTTPS certificates
|-- .wrangler/                      Generated local Cloudflare state
|-- node_modules/                   Installed packages
|-- dist/                           Production output
`-- .git/                           Git history
```

## 4. Role of each file

Paths in the tables below are relative to the folder shown in each heading.

### Files in the project root

| File | Role |
| --- | --- |
| `index.html` | The starting HTML page. Contains the `root` element where React places the app and loads `src/main.jsx`. |
| `package.json` | Lists direct dependencies and commands such as `dev`, `dev:https`, `build`, `lint`, and `test`. |
| `package-lock.json` | Records exact installed package versions, including packages needed by other packages. npm maintains it. |
| `wrangler.json` | Configures Cloudflare static hosting: build first, publish dist, and fall back for client routes. It is separate from the Vite configuration. |
| `vite.config.js` | Configures Vite, React, SEO generation, and optional HTTPS using local certificates. Uses port 5173 and reports if that port is already busy. |
| `build/seoPlugin.js` | Gives each built route its own HTML metadata and generates robots.txt and sitemap.xml in dist. |
| `public/favicon.svg` | The open-circle and wave logo shown in browser tabs. |
| `public/og-image.png` | The image used when a public page is shared on social platforms. |
| `.oxlintrc.json` | Configures the linter, including React hook rules. |
| `.gitignore` | Tells Git to ignore generated files, dependencies, logs, and certain editor files. |
| `README.md` | Quick introduction, setup commands, features, and browser/storage limitations. |
| `PROJECT_GUIDE.md` | This longer explanation of the code and how to navigate it. |

`node_modules`, `dist`, and `.git` contain tool-managed files. You normally edit `src` and configuration files rather than changing those generated/internal files by hand. `public` holds static assets such as the favicon and sharing image. Vite copies them into the production build.

### Startup: `src` and `src/app`

| File | Role |
| --- | --- |
| `src/main.jsx` | Imports global CSS, applies the initial theme, registers history protection before BrowserRouter, and starts React inside root. Uses React StrictMode to help catch development problems. |
| `src/app/App.jsx` | Defines all page routes, the shared AppShell layout, the route error page, and the unknown-address fallback. Uses BrowserRouter, Routes, and Route directly, with a React error boundary for recovery. |

### Layout: `src/components/layout`

| File | Role |
| --- | --- |
| `AppShell.jsx` | Manages the expanded sidebar or compact icon rail, remembers the preference, and shows hover/keyboard labels. The frame around pages: brand, desktop sidebar, header, theme button, mobile navigation, and footer. Its `Outlet` is where the current page appears. Also updates the document title and moves focus when the route changes. |
| `AppShell.module.css` | Styles the full sidebar, compact rail, tooltips, and mobile navigation. Defines `--sidebar-width` so the fixed reading timer follows the layout. Hides the frame during focused reading. |
| `AppFooter.jsx` | Shows branding, tagline, and copyright on the left; the development message and developer/email text links on the right. There is no information icon or development modal in the header. |
| `AppFooter.module.css` | Styles the responsive footer and contact link hover colors. |

### Reusable interface pieces: `src/components/ui`

Each component has its own folder. Its CSS module stays beside it when it has one. Button reuses the shared ButtonLink stylesheet; RouteErrorBoundary has no stylesheet because it displays RouteErrorPage.

| File | Role |
| --- | --- |
| `Logo/Logo.jsx` | Draws the shared open-circle and wave logo as SVG in the sidebar, mobile header, Home, Dashboard, and footer. The matching browser icon lives in public/favicon.svg. |
| `Logo/Logo.module.css` | Uses the shared brand colors to support light and dark themes without repeating logo styling. |
| `CameraMirror/CameraMirror.jsx` | Shows the optional mirrored live video, open/close controls, privacy text, and support/error messages. Uses `useCameraMirror`; never records video. |
| `CameraMirror/CameraMirror.module.css` | Styles the camera card and flipped video, including compact phone sizing. |
| `ActivityList/ActivityList.jsx` | Shows the suggested daily routine from `data/routine.js` with links and icons. |
| `ActivityList/ActivityList.module.css` | Styles the suggested activity list. |
| `AudioPlayer/AudioPlayer.jsx` | Plays either a new recording Blob or saved audio loaded by recording ID. Handles temporary audio URLs and playback errors. |
| `AudioPlayer/AudioPlayer.module.css` | Styles the audio player and its messages. |
| `Button/Button.jsx` | A shared button for actions such as saving, pausing, or deleting. Reuses `../ButtonLink/ButtonLink.module.css` so both button styles stay consistent. |
| `ButtonLink/ButtonLink.jsx` | A navigation link that looks like a button. Uses React Router's `Link`. |
| `ButtonLink/ButtonLink.module.css` | Shared primary and secondary button styles used by both button components. |
| `RouteErrorBoundary/RouteErrorBoundary.jsx` | Catches React rendering errors around the routes and displays RouteErrorPage. Uses a small class because React error boundaries require one. |
| `RouteErrorPage/RouteErrorPage.jsx` | Shows a friendly recovery screen if a route crashes, with a reload action and a link back to the app entry page. Connected through `App.jsx`. |
| `RouteErrorPage/RouteErrorPage.module.css` | Styles the recovery page for small and large screens. |
| `ExerciseGuide/ExerciseGuide.jsx` | Exports the inline desktop guide and a mobile modal opened by a minimal text/icon button beside or below Back to exercise library. Restores focus and background scrolling on close; short screens use Previous/Next steps rather than an inner scrollbar. |
| `ExerciseGuide/ExerciseGuide.module.css` | Styles the compact guide modal, backdrop, desktop guide, and short-screen step view. |
| `LetterPracticeBuilder/LetterPracticeBuilder.jsx` | Lets users self-select one or more English letters, choose word position, choose Paragraph or Tongue twisters, and preview generated text for the standalone letter-practice exercise. |
| `LetterPracticeBuilder/LetterPracticeBuilder.module.css` | Styles accessible letter buttons, word-position controls, previews, and messages. |
| `PracticePurpose/PracticePurpose.jsx` | Shows a simple purpose note at the bottom of guided practice, reading, and recordings, above the shared footer. Wording comes from the exercise or selected mirror/communication activity. Hidden during focused reading. |
| `PracticePurpose/PracticePurpose.module.css` | Styles the reusable purpose note with theme colors and readable text. |
| `PageHeading/PageHeading.jsx` | A consistent page title, short description, optional small heading, and optional action area. |
| `PageHeading/PageHeading.module.css` | Styles page headings and their actions. |
| `PlaceholderPage/PlaceholderPage.jsx` | A reusable explanatory page with an icon and an action link. Used for unknown routes and invalid exercise IDs. |
| `PlaceholderPage/PlaceholderPage.module.css` | Styles the explanatory/empty page. |
| `SessionReflectionForm/SessionReflectionForm.jsx` | Optional confidence, comfort, and reflection fields. Saves a session and its reflection through `lib/sessions.js`. Shows saving/errors and prevents overlapping submissions. |
| `SessionReflectionForm/SessionReflectionForm.module.css` | Styles reflection fields, ratings, and messages. |
| `ThemeToggle/ThemeToggle.jsx` | The light/dark theme button. Uses `useTheme`. |
| `ThemeToggle/ThemeToggle.module.css` | Styles the theme button. |

### Pages: `src/features`

| File | Role |
| --- | --- |
| `home/HomePage.jsx` | Introduces the app, displays the About and feature sections, and ends with expandable FAQs from `data/faqs.js`. Links to Dashboard and other features. |
| `home/HomePage.module.css` | Styles the Home hero, cards, privacy note, and FAQ accordion for light/dark themes and phone/desktop layouts. |
| `dashboard/DashboardPage.jsx` | Shows today's real saved totals, suggested routine, quick links, browser-storage information, and the shared logo on the right at desktop widths. |
| `dashboard/DashboardPage.module.css` | Styles dashboard cards, columns, and decorative elements. |
| `exercises/ExerciseLibraryPage.jsx` | Shows exercises from data/exercises.js, with search, category, and Favorites only filters. Stars put favorites first. Each card has separate practice-link and favorite-button controls. |
| `exercises/ExerciseLibraryPage.module.css` | Styles library filters, exercise cards, favorite stars, selected filter states, and empty results. |
| `exercises/CommunicationPractice.jsx` | The untimed communication page. Keeps the selected activity in React state and passes it to the prompts, desktop/mobile guides, and purpose note. Does not start a timer or save sessions. |
| `exercises/CommunicationPractice.module.css` | Styles the untimed page, back/guide controls, and activity card using shared styles. |
| `exercises/CommunicationActivityPicker.jsx` | Lists all eight choices and displays the selected description, situations, and example. Tells the parent page when the choice changes. |
| `exercises/CommunicationActivityPicker.module.css` | Styles the activity selector, prompt list, example message, and mobile spacing. |
| `exercises/GuidedPracticePage.jsx` | Finds the exercise from the URL. Opens CommunicationPractice for an untimed exercise before creating a countdown. Other exercises use the shared timer/reflection flow with their selected instructions and text. Connects the camera and reserves room for the compact timer on phones. Handles invalid IDs and leaving unsaved work. |
| `exercises/GuidedPracticePage.module.css` | Styles instructions and countdown; places camera/text beside controls on desktop and keeps active controls visible above phone navigation. |
| `exercises/TongueTwisterPicker.jsx` | Lets users choose either built-in tongue twister or their own text, with a plain-text preview and locked selection during practice. |
| `exercises/TongueTwisterPicker.module.css` | Styles the phrase picker, custom text field, and preview. |
| `exercises/ScrollingReading.jsx` | Selects one of four longer passages by title and word count, or custom text, and moves short word rows upward using the shared countdown's active time. Pausing stops movement. |
| `exercises/ScrollingReading.module.css` | Makes the text enter from the bottom, hides the scrollbar, and sizes the reader for phones. |
| `reading/ReadingPage.jsx` | Lets users choose a passage or paste text, adjust reading appearance, enter focus mode, use the stopwatch, and save through the shared reflection form. Preserves the custom draft. |
| `reading/ReadingPage.module.css` | Styles the reading view and fixed timer dock. The dock stays above mobile navigation and shifts with the sidebar width; measured spacing keeps the end of the page accessible. |
| `recordings/RecordingsPage.jsx` | Coordinates microphone recording, status, preview, naming, saving, and the list of saved recordings. Handles unsaved work and useful error messages. |
| `recordings/RecordingsPage.module.css` | Styles recording controls, preview, messages, and the recording list area. |
| `recordings/RecordingCard.jsx` | Shows one saved recording with date, duration, audio playback, rename, and confirmed deletion. |
| `recordings/RecordingCard.module.css` | Styles a saved recording card and its editing controls. |
| `progress/ProgressPage.jsx` | Shows totals, category time, ratings, daily details, and history. Applies history filters and handles confirmed session deletion. |
| `progress/ProgressPage.module.css` | Styles progress cards, filters, category bars, history, and the daily data table. |
| `progress/PracticeChart.jsx` | Turns seven days of calculated practice minutes into a Recharts bar chart. Receives data from `ProgressPage`; does not read the database itself. |

The `.gitkeep` files in `src/hooks` and `src/data` are empty placeholders left from the initial setup. They help Git keep otherwise empty folders and have no effect on the running app.

### Reusable React behavior: `src/hooks`

| File | Role |
| --- | --- |
| `useCameraMirror.js` | Connects camera state and controls to React. Closes the stream on pagehide and disposes it when the component unmounts. |
| `useAudioRecorder.js` | Connects the audio recorder helper to React state. Exposes record, stop, cancel, and discard controls, and stops/cancels on pagehide, and cleans up when the component leaves the screen. |
| `useFavoriteExercises.js` | Loads favorite exercise IDs, updates stars, saves changes, syncs changes from other tabs, and explains when favorites can only last for this visit. |
| `useCountdown.js` | Connects the countdown helper to the guided practice interface and refreshes the displayed time. |
| `usePracticeHistory.js` | Loads sessions and reflections for progress. Provides loading/error state and refreshes when practice changes or the window regains focus. |
| `useRecordings.js` | Loads saved recording metadata and provides refresh/loading/error state. |
| `useUnsavedChanges.js` | Warns with a browser confirmation before an internal link or Back/Forward discards unsaved work. Pauses practice or stops recording first; cancelled history moves return to the current entry. Reload/close warnings stay in each page. |
| `useStopwatch.js` | Connects the stopwatch helper to reading controls and refreshes its displayed time. |
| `useTheme.js` | Keeps the selected theme in React state and switches, applies, and saves it. |
| `useTodaySummary.js` | Loads today's saved practice totals for the dashboard. Refreshes after saves/deletions, on focus, and periodically for date changes. |

The timer hooks update the display regularly. The timer helpers calculate elapsed time from timestamps, rather than assuming every screen refresh happened on time.

### Logic and storage: `src/lib`

| File | Role |
| --- | --- |
| `letterPractice.js` | Normalizes letter choices, combines prepared local text, and loads/saves preferences. |
| `letterPractice.test.js` | Checks all letters/positions, multi-letter generation, invalid choices, and storage failures. |
| `cameraMirror.js` | Owns the live stream, requests front-camera video without audio, prevents duplicate requests, and stops late streams after closing. Provides useful support/permission errors. |
| `cameraMirror.test.js` | Checks explicit permission requests, camera constraints, duplicate prevention, errors, late responses, and track cleanup. |
| `audioRecorder.js` | Manages microphone permission, recording states, supported audio formats, audio chunks, elapsed time, and cleanup. Converts common browser errors into helpful messages. |
| `audioRecorder.test.js` | Checks recording lifecycle, permission errors, format selection, empty recordings, overlapping requests, and resource cleanup using controlled test objects. |
| `practiceDuration.js` | Converts the Minutes and Seconds fields to seconds and validates the one-second to one-hour range. Blank fields mean zero. |
| `practiceDuration.test.js` | Checks conversion, boundaries, blank fields, and invalid duration values. |
| `countdown.js` | Adds a planned duration and timer completion to the stopwatch logic. Tracks actual active time and supports finishing early. |
| `countdown.test.js` | Checks pause/resume, early completion, delayed updates, duration validation, and reset behavior. |
| `id.js` | Creates IDs for sessions and recordings. Uses native UUIDs where supported, with a fallback for HTTP mobile access. |
| `id.test.js` | Checks native and fallback IDs, their format, and uniqueness. |
| `favorites.js` | Loads, cleans, saves, and toggles a list of valid exercise IDs in localStorage. Ignores duplicates, removed exercises, and damaged preference data. |
| `favorites.test.js` | Checks persistence, invalid values, duplicate IDs, toggling without changing the original list, and storage errors. |
| `navigationGuard.js` | Starts one Back/Forward listener before React Router and sends events to the active unsaved page. This lets cancellation keep the existing page mounted. |
| `navigationGuard.test.js` | Checks one-time setup, page cleanup, guard replacement, and cancelling before router listeners run. |
| `db.js` | Opens the `speaksteady` IndexedDB database when needed, creates its stores, and manages the connection. |
| `seo.js` | Defines public titles, descriptions, canonical URLs, sharing metadata, structured data, and which pages can be indexed. Updates the browser head when navigating. |
| `seo.test.js` | Checks public/private route metadata, canonical URLs, sitemap route choices, and sharing information. |
| `progress.js` | Calculates totals, local-date daily data, category time, rating averages, and filtered history. Has no screen-rendering code. |
| `progress.test.js` | Checks zero days, categories, missing ratings, local dates, filtering, deletion recalculation, daylight-saving/year boundaries, and older saved communication sessions. |
| `readingScroll.js` | Converts active time and pixel speed to a scroll position. Splits text into rows of 3-5 words, except texts shorter than three words, without losing word order. |
| `readingScroll.test.js` | Checks movement with pause/resume/reset, end limits, invalid values, word grouping, and the four longer passages with 700-800 words each. |
| `recordings.js` | Reads, saves, renames, and deletes recording metadata and audio Blobs in IndexedDB. Does not change practice sessions. |
| `sessionCalculations.js` | Calculates active practice time and completed activity count for today's local date. |
| `sessionCalculations.test.js` | Checks today's totals, invalid durations, local midnight, and daylight-saving boundaries. |
| `sessions.js` | Saves sessions and reflections together, reads today's totals/history, and deletes sessions with their reflections. Announces changes so totals can refresh. |
| `stopwatch.js` | The active-time timer logic: start, pause, resume, finish, reset, and display formatting. Paused time is excluded. |
| `stopwatch.test.js` | Checks active intervals, paused time, repeated controls, finishing, reset, and formatting. |
| `theme.js` | Reads the saved theme or initial system preference, applies the theme to the document, and saves the selected preference. |

### Built-in content: `src/data`

| File | Role |
| --- | --- |
| `exercises.js` | Defines six category IDs and labels, seven exercises, their instructions/purposes, suggested durations for timed exercises, the untimed flag, and library filtering. |
| `exercises.test.js` | Checks exercise IDs, visible category labels, timed/untimed data, filtering, and complete mirror/communication choices. |
| `communicationActivities.js` | Holds all eight communication activities, each with a stable ID, title, description, purpose, four instructions, situation prompts, and an adaptable example. |
| `letterPractice.js` | Stores the prepared English paragraph sentences and tongue twisters for all 26 letters, at sentence beginnings or anywhere in sentences. Beginning mode supplies four short sentences per letter. |
| `faqs.js` | Stores the Home page's questions and answers about practice, privacy, media permissions, and feedback. |
| `tongueTwisters.js` | Stores the two built-in phrases and helpers for loading/saving a custom draft in localStorage. |
| `mirrorActivities.js` | Stores introduction/story choices, their instructions, descriptions, and purposes for the single Mirror speaking exercise. |
| `passages.js` | Contains the short, medium, and long passages for regular Reading Practice. |
| `scrollingPassages.js` | Contains four original 700-800 word passages for Scrolling reading, with titles and calculated word counts. |
| `routine.js` | Contains the dashboard's four suggested activities, durations, and destination links. These are suggestions, not saved sessions. |

### Shared styling and data descriptions

| File | Role |
| --- | --- |
| `src/styles/index.css` | Global light/dark color variables, base styling, focus outlines, standard form controls, and repeated patterns such as cards and buttons. |
| `src/types/index.js` | Uses JSDoc comments to describe exercise, session, reflection, and recording data shapes for developers/editors. It does not create data, validate saved values, or add TypeScript checking. |

## 5. How the files connect

### Starting the app

```text
index.html
  -> src/main.jsx
       -> styles/index.css       Shared appearance
       -> lib/theme.js           Initial theme
       -> app/App.jsx           BrowserRouter + Routes choose the current page
            -> AppShell          Shared frame
                 -> Outlet       Shows the selected page inside the frame
```

An arrow means that the earlier piece loads, uses, or passes information to the next piece. The page changes inside the same shared layout when users follow navigation links.

### Home, navigation, and footer

```text
App.jsx -> HomePage -> data/faqs.js -> expandable questions and answers
AppShell -> expanded sidebar OR compact icon rail -> route links
AppShell -> AppFooter -> developer and email links
```

Home comes before Dashboard in navigation. The sidebar toggle is inside the sidebar. Collapsing it leaves the icons visible; hovering or focusing an icon shows its label. Escape dismisses the label. The preference is kept after reload. Phones use bottom navigation instead of the desktop sidebar. Contact links live in the footer; there is no top-bar information button.

### Choosing and saving a timed exercise

```text
ExerciseLibraryPage -> data/exercises.js -> link to /practice/exercise-id
GuidedPracticePage -> useCountdown -> lib/countdown.js -> lib/stopwatch.js
Finished practice -> SessionReflectionForm -> lib/sessions.js -> lib/db.js
```

1. The library reads the built-in exercise list and displays matching cards.
2. Clicking a card opens its practice address. The practice page reads the ID from that address.
3. The page finds the matching exercise. Timed exercises show their instructions and countdown; an `untimed: true` exercise opens the separate CommunicationPractice page.
4. Countdown controls track active practice time. Pauses do not add practice time.
5. After completion, the shared reflection form receives the session details.
6. Saving writes the session and reflection in one database transaction. A transaction keeps the related changes together: both are saved, or neither is saved.
7. `sessions.js` sends a browser event named `practice-session-saved`. Despite its name, it is also sent after session deletion.
8. The dashboard and progress hooks listen for this event and reload their saved data.

### Untimed communication practice

```text
ExerciseLibraryPage -> exercises.js -> /practice/everyday-communication
GuidedPracticePage -> CommunicationPractice -> data/communicationActivities.js
Selected activity -> CommunicationActivityPicker + ExerciseGuide + InlineExerciseGuide + PracticePurpose
```

The selector sends the chosen activity ID to CommunicationPractice. That page looks up the matching activity and gives the same object to every guide and content component, so the instructions and purpose match the selected choice. Switching is always allowed. The page uses no countdown, duration inputs, start/pause/reset controls, or reflection-save form. It adds no time or completed sessions to the dashboard. Timed communication sessions saved before this change still appear in history and totals.

### Reading practice

```text
ReadingPage -> data/passages.js OR custom plain text
ReadingPage -> useStopwatch -> lib/stopwatch.js
Finished reading -> SessionReflectionForm -> lib/sessions.js -> IndexedDB
```

Reading shares the same reflection form and session storage as guided exercises. That is why saved reading time appears in dashboard and progress totals too. Reading sessions are grouped under the Reading aloud category.

The reading timer stays visible at the bottom while scrolling, including focus view. A ResizeObserver measures the timer panel so the page can reserve enough room for it.

The custom text draft is separately stored in localStorage. Keeping a draft is not the same as saving a completed practice session. Pasted text is displayed as text, so pasted HTML tags do not become page elements.

### Voice recordings

```text
RecordingsPage -> useAudioRecorder -> lib/audioRecorder.js -> microphone APIs
Stop -> preview Blob -> AudioPlayer
Save -> lib/recordings.js -> IndexedDB metadata + audio
Saved list -> useRecordings -> RecordingCard -> AudioPlayer
Rename/delete -> RecordingCard -> lib/recordings.js -> refresh list
```

The page starts microphone access only after Record is clicked. After Stop, users can preview the result before saving. The metadata and audio are stored separately but saved together.

An `AudioPlayer` can play a new Blob directly or load a saved Blob by its recording ID. Its temporary object URL is not permanent storage; the Blob in IndexedDB is the saved audio.

Recordings use separate database stores from practice sessions. Saving a standalone recording does not add practice minutes or completed sessions.

### Dashboard and progress

```text
DashboardPage -> useTodaySummary -> sessions.js -> sessionCalculations.js
ProgressPage -> usePracticeHistory -> sessions.js -> IndexedDB
ProgressPage -> progress.js -> totals, category time, daily data, history
ProgressPage -> PracticeChart -> Recharts
Delete -> sessions.js -> remove session + reflection -> refresh totals
```

Dashboard totals cover today. Progress totals cover all saved sessions, while its daily chart covers the last seven local-calendar days. Days without saved practice remain zero.

History filters change the displayed history only. They do not change the totals or chart above it. Optional missing ratings are skipped when calculating averages; they are not counted as zero. Ratings describe the user's own feelings, not an automatic speech assessment.

### Shared logo

```text
Logo.jsx + Logo.module.css -> AppShell, AppFooter, HomePage, DashboardPage
styles/index.css -> brand background and foreground colors -> Logo.module.css
public/favicon.svg -> matching browser tab icon
```

The shared SVG stays sharp at different sizes. It is decorative because nearby text or the home link already names the app. The favicon is a separate static file, so update its shape too when changing the logo. Optional images in artifacts are exports, not app code, and do not update automatically when the interface changes.

### Theme and styling

```text
main.jsx -> theme.js -> initial data-theme on the HTML element
ThemeToggle -> useTheme -> theme.js -> updated data-theme + localStorage
styles/index.css -> theme colors -> component .module.css files
```

The global stylesheet defines colors such as `--theme-canvas` and `--theme-accent` for light and dark mode. Component styles use those variables. Changing the theme therefore changes the colors throughout the app.

A CSS Module is imported by its component, for example:

```jsx
import styles from './PageHeading.module.css'

<h1 className={styles.title}>Your progress</h1>
```

Vite gives these local classes unique names so different components can use a name such as `title` without accidentally sharing its styles. Repeated styles live in `styles/index.css`; modules can reuse them with `composes`.

## 6. Where saved information lives

SmoothVocals keeps the original `speaksteady` database name and storage keys below for compatibility. Renaming the app does not erase existing saved sessions, audio, drafts, or preferences. The project folder is now named `smoothvocals`, as shown in the file tree.

`lib/db.js` creates these stores inside the `speaksteady` IndexedDB database. A store is like a labeled drawer for one kind of information.

| Store | Contents | How it connects |
| --- | --- | --- |
| `exercises` | Reserved store; current built-in exercises come from `data/exercises.js` instead. | The current exercise library does not need this store. |
| `sessions` | Completed guided exercise and reading session details, including active duration and timestamps. | A session has a unique `id`. |
| `reflections` | Optional notes and self-reported ratings. | `sessionId` identifies the session the reflection belongs to. |
| `recordings` | Recording name, date, duration, format, and size. | A recording has a unique `id`. |
| `audio` | The actual audio Blobs. | Uses the same recording ID as the matching metadata. |

Small preferences use localStorage instead:

| Key | Saved value |
| --- | --- |
| `smoothvocals-theme` | `light` or `dark`. |
| `smoothvocals-reading-draft` | Custom text for the separate Reading Practice page. |
| `smoothvocals-scrolling-draft` | Custom text for Scrolling reading. |
| `smoothvocals-tongue-twister-draft` | Custom tongue twister text. |
| `smoothvocals-letter-practice` | Self-selected letters and beginning/anywhere preference. |
| `smoothvocals-favorite-exercises` | A JSON list of favorite exercise IDs; no practice history or audio. |
| `smoothvocals-sidebar-open` | `true` for the full sidebar, `false` for the compact icon rail. |

Audio is never stored in localStorage. Data belongs to the current browser and site address; changing the browser, host, port, or HTTP/HTTPS protocol uses separate storage; clearing storage can remove it. There is no cloud backup.

## 7. Running the project and checks

Run commands from the project folder:

```sh
npm install
npm run dev
```

`npm install` installs the packages. `npm run dev` starts the local development server; open the address it prints.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the HTTP development server. Basic practice works on a phone over Wi-Fi; camera and microphone need HTTPS. |
| `npm run dev:https` | Starts Vite with `.certs/dev-key.pem` and `.certs/dev-cert.pem`. Requires creating certificates and trusting the issuing CA on the test phone first; see README. |
| `npm test` | Runs the `.test.js` files listed in `package.json`, using Node's test runner. |
| `npm run lint` | Checks source code with Oxlint. |
| `npm run build` | Creates production files in `dist`. |
| `npm run deploy:check` | Builds and validates the Cloudflare deployment without publishing. |
| `npm run deploy` | Builds and publishes static assets to Cloudflare after authentication. |
| `npm run preview` | Serves the production build locally so you can inspect it. Run build first. |

There is no type-check command because this is a JavaScript project. Automated logic tests do not replace checking the microphone, playback, keyboard navigation, and mobile appearance in real browsers.

## 8. Where to start when making a change

| What you want to change | Start here |
| --- | --- |
| Add or edit an exercise | `src/data/exercises.js`. |
| Change Home/About content | `src/features/home/HomePage.jsx`. |
| Change FAQs | `src/data/faqs.js`. |
| Change footer text or contacts | `src/components/layout/AppFooter.jsx` and its CSS module. |
| Change favorite behavior | `src/hooks/useFavoriteExercises.js` and `src/lib/favorites.js`; library controls are in `ExerciseLibraryPage.jsx`. |
| Change communication activities | `src/data/communicationActivities.js`; use `CommunicationPractice.jsx` and `CommunicationActivityPicker.jsx` for behavior or layout. |
| Change the app logo | `src/components/ui/Logo/Logo.jsx`, its CSS module, and `public/favicon.svg`. |
| Change tongue twister choices | `src/data/tongueTwisters.js`. |
| Change scrolling word rows or positions | `src/lib/readingScroll.js` and its tests; the reader UI lives in `features/exercises/ScrollingReading.jsx`. |
| Change built-in reading text | `src/data/passages.js` for regular reading; `src/data/scrollingPassages.js` for scrolling reading. |
| Change the suggested dashboard routine | `src/data/routine.js`. |
| Change navigation links | `src/components/layout/AppShell.jsx`. Add a matching route in `src/app/App.jsx` if needed. |
| Change colors for the whole app | `src/styles/index.css`. |
| Change one page's appearance | That page's `.module.css` file. |
| Change reflection fields | `src/components/ui/SessionReflectionForm/SessionReflectionForm.jsx`; update data descriptions or calculations if the saved shape changes. |
| Change progress calculations | `src/lib/progress.js` and its tests. |
| Change how practice is saved/deleted | `src/lib/sessions.js`. |
| Change recording storage | `src/lib/recordings.js`. |
| Change microphone handling | `src/lib/audioRecorder.js`, then its hook/page if controls change. |
| Change timer behavior | `src/lib/stopwatch.js` or `src/lib/countdown.js`, with their tests. |

A useful reading order is `index.html`, `main.jsx`, `App.jsx`, `AppShell.jsx`, and then one feature page. Follow its imports into hooks and helpers to see how that page works.

## 9. How SEO connects

SEO helps search engines and sharing services understand public pages. `lib/seo.js` is the shared source of descriptions, titles, the `https://smoothvocals.com` address, and indexing rules.

```text
src/lib/seo.js -> build/seoPlugin.js -> route HTML + robots.txt + sitemap.xml
src/lib/seo.js -> AppShell -> updated metadata during page navigation
src/lib/seo.js -> RouteErrorPage -> noindex after unexpected failures
public/og-image.png -> social sharing preview
public/favicon.svg -> browser tab icon
```

The build puts metadata directly in each route's HTML so a sharing service can read it without running React. Actual interactive content still needs JavaScript. Search engines are asked not to index personal Dashboard, Progress, Recordings, or error pages. The sitemap lists only public pages and built-in exercises. Saved personal information is never copied into SEO metadata.

If the public domain changes, update `SITE_URL` in `src/lib/seo.js`, the domain text in the sharing image, and documentation, then rebuild. Follow the README deployment instructions so hosting serves each route's generated HTML.

## 10. Optional camera mirror

- `lib/cameraMirror.js` requests video only on click, prevents duplicate requests, handles errors, and stops streams on close or after late permission responses.
- `lib/cameraMirror.test.js` checks camera constraints, errors, and cleanup without physical hardware.
- `hooks/useCameraMirror.js` connects the helper to React and cleans up on page exit.
- `components/ui/CameraMirror/CameraMirror.jsx` shows the mirrored live video, controls, status, and privacy text.
- `components/ui/CameraMirror/CameraMirror.module.css` styles the camera card and flipped preview.
- `features/exercises/GuidedPracticePage.jsx` includes the camera only for mirror-speaking exercises. Its CSS module places all practice information on the left and a sticky camera on the right on desktop. On phones the camera appears before instructions, and active timer controls sit above bottom navigation.

Connection: GuidedPracticePage -> CameraMirror -> useCameraMirror -> cameraMirror -> browser camera permission. Camera viewing is independent of practice timing and saving. No images or video are saved. Previously saved sessions remain in IndexedDB even when an activity is removed from the library.

## 11. Tongue twister choices

`data/tongueTwisters.js` holds the built-in phrases and saves the custom text draft locally. `features/exercises/TongueTwisterPicker.jsx` and its CSS module show the phrase selector, custom text box, and plain-text preview. `GuidedPracticePage` locks choices during practice and saves the selected text with the existing session workflow. The library has one tongue twister exercise; old saved sessions remain in their original category.

## 12. Scrolling reading exercise

`features/exercises/ScrollingReading.jsx` and its CSS module show passage selection and an upward scrolling text panel. It uses four longer passages from `data/scrollingPassages.js`, each with 700-800 words. The selector shows titles and word counts instead of short/medium/long labels. Users can also paste their own text. Regular Reading Practice keeps its separate collection in `data/passages.js`. `GuidedPracticePage` supplies the shared countdown, speed, draft, and session-saving flow. `lib/readingScroll.js` converts active time to a scroll position and stops at the end; its test checks pause, resume, completion, and reset. The old reading exercise links redirect to this exercise, and old sessions keep their category and title. Text starts at the bottom in short rows, usually 3-5 words per row, with no visible scrollbar. Long words may wrap on narrow screens. Speed is set in pixels per second, not measured words per minute. Text and speed are locked once practice starts; reset to change them. Pauses stop movement and do not count toward saved time.

## 13. Home and Dashboard

`features/home/HomePage.jsx` introduces the app, explains its tools and local privacy, and links to the main features. `HomePage.module.css` handles its responsive styling. The router opens Home at `/` and keeps daily practice totals at `/dashboard`. AppShell lists Home above Dashboard; saved-session buttons lead directly to Dashboard. FAQs are the final Home section, above the shared footer. They use native details/summary elements so they work with keyboard and touch.

## 14. Current exercise choices and older saved data

The library currently has seven exercises: two breathing activities, one mirror-speaking exercise with introduction/story choices, one tongue twister exercise with phrase choices, one Scrolling reading exercise, one standalone letter practice exercise, and one Everyday communication exercise with eight choices. Mouth & Jaw activities and their SVG guides were removed. The separate Reading Practice page still exists.

Old links for reading-aloud and reading-conversation redirect to Scrolling reading. The old little-lambs link redirects to Tongue twisters. The progress helper keeps those older sessions in their matching categories. Other removed activities can appear as Other practice. Existing sessions and recordings are not erased when the catalog changes.

## 15. Testing camera and microphone on a phone

A phone opening an HTTP Wi-Fi address such as http://192.168.29.58:5173 can use the practice pages but cannot access its camera or microphone. Permission settings cannot remove that HTTPS requirement.

Follow the README section **Phone camera and microphone testing** to install mkcert, create the local certificates, trust the CA certificate on the phone, and run npm run dev:https. Open the HTTPS address after setup. The optional .certs folder is private and ignored by Git; it is not a frontend asset folder. Never share private certificate keys. No certificate or trust-store changes happen merely by starting the app.

Moving from HTTP to HTTPS creates a different browser storage origin. Data saved at the HTTP address stays there and is not automatically moved to HTTPS. Automated tests use controlled media objects; final camera, recording, playback, and permissions still need checks on physical Android/iOS devices.

## 16. Letter-focused practice

ExerciseLibraryPage -> /practice/letter-practice -> GuidedPracticePage -> LetterPracticeBuilder -> lib/letterPractice.js -> data/letterPractice.js -> plain text preview -> shared countdown and SessionReflectionForm. The builder is only shown in its own exercise, not ReadingPage, ScrollingReading, or TongueTwisterPicker. It does not listen to speech or automatically identify difficult letters. Preferences persist locally and generation works without a backend. All selected letters contribute practice text, and letter, position, and format choices are locked during practice.

## 17. Countdown duration

GuidedPracticePage -> practiceDuration.js -> useCountdown -> countdown.js. Users enter Minutes and Seconds separately, with a total from 1 second to 60 minutes. Suggested durations start in those fields, and fields lock during practice.

Mirror speaking now has an activity selector inside one practice screen. GuidedPracticePage -> data/mirrorActivities.js -> selected guide and purpose -> shared camera/countdown/reflection flow. Saved sessions include mirrorActivity and the selected activity title. The old mirror-story route opens the story option and old saved sessions retain their category.

## 18. Everyday communication

`src/data/communicationActivities.js` holds eight optional activities. Each has a title, description, purpose, four instructions, example situations, and a sample message users can change. There are no scores, eye-contact requirements, or treatment claims.

`features/exercises/CommunicationActivityPicker.jsx` shows the activity selector and prompts. Its CSS module controls spacing and uses the existing theme colors. `GuidedPracticePage.jsx` opens `CommunicationPractice.jsx` for this untimed exercise. That page supplies the selected guide and purpose, allows free switching, and uses no timer or session-save workflow. `CommunicationPractice.module.css` keeps the layout consistent with the other pages. No database upgrade is needed; earlier saved communication sessions remain available.

Connection: Exercise Library -> Everyday communication -> CommunicationPractice -> choose an activity -> prompts, guide, and purpose. This untimed page does not add to practice totals. Mobile users open the selected instructions through the existing A gentle guide button.

## 19. Simple comments in the code

Comments explain why a step exists, especially where it would be easy to change behavior accidentally. They do not repeat every line of JSX.

- In `GuidedPracticePage.jsx`, the untimed branch appears before the component that creates the countdown. This keeps Everyday communication free of timer setup.
- In `CommunicationPractice.jsx`, one selected activity supplies the prompts, guide, and purpose. The choice is only page state; it is not saved as a new timed session.
- In `communicationActivities.js`, prompts and examples are content users can change, not required answers or speech scores.
- In `exercises.js`, category IDs connect exercises to filters and totals; labels are the names people see. Mirror speaking has the same ID/label structure as the other categories.
- In `scrollingPassages.js`, word counts are calculated from the actual text. Longer scrolling passages are separate from the regular reading collection.
- Timer, media, storage, and progress helpers also explain paused-time calculations, delayed permission responses, cleanup, duplicate-save protection, and local dates.

When adding logic, use a short comment to explain the reason for a guard or cleanup step. Update the file tree, role table, and connection notes when adding or changing files.

## 20. Favorite exercises

```text
ExerciseLibraryPage -> useFavoriteExercises -> lib/favorites.js -> localStorage
Star click -> toggle ID -> save preference -> favorites move to the top
Favorites only + title search + category -> matching favorite cards
Another browser tab changes localStorage -> storage event -> refresh favorites
```

Each card has a star button with an accessible name and pressed state. It is a sibling of the exercise link, so choosing a favorite does not open the exercise. The filter shows the number of saved favorites. Search and category filters still work together in Favorites only view. Removing the last visible favorite shows a helpful empty state, and keyboard focus returns to the Favorites only button when a removed card disappears.

Only current exercise IDs are saved under `smoothvocals-favorite-exercises`. Favorites are separate from sessions and recordings; starring an exercise adds no practice minutes or completed sessions. If storage is blocked or full, the interface explains that changes work only for the current visit. Clearing browser storage also clears favorites. Simple comments in the helper, hook, and page explain these choices.

## 21. Routing with JSX

`App.jsx` uses `<BrowserRouter><RouteErrorBoundary><Routes>...</Routes></RouteErrorBoundary></BrowserRouter>`. Each `<Route>` maps an address to a page. The parent route renders `AppShell`; its `<Outlet>` displays the matching child. The index route is Home, `:exerciseId` is the chosen exercise ID, and `*` handles unknown addresses. There is no separate router file or RouterProvider.

The older data-router `useBlocker` hook is replaced with `useUnsavedChanges`, shared by exercises, reading, and recordings. It asks before in-app links or Back/Forward discard unsaved work. Cancel keeps the current page and its data; practice pauses or microphone recording stops before the question. These warnings use the browser's OK/Cancel dialog. The existing beforeunload listeners still cover reload, tab close, and leaving the site; browsers control whether those warnings appear and what they say. Future programmatic navigation from an unsaved page should use the same confirmation first; the shared guard currently covers the app's link navigation and browser history.

`RouteErrorBoundary.jsx` preserves the recovery page when rendering throws an error. It wraps the route tree, while unknown addresses still use the normal Page not found screen. Existing IndexedDB data and all route addresses are unchanged.

History protection starts in `main.jsx` before React renders BrowserRouter: `initializeHistoryGuard -> BrowserRouter -> useUnsavedChanges -> registerHistoryGuard`. The early listener matters because cancelling Back/Forward must happen before the router can replace the current page. Each practice page supplies its own pause/stop action and warning message. The hook removes its link listener and unregisters itself on cleanup. The history listener remains available for the app's lifetime and does nothing when no unsaved page is active.
