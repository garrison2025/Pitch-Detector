# V1.3 keyword implementation audit — 2026-12-11
Source: exact 865-row V1.3 matrix supplied in conversation. Validated unique keyword and 24 fields per row. Status totals: 493 MAP, 7 CONDITIONAL, 145 DEFER, 220 EXCLUDE. All 500 MAP/CONDITIONAL rows evaluated against page text and mapped to a content/task module by deterministic lexical rules, with conservative flags from original ambiguous reasons. This is a static semantic/lexical audit, not manual 500-SERP review, no ranking or coverage guarantee. No source CSV, private metrics or full terms copied to public repo. V1.3 source statuses preserved; flags are implementation caveats, not new official business decisions. 
Exact-phrase diagnostic compares normalized title, H1, description, headings, body and FAQ before/after; it is not a coverage KPI or target to stuff keywords. All 145 DEFER and 220 EXCLUDE stay outside active SEO targeting.
| Route | Planned words | Exact phrase before | Exact phrase after | Task mapped | Reference only | Mixed / octave ambiguity | Conditional | Out-of-scope conditional |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| / | 130 | 7 | 17 | 110 | 0 | 20 | 0 | 0 |
| /note-frequency-chart/ | 176 | 16 | 19 | 138 | 0 | 38 | 0 | 0 |
| /pitch-matching-test/ | 7 | 2 | 3 | 0 | 0 | 0 | 6 | 1 |
| /vocal-range-test/ | 136 | 8 | 19 | 114 | 13 | 9 | 0 | 0 |
| /voice-hz-test/ | 32 | 6 | 10 | 18 | 14 | 0 | 0 | 0 |
| /voice-pitch-analyzer/ | 19 | 4 | 7 | 13 | 0 | 6 | 0 | 0 |
## Task modules and counts
- /: live-pitch 37; note-by-sound 39; singing-note 35; target-pitch 19
- /note-frequency-chart/: frequency-table 95; note-to-frequency 46; frequency-to-note 17; piano-frequencies 18
- /pitch-matching-test/: sing-note 3; match-target 3; practice-accuracy 1
- /vocal-range-test/: measure-range 50; range-chart 6; voice-type-reference 23; find-singing-range 51; range-calculator 6
- /voice-hz-test/: measure-voice 14; voice-depth 8; fundamental-frequency 7; voice-distribution 3
- /voice-pitch-analyzer/: live-monitor 12; session-compare 1; pitch-track 6
## Decisions
- All existing six route primaries retained (conditional match the pitch). Added useful worked examples and task-specific copy. No new URLs or keyword stuffing.
- Voice type/deep voice terms are reference only: range or F0 is not a comprehensive classification. Ambiguous frequency names require octave and tuning context. Mixed-intent terms remain for US SERP verification. Highest note game does not match safe comfortable-range training; do not target. Conditional page remains noindex.
- Actual static page schema WebApplication, without fake ratings/prices/claims; contextual task links and unique guide anchors. Production canonical, sitemap, host redirects and GSC remain gated until owner provides verified custom domain and release authorization. Preview meta and HTTP noindex retained. 
- Prior UI/QA run 48736601783 completed success, 6 unit and 16 browser test groups. This change needs fresh CI. Real hardware, final visual approval and precise SERP validation still open.

## Second-pass keyword/task review (2026-12-11)
Re-read original matrix in full: 865 distinct 24-field records, 493 MAP + 7 CONDITIONAL + 145 DEFER + 220 EXCLUDE. Every planned record assigned a mutually exclusive second-pass scope flag from its source reason and note-query wording; these flags do not overwrite V1.3 or reproduce the earlier 73 mixed flag exactly. The counts are aggregate, not a fixed-US SERP review.

```
{
  "/": {
    "task": 117,
    "weak-source": 8,
    "hold-intent": 5
  },
  "/note-frequency-chart/": {
    "task": 134,
    "octave-context": 37,
    "weak-source": 1,
    "hold-intent": 4
  },
  "/pitch-matching-test/": {
    "conditional": 6,
    "exclude-game": 1
  },
  "/vocal-range-test/": {
    "task": 96,
    "reference-only": 19,
    "hold-intent": 10,
    "weak-source": 11
  },
  "/voice-hz-test/": {
    "task": 19,
    "reference-only": 11,
    "weak-source": 2
  },
  "/voice-pitch-analyzer/": {
    "task": 14,
    "hold-intent": 3,
    "weak-source": 2
  }
}
```

