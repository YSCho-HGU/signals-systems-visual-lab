# Signals & Systems — Guided Lab learning standard (Chapters 1–8)

Status: design standard with Chapter 2/3 source audit, 2026-11-29. This document distinguishes implemented code fixes from planned chapter-wide adoption; it does not certify visual/device QA or full numeric regression.

## 1. Student-facing contract

For each experiment students should be able to answer five consecutive questions without navigating to a remote explanation:
1. **Predict** — What changes when *one named parameter* changes? State a direction or a qualitative effect.
2. **Change** — Adjust that one parameter; preserve other values. Show the current setting next to the interaction and derivation.
3. **Observe** — Compare at most the two or three plots central to the experiment, with clear axis names and exactly identified colors/markers.
4. **Derive** — Read a progressive equation sequence with the actual selected values, the same symbols/units as the plots, and explicitly handle zero/edge cases.
5. **Explain & Check** — Answer one graph-to-math question; reveal a concise explanation only on request.

The earlier Chapter 1–4 foundation implementation uses Predict / Change / Observe / Explain. **Derive** is a compact optional expansion within Explain, not a compulsory separate scrolling lecture. For Ch2–3 the existing Guided Derivation may remain a distinct block until consolidated; it must carry an active-settings summary and a quick link back to its controls.

### Four on-screen numbered learning cards (common layout)
1. Predict (single goal, prediction or short question).
2. Change + Observe (paired responsive cards; changing value and chart remain near each other).
3. Derive / Why? (stepwise formula, live substitution, boundary/exception, optional detail).
4. Explain / Transfer (interpretation, mini-checkpoint, next experiment link).

**Important distinction:** Numbers 2 and 3 here denote *learning cards*, whereas the established 1/2&3/4 site grid may group the Change and Observe cards side by side. The conceptual stages and grid placement must not be confused. In the page rendering standard, use one full-width intro, two related cards side by side, and a final full-width explanation starting on the left.

## 2. Educational review: Chapter 2 (9 guided modules)

| Module | Formula and graph invariant | Student checkpoint | Audited caution |
|---|---|---|---|
| impulse | Each input sample x[k] scales and shifts h[n-k]; sum is y[n] | Change k including negative x[k] | Repeated x[k] explanations should be limited to one prompt |
| dtflip | Hold output n fixed; flip/shift h[n-k] on k-axis, multiply and sum valid overlaps | List k with both factors nonzero | Geometric intermediate positions are not fractional-sample convolution |
| support | start = nx+nh, end = nx+Lx-1+nh+Lh-1, nominal length Lx+Lh-1 | Predict when support extends | A nominal convolution index interval is not always the *exact nonzero support* if cancellation occurs |
| ctrect | overlap length max(0,min(A,t)-max(0,t-B)) | Compare t before/inside/after overlap | Endpoints of rectangular pulses have zero measure; empty intersection must not be shown as reversed interval |
| ctexp | for t≥0, (exp(-at)-exp(-bt))/(b-a); when a=b, t exp(-at) | Set a=b then vary t | Avoid numerical cancellation in nearly equal-rate computation |
| rc | pulse response s(t)-s(t-T), s(t)=(1-exp(-t/tau))u(t) | Increase tau at fixed T | 63.2% is the *step* response at tau, not every pulse-end value |
| average | h[k]=1/M, sum h=1, y[n] averages n through n-(M-1) | Compare smoothing vs group delay | (M-1)/2 is the *linear-phase group delay*, not an unconditional peak delay for every signal |
| network | cascade: h1*h2; parallel: h1+h2 | Change topology with same input | Keep both branch and equivalent curves on common axes |
| stability | causal iff h[n]=0 for n<0; BIBO iff sum abs(h[n]) finite | Contrast one-sided, two-sided, accumulator, advance | Finite partial-sum graphs alone never prove convergence |

## 3. Educational review: Chapter 3 (7 guided modules)

