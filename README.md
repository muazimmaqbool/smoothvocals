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

The dashboard and library share four suggested activities: breathing, mirror speaking, reading aloud, and tongue twisters. Suggested minutes never count as completed practice. Dashboard totals stay at zero until session tracking is implemented. `/practice/breathing` displays a guided practice preview; unknown exercise IDs and unknown addresses show helpful fallback states.

## Local storage foundation

`getDB()` lazily opens the versioned `speaksteady` IndexedDB database with stores for exercises, sessions, reflections, recording metadata, and audio Blobs. Audio is keyed by recording ID in the separate `audio` store, never stored in localStorage. No data is seeded or saved by the current UI. Future callers should catch database errors and provide user feedback. Browser storage is device/origin specific and can be cleared; it is not a backup.

Feature workflows, recording permissions, charts, and persistence UI are intentionally not implemented yet. There is no backend, login, AI integration, or external service. The app uses local system fonts and has no runtime service requests.

The header theme button switches between light and dark mode across all pages. It starts with your system preference until you choose a theme, then remembers your choice in localStorage. Only the theme preference uses localStorage; audio remains in IndexedDB.

The responsive shell uses a desktop sidebar and mobile bottom navigation. Shared page headings, activity lists, link buttons, empty states, input styles, and theme tokens keep pages consistent. Keyboard users have a skip link and visible focus indicators. No separate type-check command is configured because this project uses JavaScript; lint and the production build validate the current source.
