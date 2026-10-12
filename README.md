# SmoothVocals

A calm, frontend-only speech practice companion. Practice at your own pace with gentle exercises, reading, optional reflections, and private recordings. Exercises are practice activities, with no treatment or cure claims.

New to the code? Read the [simple project guide](PROJECT_GUIDE.md) for packages, file roles, and how the app works.

## Run locally

Requires a current Node.js release supported by Vite 8 (Node 20.19+ or 22.12+).

```sh
npm install
npm run dev
npm test
npm run lint
npm run build
npm run preview
```

Open the localhost URL printed by Vite. To test on a phone on the same network, run `npm run dev -- --host 0.0.0.0` and open the computer's LAN address and port. Exercise and reading sessions support HTTP LAN access; microphone recording still requires HTTPS on the phone. Record IDs use an HTTP-compatible fallback when `crypto.randomUUID` is unavailable. Production hosting must serve `index.html` for application routes such as `/progress` and `/practice/breathing`.

This project uses JavaScript and JSX, React, Vite, React Router, CSS Modules with shared global styles, Lucide icons, Recharts, and IndexedDB via `idb`. TypeScript was removed by request; there is no type-check script. Shared data shapes are documented with JSDoc in `src/types/index.js`.

## Features

- Responsive desktop sidebar and mobile bottom navigation, keyboard focus styles, and persistent light/dark themes.
- Dashboard with real local-day practice minutes and completed sessions. The suggested routine does not invent completed activity.
- Searchable exercise library with breathing, mirror speaking, reading aloud, tongue twisters, and Mouth & Jaw categories.
- Guided practice with adjustable countdown, start/pause/resume/reset, and early completion. Active time derives from timestamps; pauses are excluded and interval drift does not accumulate.
- Short, medium, and long reading passages, a locally preserved custom text draft, adjustable type and line spacing, distraction-free view, and active-time stopwatch. Pasted text is rendered as plain text.
- Optional confidence and comfort ratings (1–5, explicitly self-reported) and a short reflection. Saves are atomic and retries do not duplicate sessions.
- Microphone recording on explicit request, elapsed time, preview/playback, editable names, creation dates, and confirmed deletion. MIME types are detected at runtime. Microphone tracks and object URLs are cleaned up.
- Progress with all-time minutes and session counts, seven local-calendar days of practice (including zero days), time by category, and history filters by category and inclusive date range. Charts have textual summaries and a daily data table with self-reported rating averages. Missing ratings are excluded. Confirmed session deletion also removes its reflection and updates totals.

History filters affect history only. Reading sessions contribute to Reading aloud; standalone recordings never contribute to practice totals. Unsaved practice is not counted. Leaving active or unsaved work prompts for confirmation.

## Local data and limitations

Sessions, reflections, recording metadata, and audio Blobs are saved in IndexedDB in this browser and origin. Audio is never stored in localStorage. The custom reading draft and theme preference use localStorage. No data or audio is uploaded; there are no accounts, backend, cloud sync, AI, transcription, automatic speech evaluation, or video recording features.

The app retains its original `speaksteady` database name and `speaksteady-*` storage keys so data saved before the SmoothVocals rename stays accessible on the same browser and origin.

Browser storage is not a backup. Clearing site data, private browsing, storage eviction, changing devices, or changing the hostname/port can remove or separate your data. Storage denial and quota failures show errors and allow retry. There is no export or recovery feature. Calendar grouping uses the device's current local timezone and session completion date; changing timezone can move sessions between days. Sub-minute practice remains in totals even when rounded for display.

Microphone access requires **localhost or HTTPS**, browser support for `getUserMedia` and `MediaRecorder`, and permission. A missing device, denied access, or unsupported browser produces a useful message. Audio format and playback support vary by browser. Sleeping devices and closing a tab can interrupt recording or discard unsaved work; microphone tracks stop on stop or navigation.

## Verification

`npm test` runs Node's built-in test runner for stopwatch/countdown timing, local-day session totals, exercise filtering, recording lifecycle/error cleanup, and progress aggregation. Progress tests cover zero days, unrounded time totals, reading categories, missing ratings, inclusive filters, deletion recalculation, local midnight, daylight-saving changes, and year boundaries.

Headless Chromium checks exercise and reading save flows, reflections, dashboard/progress totals, history filtering and deletion, reload persistence, themes, and mobile/desktop layouts. Recording checks use Chromium's synthetic microphone to test preview/playback, IndexedDB Blob persistence, rename/delete, and resource cleanup. Physical microphone hardware, operating-system permission prompts, audio quality, and cross-browser codec compatibility require manual testing on target devices.