Public search spot checks support note-name/octave lookup (themiddlec.com/tools/piano-key-finder, pitchhero.app/learn/note-frequency-chart-hz/), periodic microphone frequency identification (onetask.tools/media/frequency-detector/), range calculation with voice-type overlap (piano.org/tools/vocal-range-test/), live tracking (pitchdiagram.com), and distinct listen/sing practice (labs.llc/sing/ear/, rontersound.com/audio-tools-for-musicians/sing-the-note/). Not a fixed-US Google Top10 capture; mixed, weak-source and conditional terms remain subject to intent verification. No new indexable URLs. Highest-note game is not targeted. Added real pitch-class plus octave filtering, filtered CSV, nearest-note frequency, and calibrated range endpoint Hz. Expanded task copy on actual behavior and limitations. New tests pending. Private matrix not published; no change to noindex or ads.

## Third-pass search-intent triage — 2026-12-11
Reopened all 865 source rows; explicitly isolated the 46 previously flagged MAP records (24 weak original ranking evidence, 22 hold-intent). Public grouped searches and representative results, not 46 individual fixed-US Top10 SERPs; no verified rankings. Original matrix unchanged. Provisional policy: 24 weak-source terms retain contextual coverage without numeric rank credit. Of 22 hold-intent terms, 10 semantically aligned (six range/calculation/scale/interval variants and four pitch-to-note/reference variants) fit existing range and chart tasks; three voice-type variants reference-only; nine remain on hold for explicit targeting (five broad homepage terms, one ambiguous vocal calculator, three tracker variants). No new landing pages.
Counterexamples: https://www.frequencydetector.com/tone-detector/ (DTMF/multi-tone); https://pitchdetectoronline.com/frequency-detector/ (spectrum); https://appsxray.com/app/com.audiosdroid.vocalcalc (spoken arithmetic); https://apps.apple.com/us/app/vocal-pitch-monitor-track-note/id6758098531 (native tracker). Positive task examples: https://muted.io/note-frequencies/ and https://playmetronome.com/note-frequency-chart.html (note/octave/Hz); https://pitchdetectoronline.com/vocal-range-calculator/ and https://www.voicescience.org/tools/vrp/ (range/calculation); https://www.principlesofvoiceproduction.org/chapters/07/topics/clinical-and-pedagogical-issues-classification (classification reference); https://pitchdiagram.com/ (pitch trace); https://rontersound.com/audio-tools-for-musicians/sing-the-note/ and https://labs.llc/sing/ear/ (distinct listening/singing practice). Training remains conditional until fixed-US gate. Added FAQ clarification of spectrum/DTMF, voice-type limits, interval counting, G3 and B-flat lookup, and tracker limits. CI pending. No index/ad changes.
## Fourth-pass priority allocation — 2026-12-11
Recalculated from exact 865-row matrix (493 MAP only; excludes 7 CONDITIONAL). 324 MAP terms have recorded KD <=29, of which 93 have recorded CPC >=1 USD. Counts by route (MAP / low KD / both / raw volume sum of both): home 130/87/19/16120; range 136/91/65/63660; chart 176/108/1/170; voice 32/27/3/2070; analyzer 19/11/5/970. Total 93 dual threshold terms, raw volume 82990, with overlap, no acquisition guarantee. Some have weak original evidence or ambiguous intent; thresholds do not remove earlier holds. Range dominates the commercial-threshold cohort; prioritize genuine range task quality. Added independent endpoint source evidence, captured median Hz/A4/valid-frame duration and selection timestamp in report, manual edits invalidate only the edited endpoint evidence, explicit range clear, labels for tuning mismatch and unmeasured starting values. No voice-type diagnosis, extra landing pages or changes to source keyword decisions. Browser QA 48752844784 passed 12 unit / 30 browser groups including F03 contamination rejection; live 48752844740 passed. New endpoint QA pending. No individual US SERP or revenue claim.

## Fifth-pass homepage task clarity
Baseline 4809b332d passed 12 unit and 31 browser groups (48753462623), including independent measured endpoint provenance and reset, and live 48753462575 passed. Homepage note-finder/pitch-finder/pitch-check task: expose actual nearest measured note separately from display hold, current target reference, held vs nearest gauge label; use measured note as target and listen to nearest reference note. Buttons unavailable without valid input; reference playback stops capture as existing policy; no new network/storage or SEO routes. Range/analyzer shortcut uses actual observed note rather than held display. Content explains these differences without promising polyphonic recognition. New regression pending. No keyword classification changes, no fixed-US SERP or traffic claims. Preview noindex retained.

## Sixth-pass voice statistics and analyzer clarity
Voice Hz and vocal pitch monitor tasks: highest stable estimate beside lowest, captured-time voiced coverage and explicit unvoiced/uncertain duration; report and selected interval use same accounting. Captured time excludes unsampled gaps, not wall-clock coverage. No categorical voice-depth diagnosis. Paused analyzer cannot select/edit/export a segment, consistent with stopped-only workflow; new fixture tests pending. Prior homepage revision live 48753960132 passed; complete browser status checked separately. No new SEO routes, source matrix change, or production indexing.

