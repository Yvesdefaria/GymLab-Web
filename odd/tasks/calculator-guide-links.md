# Calculator-guide reverse links

## Objective

Complete the calculator ↔ guide link pair by adding one contextual link from each matching guide to its calculator, in both locales.

## Problem and why

The calculators now link to the guides that explain their metric. The reverse path is missing: a reader who lands on a guide cannot open the calculator from the prose. The PLAN Phase 4 bullet requires both directions.

## Scope and constraints

- Add one contextual link per guide, in the body prose, using the correct locale route:
  - `src/content/articles/es/repeticion-maxima.md` → `/es/calculadora-1rm/`
  - `src/content/articles/en/calculate-one-rep-max.md` → `/en/one-rep-max-calculator/`
  - `src/content/articles/es/cuanta-energia-calorias-necesita-nuestro-cuerpo.md` → `/es/calcular-calorias/`
  - `src/content/articles/en/daily-energy-needs.md` → `/en/calorie-calculator/`
  - `src/content/articles/es/quieres-perder-grasa-no-solo-perder-peso.md` → `/es/calculadora-imc/`
  - `src/content/articles/en/lose-fat-not-weight.md` → `/en/bmi-calculator/`
- Place each link where the prose naturally refers to the calculation; keep the existing meaning and tone. Do not add a second link to the same calculator in the same article.
- Do not edit the calculator pages or i18n copy already shipped in CD-1.
- Keep neutral/professional Spanish and en-GB English. `check:copy` must stay green.
- Add a build-output assertion in `scripts/check-i18n.mjs` that each guide page contains its calculator href.
- No new dependency, no analytics, no layout changes.

## Authorized scope

- `src/content/articles/es/repeticion-maxima.md`
- `src/content/articles/en/calculate-one-rep-max.md`
- `src/content/articles/es/cuanta-energia-calorias-necesita-nuestro-cuerpo.md`
- `src/content/articles/en/daily-energy-needs.md`
- `src/content/articles/es/quieres-perder-grasa-no-solo-perder-peso.md`
- `src/content/articles/en/lose-fat-not-weight.md`
- `scripts/check-i18n.mjs`
- `PLAN.md`
- `odd/tasks/calculator-guide-links.md`

## Route and trigger

- Route: delegated direct, one bounded writer.
- Trigger: six bilingual content files plus a build-output assertion form one cross-link unit.
- TDD: add the assertion first and observe RED because the links are absent.

## Checklist

- [x] **CGR-1** — Add the six guide→calculator links and enforce them in the build gate.

## Acceptance criteria

- Each of the six guides contains exactly one link to its matching calculator in the same locale.
- The link is inside the article body, not the header, footer or related-guides section.
- `check:copy` and `check:i18n` stay green; `npm run verify` passes.

## Checks

- TDD red: add the assertion to `scripts/check-i18n.mjs`, run `cmd /c "npm run build && npm run check:i18n"` and confirm the six missing links fail.
- Task closure: `npm run verify` (`check:copy`, build, then `check:i18n`).
- Runtime: open one Spanish and one English guide; confirm the link resolves and is keyboard-focusable.

## Progress

- Started after `ed50ffa` (calculator depth).
- Added the six-pair gate in `scripts/check-i18n.mjs`. The first whole-page version passed before
  the links existed because the header Explore panel already links every calculator on every page;
  the check now slices `.article-body`, so only the guide's own prose link counts.
- RED: `40679/40683 i18n checks passed — 4 failed`, the calories and BMI pairs. The two 1RM guides
  already carried their body link from `2705cea`, so the gate passed for them.
- Added the four missing body links (`cuanta-energia`, `daily-energy-needs`, `quieres-perder-grasa`,
  `lose-fat-not-weight`). GREEN: `40683/40683 i18n checks passed`.
- `npm run verify`: `40137/40137 copy checks passed`, 1,592 pages built, `40683/40683 i18n checks passed`.
- Runtime at 1280×900 with Astro preview: the ES guide `/es/quieres-perder-grasa-no-solo-perder-peso/`
  exposed one visible, focusable body link to `/es/calculadora-imc/`; the EN guide
  `/en/lose-fat-not-weight/` did the same for `/en/bmi-calculator/`. Enter opened each calculator
  with HTTP 200. Preview PID stopped; port 4321 has no listeners.
- `git diff --check` clean. No frontmatter changed. No commit.

## Next step

Parent inspects and commits CGR-1 as the cross-link work unit.
