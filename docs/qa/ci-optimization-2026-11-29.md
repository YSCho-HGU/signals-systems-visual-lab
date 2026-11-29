# Signals & Systems GitHub Actions CI optimization
Updated: 2026-11-29

## Policy

- PRs: run only targeted browser/math jobs for files changed in the PR.
- `main` pushes: run relevant focused jobs, not every browser suite for every source edit.
- Full visual accessibility/regression audit: nightly at 18:00 UTC (03:00 KST) or manually via workflow_dispatch.
- Cancel superseded runs from the same PR/ref within each workflow, while preserving independent workflows.
- Retain correctness checks: do not treat skipped tests as PASS.

## Workflow responsibilities

| Workflow | Automatic triggers | Scope / optimization |
|---|---|---|
| `guided-lab-qa.yml` | relevant PRs and main pushes | Chapter 2–4 detailed tests only if Ch2–4, foundation, or shared guided code changed; smoke for Chapter 1 & 5–8 (Chapter 2–4 are already covered by detailed tests when applicable); npm cache |
| `ch7-1-e2e.yml` | Ch7 native lesson, dedicated assets/test changes on PR or main | Removed unfiltered PR trigger and unrelated index change; added chapter7.html trigger; concurrency cancellation and npm cache |
| `ch5-math-qa.yml` | Ch5-specific changes on PR or main | focused eight-lab canonical math checks; concurrency, npm cache |
| `dft-fft-regression.yml` | DFT-FFT-specific changes on PR or main | main-only push events, concurrency, npm cache |
| `phase0-ss-baseline.yml` | learning path/catalog/baseline source changes on main or manual | removed every `assets/**` change trigger; concurrency, npm cache |
| `visual-audit.yml` | nightly 03:00 KST or manual | full 248 screenshot/evidence/contrast gates kept intact, but no longer run after each unrelated asset/test change; npm cache |

The full visual report and dashboard update now run nightly rather than after each source push. A release owner may run the workflow manually to certify a release sooner. PRs affecting Chapter 6 or 8 retain the lightweight Guided Lab contract smoke; the exhaustive visual audit is not a required PR gate.

## Deduplication

Previous Guided Lab tests opened the same Chapters 2–4 for both the detailed per-module suite and the eight-chapter basic smoke. The CI invocation now restricts smoke to Chapters 1, 5, 6, 7, 8 (5×3 languages×3 widths = 45 page cases rather than 72), and the detailed suite verifies the common learning-stage contract for each Chapter 2–4 module.

`npm run qa:guided:all` retains its default all-eight-chapter behavior for manual/standalone use; only CI passes `SS_GUIDED_CONTRACT_CHAPTERS=1,5,6,7,8`.

A GitHub Script compares changed filenames and skips the detailed 24-module suite when changes do not involve Chapters 2–4, the shared Guided Lab, Foundations, the detailed test, package manifest, or its workflow. If changed-file discovery fails it defaults to running the detailed tests rather than skipping required coverage.

## Cost assumptions, not measured savings

- Reduced scoped smoke browser coverage from 72 to 45 page/viewport/language combinations (37.5% fewer page cases in that suite).
- For unrelated Chapter 5–8 updates the detailed Chapter 2–4 suite is skipped.
- Full visual audit (45-minute timeout) no longer starts on every push; it runs daily/manual.
- Cached npm package downloads are reused by workflows with the same package manifest.

Actual elapsed time reductions must be calculated from completed workflow runs; none are asserted here.

## Known QA failures remain

As of the last inspected Guided Lab run, mobile horizontal overflow failures remain in Ch2–4 and Ch7. CI optimization does not suppress those failures. The nightly visual audit retains its own quality gates. Monitor and address them separately before release.

## Validation

Workflow YAML/source changes were saved through the connected GitHub repository. A PR-based validation path exists at PR #16. At the time of this document's creation, the newly optimized workflow had not yet yielded a completed test log; maintain validation status as NOT VERIFIED until a completed run is inspected.
