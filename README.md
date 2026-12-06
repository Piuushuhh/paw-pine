# Paw & Pine

A responsive pet-care center frontend built with React 18, TypeScript, Vite, React Router and Lucide. The site uses DM Serif Display and Manrope, forest green, sage and warm off-white, shared photo fallbacks, keyboard-accessible navigation and reduced-motion-aware reveals. Existing pet discovery, product pages, shopping bag persistence, account previews and the demo assistant are preserved.

## Run and verify

Use Node.js 24. On Windows where PowerShell blocks npm scripts, use `npm.cmd`.

```sh
npm install
npm run dev
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

`npm run build` runs Vite transpilation and bundling, not a separate TypeScript type-check. No dependencies were added for this care-center upgrade.

## Routes

Main pages: `/`, `/services`, `/facilities`, `/pet-care`, `/about`, `/contact`, `/book-now`.

Preserved: `/pets`, `/pets/:id`, `/shop`, `/shop/:id`, `/login`, `/signup`, `/account`, `/transactions`, `/privacy`, `/terms`. Account enquiries/settings use query tabs. Unknown routes show a recovery page. Production hosting must rewrite client-side paths to `index.html`; Vite supports direct route access locally.

## Where to edit business details

`src/care/config.ts` is the source of truth for:

- Phone, email and WhatsApp number. Leave unverified numbers blank. WhatsApp is visibly disabled until a valid international number is configured; the enabled link includes a prefilled greeting.
- Temporary location: BMS Institute of Technology and Management, Avalahalli, Doddaballapur Main Road, Bengaluru, Karnataka, India. This is explicitly a development location, not a verified center address. The embedded map and directions URL use this value.
- Opening hours (unconfirmed), Instagram `@piyushuhh`, and the optional verified Google review URL.
- Eight proposed services, facility concepts, care activities and FAQ answers. All current services and facilities are marked as concepts awaiting confirmation. Replace images with actual approved center photography when available.
- Hero video, poster, media source and license links.

Reviews are deliberately empty development cards. No names, ratings, quotations or customer experiences have been fabricated. The Google review link is omitted until a verified URL is supplied. The Instagram gallery uses illustrative stock photography, not scraped content or a live feed.

## Frontend boundaries

Booking validates the parent's name, phone, email, pet details, selected service, date, time and notes. Service-card links preselect the proposed service through `/book-now?service=boarding` (or another configured ID). The result is explicitly a request preview: no request is sent, stored, reserved or confirmed. The form does not call a backend or save personal information in local storage. Validation lives in `src/care/booking.ts`, separate from presentation, for later backend integration. The same validation must be repeated server-side when real bookings are introduced.

Contact, pet enquiries, newsletter signup, account registration/login/reset and checkout remain demos. Passwords are not stored. The account page is a publicly accessible sample interface; it is not authenticated. Sample transactions do not represent real payments. Only the existing bag and optional demo display name are saved locally.

The assistant remains an in-memory scripted demo. Its service interface is in `src/assistant/service.ts`. A future server adapter must keep `GEMINI_API_KEY` on the backend. Never put private keys in frontend source or `VITE_*` variables.

## Media source and loading behavior

Hero footage: [A dog in the park — Mixkit](https://mixkit.co/free-stock-video/a-dog-in-the-park-1556/), a real 14-second dog clip. The item page identifies it as available for commercial/personal use under the [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree). The configured MP4 is the provider's preview URL. Verify delivery and preferably download/optimize an approved local copy before public launch; retain license/source records.

The hero is muted, looping, inline and automatically plays when allowed. It waits briefly before mounting, requests metadata first, crossfades over a poster and includes a pause/play control. Reduced-motion and data-saving visitors receive a still image. Playback pauses when the hero is off-screen or the tab is hidden, respecting an explicit manual pause. Video errors or loading timeouts fall back to the poster; image errors use a layout-preserving accessible fallback.

Photography uses existing Unsplash URLs; fonts use Google Fonts; the map uses Google Maps. External connectivity is required. This execution environment could not reach the media hosts, so real footage/photo playback and live map rendering could not be verified here. Browser tests cover failure behavior and reduced-motion behavior; successful external delivery still needs a connected environment. Media is illustrative and does not portray the actual center.

## Components

- `src/care/Shared.tsx`: navbar/dropdown, footer, service/facility/activity cards, reviews, FAQ, Instagram, WhatsApp and shared CTAs/headings.
- `src/care/Hero.tsx`: video lifecycle, poster and fallback.
- `src/care/Pages.tsx`: service, facilities, pet-care, about and contact pages.
- `src/care/BookingPage.tsx`, `booking.ts`: request form and validation.
- `src/care/ContactForm.tsx`: preserved validated demo contact form.
- `src/care/PageMetadata.tsx`: per-route titles/descriptions and hash scrolling.
- `src/care/care.css`: responsive care-center layouts and interaction styles, extending the existing design system.
- `src/Home.tsx`: composed homepage previews, without duplicating the detail pages.
- Existing catalog, store helpers, pet cards, photo states, modal, account and assistant modules remain reusable.

## Tests

`npm test` covers age filtering, safe bag restoration, booking validation (including impossible/past dates), and disabled/configured WhatsApp links.

`node smoke.mjs` uses the preview on `127.0.0.1:4173` and a dedicated Chrome debugging session on port `9241`. Launch Chrome with `--headless=new --remote-debugging-port=9241` and a separate `--user-data-dir`. Tests restore the preview bag afterward.

Coverage includes preserved pet filters, enquiry reset, sorting, bag persistence/quantities, Escape handling, mobile menu, contact validation, booking preselection/errors/request preview, service dropdown, FAQ, video fallback, reduced motion, temporary-map configuration, account validation, transaction states and assistant replies. It checks 17 routes at 390px, 760px and 1280px (51 responsive checks), without runtime or React console errors. External delivery is subject to the media limitation above.
