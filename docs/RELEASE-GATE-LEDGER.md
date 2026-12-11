# Release gate ledger — V1.2 / V1.3 reconciliation
2026-12-11. Source: chenmu2024/Traffic-Site-Playbook research/2026-12-11-pitch-detector-complete-build-plan-v1.2.md. This ledger distinguishes implementation, fixture evidence and real-device verification. Not a signed release approval.
| ID | Current implementation and evidence | Outstanding |
|---|---|---|
| F01 | Broad-range detection without sex/type selection | Optional low/mid/high hints and adaptive search not complete |
| F02 | Candidate periods, raw values, explicit interval octave correction and restore | Harmonic ambiguity / candidate-specific interval selection, real octave jumps |
| F03 | 2-second calibration and rejection logic | Contamination and physical noise tests |
| F04 | Device selection and release logic | Actual hardware switch and disconnect tests |
| F05 | Rate, clipping, dBFS, device report | Real-device verification |
| F06 | Three window sizes, 432 noise fixture cases | Smoothing policy and end-to-end latency |
| F07 | Hold displayed note, true raw frames | Dedicated lifecycle assertions |
| F08 | Select target, reference tone, observed-key marker | New marker test pending; real touch/audio review |
| F09 | Four tolerances and exact boundary unit tests | Real source feedback |
| F10 | Valid time and separate coverage / hit rate | Extended capture/dropout testing |
| F11 | Independent endpoints, invalid range, manual selection | Real singers and comfort workflow |
| F12 | Relative start comparison, selected interval, restore/export | Target-sequence alignment, deeper zoom UX |
| F13 | Timed single-note practice and scores | Sustained-note stability metric |
| F14 | Range-bounded major scale, invalid range recovery | Real singing UX |
| F15 | Random ascending interval quiz | Direction/difficulty/seed selection |
| F16 | Weakest-note suggestion from 3 eligible saved exercises | Dedicated fixture review, comparable settings |
| F17 | Local IndexedDB save/delete/export/import | Import roundtrip and quota failure tests |
| F18 | New printable snapshot, source/units/coverage/parameters; CSV and PNG already verified | Actual print/PDF clipping and physical device validation; algorithm build revision labeling |
| A01 | Unit test passes | More malformed inputs if needed |
| A02 | 60 clean fixtures plus 432 SNR fixtures | Multi-amplitude/window sweep and complete target grid |
| A03 | Harmonics/missing fundamental/noise/DC/silence | Dual-tone limitations, clipping, calibration, vibrato and glide fixtures |
| A04 | Clean fixture results 60/60 within 5c | Representative real-world ground truth |
| A05 | Formula and virtual microphone practice tests | Reference audio timing and interrupted recording |
| A06 | Mock denial, virtual mic, pause/stop, discard/reset | 10-minute / 30-cycle test and physical unplug/interrupt |
| A07 | Local WAV and PNG verified | Corrupt, oversized, cancel and mobile memory |
| A08 | Virtual endpoint capture and range-bound training tests | Real-device comfortable-range test |
| A09 | Save/compare/export/delete verified | Import edge cases, quota, actual printing |
| A10 | Headless Chromium/Firefox/WebKit fixture tests | Physical Windows/macOS/iOS/Android microphones, latency |
| A11 | Static SEO, 4 viewport widths, preview privacy headers | Independent visual approval, 360/1024px, real accessibility, performance, network audit, production canonical/sitemap/ads |
| A12 | Competitor function research only | Same-input comparisons NOT_TESTED |
Production domain not provided. Preview noindex remains. Ad integration and business validation unchanged. Do not infer complete V1.2 acceptance from CI success. 

## Follow-up implementation
F01: full-range search retained, optional register hint and adaptive live/demo window recommendation (five periods, bounded 2048/4096/8192); file window chosen once from hint. F13: duration-weighted standard deviation of pitch cents from completed practice, N/A below 3 valid frames or 0.3 s, no changes to scoring. F15: ascending/descending/mixed, difficulty cap and deterministic seed/index generator. New unit and browser tests added; no PASS claim until current CI completes. Real hardware, broader harmonic ambiguity, target-sequence alignment, archive and long-run stress tests remain open.

