# App calculators copied read-only

## Objective

Bring the nine pure calculators from `ProyectoGymLab/gymlab-app` into the web repo without modifying the app, and lock their behavior with web-owned vectors and a parity/regression gate.

## Why this shape

The app-side Fase 146 is still **0/4** and does not ship `calculators.vectors.json`. The owner authorized reading the app but **not modifying it**, and implementing what is needed in the web. Therefore the nine function files are copied verbatim (only import specifiers changed), and the vectors are authored in the web from the copied behavior. This is a documented deviation from “copy the app vectors verbatim”: there are no app vectors to copy yet.

## Scope and constraints

- Source: `ProyectoGymLab/gymlab-app/src/domain/calculators/` at app HEAD `d32e7497` (read 2026-11-28). The app worktree had unrelated local changes; only the calculator files were read.
- Copy `bodyComposition`, `converter`, `imc`, `macros`, `navy`, `oneRepMax`, `plates`, `tdee`, `water` verbatim. Add the minimal `types.ts` and the `prs.ts` subset (`MAX_E1RM_REPS`, `estimate1RMValue`, `estimate1RM`) used by them.
- Change only import specifiers and the minimal local type/dependency surface. Do not change formulas, rounding, thresholds or labels.
- Author `src/data/calculators.vectors.json` in the web with at least three cases per calculator, including zero/negative/edge cases.
- Add `scripts/check-calculators.mjs` and `npm run check:calculators`; include it in `npm run verify` before the build.
- Do not edit article content, pages or the app repo. The six new calculator pages are the next Phase 9 unit.
- No new dependency.

## Authorized scope

- `src/lib/app-calculators/`
- `src/data/calculators.vectors.json`
- `scripts/check-calculators.mjs`
- `package.json`
- `PLAN.md`
- `odd/tasks/app-calculators.md`

## Route and trigger

- Route: delegated/inline library unit (app is read-only).
- Trigger: nine copied modules, one vector file and a parity gate form one code unit.
- Test: `node scripts/check-calculators.mjs`; `npm run verify` includes it.

## Checklist

- [x] **AC-1** — Copy the nine pure calculators read-only, add the web vectors, and enforce the parity/regression gate. Commit `3a5e38f`.

## Acceptance criteria

- `src/lib/app-calculators/` contains the nine function files plus the minimal `types.ts`/`prs.ts`.
- `src/data/calculators.vectors.json` has ≥3 cases per calculator and records the app source/commit.
- `npm run check:calculators` passes; `npm run verify` stays green.
- The app repo is untouched.

## Checks

- `node scripts/check-calculators.mjs` → expected count and pass.
- `npm run verify` → exact counts.

## Progress

- App files read at HEAD `d32e7497`; no app file was written.
- Nine files copied; imports adjusted to local `.ts` specifiers; minimal types/prs added.
- 63 vectors across 9 calculators; `node scripts/check-calculators.mjs` passed.
- `npm run verify` passed with `check:calculators` in the chain: 40,137 copy checks, 787 route pairs,
  32 Astro files, 63 calculator vectors, 1,592 pages, 40,684 i18n checks.
- Work-unit commit `3a5e38f` (`feat(calculators): copy app formulas and vectors`).
- **Navy deviation (owner-approved 2026-11-29).** The app converts cm to inches before applying the
  495/1.0324/0.19077/0.15456 constants, which are the metric form, so it underestimates body fat
  (12.0% where the metric formula gives 18.4% on 180/40/90). `navy.ts` now uses centimetres and the
  navy vectors were recomputed; the app still carries the bug (left untouched) and needs the same
  fix. Every other function keeps verbatim parity.

## Next step

Commit AC-1, then build the six missing calculator pages from the copied functions.
