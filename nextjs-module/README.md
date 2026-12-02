# Rinky Jewellers · Jewellery Care and Purity Guide

An independent academic extension of Rinky Commerce Engine. It uses static educational content and runs on your laptop. The Express storefront does not import this package.

## Run locally

From the repository root, with Node.js 20.9 or later:

```sh
cd nextjs-module
npm ci
npm run dev
```

Open http://localhost:3001. Stop the development server with Ctrl+C before testing the production build:

```sh
npm run build
npm start
```

## Viva walkthrough

Next.js App Router renders the shared document in `app/layout.jsx` and the guide at `/` in `app/page.jsx`. These are Server Components. The page passes the same karat choices as props to two independent Client Components.

1. Select 18 KT in the purity guide to show 75% nominal purity.
2. Enter 10 g and choose 22 KT in the calculator to estimate 9.16667 g of pure gold. Zero, negative and nonnumeric weights display guidance.
3. Expand a care tip and select it again to collapse it.

React's useState remembers each selection. JSX expresses the controls and their current output. Event handlers update state, and React renders the corresponding result. The module uses no API routes, credentials, external fonts, database or live prices.
