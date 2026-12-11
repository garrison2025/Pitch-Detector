# Production release preparation — 2026-12-11
Status: PREVIEW; production release NOT APPROVED. Custom domain unknown. Canonical / sitemap rehearsal uses only reserved example.invalid, emits a JSON report outside dist and is intentionally non-deployable. No new site service or external runtime dependency.
## Current evidence
- Baseline 67339a88277013cb502efead557c72b6adcfad3a passed 12 unit + 27 browser groups (48744835130) and live security verification (48744835221). Mobile shortcut commit c8133c8c07087b432de46582b76658f9e164e259 passed live verification 48745434823; browser / elapsed endurance run 48745434801 is still in progress at the time of this record.
- This revision adds rehearsal and dependency review; results are pending. npm audit is a build-time registry query, not runtime API. A high/critical finding or unavailable audit blocks the new CI; inventory is based on lockfile metadata, not a legal license review.
## Proposed route index policy (not approval)
Five core tools, six informational routes: candidate self-referencing HTTPS canonicals and inclusion in sitemap, only after release gates. Conditional /pitch-matching-test/ stays noindex and outside sitemap while US intent is unresolved. 404 stays noindex and outside sitemap. If independent search intent fails, merge training into homepage per V1.3 rather than permanently relying on duplicate pages. No 145 DEFER / 220 EXCLUDE targets.
## Production checklist
1. Owner confirms domain, commercial risk exception/GO, visual lock, physical device/competitor gates and contact identity. Review release ledger and record exact commit approval. No automatic production promotion.
2. Bind actual verified HTTPS host in Cloudflare Pages; configure www and pages.dev redirects at host level, preserve paths and queries, avoid redirect chains. No unverified hostnames or forced redirects now.
3. Implement and audit actual production canonical/sitemap/robots/header changes using the rehearsal contract. Test real domain, canonical and 404 status. Keep conditional route protected unless independently approved. Ensure preview branches retain noindex; do not blanket-remove preview protection.
4. Verify Google Search Console ownership and submit actual sitemap only after owner approval. No assertion of actual index coverage. Recheck crawler access and robots. Cloudflare Web Analytics opt-in only after privacy review; no default GA4.
5. Ads separately gated: no ad code until publisher authorization, privacy/consent and audio isolation reviewed. Do not introduce third-party scripts to the audio capture origin without verified isolation. No fixed paid service.
## Reproduce
npm ci; npm run check; npm run build; npm run audit; node tools/release-rehearsal.mjs; node tools/dependency-review.mjs. These commands do not open indexing. CI keeps monthly maintenance, plus existing push checks. Production domain, human review and physical tests are explicitly unresolved.