| Module | Formula and graph invariant | Student checkpoint | Audited caution |
|---|---|---|---|
| harm | cos harmonic gives a+2=(A/2)exp(jphi), a-2=(A/2)exp(-jphi) | Change phase holding A | Spectral magnitudes stay fixed but coefficient phases change |
| rectfs | a_k=(tau/T)sinc(k*pi*tau/T), sinc(0)=1 | Predict a0=tau/T | Signed coefficient plot is not magnitude spectrum |
| gibbs | finite odd-harmonic sum; discontinuity midpoint | Compare M=4,10,30 | Overshoot fraction 8.949% is asymptotic relative to jump height |
| shift | b_k=a_k exp(-jk omega0 t0) | Change delay without modifying pulse width | Phase of a zero coefficient is undefined |
| dtfs | coefficients periodic in k with N, a0=L/N | Verify k and k+N | A sum over one period, not a CT integral |
| filter | b_k=H(jk omega0)a_k | Compare k=1 and k=3 gain | A cosine amplitude is twice each nonzero conjugate-pair coefficient magnitude |
| midpoint | Changing x(0) alone does not change Fourier coefficients | Set point value 0 versus 10 | Fourier sum converges to the midpoint, not assigned point value |

## 4. Implementation requirements

**Single source of parameter truth:** all controls, readouts, math steps, and plots use the same state object; avoid independent constants in narrative text.

**Math:** each step provides a general symbolic formula → substituted values → numeric/physical interpretation; flag degenerate cases (no overlap, equal decay rates, zero Fourier coefficient). Use MathML or accessible KaTeX, not raw pseudo-equation text; long lines scroll *within* the equation card.

**Avoid duplication:** one goal in Predict; one action in Change; one visual cue per graph in Observe; one why/explanation in Derive; one transfer test in Explain. Do not copy the same paragraph into the intro, chart description, derivation and checkpoint.

**Mobile:** 320/360/390/430px viewport checks, graph viewport bounds, no body horizontal scroll, 44px interactive targets, context visible by anchor or compact summary, distinct contrast in white/dark themes. Desktop must preserve 2-column paired control/plot when space permits.

**Language and theme:** Mixed = English then Korean, English = only English, Korean = only Korean; changing language must not reset active module or controls. Current state, equation, chart, legend, and prompt use identical symbols/units in all modes. Check all five themes and reduced-motion preference.

**Accessibility:** keyboard tabs, visible focus, alt/aria text for changing visual meaning, non-color-only labels, graph legends, and accessible current progress.

**QA gates:** (a) symbolic identities and edge cases, (b) numerical output versus plotted data, (c) live control → active setting → equation, (d) desktop/mobile layouts, (e) three languages/five themes, (f) navigation/resets, (g) reduced motion; independently mark PASS/FAIL/NOT TESTED. Do not label site-wide acceptance complete on code review alone.

## 5. Chapter-wise adoption map

| Chapter | Conceptual observation | Essential change → conclusion |
|---|---|---|
| 1 Signals & Systems | signal transformations, energy/power, basic properties | manipulate time/amplitude → identify property |
| 2 Convolution / LTI | overlap, input samples, impulse response | change shift/index/filter → output contribution |
| 3 Fourier Series | periodic waveform and discrete line coefficients | change duty/phase/M → amplitudes/phase/partial sums |
| 4 CTFT | time/frequency dual descriptions | change duration/shift → bandwidth/phase |
| 5 Laplace | poles, ROC, time-domain behavior | hold expression, change ROC → different valid signals |
| 6 DTFT / sampling labs | CT-to-DT frequency and reconstruction | change f and fs → distinguish actual/digital/alias frequency |
| 7 Z-transform | pole-zero structure and ROC | alter poles/ROC → impulse response and stability |
| 8 Transform applications / system analysis | system equation, response and ROC | change model assumptions → consistent H(z), ROC and h[n] |

The final module inventory and section names must be taken from each chapter's actual live code rather than this conceptual map. Start adoption with Chapter 2/3, validate Chapter 6.1 as reference implementation, then migrate all remaining chapters incrementally.

## 6. Code changes made during this audit

- Chapter 2: continuous rectangular overlap boundaries and no-overlap notation; linear-phase FIR terminology; escaped inequality in BIBO criterion.
- Chapter 3: explicit a_-2 conjugate; zero-coefficient phase caveat; sinc(0)=1; clarity on DTFS period.
- Previously completed in Chapters 2/3: live settings summary by derivation; links back to controls; mobile wrapping, 2-column buttons, equation scrolling.

## 7. Verification status

Static source inspection: completed across nine Chapter 2 and seven Chapter 3 guide definitions and their interactive control ranges. Mathematical edge-case corrections above: committed. Executed browser visual regression, simulated student interaction, device-specific screenshot QA and full plot-vs-equation numeric tests: **NOT TESTED** in this audit, and required before calling the 1–8 rollout complete.
