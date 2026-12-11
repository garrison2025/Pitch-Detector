# Production release preparation — 2026-12-12
Status: engineering preview accepted under automated scope. Actual production domain unknown; production activation not authorized. See [RELEASE-POLICY.md](RELEASE-POLICY.md).
## Evidence
98ff8643b6a2579f3fa0d45e9877b71b796b643a: quality 48898301359 PASS (14 unit, 43 browser groups, 13 task-route / 43 controls, SEO, build and security gates). Last application change 9a90bec live 48897582757 PASS; latest test/docs-only revision not separately live verified. Physical and competitor measurement remain optional NOT_TESTED, not owner tasks.
## Production checklist
1. Confirm custom domain, contact identity, commercial GO or explicit risk exception and production authorization. Record visual approval decision separately; do not require a manual audio testing campaign.
2. Bind verified HTTPS host, configure www and pages.dev redirects preserving paths/queries, avoid chains.
3. Implement and verify real canonical/sitemap/robots/header changes only after approval. Preview branches remain noindex. Five primary tools plus six support pages candidate for indexing; conditional practice and 404 excluded. Fixed-US practice intent unresolved is not a blocker for other pages.
4. Verify exact deployment, GSC ownership and submit real sitemap when authorized. No guarantee of indexing or traffic. Analytics optional after privacy review.
5. Advertising separately gated: publisher authorization, applicable consent/privacy, script isolation from audio capture; test performance, network and core flows. Do not introduce third-party capture-origin scripts without review.
## Automated maintenance
npm ci; npm run check; npm run build; npm run audit; node tools/release-rehearsal.mjs; node tools/dependency-review.mjs. Existing monthly and push/PR checks retained; no new runtime services. Optional physical protocol: [PHYSICAL-DEVICE-ACCEPTANCE.md](PHYSICAL-DEVICE-ACCEPTANCE.md). No mandatory owner testing or CSV completion.
