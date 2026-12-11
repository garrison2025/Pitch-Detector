# Voice Observatory · Pitch Detector
English browser-local pitch, frequency, vocal range and practice tools. Static Astro application, no API, no account, no advertising or upload service in preview.

## Local development
Node 22.12+; run `npm install` (first install creates lockfile), `npm run check`, `npm run build`, `npm run audit`, `npm run preview`. Microphone requires HTTPS or localhost. Use Synthetic demo for an explicitly labeled generated single tone.

## Cloudflare Pages preview
Framework: Astro (static); build command `npm run build`; output directory `dist`; Node 22; no Workers or database. Preview has noindex and no production domain configuration. Do not enable public indexing or ads before all release gates. Once lockfile is committed, use npm ci. CI runs on push/PR and monthly; artifact contains preview build.

## Scope
Five core tools plus one conditional practice route. See docs/BUILD-INTAKE.md, docs/SEO-GEO-PROJECT-BRIEF.md and docs/RELEASE.md for source and limitations. Owner authorized implementation 2026-12-11; not a production release approval.
