# Paw & Pine Pet Centre

A responsive pet boutique storefront and discovery site built with React, TypeScript, and Vite.

## Start here

```sh
npm install
npm run dev
```

Create and serve a production build:

```sh
npm run build
npm run preview
```

## What is included

- Home, pet directory, pet details, product directory/details, services, about, and contact pages.
- Client-side navigation, mobile menu, filters, search, sorting, pet enquiries, visit requests, and a quantity-aware shopping bag.
- Shopping bag quantities saved in this browser across refreshes, with validation of stored product IDs and quantities.
- Responsive layouts for desktop, tablet and mobile widths.
- Demo profiles, store details and prices. Replace sample business information before launch.

## Before opening to customers

Pet profiles and product records are illustrative. Confirm real availability, placement (sale/adoption), pricing, and any care records before publishing. The forms currently show local success states; connect them to a business inbox or backend. Checkout is a demo interaction and does not process payments. Replace the map preview with the verified store address and map embed. Photography is served from Unsplash URLs and requires an internet connection.

## Verification

With Node.js 24, run `npm test` for age-filter boundary and saved-bag validation checks, then `npm run build` for the production build. On Windows where PowerShell blocks npm scripts, use `npm.cmd`.

`node smoke.mjs` checks the production preview at `http://127.0.0.1:4173` using a dedicated Chrome debugging session on port `9241`. Start the preview with `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`. Launch Chrome with `--headless=new --remote-debugging-port=9241` and a separate `--user-data-dir` before running the browser checks. The script restores the preview's saved bag after testing.

Browser coverage includes both age filters, enquiry reset between pet profiles, shop sorting, bag quantities and refresh persistence, Escape to close the bag, mobile navigation, contact validation, and six pages at 390px, 760px, and 1280px widths. Forms and checkout remain demo interactions.
