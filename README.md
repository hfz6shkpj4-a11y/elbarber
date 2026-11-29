# El Barber Shop website

React + Vite + Framer Motion. Static site, no server or database.

## Deploy to Cloudflare Pages
**Upload (fastest):** Workers & Pages > Create > Pages > Upload assets > upload the `dist` folder (or `el-barber-dist.zip`).

**Git:** push this project, create a Pages project with
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable: `NODE_VERSION` = `20`

## Deploy as a Cloudflare Worker (workers.dev)
This project includes `wrangler.jsonc`, which serves the built `dist` folder as static assets.
In Workers & Pages, connect the repo with:
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- The Worker name in Cloudflare must match `"name"` in `wrangler.jsonc` (currently `elbarber`).

Or from your computer: `npm install`, `npm run build`, `npx wrangler deploy`.

## Run locally
`npm install`, then `npm run dev`. Production build: `npm run build`.

## Editing
- Info, hours, services, captions: top of `src/App.jsx`. Photos: `public/img/`. Colors: CSS variables at the top of `src/styles.css`.
- No online booking URL or social links were provided, so every booking button calls +1 972-514-5451 and no social icons are shown.
