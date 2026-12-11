# Physical-device and independent release acceptance
2026-12-12 | V1.6 | NOT_TESTED unless individual evidence is recorded.

Basis: Traffic-Site-Playbook research/2026-12-11-pitch-detector-complete-build-plan-v1.2.md, especially A04/A06/A07/A08/A09/A10/A11/A12. This is the execution checklist, not a waiver or test result. Record exact deployed build from https://pitch-detector.pages.dev/build-info.json. Keep raw personal recordings private and local; do not commit device identifiers, account details or voice recordings to this public repo.

## Current evidence and revision boundary
- b7b59b7 passed 14 unit / 42 browser, 13 task-route and 43 control checks (48896760706); live 48896760682 passed.
- 9a90bec deployed exactly (48897582757); 48897582771 passed 14 unit, 42 existing browser groups and static checks, but new voice reading first-screen/cancel group failed waiting for generic "Stopped" instead of the actual explicit "Reading test cancelled" status. Corrected test checks actual text, stopped capture state, ended tracks, enabled restart and no saveable result; rerun pending.
- PR #1 closed as superseded by 66ab8d7, not merged via the PR. Its history/branch remains.
- Browser fixtures, lab loading, worker timing and virtual-device endurance do not certify physical accuracy or latency.

## Device coverage (all initially NOT_TESTED)
| Platform / browser | Built-in mic | External wired/USB | Bluetooth if supported | Quiet / noisy speech | Lifecycle |
|---|---|---|---|---|---|
| Windows Chrome | NOT_TESTED | NOT_TESTED | NOT_TESTED | NOT_TESTED | NOT_TESTED |
| Windows Edge | NOT_TESTED | NOT_TESTED | NOT_TESTED | NOT_TESTED | NOT_TESTED |
| macOS Safari | NOT_TESTED | NOT_TESTED | NOT_TESTED | NOT_TESTED | NOT_TESTED |
| iOS Safari | NOT_TESTED | NOT_TESTED | NOT_TESTED | NOT_TESTED | NOT_TESTED |
| Android Chrome | NOT_TESTED | NOT_TESTED | NOT_TESTED | NOT_TESTED | NOT_TESTED |

For every run record build, OS/browser versions, general device/mic category, sample rate, response window, A4, gate/clarity, approximate source distance, environment, and whether device audio processing is enabled. No personally identifying device serial or device ID. Inaccessible device/format remains NOT_TESTED; do not infer support from another platform.

## First-pass practical smoke test (six tools)
1. Detector: permit microphone only after explicit action; sustain one comfortable single pitch, switch quick/studio without capture restart, pause/stop/reset, verify correct source label. Run separate preflight, confirm it releases input and no measurement is saved. Deny permission then retry. Use the same detected note in converter.
2. Range: capture and confirm each endpoint, retry one without replacing the other, reject low > high, label manual selections; transfer only compatible comfortable bounds to practice.
3. Chart: select A4=440, C4 about 261.626 Hz, A5=880 Hz; verify MIDI/piano index, octave and pitch-class filters, link reopening at A4=442, invalid frequency, and tone playback. No automatic capture on handoff.
4. Voice: read for 10/15/30 seconds; cancel one test, check input released; retain eligible measurements only, compare matching settings, export and clear; insufficient voiced time must not be eligible. No sex, identity or clinical inference.
5. Analyzer: import a locally generated mono WAV, verify time cursor and playback, seek/loop known interval, note events and raw-versus-edited data; check corrupt, unsupported, over-limit and interrupted import; verify memory behavior on actual mobile devices. Native/decoded duration mismatch must not imply sample-accurate sync.
6. Practice: single note, continuous scale, interrupted run and retry, range limits, reference playback separated from scoring, missing samples not credited; CSV/report labels and partial results. Stop if singing is uncomfortable.

