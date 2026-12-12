# centralbeltwindows.co.uk

Site files for Central Belt Windows (Ecotrait (UK) Ltd).

- `build.mjs` + `seo-pages.js` – page source. `node build.mjs` builds pages; they are packed into `site.json`.
- `img/` – photos (resized, location data removed).
- `worker.js` here is an older copy; the live Cloudflare Worker `centralbeltwindows` reads `site.json` from this repo at the commit stored in Cloudflare KV namespace `cbw-site`, key `sha`, and images from `main`.

## Publishing a change
1. Commit and push `site.json` (and any new `img/*`).
2. Put the new full commit SHA into KV `cbw-site` → `sha`. The site updates within ~30 seconds.
3. Check https://centralbeltwindows.co.uk/__status shows the new SHA.
