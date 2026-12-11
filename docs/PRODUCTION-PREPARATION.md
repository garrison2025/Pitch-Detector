# Production release preparation — 2026-12-12
Status: PREVIEW. Actual domain unknown; production release NOT APPROVED. See [current verified release status](RELEASE.md) and [release-gate ledger](RELEASE-GATE-LEDGER.md).
## Current evidence
Application revision b7b59b77f38a54a0f4987cfeb7c9f99d0562b767: quality 48896760706 (14 unit, 42 browser, 13 task-route checks, 43 controls, build, static SEO, rehearsal, high/critical security gate); live 48896760682 PASS. New voice task-first layout pending separate CI. Dependency inventory 295, zero high/critical, four moderate, one low. No claim of physical accuracy or full visual approval. Previous upgraded-framework endurance run 48750239214 PASS 600.083 seconds; regular subsequent runs are not endurance runs.
## Proposed route index policy (not approval)
Five core tools plus six informational routes candidate for self-referencing HTTPS canonicals and sitemap, after release gates. /pitch-matching-test/ stays noindex and outside sitemap while fixed-US independent intent unresolved. 404 remains noindex. If practice fails gate, consolidate into homepage. No DEFER/EXCLUDE keyword targeting.
## Production checklist
1. Owner confirms domain, commercial risk exception/GO, independent visual approval, physical device and competitor evidence, contact identity; record exact approved revision.
2. Bind verified HTTPS host in Cloudflare Pages; configure www and pages.dev host redirects preserving paths/queries, avoid chains.
3. Implement actual production canonical/sitemap/robots/header changes after approval; test actual domain, canonical and 404. Preview branches remain noindex. Rehearsal at reserved example.invalid is deliberately not deployable.
4. Verify GSC ownership and submit actual sitemap only after approval. No assertion of index coverage. Cloudflare Web Analytics only after privacy review; no default GA4.
5. Ads separately gated: publisher authorization, consent/privacy and audio isolation. No third-party scripts on capture origin without review.
## Reproduce
npm ci; npm run check; npm run build; npm run audit; node tools/release-rehearsal.mjs; node tools/dependency-review.mjs. Monthly maintenance plus existing push checks. No external runtime dependency.

## Physical-device handoff
Follow [PHYSICAL-DEVICE-ACCEPTANCE.md](PHYSICAL-DEVICE-ACCEPTANCE.md), with the blank evidence CSV. Current application layout 9a90bec verified live; one new test assertion fixed in subsequent revision, rerun pending. No production authorization.
