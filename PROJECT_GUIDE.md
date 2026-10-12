# SmoothVocals: a simple project guide

This guide explains what the project does, why its packages are needed, where files live, and how those files work together. You can read it without knowing every React term.

## 1. Basic information

SmoothVocals is a speech practice companion that runs in a web browser. Users can choose an exercise, read a passage, record their voice, save a reflection, and review their practice history.

The main pages are:

| Address | What the user sees |
| --- | --- |
| `/` | Dashboard: today's saved practice and suggested activities. |
| `/exercises` | Exercise library: search and filter the available exercises. |
| `/practice/:exerciseId` | Guided practice for one exercise. For example, `/practice/breathing`. |
| `/reading` | Reading practice with built-in passages or the user's own text. |
| `/recordings` | Record, listen to, rename, and delete voice recordings. |
| `/progress` | Practice totals, charts, ratings, and session history. |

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
| `react-router-dom` | Connects addresses to pages and provides links between them. It also helps warn before leaving unsaved work. | `app/router.jsx`, `app/App.jsx`, `AppShell.jsx`, links, and practice pages. |
| `lucide-react` | Supplies icons, such as the microphone, play button, and navigation icons. | Layout, pages, and shared interface components. |
| `recharts` | Draws the daily practice bar chart. | `features/progress/PracticeChart.jsx`. This chart is loaded when needed. |
| `idb` | Makes the browser's IndexedDB database easier to use from JavaScript. | `lib/db.js`; other storage helpers use that connection. |

### Packages used while developing

| Package | Why it is here |
| --- | --- |
| `vite` | Starts the development server and creates the production build. |
| `@vitejs/plugin-react` | Adds React support to Vite, including refreshing components while editing. |
| `oxlint` | Checks JavaScript and React code for likely mistakes and rule violations. |

CSS Modules are supported by Vite; they do not need another package here. Tests use Node.js's built-in test runner, so there is no separate Jest or Vitest dependency.

### Browser features that are not installed packages

- **IndexedDB** stores practice sessions, reflections, and audio in the browser.
- **localStorage** stores small text settings: the theme preference and custom reading draft.
- **getUserMedia** asks for permission to use the microphone.
- **MediaRecorder** turns microphone input into recorded audio.
- **Object URLs** give an audio Blob a temporary address so an audio player can play it. The app releases these addresses when finished.

Microphone recording needs localhost or HTTPS, a supported browser, and permission. No package uploads recordings.

## 3. File structure