## Stability follow-up
F01/F13/F15 previous run 48739269932 completed success, including nine unit groups and browser verification. F17/A09: atomic multi-record IndexedDB mutation checks actual stored keys and capacity in one readwrite transaction; duplicate and capacity failure aborts the batch; fresh export; malformed data rejection. F16: recommendation uses matching A4/tolerance, microphone frames, >=60% coverage and >=3 records. Imported history is user-provided, not certified performance. A07: too-short audio guard, corrupt/oversize fixtures and deterministic delayed-decoder cancellation test. A06: 30 real virtual-microphone start/stop cycles with track readyState assertions added, 10-minute elapsed-time endurance test runs only monthly/manual, not on every push. 360/1024 viewports added. Current CI results pending; 10-minute test not yet executed by this commit's push. Physical device/real voice, visual sign-off and full production SEO remain open.

## Professional trace follow-up
Prior run 48740837410 passed 9 unit groups, 23 browser groups, 30 virtual mic cycles and archive/file checks. F02: retain measured alternate peaks per frame, apply only matching measured octave candidates to chosen interval with confirmation, retain raw values; distinguish alternate periods from proof of error. F06: optional three-point causal median plot only, reset across >100c jumps, gaps and edits. F12: vertical span, fixed session-start alignment (rather than moving viewport anchor), first matching recorded target anchor and manual shift. Not full target-sequence warping. A03: eight generated clipping/dual-tone/glide/vibrato cases report estimated frequency and clarity; no claim of polyphonic detection or real voice accuracy. New CI pending. Ten-minute endurance not yet verified. Physical device, independent visual approval, commercial evidence, domain and production index gates remain open.

## Release regression correction
Run 48741772013 failed one browser group at the saved-session assertion after candidate edits. 12 unit groups and the other 23 browser groups passed. Likely test race identified: earlier archive clear awaited substring `0 saved sessions`, which is also present in `10 saved sessions`; subsequent navigation could precede IndexedDB commit. Replaced all zero checks with anchored zero-count plus empty selector verification, added explicit deletion and save error status, transaction sync-error handling and immediate diagnostic assertion. This is a plausible root cause, not yet proven fixed until fresh CI. Live preview checker now triggers on source/assets changes and retries mismatched hashes at most four times, 15 seconds apart. Previous complex fixtures: clipping 440.0026–440.0064 Hz; two tones 220/329.63 Hz yielded ~109.914 Hz with high periodicity, confirming that clarity does not imply a single-source signal; glide/vibrato return window estimates. Do not claim polyphonic accuracy.

## Performance / accessibility follow-up
Run 48743381054 completed success: 12 unit and 24 browser groups, including the previously failed archive save. Live run 48743381020 succeeded. New implementation avoids redundant text/keyboard DOM updates, limits expensive active voice-distribution redraw to 400ms intervals (final render immediate), and updates practice countdown at integer seconds rather than announcing every frame. Added graph description links, named keyboard group, storage status, focusable table region, skip-link focus and focus styles. New tests cover form labels, keyboard interaction, skip focus, reduced-motion preference, local-only requests and <400KB decoded resource budget across six tool pages. Lab reports DCL/load/FCP and demo response timing, not production p75 CWV or physical mic latency. New CI pending; actual screen reader/manual contrast and visual review not complete. Ten-minute endurance still unverified; no index/domain/ad changes.

## Security and keyboard follow-up
Run 48743820358: 12 unit groups passed, 25/26 browser groups passed; keyboard group failed at immediate selected-key aria-pressed assertion. Fix updates key state synchronously in keyboard and select change handlers, and initializes default ARIA state in static markup. Added assertion for deselection and dropdown synchronization. Performance group passed: decoded resources 96922–107441 bytes; DCL 18.4–41.5 ms; load 33.8–41.9 ms; FCP 52–60 ms on five pages, unavailable on chart; demo 181–205 ms; zero external requests. These are localhost laboratory measurements. Live run 48743820304 passed previous version. Added actual live response assertions for strict CSP, microphone/camera/geolocation permissions, noindex in meta AND header, no-sniff, DENY framing, no-referrer; strict header rollout can trigger bounded retry. New isolated browser test covers virtual microphone and file paths, no external requests or network writes and no automatic saved-session entry. Current revision pending CI; no claim of full privacy audit or WCAG compliance. Production noindex preserved.

## Screenshot review and endurance execution
Latest baseline 67339a88277013cb502efead557c72b6adcfad3a: run 48744835130 passed 12 unit and 27 browser groups, including corrected keyboard ARIA and local privacy checks; live run 48744835221 passed security and version assertions. Reviewed actual 1440/390 screenshots from artifact 16499882584 (previous visual revision eb32710, not newest). Range and analyzer mobile primary microphone entry was below task controls; added task-first shortcut using existing single capture controller, visible input state/note, and compact file action grid. New above-fold regression test. Full independent visual design approval remains open. The current [endurance] commit explicitly opts into the existing 10-minute real-time virtual microphone test; ordinary pushes do not run it unless opted in. This test does not simulate real hardware or establish physical mic latency. CI and deployed revision pending. No new runtime services, cron or paid API; no domain/index/ad changes.

