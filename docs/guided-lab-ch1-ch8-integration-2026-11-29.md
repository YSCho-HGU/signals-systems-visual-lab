# Guided Lab integration across Chapters 1–8
Date: 2026-11-29
Status: staged code integration; browser acceptance awaits CI results.

## Architecture decision

Do not substitute one calculator for all eight chapters. Separate (a) pedagogy and navigation, (b) guided-step presentation, (c) chapter-specific mathematics, (d) plot rendering and interactions.

Student contract: **Predict → Change → Observe → Derive/Explain → Check**.
Desktop layout keeps one full-width introduction, two adjacent interaction/observation cards, and a full-width interpretation that starts at the left. Mobile collapses into an ordered vertical flow without losing the selected values. A chapter may embed Derive within Explain rather than duplicating its main formulas.

## Implementation matrix

| Chapter | Existing mathematical/learning engine | Integrated layer | Preserved feature |
|---|---|---|---|
| 1 | ss-foundations-standard.js | universal SSGuidedLabContract stage API | native foundation lessons and plots |
| 2 | chapter 2 numeric convolution + foundations | SSGuidedLab controller and shared CSS + contract | graphical flip/shift/multiply animation |
| 3 | chapter 3 Fourier Series + foundations | SSGuidedLab controller and shared CSS + contract | FS spectrum / Gibbs / DTFS visuals |
| 4 | chapter 4 CTFT + foundations | SSGuidedLab controller and shared CSS + contract (new) | CTFT plot and equation calculation |
| 5 | Laplace canonical math and 4-step engine | non-invasive stage contract only | authoritative ss-ch5-math.js expressions and ROC behavior |
| 6 | ss-ch6-learning-flow.js and native DTFT graph engine | non-invasive stage contract only | guided 6.1 sampling and frequency updates |
| 7 | native Z-plane stage panels and bridges | non-invasive stage contract only | pole/ROC dedicated stage UI |
| 8 | native Z-transform stage panels and bridges | non-invasive stage contract only | inverse, ROC, partial-fraction interactions |

Chapters 1, 5–8 have **not** had their existing presentation engines replaced by the Ch2–4 controller; this is intentional until baseline browser QA passes.

### Shared assets

- `assets/ss-guided-lab-controller.js`: guided step state, previous/next/auto reveal, contextual settings for Chapters 2–4.
- `assets/ss-guided-lab-shared.css`: guided steps, current settings, mobile controls, responsive equation boxes for Chapters 2–4.
- `assets/ss-guided-lab-contract.js`: normalized `snapshot()`, `find(stage)`, `navigate(stage)` for every chapter; **does not replace the local lesson engine**.
- `assets/ss-foundations-standard.js`: Chapter 1–4 pedagogical layout, native 4-stage learning, math-linked explanation.
- `assets/ss-learning-bridges.js`: Chapter 5–8 continuity between concepts.
- `assets/ss-ch6-learning-flow.js`: specialized reference teaching flow for Chapter 6.1.

## QA

`npm run qa:guided`: Chapter 2–4, all 24 modules, 3 language modes, 360/390/1440px, step advancement, control settings and horizontal overflow. Total designed permutations = 24 × 3 × 3 = 216.

`npm run qa:guided:all`: all 8 chapters × 3 languages × 3 widths = 72 chapter/view combinations; detects stage contract, visible controls, overflow, page errors. This is a smoke test only, not mathematical correctness certification.

GitHub workflow: `.github/workflows/guided-lab-qa.yml`. Failure screenshots and JSON reports are uploaded where generated. The workflow's **execution/pass status has not been verified** as of this document.

## Remaining migrations and review gates

1. Obtain real browser CI report, fix baseline failures and re-run until green.
2. Verify Chapter 5 canonical math renderer with its KaTeX typesetting and ROC cases before extracting any presentation code.
3. Keep Chapter 6.1 dedicated sampling UI and validate sample/CT/reconstructed frequency mappings, unit names and sliders; reuse controller presentation only if no regression.
4. Validate Chapter 7–8 independent Z-domain step panels, responsive vertical order, and inverse results; they already implement the common stage sequence through their own views.
5. Run cross-chapter theme (white/neutral dark etc.), language switching without module reset, keyboard navigation, reduced motion, 320px mobile, and numerical graph/derivation consistency prior to treating the integration as fully accepted.

## Explicit non-goals

No forced replacement of physical simulation code. No renumbering of chapters. No iframes. No automatic resetting of the active lesson when language/theme changes.

## QA hardening (2026-11-29 follow-up)

The linked GitHub API action for commit-associated workflow runs only exposes pull-request runs. This workflow is triggered by pushes and manual dispatch, so empty responses from that action or an empty combined status list **do not prove either success or failure**. The completed browser run log and screenshot artifacts must be checked before closing all QA issues.

Changes applied:
- Shared Guided Lab controller/CSS references in Chapters 2–4 use a fresh version token to avoid stale GitHub Pages asset caches.
- Chapter 1–8 contract smoke test waits for rendered native input controls rather than checking the contract immediately after load; this avoids premature failures when progressive enhancement has not mounted its lesson yet.
- All-chapter smoke QA requires an actual Change stage and an Observe or Explain stage rather than accepting any loosely matched stage.
- Chapter 2–4 detailed QA now checks that changing a parameter refreshes the Guided Lab settings display, not only that the number of readout fields matches controls.
- GitHub Actions executes **both** QA suites even when the detailed suite fails; artifacts from both are retained and the job fails if either suite fails.
- QA job timeout raised to 35 minutes for sequential full-Chapter browser testing.

Verification status: GitHub source changes were saved, but actual push-run status and browser screenshots remain **unverified**, because the available connector does not expose push workflow runs and direct network access was unsuccessful. Do not report all browser QA cases as passed without the emitted JSON reports.