```text
smoothvocals/
|-- .gitignore
|-- .oxlintrc.json
|-- index.html
|-- package.json
|-- package-lock.json
|-- vite.config.js
|-- README.md
|-- PROJECT_GUIDE.md
|-- build/
|   `-- seoPlugin.js                Generates route metadata and indexing files
|-- public/
|   |-- favicon.svg
|   |-- og-image.png
|   `-- illustrations/             Nine local SVG mouth/jaw position drawings
|-- src/
|   |-- main.jsx
|   |-- app/
|   |   |-- App.jsx
|   |   `-- router.jsx
|   |-- components/
|   |   |-- layout/
|   |   |   |-- DevelopmentNotice.jsx
|   |   |   |-- DevelopmentNotice.module.css
|   |   |   |-- AppShell.jsx
|   |   |   `-- AppShell.module.css
|   |   `-- ui/
|   |       |-- CameraMirror.jsx
|   |       |-- CameraMirror.module.css
|   |       |-- ExerciseVisuals.jsx
|   |       |-- ExerciseVisuals.module.css
|   |       |-- ActivityList.jsx
|   |       |-- ActivityList.module.css
|   |       |-- AudioPlayer.jsx
|   |       |-- AudioPlayer.module.css
|   |       |-- Button.jsx
|   |       |-- ButtonLink.jsx
|   |       |-- ButtonLink.module.css
|   |       |-- RouteErrorPage.jsx
|   |       |-- RouteErrorPage.module.css
|   |       |-- PageHeading.jsx
|   |       |-- PageHeading.module.css
|   |       |-- PlaceholderPage.jsx
|   |       |-- PlaceholderPage.module.css
|   |       |-- SessionReflectionForm.jsx
|   |       |-- SessionReflectionForm.module.css
|   |       |-- ThemeToggle.jsx
|   |       `-- ThemeToggle.module.css
|   |-- features/
|   |   |-- dashboard/
|   |   |   |-- DashboardPage.jsx
|   |   |   `-- DashboardPage.module.css
|   |   |-- exercises/
|   |   |   |-- ExerciseLibraryPage.jsx
|   |   |   |-- ExerciseLibraryPage.module.css
|   |   |   |-- GuidedPracticePage.jsx
|   |   |   `-- GuidedPracticePage.module.css
|   |   |-- reading/
|   |   |   |-- ReadingPage.jsx
|   |   |   `-- ReadingPage.module.css
|   |   |-- recordings/
|   |   |   |-- RecordingsPage.jsx
|   |   |   |-- RecordingsPage.module.css
|   |   |   |-- RecordingCard.jsx
|   |   |   `-- RecordingCard.module.css
|   |   `-- progress/
|   |       |-- ProgressPage.jsx
|   |       |-- ProgressPage.module.css
|   |       `-- PracticeChart.jsx
|   |-- hooks/
|   |   |-- .gitkeep
|   |   |-- useCameraMirror.js
|   |   |-- useAudioRecorder.js
|   |   |-- useCountdown.js
|   |   |-- usePracticeHistory.js
|   |   |-- useRecordings.js
|   |   |-- useStopwatch.js
|   |   |-- useTheme.js
|   |   `-- useTodaySummary.js
|   |-- lib/
|   |   |-- cameraMirror.js
|   |   |-- cameraMirror.test.js
|   |   |-- audioRecorder.js
|   |   |-- audioRecorder.test.js
|   |   |-- countdown.js
|   |   |-- countdown.test.js
|   |   |-- id.js
|   |   |-- id.test.js
|   |   |-- db.js
|   |   |-- seo.js
|   |   |-- seo.test.js
|   |   |-- progress.js
|   |   |-- progress.test.js
|   |   |-- recordings.js
|   |   |-- sessionCalculations.js
|   |   |-- sessionCalculations.test.js
|   |   |-- sessions.js
|   |   |-- stopwatch.js
|   |   |-- stopwatch.test.js
|   |   `-- theme.js
|   |-- data/
|   |   |-- .gitkeep
|   |   |-- exercises.js
|   |   |-- exercises.test.js
|   |   |-- passages.js
|   |   `-- routine.js
|   |-- styles/
|   |   `-- index.css
|   `-- types/
|       `-- index.js
|-- node_modules/                   Downloaded packages; generated by npm
|-- dist/                           Production output; generated by Vite
`-- .git/                           Git's version history and internal files
```

## 4. Role of each file

Paths in the tables below are relative to the folder shown in each heading.

### Files in the project root

| File | Role |
| --- | --- |
| `index.html` | The starting HTML page. Contains the `root` element where React places the app and loads `src/main.jsx`. |
| `package.json` | Lists direct dependencies and commands such as `dev`, `build`, `lint`, and `test`. |
| `package-lock.json` | Records exact installed package versions, including packages needed by other packages. npm maintains it. |
| `vite.config.js` | Configures Vite, React support, and the SEO build plugin. |
| `build/seoPlugin.js` | Gives each built route its own HTML metadata and generates robots.txt and sitemap.xml in dist. |
| `public/favicon.svg` | The small SmoothVocals icon shown in browser tabs. |
| `public/og-image.png` | The image used when a public page is shared on social platforms. |
| `.oxlintrc.json` | Configures the linter, including React hook rules. |
| `.gitignore` | Tells Git to ignore generated files, dependencies, logs, and certain editor files. |
| `README.md` | Quick introduction, setup commands, features, and browser/storage limitations. |
| `PROJECT_GUIDE.md` | This longer explanation of the code and how to navigate it. |

`node_modules`, `dist`, and `.git` contain tool-managed files. You normally edit `src` and configuration files rather than changing those generated/internal files by hand. `public` holds static assets such as the favicon and sharing image. Vite copies them into the production build.

### Startup: `src` and `src/app`

| File | Role |
| --- | --- |
| `src/main.jsx` | Imports global CSS, applies the initial theme, and starts React inside `root`. Uses React StrictMode to help catch development problems. |
| `src/app/App.jsx` | Gives the router to React using `RouterProvider`. |
| `src/app/router.jsx` | Defines every page address and a fallback page for unknown addresses. Places pages inside `AppShell`. |

### Layout: `src/components/layout`

| File | Role |
| --- | --- |
| `DevelopmentNotice.jsx` | Shows an information icon to the right of the theme button. Clicking it opens the development message and developer contact links in a modal. The modal stays closed on load/reload, closes with Escape or a button, and returns focus to the information icon. |
| `DevelopmentNotice.module.css` | Styles the welcome modal and its backdrop for mobile and desktop using theme colors. |
| `AppShell.jsx` | The frame around pages: brand, desktop sidebar, header, theme button, mobile navigation, and footer. Its `Outlet` is where the current page appears. Also updates the document title and moves focus when the route changes. |
| `AppShell.module.css` | Styles that frame, switches between desktop and mobile navigation, and hides the frame during focused reading. |

### Reusable interface pieces: `src/components/ui`

| File | Role |
| --- | --- |
| `ActivityList.jsx` | Shows the suggested daily routine from `data/routine.js` with links and icons. |
| `ActivityList.module.css` | Styles the suggested activity list. |
| `AudioPlayer.jsx` | Plays either a new recording Blob or saved audio loaded by recording ID. Handles temporary audio URLs and playback errors. |
| `AudioPlayer.module.css` | Styles the audio player and its messages. |
| `Button.jsx` | A shared button for actions such as saving, pausing, or deleting. Uses `ButtonLink.module.css`. |
| `ButtonLink.jsx` | A navigation link that looks like a button. Uses React Router's `Link`. |
| `ButtonLink.module.css` | Shared primary and secondary button styles used by both button components. |
| `RouteErrorPage.jsx` | Shows a friendly recovery screen if a route crashes, with reload and dashboard actions. Connected through `router.jsx`. |
| `RouteErrorPage.module.css` | Styles the recovery page for small and large screens. |
| `PageHeading.jsx` | A consistent page title, short description, optional small heading, and optional action area. |
| `PageHeading.module.css` | Styles page headings and their actions. |
| `PlaceholderPage.jsx` | A reusable explanatory page with an icon and an action link. Used for unknown routes and invalid exercise IDs. |
| `PlaceholderPage.module.css` | Styles the explanatory/empty page. |
| `SessionReflectionForm.jsx` | Optional confidence, comfort, and reflection fields. Saves a session and its reflection through `lib/sessions.js`. Shows saving/errors and prevents overlapping submissions. |
| `SessionReflectionForm.module.css` | Styles reflection fields, ratings, and messages. |
| `ThemeToggle.jsx` | The light/dark theme button. Uses `useTheme`. |
| `ThemeToggle.module.css` | Styles the theme button. |

### Pages: `src/features`

| File | Role |
| --- | --- |
| `dashboard/DashboardPage.jsx` | Shows today's real saved totals, suggested routine, quick links, and browser-storage information. |
| `dashboard/DashboardPage.module.css` | Styles dashboard cards, columns, and decorative elements. |
| `exercises/ExerciseLibraryPage.jsx` | Shows exercises from `data/exercises.js`, applies search/category filters, and links each exercise to guided practice. |
| `exercises/ExerciseLibraryPage.module.css` | Styles library filters, exercise cards, and empty results. |
| `exercises/GuidedPracticePage.jsx` | Finds the exercise from the URL, displays instructions, manages countdown controls, and shows the shared reflection form after practice. Handles invalid IDs and leaving unsaved work. |
| `exercises/GuidedPracticePage.module.css` | Styles instructions, countdown, controls, and navigation warnings. |
| `reading/ReadingPage.jsx` | Lets users choose a passage or paste text, adjust reading appearance, enter focus mode, use the stopwatch, and save through the shared reflection form. Preserves the custom draft. |
| `reading/ReadingPage.module.css` | Styles passage selection, reading text, appearance controls, stopwatch, and focus mode. |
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
| `useAudioRecorder.js` | Connects the audio recorder helper to React state. Exposes record, stop, cancel, and discard controls, and cleans up when the component leaves the screen. |
| `useCountdown.js` | Connects the countdown helper to the guided practice interface and refreshes the displayed time. |
| `usePracticeHistory.js` | Loads sessions and reflections for progress. Provides loading/error state and refreshes when practice changes or the window regains focus. |
| `useRecordings.js` | Loads saved recording metadata and provides refresh/loading/error state. |
| `useStopwatch.js` | Connects the stopwatch helper to reading controls and refreshes its displayed time. |
| `useTheme.js` | Keeps the selected theme in React state and switches, applies, and saves it. |
| `useTodaySummary.js` | Loads today's saved practice totals for the dashboard. Refreshes after saves/deletions, on focus, and periodically for date changes. |

The timer hooks update the display regularly. The timer helpers calculate elapsed time from timestamps, rather than assuming every screen refresh happened on time.

### Logic and storage: `src/lib`

| File | Role |
| --- | --- |
| `audioRecorder.js` | Manages microphone permission, recording states, supported audio formats, audio chunks, elapsed time, and cleanup. Converts common browser errors into helpful messages. |
| `audioRecorder.test.js` | Checks recording lifecycle, permission errors, format selection, empty recordings, overlapping requests, and resource cleanup using controlled test objects. |
| `countdown.js` | Adds a planned duration and timer completion to the stopwatch logic. Tracks actual active time and supports finishing early. |
| `countdown.test.js` | Checks pause/resume, early completion, delayed updates, duration validation, and reset behavior. |
| `id.js` | Creates IDs for sessions and recordings. Uses native UUIDs where supported, with a fallback for HTTP mobile access. |
| `id.test.js` | Checks native and fallback IDs, their format, and uniqueness. |
| `db.js` | Opens the `speaksteady` IndexedDB database when needed, creates its stores, and manages the connection. |
| `seo.js` | Defines public titles, descriptions, canonical URLs, sharing metadata, structured data, and which pages can be indexed. Updates the browser head when navigating. |
| `seo.test.js` | Checks public/private route metadata, canonical URLs, sitemap route choices, and sharing information. |
| `progress.js` | Calculates totals, local-date daily data, category time, rating averages, and filtered history. Has no screen-rendering code. |
| `progress.test.js` | Checks zero days, categories, missing ratings, local dates, filtering, deletion recalculation, and daylight-saving/year boundaries. |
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
| `exercises.js` | Defines exercise categories, titles, instructions, descriptions, suggested durations, and the library's filtering helper. |
| `exercises.test.js` | Checks exercise IDs, required information, category coverage, and filtering. |
| `passages.js` | Contains the built-in short, medium, and long reading passages. |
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
       -> app/App.jsx
            -> app/router.jsx    Chooses the page for the current address
                 -> AppShell     Shared frame
                      -> Outlet  Shows the selected page inside the frame
```

