# SpeakSteady

A frontend-only speech practice companion built with React, Vite, and JavaScript. This foundation provides navigation and placeholder pages for future speech exercises, reading practice, recordings, and progress tracking.

## Setup

Use Node.js 22.12+ (or a supported newer version) and npm.

```sh
npm install
npm run dev
```

## Checks and production preview

```sh
npm test
npm run lint
npm run build
npm run preview
```

The build produces `dist/`. Deploy this directory to static hosting with a fallback to `index.html` for React Router deep links.

## Stack and structure

- React, Vite, and JavaScript
- Plain CSS Modules (`*.module.css`) beside their components; shared styles, resets, and light/dark theme variables in `src/styles/index.css`
- React Router in `src/app/router.jsx`; shell in `src/components/layout/`
- Lucide React icons; reusable components in `src/components/ui/`
- Feature placeholders in `src/features/{dashboard,exercises,reading,recordings,progress}/`
- Shared JSDoc model documentation in `src/types/index.js`; reserved `src/hooks/` and `src/data/` directories
- Recharts installed for future progress charts
- `idb` connection helper in `src/lib/db.js`

## Routes

| Path | Page |
| --- | --- |
| `/` | Dashboard |
| `/exercises` | Exercise Library |
| `/practice/:exerciseId` | Guided Practice |
| `/reading` | Reading Practice |
| `/recordings` | Recordings |
| `/progress` | Progress |

The dashboard and library share four suggested activities: breathing, mirror speaking, reading aloud, and tongue twisters. Suggested minutes never count as completed practice. Dashboard totals come from saved sessions completed today in the local time of this device. `/practice/breathing` opens guided countdown practice; unknown exercise IDs and unknown addresses show helpful fallback states.

## Local storage foundation

`getDB()` lazily opens the versioned `speaksteady` IndexedDB database with stores for exercises, sessions, reflections, recording metadata, and audio Blobs. Audio is keyed by recording ID in the separate `audio` store, never stored in localStorage. The reading workflow saves completed sessions and optional reflections atomically. No sample sessions are seeded. Future callers should catch database errors and provide user feedback. Browser storage is device/origin specific and can be cleared; it is not a backup.

Progress charts are not implemented yet. There is no backend, login, AI integration, or external service. The app uses local system fonts and has no runtime service requests.

The header theme button switches between light and dark mode across all pages. It starts with your system preference until you choose a theme, then remembers your choice in localStorage. The theme preference and custom reading draft use localStorage; session data and reflections use IndexedDB, and audio is reserved for IndexedDB.

The responsive shell uses a desktop sidebar and mobile bottom navigation. Shared page headings, activity lists, link buttons, empty states, input styles, and theme tokens keep pages consistent. Keyboard users have a skip link and visible focus indicators. No separate type-check command is configured because this project uses JavaScript; lint and the production build validate the current source.

## Reading practice

Choose an original short, medium, or long passage, or paste plain text. The custom draft is saved locally as you edit it and survives reloads and passage changes. Font size (16-36px) and line spacing are adjustable. Focus view hides the shell; exit with its button or Escape.

The stopwatch uses a monotonic clock to sum active intervals rather than counting timer ticks. Start, pause, resume, and finish track active reading time only. Passage selection and custom editing stay locked until the session is saved or reset. Reset discards unsaved time/reflections after confirmation; navigating away warns about an unsaved session and pauses it. Refreshing cannot restore an unfinished session.

Finish opens the shared `SessionReflectionForm`. Ratings and notes are optional and clearly self-reported. `savePracticeSession()` writes session metadata and reflection in one IndexedDB transaction with stable IDs, so retrying does not duplicate sessions. Storage errors leave the form available for retry. Custom passage contents remain in the draft and are not copied into session metadata.

The dashboard sums real saved reading and exercise sessions completed today using the device's local calendar date. Each saved session counts as one completed activity; suggested routine items are never treated as completed. Minutes display to one decimal place. The progress charts remain a placeholder.

`npm test` checks the stopwatch, countdown, catalog filters, and local-day session totals (including daylight-saving boundaries). No type-check script is configured for this JavaScript project. Browser verification covers built-in/custom text, safe text rendering, draft restoration, lock/reset, focus mode, pause/resume, atomic saves and retries, and dashboard totals.
## Exercise library and guided practice

The library contains eight gentle activities across breathing, mirror speaking, reading aloud, and tongue twisters. Filter by category and search by title; every card opens `/practice/:exerciseId`. Existing suggested routine URLs remain valid. Unknown IDs show a helpful fallback.

Guided practice displays instructions and allows a duration of 1-3600 whole seconds before starting. Start, pause, resume, reset, and finish early are available. A monotonic timestamp-based countdown derives active time independently of UI refresh intervals. A late browser callback caps active time at the chosen duration and records the timer's actual deadline as completion time, including pauses. Finishing early saves actual active time. No session is automatically saved when the timer ends.

Completed practice uses the shared reflection form and atomic IndexedDB save helper. Self-reported comfort/confidence ratings (1-5) and a reflection up to 1000 characters are optional. Stable session IDs and an in-flight submit guard prevent duplicate saves. Unsaved-session navigation and refresh guards help prevent accidental loss. Reset requires confirmation while there is unsaved practice.

Dashboard totals combine actual saved reading and exercise sessions using the completion date in the user's local timezone. Each saved session counts once. Suggested durations and self-reported ratings never add practice time. TypeScript remains removed; there is no separate type-check command.
## Voice recordings

Open Recordings and choose Record to request microphone access. Recording requires localhost or HTTPS and a browser with `getUserMedia` and `MediaRecorder`. The app checks supported audio MIME types and falls back to the browser default instead of assuming WebM. Permission denial, missing/busy microphones, unsupported browsers, empty recordings, and storage/playback failures have visible guidance.

Stop releases the microphone and prepares a preview. Save with a name of up to 120 characters; creation time is captured when recording starts. Saved recordings have native playback controls, duration, rename, and confirmed deletion. Audio Blobs and metadata are written/deleted together in IndexedDB transactions. Stable IDs and save guards protect against duplicate submissions; failed saves preserve the preview for retry.

Recordings never write practice sessions, so they do not double-count dashboard time. Audio is never uploaded, transcribed, or analyzed. Recordings stay in this browser and can be lost if its storage is cleared. Unsaved previews do not survive reloads. Microphone tracks, timers, listeners, and playback object URLs are cleaned up on stop, discard, deletion, or unmount as appropriate. Pending permission requests that resolve after leaving/cancelling immediately release their tracks.

Tests include MIME negotiation, recorder lifecycle, empty recordings, overlapping requests, cancelled/late permission requests, denied/missing microphones, and cleanup. Automated browser recording checks use Chrome's synthetic microphone; they do not verify a physical microphone, operating-system permission prompts, or real-world audio quality.