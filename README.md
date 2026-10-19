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
- Searchable exercise library with breathing, mirror speaking, reading aloud, tongue twisters, letter practice, and communication categories.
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

## Optional camera mirror

Mirror-speaking exercises offer an **Open camera mirror** button. Camera permission is requested only on click, with front-facing video preferred and audio disabled. The preview is mirrored, muted, and inline. Instructions, the timer, and reflection stay on the left on desktop; the camera stays visible on the right as you scroll. On mobile the panels stack.

Live preview only. Nothing is recorded or uploaded. Closing the camera or leaving the page stops all tracks, including streams arriving after a delayed permission response. Camera errors do not prevent practice. HTTPS or localhost is required; an HTTP LAN address on a phone will not support camera access.

Manual checks: open either mirror-speaking activity, open/close the camera, scroll on desktop, and check the stacked mobile layout. Try denying permission and navigating away while permission is pending. Finish and save practice, then check dashboard and progress totals. Other activities should have no camera button. Previously saved sessions and recordings are preserved; sessions for removed activities appear under Other practice.

Tongue twisters use one exercise with two built-in phrases and a custom text option. Custom drafts stay in this browser. Phrase selection is locked until you reset or start a new session; saved sessions retain the practiced text.

Scrolling reading replaces the two reading-aloud library activities. Choose a built-in passage or a local custom draft, then choose scroll speed (pixels/second) and duration. Text moves on the left with timer controls on the right on desktop; mobile shows timer controls first. Pause stops movement and active time. Text stays at the end rather than looping. Sessions use the existing reflection and local storage flow; no reading-speed score is measured. The separate Reading Practice page remains available.

## Phone camera and microphone testing

An HTTP Wi-Fi URL such as http://192.168.29.58:5173 cannot access a phone camera or microphone. Both need a trusted HTTPS page and permission. This restriction comes from the browser, not the app. Opening localhost on the phone points to the phone itself, not the development computer.

For local testing, install mkcert following its official instructions at https://github.com/FiloSottile/mkcert. In the project folder run:

~~~powershell
mkcert -install
New-Item -ItemType Directory -Force .certs
mkcert -key-file .certs/dev-key.pem -cert-file .certs/dev-cert.pem localhost 127.0.0.1 192.168.29.58
mkcert -CAROOT
npm run dev:https
~~~

Stop the existing HTTP dev server first. Copy only rootCA.pem from the directory printed by mkcert -CAROOT to your test phone and install/trust it as a CA certificate using the phone's certificate settings. On iOS also enable full trust for that root certificate in Certificate Trust Settings. Never copy rootCA-key.pem or dev-key.pem to the phone or share them. The .certs directory is ignored by Git. Then open https://192.168.29.58:5173 on the phone and allow camera/microphone access. A certificate warning means the certificate is not yet trusted; complete the trust setup rather than relying on bypassing the warning. Regenerate the certificate if your computer's LAN IP changes. Use the phone's full browser rather than an embedded in-app browser.

HTTP and HTTPS have separate browser storage, so existing HTTP sessions and recordings remain at the HTTP address and will not automatically appear at the HTTPS address. A deployed HTTPS version is another way to test without installing a local certificate. Physical iOS/Android camera and audio behavior still needs testing on those devices.

The Home page at `/` introduces SmoothVocals and its features. Your daily totals and suggested routine are available at `/dashboard`, immediately after Home in navigation.

## Cloudflare Workers static deployment

The app is deployed as static assets, without a backend or Worker script. Wrangler configuration lives in wrangler.json, not vite.config.js. Its build command runs npm run build before deploying the dist directory. Existing generated route HTML is served first, and unmatched navigation requests fall back to the SPA entry page.

In Cloudflare Workers Builds, use the repository root directory and set the deploy command to **npm run deploy**. Leave the separate build command empty because Wrangler runs the configured build itself. If Cloudflare already runs npm run build separately, the build will run again safely. Do not select vite.config.js as the Wrangler configuration file. The Worker name must match the name in wrangler.json (currently smoothvocals); edit that value if your existing Cloudflare Worker uses a different name.

~~~sh
npm ci
npm run deploy:check
~~~

The check builds and validates the deployment without publishing. To publish from your machine after Cloudflare authentication, use npm run deploy. Cloudflare Pages is an alternative: use npm run build as its build command and dist as its output directory; do not use the Workers deploy command for a Pages project.

## Letter-focused practice

Practice letters you choose is a standalone exercise in the Exercise Library, under Letter practice. Its selector is not shown in Reading Practice, Scrolling reading, or the separate Tongue twisters exercise. Choose one or more English letters (A-Z) and whether each sentence should start with a selected letter or words starting with those letters should appear throughout the sentences. Anywhere mode places frequent target-initial words after the start of each sentence. Beginning mode creates four short sentences per letter, with no unrelated opening or closing sentences. Choose Paragraph or Tongue twisters, create the text, and start its guided timer. Save a reflection using the same session workflow as other exercises. Prepared local English text is combined for all selected letters; no AI, speech detection, transcription, or external service is used. Choices are self-reported and refer to written letters, not a diagnosis or pronunciation assessment. Choices and word position are saved under smoothvocals-letter-practice; generated text and letter choices are included in the completed session. Existing custom drafts remain untouched. Letter controls and text application are disabled during an active/unsaved session.

Countdown exercises use separate Minutes and Seconds fields (1 second to 60 minutes total). Timer completion is shown on screen. Reading Practice uses an open-ended stopwatch.

Mirror speaking is one library exercise with two activity choices: A friendly introduction and Tell a small story. Its guide and purpose follow the selection; the optional camera and timer are shared. Activity choice locks during practice. Old mirror-story links open the story option, and existing mirror history stays in its category.

### Everyday communication

One exercise at `/practice/everyday-communication` contains eight optional activities: express needs, ask for clarification, everyday situations, share interests, prepare a conversation, describe your day, share communication preferences, and set boundaries. Each choice has prompts, an adaptable example, and a short guide. The activities consider autistic communication preferences and are available to anyone. Users can use speech, writing, pictures, or their usual communication aid; no eye contact, particular tone, or hiding autistic traits is expected. These are practice prompts, not treatment or assessment.

Everyday communication is untimed. Users can switch activities freely, with no countdown, duration settings, or session-save controls. It does not track time or add to practice totals. Previously saved communication sessions remain in history and totals; existing data is preserved.

### Favorite exercises

Use the star on any Exercise Library card to add or remove a favorite without opening it. Favorites move to the top and are remembered in this browser after reload. Use Favorites only to show them, along with the existing title search and category filters. Favorite changes sync between open tabs. Clearing browser storage removes them; if saving is unavailable, the app explains that favorites only work for the current visit. Favorites do not count as completed practice.

### Routing

Routes are defined directly in `src/app/App.jsx` with BrowserRouter, Routes, and Route. AppShell remains the shared layout, and RouteErrorBoundary preserves the recovery screen. Unsaved exercise, reading, and recording pages use browser OK/Cancel prompts for links and Back/Forward. Cancelling keeps the current work; practice pauses and recording stops before the question. Existing reload/close warnings remain browser-controlled.