## SEO and deployment

The public site URL is `https://smoothvocals.com`, configured as `SITE_URL` in `src/lib/seo.js`. That file contains shared page titles, descriptions, indexing rules, canonical URLs, Open Graph/Twitter metadata, and WebSite/WebApplication structured data. It uses built-in exercise information only, never saved sessions, pasted text, ratings, or recordings.

`npm run build` generates an HTML entry for each known route with its own metadata already in the HTML response. This supports sharing previews that do not execute JavaScript. The app's interactive page content still renders in the browser; this is not full server rendering or a guarantee of search ranking. Route navigation updates metadata without duplicates.

The build also generates `dist/robots.txt` and `dist/sitemap.xml`. The sitemap includes the homepage, exercise library, reading page, and valid built-in exercises. Personal recordings/progress pages and unknown/error routes use `noindex, follow`. Indexing rules are not access controls; the app's personal data remains in IndexedDB. The share image is `public/og-image.png` (1200 by 630) and the favicon is `public/favicon.svg`.

Deploy the entire `dist` directory. Configure hosting to serve existing route HTML files first and use the root `index.html` only as the fallback for other client-side routes. Avoid an unconditional rewrite of every request to the root HTML, which would discard page-specific metadata. Keep asset, robots, and sitemap URLs publicly accessible. Unknown routes should ideally return HTTP 404 at the hosting layer; the frontend can show a not-found page and `noindex` but cannot control HTTP status codes. Redirect alternate hostnames (such as www) to the chosen canonical hostname using hosting settings.

After deployment, verify a public route's HTML source and share preview, and submit `https://smoothvocals.com/sitemap.xml` in your search engine webmaster tools if desired. No analytics or external tracking service is included.

## Optional camera mirror and Mouth & Jaw practice

Mirror speaking and Mouth & Jaw practice screens offer an optional **Open camera mirror** button. Permission is requested only when clicked, with front-facing video preferred and `audio: false`. The muted inline preview is horizontally flipped. **Close camera**, leaving the practice page, or unmounting stops all tracks. Delayed streams after closing/leaving are stopped as soon as permission resolves. A pending request cannot be duplicated; close the browser's permission prompt if it remains unanswered. Camera errors do not prevent the timer or instructions from being used.

Live preview only. Nothing is recorded or uploaded. There is no photo capture, video recording, saved camera feed, or camera analysis. The camera requires HTTPS or localhost; an HTTP LAN address opened on a phone can use exercises but cannot access the camera. Denied access, missing/busy cameras, unsupported browsers, interrupted streams, and playback failures show explanatory messages.

Mouth & Jaw contains relaxed jaw release, gentle mouth opening/closing, lip rounding/relaxing, and slow vowel shapes. Local SVG guides have accessible descriptions and labelled start/end positions. These are optional movement activities, not treatment, fluency training, or clinically validated routines. Stay in a small comfortable range, stop for pain/discomfort, and seek professional guidance before trying them if you have existing jaw problems. There are no prescribed repetition counts. Suggested times remain adjustable.

These activities reuse the guided timer, reflection form, session store, dashboard totals, and progress filters/charts. New session metadata includes `exerciseCategory`; older saved sessions still work through their exercise ID. The database name, version, existing records, and audio stores are preserved. New exercise URLs also enter the build-generated sitemap automatically.

### Manual camera checks on target devices

1. Open the app on localhost or HTTPS in desktop and mobile browsers. Choose a mirror or Mouth & Jaw exercise. Confirm no permission request appears until **Open camera mirror** is clicked.
2. Allow the camera. Check that the view is flipped, stays inline on mobile, has no audio, and leaves instructions and timer usable. Close it and confirm the browser camera indicator turns off. Reopen it.
3. Leave the page while the camera is active; confirm it stops. Also leave or close while permission is pending, then allow permission: the late stream must stop immediately. The browser's own prompt may remain until dismissed.
4. Deny permission and try a missing or busy camera. Confirm the explanation is useful and practice still works without a preview. Check HTTP LAN access shows the HTTPS/localhost explanation.
5. Complete a Mouth & Jaw activity, save a reflection, check dashboard totals and the Mouth & Jaw progress filter, and reload. Existing sessions and recordings should still be present.

Automated camera checks use a synthetic Chromium device and controlled permission responses. Physical cameras, operating-system prompts, mobile Safari/Chrome behavior, front-camera preference, and device-specific camera contention still need these manual checks.
