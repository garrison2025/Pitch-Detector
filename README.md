# Vocal Pitch Tools · Pitch Detector
English browser-local pitch, frequency, vocal range and practice tools. Static Astro application, no API, no account, no advertising or upload service in preview.

## Local development
Node 22.23.5 (Astro requires >=22.23.4); run `npm ci`, `npm run check`, `npm run build`, `npm run audit`, `npm run preview`. Microphone requires HTTPS or localhost. Use Synthetic demo for an explicitly labeled generated single tone.

## Cloudflare Pages preview
Framework: Astro (static); build command `npm run build`; output directory `dist`; Node 22.23.5 via .nvmrc; if an explicit Cloudflare NODE_VERSION overrides it, update that setting to 22.23.5; no Workers or database. Preview has noindex and no production domain configuration. Do not enable public indexing or ads before applicable blocking gates and authorization in docs/RELEASE-POLICY.md. Optional physical measurements are not mandatory owner tasks. The dependency lock is committed; use npm ci. CI runs on push/PR and monthly; artifact contains preview build.

## Scope
Five core tools plus one conditional practice route. See docs/BUILD-INTAKE.md, docs/SEO-GEO-PROJECT-BRIEF.md and docs/RELEASE.md for source and limitations. Owner authorized implementation 2026-12-11; not a production release approval.

## Release preparation
See [production release preparation](docs/PRODUCTION-PREPARATION.md). After building, `node tools/release-rehearsal.mjs` tests reserved-host canonical and sitemap logic without changing dist. `node tools/dependency-review.mjs` inventories the lock and checks the npm advisory service at build time. Reports are written to release-evidence, not the public site. No production host or indexing approval is configured.

Build identity: `/build-info.json` identifies the installed Astro version, build Node version, lock SHA-256, and source commit when available; the live verification checks it alongside asset hashes. It contains no secrets or user data. Preview remains noindex.

Confirmed by owner: https://vocalpitchtools.com, contact@vocalpitchtools.com. For Cloudflare use `npm run build:cloudflare` (output `dist`). The default remains protected. Enable `VOCALPITCHTOOLS_INDEXING=1` only in Production environment on main when authorized; leave unset in preview. See production preparation for verification and redirects.

Current deployment policy (owner confirmed): keep existing Cloudflare `npm run build`, output `dist`, production branch `main`. Committed `config/site.json` productionIndexing selects production on Cloudflare main only. Local and other branch builds remain noindex. No new Cloudflare variable needed. Prior manual switch instructions are superseded.