## Production preparation follow-up
Added an isolated, in-memory SEO rehearsal of all 12 routes at reserved example.invalid, 11 candidate sitemap URLs excluding conditional practice and 404, candidate robots and security header configuration, and immutability assertions against actual preview dist. Reports only, no deployable production build or automatic indexing. Build-time dependency inventory and npm audit review added, fails on high/critical or unavailable advisory evidence; no new runtime dependency. New CI pending. Baseline c8133c8 live security/asset verification passed; its 10-minute browser run remains in progress. Production domain and release approval, independent design lock, physical devices and same-input competitors remain blockers.

## Security upgrade main promotion
Isolated candidate run 48746521066 passed 12 unit and 28 browser groups, zero critical/high; exact lock import run 48749678945 verified both original SHA-256 files, passed npm ci, dependency review, 12 unit, build/audit and SEO rehearsal. Imported branch commit ca0527ab9e110e131699a605305e9674f9f18886. Main promotion uses reviewed lock blob 940ad8303ccf5fce312d1910b57f815cfb03cd0e and .nvmrc blob fb6111a48550cefad4f98cc98c7341344a3fdbde; package changes only build manifest command in addition to reviewed metadata. Temporary writer and branch-specific workflow not included. Build manifest now validates real installed Astro, dependency lock hash and commit in live verification. 10-minute test is requested again on upgraded version. No automatic indexing or ads; actual domain, real devices and independent visual approval remain open. Main CI/live verification pending.

## Targeted F03 calibration test
Added virtual 440 Hz contamination test: start synthetic device stream, initiate two-second calibration, assert pitched contamination rejection and stop. Not environmental-noise or physical-device certification. New CI pending. Upgrade run 48750239214 passed 12 unit and 29 browser groups including 600.083 s endurance. Keyword revision live run 48752277133 passed. No index/ad changes.

## F11 endpoint provenance follow-up
Baseline c5c39f8 passed 12 unit and 30 browser groups (48752844784); contaminated calibration rejected, keyword filters/CSV/calibrated range passed, live 48752844740 passed. Added per-endpoint mic evidence, measured Hz/A4/valid-frame duration and selection timestamp, report evidence, manual edit invalidates only that endpoint, clear range, reset clears endpoint measurement evidence, stale tuning mismatch marked. Stable endpoint now requires microphone source and consistent current A4. New test pending; physical singers and comfort review remain open. No production index or ad changes.

## F07/F08 display and target clarity
Baseline run 48753462623 passed 12 unit and 31 browser groups; live 48753462575 passed. Separate held display, observed nearest note, target Hz, and gauge semantics; homepage action transfers observed note to target without changing raw frames or plays nearest reference through existing stop-and-play flow. Test checks A4 hold while generated input moves to C5, target transfer and reset. New CI pending; physical audio timing remains unverified.

## F10 / analyzer accounting follow-up
Add captured-time breakdown and highest stable estimate, expose in voice and report; distinguish unsampled gaps, not a claim of continuous wall-clock coverage. Selected interval shows same durations and blocks edits while paused. New fixture test pending. A10 physical device latency and A12 competitor comparisons remain open.

## F13/F14 timed practice follow-up
Clip estimated frame intervals to practice window using sample timestamp, not worker result arrival; late results after exercise completion are not credited. Guard async permission request against changed target, exercise, duration, range or tuning. Completed score carries original parameters; fresh capture/reset clears UI. Added pure overlap boundary and browser permission-setting race regression. Tests pending. Physical reference audio timing still needs device validation. No index/ads changes.

## Consolidated verified baseline — 2026-12-11
4a297d56bd7c591607379deeacb1f30ee3c296e3: 13 unit and 34 browser groups PASS (48755009068); live 48755003442 PASS; F03 contamination, F07 display hold, F11 endpoint provenance, F10 capture accounting and F13 timing/permission race now fixture-tested. Upgraded framework endurance 600.083s on c3c6240 (48750239214), not re-run on every subsequent commit. All 18 have implemented counterparts; A10 physical devices/latency, A12 competitor inputs, independent visual and actual production release remain open. Earlier pending statements in this ledger are historical. Current status: RELEASE.md. New static intent gate pending CI; no index/domain/ad changes.