An arrow means that the earlier piece loads, uses, or passes information to the next piece. The page changes inside the same shared layout when users follow navigation links.

### Choosing and saving an exercise

```text
ExerciseLibraryPage -> data/exercises.js -> link to /practice/exercise-id
GuidedPracticePage -> useCountdown -> lib/countdown.js -> lib/stopwatch.js
Finished practice -> SessionReflectionForm -> lib/sessions.js -> lib/db.js
```

1. The library reads the built-in exercise list and displays matching cards.
2. Clicking a card opens its practice address. The practice page reads the ID from that address.
3. The page finds the matching exercise and shows its instructions.
4. Countdown controls track active practice time. Pauses do not add practice time.
5. After completion, the shared reflection form receives the session details.
6. Saving writes the session and reflection in one database transaction. A transaction keeps the related changes together: both are saved, or neither is saved.
7. `sessions.js` sends a browser event named `practice-session-saved`. Despite its name, it is also sent after session deletion.
8. The dashboard and progress hooks listen for this event and reload their saved data.

### Reading practice

```text
ReadingPage -> data/passages.js OR custom plain text
ReadingPage -> useStopwatch -> lib/stopwatch.js
Finished reading -> SessionReflectionForm -> lib/sessions.js -> IndexedDB
```

Reading shares the same reflection form and session storage as guided exercises. That is why saved reading time appears in dashboard and progress totals too. Reading sessions are grouped under the Reading aloud category.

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
| `speaksteady-theme` | `light` or `dark`. |
| `speaksteady-reading-draft` | The user's custom reading text draft. |