## A04 quantitative single-tone evidence
Use locally generated and independently known single tones. Where the hardware allows, test the original frequency grid (55, 65.4, 70, 82.4, 220, 440, 880, 1200, 1568, 2000 Hz), 44.1/48 kHz, multiple comfortable signal levels and harmonic fixtures, each supported response mode. Report unsupported source or audio path separately rather than treating it as a detector failure or silently excluding it. For physical speaker-to-microphone tests record source conditions and truth calibration limitations. Do not label arbitrary human singing as exact ground truth.
- Predefine clean labeled steady-state windows; include all such windows in the denominator and count uncertain/missing predictions as failures of coverage.
- For valid predictions calculate signed cents = 1200 log2(measured/reference); report valid-count, absolute-error <=5c and <=10c, octave errors and both total-window success ratios. Original target: coverage >=95%, <=5c among valid predictions >=95%, <=10c among valid predictions >=99%. Explicitly report failed and missing windows; these thresholds are original engineering targets, not a certified accuracy claim.
- Do not apply clean-tone thresholds to polyphonic inputs. Keep noise, clipping, glide, vibrato, missing fundamental and real octave jumps as separate strata with uncertainty and error counts.
- For real human speech/singing, compare independent pitch annotation/reference where available; otherwise log comfort, usability, stability and limitations, not invented numerical accuracy.

## A10 physical latency
Target: end-to-end p95 <200 ms on typical real devices, from physical sound onset to first corresponding visible valid pitch. Use an independently timed, synchronized audio/video reference with known timing resolution (or equivalent calibrated measurement equipment). Record onset/first stable display timestamps and missed transitions. Repeat transitions across low/mid/high registers; proposed minimum 30 per device/configuration, not a replacement for the original gate. Report sample count, missing detections, median, nearest-rank p95 (ceil(0.95*n) sorted), measurement resolution and uncertainty. Do not silently discard misses or treat demo latency, worker round trip, event-handler time or simulated timing as end-to-end measurements. If synchronized measurement is unavailable mark NOT_TESTED.

## A06 / A07 / A09 / A11
- Real hardware: ten-minute continuous capture, 30 start/stop cycles, permission ignored/denied, input switch, unplug, background/tab hide, system interruption, Bluetooth reconnect if available. Verify capture indicator, track release and absence of stale samples. Prior 600.083 s virtual run is separate evidence.
- File/storage: test actual mobile memory pressure and quota failure, unsupported decoder, archive version/duplicate/clear, CSV export, PNG actual plot, printing without clipping (including mobile/desktop where available). Never require publishing personal recordings.
- Accessibility: keyboard/focus, screen reader, zoom, text contrast, normal/reduced motion, portrait/landscape, reachable Stop during capture and readable results; capture dated screenshots at actual device dimensions. Independent V3 visual reviewer approval remains a separate gate.
- Production-only: canonical/sitemap/redirect, GSC, privacy/CSP/CMP, advertising isolation and real network review cannot be marked passed by preview tests.

## A12 same-input competitor comparison
Original plan requires at least Online Mic Test, Pitch Detector, Pitch Lama. Confirm availability and permission first. Use the same local generated single tones and consented local human voice, same device/browser/room/input and comparable settings. Alternate order, repeat measurements; distinguish feature unavailable from a failed measurement. Record start steps, correct note counts, wrong-octave counts, uncertainty/low-signal handling, measured latency when equipment supports it, repeated tests and export. Do not transmit a personal recording to a third party without permission. Record competitor URL/date, build/settings if known, input ID, actual result, and evidence. All competitors remain NOT_TESTED until actual evidence exists; no inferred comparative ranking. See evidence template.

## Release decision
Only after source-plan acceptance, independent visual approval, real hardware evidence, commercial GO or explicit owner exception, domain and production/ads gates. This checklist does not authorize release, indexing or ads. Store only de-identified aggregate results and approved evidence; missing evidence remains open. Use PASS / FAIL / NOT_TESTED / NOT_APPLICABLE with a reason, reviewer and exact revision. NOT_APPLICABLE requires explicit explanation; do not count it as PASS.