## Seventh-pass conditional practice workflow
Strengthen matching-note task without adding routes or changing keyword decisions. Frame timing uses capture timestamp and clips to scheduled practice window; unobserved time not credited. Completed score identifies original note/duration/tolerance/A4, preserved in report and optional archive metadata, fresh capture/reset clears score display. Settings changes during async permission invalidate pending exercise, no mixed targets. New unit and browser tests pending. Independent practice route stays conditional: no fixed-US Google Top10 overlap evidence yet, so no sitemap or index permission. Existing home practice module remains available. No claim that all 7 conditional queries qualify or that new code is tested yet.

## Consolidated engineering baseline
Exact deployed 4a297d56bd7c591607379deeacb1f30ee3c296e3, run 48755009068 PASS 13 unit and 34 browser groups, live 48755003442 PASS. All six tool workflows implemented and fixture-tested. Final static intent audit adds unique H1/description, primary title ownership and cross-page fragment checks; new audit revision pending CI. No source keyword status mutation, no fixed-US per-keyword SERP validation, no index/rank/traffic claim. Conditional practice remains excluded from production rehearsal sitemap. Current release status in RELEASE.md; stop speculative scope expansion and resolve remaining evidence gates.

## V1.6 competitor enhancement
Added guided low/high confirmation and retry, explicit selected range to practice (C2–C6 bounds), detector measured Hz to converter, numeric fragment conversion link. Original matrix and 12 route inventory unchanged. C03 implemented, C08/C10 partial; new regression tests pending. No fixed-US SERP change, no index or ads. See V1.6-COMPETITOR-ENHANCEMENT.md.

## V1.6 C04/C05
Timed standardized original reading, P10/P90 and explicitly retained recent three local summaries with matching-settings group and CSV. Supports voice Hz, voice frequency and voice pitch comparison intent without demographic scores or new pages. Engineering minimum sample threshold, not validated medical standard. New QA pending; preview protection retained.

## V1.6 C06/C11
Added file playback, first-channel waveform, synchronized browser-time cursor, selected interval playback/loop, stable measured note events and CSV to existing /voice-pitch-analyzer/. Scope remains vocal pitch monitor / local file analysis, not transcription or polyphonic correction. No SEO route changes; no production indexing. New CI pending.

## V1.6 C07
Full eight-note visual scale run on existing practice module; per-note results and explicit weakest-hit retry. User needs related to match the pitch / sing the note covered without new pages. Independent practice index gate unchanged. New tests pending.

## V1.6 C01/C02
Quick detector and studio view plus optional microphone preflight support note detection and troubleshooting without new routes or changes to keyword mapping. QA pending.

## V1.6 C08–C10 integration
Added interactive octave keyboard, note presets, piano metadata, period, numeric conversion copy and reverse target handoff on existing frequency page. Preserve original 12 routes and conditional practice index policy. PR fixture passed, combined motion+quick+chart QA pending. No per-keyword fixed-US SERP claim.

## V1.6 C12 — 2026-12-12
Static route-task review and fresh grouped search spot checks documented in V1.6-KEYWORD-TASK-REVIEW.md. All source statuses preserved, no claim of per-keyword SERP verification or rankings. Automated 11 feature group presence/intent gate added to existing audit, no production index policy changes. Integrated live 48896151755 PASS; full browser CI and new static audit pending at inspection.

## V1.7 E01–E03
Linear Hz trace, selected-channel file analysis and playback speed on existing tool routes; copy updated to distinguish selected measurement channel from original playback mix. No keyword status or route changes. New CI pending.

## V1.7 E04/E05/E07
Beginner listen-and-match, free observed stable range and public issue feedback link added to existing tools. No additional keyword/page scope. Prior E01–E03 fixture and live checks passed; new QA pending.

## V1.7 final SEO regression
Application revision 24f0adf8b34fc32312ecbd87fc9183cb96a40a51: quality 48901220099 PASS (16 unit / 46 browser groups, 13 V1.6 task-route / 43 control checks, 12 unique H1/descriptions, 30 fragments, static build and SEO rehearsal); live 48901220042 PASS. All six planned V1.7 launch enhancements (E01–E05/E07) and twelve V1.6 principal workflows have automated evidence. E06 offline cache deferred, non-blocking. Latest lab load 27.0–30.4 ms, decoded resources 156681–172289 bytes; zero external requests in measured runs. These are local CI observations, not field speed or physical accuracy. Security audit 295 dependency entries, 0 high/critical, 4 moderate, 1 low.
No new routes, keyword assignments or indexing policy. Original 493 MAP / 7 CONDITIONAL / 145 DEFER / 220 EXCLUDE preserved. No fixed-US ranking claim. Production canonical/sitemap/host verification after domain confirmation.