Audio is never stored in localStorage. Data belongs to the current browser and site address; changing the port or clearing browser storage can separate or remove it. There is no cloud backup.

## 7. Running the project and checks

Run commands from the project folder:

```sh
npm install
npm run dev
```

`npm install` installs the packages. `npm run dev` starts the local development server; open the address it prints.

| Command | What it does |
| --- | --- |
| `npm test` | Runs the `.test.js` files listed in `package.json`, using Node's test runner. |
| `npm run lint` | Checks source code with Oxlint. |
| `npm run build` | Creates production files in `dist`. |
| `npm run preview` | Serves the production build locally so you can inspect it. Run build first. |

There is no type-check command because this is a JavaScript project. Automated logic tests do not replace checking the microphone, playback, keyboard navigation, and mobile appearance in real browsers.

## 8. Where to start when making a change

| What you want to change | Start here |
| --- | --- |
| Add or edit an exercise | `src/data/exercises.js`. |
| Change built-in reading text | `src/data/passages.js`. |
| Change the suggested dashboard routine | `src/data/routine.js`. |
| Change navigation links | `src/components/layout/AppShell.jsx`. Add a matching route in `src/app/router.jsx` if needed. |
| Change colors for the whole app | `src/styles/index.css`. |
| Change one page's appearance | That page's `.module.css` file. |
| Change reflection fields | `src/components/ui/SessionReflectionForm.jsx`; update data descriptions or calculations if the saved shape changes. |
| Change progress calculations | `src/lib/progress.js` and its tests. |
| Change how practice is saved/deleted | `src/lib/sessions.js`. |
| Change recording storage | `src/lib/recordings.js`. |
| Change microphone handling | `src/lib/audioRecorder.js`, then its hook/page if controls change. |
| Change timer behavior | `src/lib/stopwatch.js` or `src/lib/countdown.js`, with their tests. |

