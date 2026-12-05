# Paw & Pine

A photography-led pet-care frontend built with React 18, TypeScript, Vite and React Router. The forest-green design pairs DM Serif Display with Manrope, shared photo states, responsive layouts, keyboard-accessible dialogs and reduced-motion-aware transitions. The illustrated intro has been removed.

## Development

Use Node.js 24:

```sh
npm install
npm run dev
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

On Windows where PowerShell blocks npm scripts, use `npm.cmd`.

## Routes

Home `/`, pet discovery `/pets`, pet profiles `/pets/:id`, shop `/shop`, product details `/shop/:id`, services `/services`, about `/about`, contact `/contact`, login `/login`, signup `/signup`, dashboard `/account`, and history `/transactions`. Privacy and preview terms have dedicated routes. Account enquiry and settings views use `?tab=enquiries` and `?tab=settings`. Unknown routes show a recovery page.

Production hosting must rewrite unknown file paths to `index.html` for direct access to client-side routes. Vite development and preview already support this.

## Structure

- `src/catalog.ts`: sample pet and product data, existing Unsplash image URLs.
- `src/Home.tsx`: editorial homepage, featured pets, categories, care values, process, expandable journal, sample story and final CTA.
- `src/components/`: shared pet cards, loading/error-aware photography, focus-trapped modal and scroll reveals.
- `src/account/AccountPages.tsx`: authentication previews, account views, transaction history and legal notices.
- `src/assistant/`: accessible chat interface and replaceable service abstraction.
- `src/App.tsx`: application shell, persistent bag and existing pet, shop, service, about and contact flows.
- `src/router.tsx`: React Router exports and keyed page transitions, including enquiry-state reset between profiles.
- `src/styles.css`, `src/premium.css`: original layout foundations and new shared design system.

## Frontend preview boundaries

No authentication or payment backend is connected. Login and signup validate fields and show explicit demo feedback. No passwords are stored. Remember-me is labeled as a preview. Password reset prepares feedback only; no email is sent. The account is publicly accessible sample UI, not a protected authenticated account. Only an optional display name and shopping bag are persisted locally. The dashboard enquiry view correctly shows that demo enquiries have not been sent.

Transactions are identified as mock records with details and status filtering. Checkout, pet enquiries, contact forms, booking requests and newsletter registration remain demonstrations. Replace illustrative profiles, placement types, pricing, team names, testimonials, address and contact details before launch. Verify animal care records and availability.

The assistant is a scripted, in-memory demo. The `AssistantService` interface is the future integration boundary. Implement a same-origin server adapter and keep `GEMINI_API_KEY` in backend environment variables only. Never place secrets in frontend source or `VITE_*` variables. A real deployment also needs backend validation, abuse controls and appropriate privacy policies.

Photography uses existing Unsplash URLs; fonts use Google Fonts. They require external connectivity. This execution environment could not reach Unsplash, so image loading was not visually verified here. The shared photo component preserves layout and presents an accessible fallback when a request fails. For launch, verify and preferably host approved photography and fonts locally.

## Verification

`npm test` covers age boundaries and safe restoration of stored bags. `npm run build` compiles and bundles the application; this is Vite transpilation, not a separate TypeScript type-check.

`node smoke.mjs` uses the preview on port 4173 and a dedicated headless Chrome debugging session on port 9241. Launch Chrome with `--headless=new --remote-debugging-port=9241` and a separate `--user-data-dir`. The script restores the preview bag afterward.

Browser coverage includes age filters, profile enquiry reset, sorting, bag quantity updates and persistence, Escape handling, mobile menu, contact validation, registration mismatch/success, password visibility, reset UI, transaction details/empty states, assistant replies/clear, reduced motion, and 14 routes at 390px, 760px and 1280px (42 layout checks). External photo availability is a separate limitation described above.

Added runtime dependency: `react-router-dom`. No animation or AI SDK was added; motion uses CSS and IntersectionObserver.
