# TechSwipe

AI-powered all-electronics hardware matchmaker built with zero-dependency HTML, CSS, and JavaScript.

## Features
- **AI Vibe Matcher** — Semantic query expansion, adaptive power/mobility/efficiency weighting, OS filtering, and INR budget slider.
- **Engineering Mode** — Curriculum-aware filtering across 14 engineering and creative branches.
- **Rig Roast** — Quick upgrade diagnostics for older hardware specs.
- **Match Mode** — Swipeable card deck with 3D spec flip view and persisted shortlist (`localStorage`).
- **GTA 6 Mode** — Predicted requirement tier estimator and franchise compatibility ladder.
- **Automated Catalog Sync** — Scheduled GitHub Actions workflow (`scripts/sync-market-feed.js`) runs on the 1st and 16th of each month and commits updates to `electronicsData.json`.

## Local Development
Because `app.js` fetches `./electronicsData.json`, serve the directory over HTTP rather than opening `index.html` via `file://`:

```bash
npx serve .
# or
python -m http.server 8000
```

## Deploying on Vercel
This is a pure static site with no build step:
- **Framework Preset:** `Other`
- **Root Directory:** `./`
- **Build Command:** *(leave blank)*
- **Output Directory:** *(leave blank / `.`)*
- **Environment Variables:** None required on Vercel.

`.vercelignore` excludes `scripts/`, `.github/`, and `README.md` from the deployed site. `vercel.json` sets security headers and caching for `electronicsData.json`.

## Automated Market Sync (Optional)
Configure these repository secrets in **GitHub → Settings → Secrets and variables → Actions** and ensure workflow permissions allow **Read and write permissions**:
- `BESTBUY_API_KEY` (optional; falls back to curated stream)
- `RAPIDAPI_KEY` (optional; falls back to curated stream)
- `ICECAT_USERNAME` (optional; defaults to `openIcecatPublic`)