A useful reading order is `index.html`, `main.jsx`, `App.jsx`, `router.jsx`, `AppShell.jsx`, and then one feature page. Follow its imports into hooks and helpers to see how that page works.

## 9. How SEO connects

SEO helps search engines and sharing services understand public pages. `lib/seo.js` is the shared source of descriptions, titles, the `https://smoothvocals.com` address, and indexing rules.

```text
src/lib/seo.js -> build/seoPlugin.js -> route HTML + robots.txt + sitemap.xml
src/lib/seo.js -> AppShell -> updated metadata during page navigation
src/lib/seo.js -> RouteErrorPage -> noindex after unexpected failures
public/og-image.png -> social sharing preview
public/favicon.svg -> browser tab icon
```

The build puts metadata directly in each route's HTML so a sharing service can read it without running React. Actual interactive content still needs JavaScript. Search engines are asked not to index personal progress, recordings, or error pages. The sitemap lists only public pages and built-in exercises. Saved personal information is never copied into SEO metadata.

If the public domain changes, update `SITE_URL` in `src/lib/seo.js`, the domain text in the sharing image, and documentation, then rebuild. Follow the README deployment instructions so hosting serves each route's generated HTML.

## 10. Camera mirror and movement guides

| File | Role |
| --- | --- |
| `src/lib/cameraMirror.js` | Owns the live camera stream. Requests only video on an explicit open action, prevents overlapping requests, stops tracks, and rejects late permission results after close/unmount. Includes support/error messages. |
| `src/lib/cameraMirror.test.js` | Tests camera constraints, duplicate prevention, errors, retries, late responses, disconnection, and cleanup without physical hardware. |
| `src/hooks/useCameraMirror.js` | Connects the camera helper to React and disposes it when leaving the screen. Also closes it on pagehide. |
| `src/components/ui/CameraMirror.jsx` | Shows open/close buttons, status, live mirrored video, privacy information, and errors. Attaches and clears the video's stream. It does not record or save media. |
| `src/components/ui/CameraMirror.module.css` | Styles the camera card, controls, placeholder, and horizontally flipped video. |
| `src/components/ui/ExerciseVisuals.jsx` | Displays the exercise's local illustrations, alternative text, labels, and explanations. |
| `src/components/ui/ExerciseVisuals.module.css` | Styles the movement guide's responsive figure cards. |
| `public/illustrations/jaw-rest.svg` | A natural resting mouth/jaw position. |
| `public/illustrations/jaw-release.svg` | A slightly parted mouth for gentle jaw softening. |
| `public/illustrations/mouth-open.svg` | A small comfortable mouth opening. |
| `public/illustrations/lips-rounded.svg` | A soft rounded lip position. |
| `public/illustrations/vowel-a.svg` | An example small ah shape. |
| `public/illustrations/vowel-e.svg` | An example eh shape. |
| `public/illustrations/vowel-i.svg` | An example ee shape. |
| `public/illustrations/vowel-o.svg` | An example oh shape. |
| `public/illustrations/vowel-u.svg` | An example oo shape. |

`data/exercises.js` defines four Mouth & Jaw activities, their optional safety note, and their `visuals` arrays. Each visual has a local `src`, accessible `alt`, a `label`, and a short `description`. Letter shapes are examples, not pronunciation targets.

`GuidedPracticePage` includes `CameraMirror` for mirror-speaking and mouth-jaw categories, and includes `ExerciseVisuals` when an exercise has illustrations. The camera is independent of the timer. The existing reflection form saves the completed session, now including optional `exerciseCategory` metadata. `progress.js` recognizes the new category and can use that metadata if an exercise is no longer in the catalog; older sessions still work without the new field. No database migration is needed.

```text
GuidedPracticePage -> CameraMirror -> useCameraMirror -> cameraMirror.js -> live video only
GuidedPracticePage -> exercise.visuals -> ExerciseVisuals -> local SVG files
GuidedPracticePage -> existing timer/reflection -> sessions -> dashboard and progress
```