## V1.6 start
Baseline fe83b293 passed 13 unit and 34 browser groups, SEO intent audit and live verification. Guided range fresh candidate and explicit transfer, converter fragment handling and detector handoff added; new QA pending. Physical and commercial release gates remain open. See V1.6-COMPETITOR-ENHANCEMENT.md.

## C04/C05
Timed reading and tab-only recent comparisons implemented. Capture time clipped to scheduled window, insufficient voiced time rejected for comparison, interrupted tests not retained, explicit export and clear. Unit/CI and physical validation remain pending. No new runtime dependencies.

## V1.6 analyzer playback
Prior a41be4d passed 13 unit / 37 browser groups (48759692376), live 48759692907. Local file playback/waveform/time cursor, loop and stable note events added; new unit and browser fixture tests pending, physical-device accuracy and codec sync not certified. Object URL and interval cleanup on fresh capture/discard/pagehide. Original 50 MB / 300 s / decoded-memory checks retained; decode-before-limit remains open.

## V1.6 C07
Added continuous visual scale with individual capture-window scores, per-note results/CSV, retry preparation and cancellation. Playback regression 48764573681 failed due closed details visible-text assertion; corrected ordering; new CI pending. No release approval.

## V1.6 C01/C02
6b484c1 14 unit/39 browser PASS, live PASS. Quick/studio view and isolated opt-in two-second check implemented, pending QA. Physical hardware unverified.

## 2026-12-12 integration
PR #1 eb17194 14 unit / 40 browser groups PASS 48768480902. Main independent animation revision bcb4366 preserved in integration. Chart keyboard and reverse detector handoff tests added; combined CI pending.

## C12 — 2026-12-12
Task ownership review completed, new static feature audit pending; integrated 66ab8d7 live PASS 48896151755, combined browser run 48896151846 not final at inspection. No blanket pass or production GO. See V1.6-KEYWORD-TASK-REVIEW.md.

## 2026-12-12 release handoff
9a90bec live 48897582757 PASS. Quality 48897582771: 14 unit / 42 existing browser groups passed; added first-screen/cancel group timed out at waiting for generic Stopped, while actual cancel handler sets Reading test cancelled. New test asserts explicit message, stopped capture state, released tracks, enabled restart and no saveable result; rerun pending. PR #1 closed as superseded (not merged); branch preserved. Added physical-device checklist and blank evidence CSV based on original A04/A06/A07/A08/A09/A10/A11/A12. All physical/device, independent visual, comparative and production gates remain open. No production changes.

## 2026-12-12 proportionate release decision
Latest tested 98ff864, quality 48898301359 PASS (14 unit / 43 browser), including voice entry/cancel and track release. Last app revision 9a90bec live 48897582757 PASS. Owner declined manual standard-audio testing; project-specific policy RELEASE-POLICY.md supersedes previous mandatory physical/competitor gate language. Preserve unmeasured results as NOT_TESTED; no professional certification. Material defects and automated safety/privacy/function/SEO gates remain blocking. Formal visual decision, commercial GO/exception, domain and release authorization separate. No new features, index or ads.

## V1.7 E01–E03
Added display-only Hz axis, channel selection/provenance and native slower playback. New stereo/plot/rate regressions pending. Retain proportionate release policy; no owner manual testing.

## V1.7 E04/E05/E07
3589f99 CI 48900434438 PASS and live 48900434425 PASS. Added explicit listen/match, stable candidate extrema with confirmation, and issue tracker links. New QA pending. No mandatory manual tests, domain/index/ads change. E06 deferred.

## V1.7 final automated acceptance and scope freeze
Application revision 24f0adf8b34fc32312ecbd87fc9183cb96a40a51: quality 48901220099 PASS (16 unit / 46 browser groups, 13 V1.6 task-route / 43 control checks, 12 unique H1/descriptions, 30 fragments, static build and SEO rehearsal); live 48901220042 PASS. All six planned V1.7 launch enhancements (E01–E05/E07) and twelve V1.6 principal workflows have automated evidence. E06 offline cache deferred, non-blocking. Latest lab load 27.0–30.4 ms, decoded resources 156681–172289 bytes; zero external requests in measured runs. These are local CI observations, not field speed or physical accuracy. Security audit 295 dependency entries, 0 high/critical, 4 moderate, 1 low.
No additional development required by the current launch scope. Documented limitations and optional unmeasured physical evidence remain. Production authorization, domain/identity, commercial decision, visual approval and actual production SEO/ads remain separate; no index or advertising changes.
