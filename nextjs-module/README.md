# Rinky Jewellers Jewellery Care & Purity Guide

A standalone customer guide to gold purity, estimated fine gold weight and caring for jewellery. All calculations use the entered metal weight and nominal karat. A jeweller can assess the actual alloy and stone weight.

## Run locally

From this directory, with Node.js 20.9 or later:

```sh
npm ci
npm run dev
```

Open http://localhost:3001. Stop the development server before running the production build on the same port:

```sh
npm run build
npm start
```

## Structure

The Next.js App Router page and layout render the document and storefront branding. The three independent React Client Components own their selection, input and accordion state. Karat choices are props shared by the purity guide and calculator. All interactions work locally.

## Future storefront integration

The guide runs as its own application. No Express routes, database, credentials, live rates or storefront scripts are required. Its navigation uses same-page anchors. The emblem and favicon are copies of the storefront assets. Playfair Display and DM Sans are served locally; their upstream Open Font Licenses are in `public/fonts/`.

For a future approved integration, decide the public route and asset base first. If mounting below a path prefix, configure the Next.js base path and update the root-relative URLs for the emblem and fonts. Keep the component tree inside the `rj-guide` styling boundary. Recheck keyboard navigation, mobile layout, asset URLs and storefront navigation on staging before enabling a live link.
