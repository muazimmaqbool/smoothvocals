# SpeakSteady

A frontend-only speech practice companion built with React, Vite, and TypeScript. This foundation provides navigation and placeholder pages for future speech exercises, reading practice, recordings, and progress tracking.

## Setup

Use Node.js 22.12+ (or a supported newer version) and npm.

```sh
npm install
npm run dev
```

## Checks and production preview

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

The build checks TypeScript before producing `dist/`. Deploy this directory to static hosting with a fallback to `index.html` for React Router deep links.

## Stack and structure

- React, Vite, and strict TypeScript
- Tailwind CSS via its Vite plugin; global styles in `src/styles/`
- React Router in `src/app/router.tsx`; shell in `src/components/layout/`
- Lucide React icons; reusable components in `src/components/ui/`
- Feature placeholders in `src/features/{dashboard,exercises,reading,recordings,progress}/`
- Shared models in `src/types/`; reserved `src/hooks/` and `src/data/` directories
- Recharts installed for future progress charts
- `idb` connection helper in `src/lib/db.ts`

## Routes

| Path | Page |
| --- | --- |
| `/` | Dashboard |
| `/exercises` | Exercise Library |
| `/practice/:exerciseId` | Guided Practice |
| `/reading` | Reading Practice |
| `/recordings` | Recordings |
| `/progress` | Progress |

For example, `/practice/example` displays the guided practice placeholder and its exercise reference. Unknown addresses show a fallback page.

## Local storage foundation

`getDB()` lazily opens the versioned `speaksteady` IndexedDB database with typed stores for exercises, sessions, reflections, recording metadata, and audio Blobs. Audio is keyed by recording ID in the separate `audio` store, never stored in localStorage. No data is seeded or saved by the current UI. Future callers should catch database errors and provide user feedback. Browser storage is device/origin specific and can be cleared; it is not a backup.

Feature workflows, recording permissions, charts, and persistence UI are intentionally not implemented yet. There is no backend, login, AI integration, or external service. The app uses local system fonts and has no runtime service requests.
