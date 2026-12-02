# Hello Onni Beauty Studio — site revamp

Static bilingual (EN + 简体中文) rebuild of helloonnibeautystudio.com (currently WordPress on Hostinger).

- Edit content: `src/build.mjs` (services, prices, FAQ, hours, all copy for both languages)
- Styles: `src/site.css` · Photos: `src/img/` (w01–w15, 640 + 1200 widths)
- Build: `node src/build.mjs` → `dist/` (12 pages + sitemap.xml + robots.txt + 404)
- Preview: `cd dist && python3 -m http.server 3003`

Booking is WhatsApp-only (+60 18-212 1101), pre-filled per treatment.
URLs change from WordPress (`/zh/services-zh/` → `/zh/services/`): add 301s when going live.

## Deploy
- `PREVIEW=1 node src/build.mjs` builds a noindex preview (robots blocked) for staging links.
- `node src/build.mjs` builds the production version for helloonnibeautystudio.com.
- Preview is published from the `gh-pages` branch (contents of `dist/`).
