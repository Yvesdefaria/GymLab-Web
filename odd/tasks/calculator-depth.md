# Calculator depth

## Objective

Grow the three bilingual calculator pages to at least 800 words of useful prose each, with a definition, formula, worked example, comparison table, 4–6 FAQs and a contextual link to the matching guide.

## Problem and why

The calculators are the only link-earning assets and currently run 203–241 words. They answer the formula but not the questions a reader brings: what the number means, where the formula comes from, when it misleads and how to compare it with an alternative.

## Scope and constraints

- Keep each calculator's existing form, live result, JSON-LD, canonical and route unchanged.
- Add prose sections inside the existing `.calc-page__prose` block: definition, formula and variables, worked example with concrete numbers, comparison table, 4–6 FAQs and the existing limits.
- Target at least 800 visible prose words per calculator page in each locale. Count only the calculator prose block, not the header, form or footer.
- Use the existing formulas and numbers from `src/lib/calculators.ts`; do not invent a new formula.
- Comparison tables:
  - BMI: BMI vs waist-to-height ratio vs body-fat percentage, with what each one answers and its limits.
  - 1RM: Epley vs Brzycki vs a direct test, with the rep ranges where each estimate is safer.
  - TDEE: Mifflin-St Jeor vs Harris-Benedict and the activity multiplier, with an explicit “estimate, then adjust with the scale” note.
- Add one contextual link from each calculator to its matching guide:
  - 1RM → `/es/repeticion-maxima/` · `/en/calculate-one-rep-max/`
  - Calories → `/es/cuanta-energia-calorias-necesita-nuestro-cuerpo/` · `/en/daily-energy-needs/`
  - BMI → `/es/quieres-perder-grasa-no-solo-perder-peso/` · `/en/lose-fat-not-weight/`
  Use `localePath`/`ROUTES` or a locale-relative helper so the link never doubles the prefix. The reverse guide→calculator links are a separate subtask.
- Spanish copy stays neutral/professional with no voseo or regionalisms; English stays en-GB and idiomatic.
- No medical diagnosis claims, no supplement or brand promotion, no external links, no new dependency, no analytics, no content-article edits.
- Preserve the existing disclaimers and add a short “when not to use it” note where needed; do not present the calculator as a clinical tool.

## Authorized scope

- `src/i18n/es.ts`
- `src/i18n/en.ts`
- `src/pages/[lang]/calculadora-imc.astro`
- `src/pages/[lang]/calculadora-1rm.astro`
- `src/pages/[lang]/calcular-calorias.astro`
- `scripts/check-i18n.mjs`
- `PLAN.md`
- `odd/tasks/calculator-depth.md`

## Route and trigger

- Route: delegated direct, one bounded writer.
- Trigger: three bilingual content surfaces, shared i18n types, page templates and a build-output word-count gate form one coordinated content unit.
- TDD: add the per-calculator word-count and required-section assertions first; observe RED on the current 203–241-word pages, then write.

## Checklist

- [x] **CD-1** — Expand the three calculators to 800+ words each and enforce the depth and guide link in both locales.

## Acceptance criteria

- Every one of the six calculator pages has at least 800 words in the prose block.
- Each page has a definition, formula with variables, a worked example, a comparison table, 4–6 FAQs and a limits section.
- Each page links once to its matching guide in the same locale.
- Existing numbers/results still work and the calculator JSON-LD, canonical and routes are unchanged.
- `npm run verify` passes.

## Checks

- TDD red: add the assertions to `scripts/check-i18n.mjs`, run `cmd /c "npm run build && npm run check:i18n"` and confirm the current pages fail the 800-word threshold.
- Task closure: `npm run verify` (`check:copy`, build, then `check:i18n`).
- Runtime: inspect each calculator at 360 and 1280 for wrapping, table overflow and focus order; no page-level horizontal scroll.
- Copy gate: `check:copy` must stay green; Spanish neutral, English en-GB.

## Evidence

### RED (gate first, before any production copy)

- Extended `scripts/check-i18n.mjs` with 10 assertions per calculator route: 800+ prose words, the six
  section markers, one comparison table, 4–6 `data-calc-faq` disclosures and the matching guide link.
- `cmd /c "npm run build && npm run check:i18n"`: **40,617/40,677, 60 failed** (10 assertions × 6
  routes). Prose word counts at RED: ES 1RM 127, EN 1RM 119, ES BMI 104, EN BMI 102, ES calories 105,
  EN calories 104.

### GREEN (implementation)

- `cmd /c "npm run build && npm run check:i18n"`: **40,677/40,677**, exit 0.
- Prose word counts after the copy, using the same extraction as the gate: ES 1RM **924**, EN 1RM
  **871**, ES BMI **892**, EN BMI **844**, ES calories **868**, EN calories **821**.
- Each page renders six marked sections (`data-calc-section`), one table inside a keyboard-focusable
  scroll region, five `<details data-calc-faq>` FAQs and one same-locale guide link.
- Implementation: `definition`, `guide`, `formula`, `example`, `comparison` and `faq` keys added to
  `calc.oneRepMax`, `calc.imc` and `calc.calories` in both dictionaries; the three pages render
  explicit sections inside the existing `.calc-page__prose` block. Forms, live results, JSON-LD,
  canonical and the CTA/trust block are untouched.
- Runtime finding fixed before closure: a grid item defaults to `min-content` width, so the 44 rem
  table widened the page to 726 px at a 360 px viewport. `.calc-page__prose > section { min-width: 0 }`
  keeps the scroll inside `.calc-page__table`.

### Verification

- `npm run verify`: `check:copy` **40,137/40,137**, build **1,592 pages**, `check:i18n`
  **40,677/40,677**, exit 0.
- Runtime (Python Playwright, `astro preview`, six routes at 360 and 1280): **162/162** checks, exit 0.
  Visible prose words with every FAQ open matched the gate; no page-level horizontal overflow at
  either width; the table fits at 1280 and scrolls with arrow keys inside its region at 360; all five
  FAQs toggle with Enter and Space; tab order runs forward and reaches the guide link, the table
  region and every FAQ in order. Preview stopped; port 4321 has no listener.
- `git diff --check`: clean (only the repo's LF→CRLF warnings).

## Progress

- Started after `d110662` (CTA clarity).
- CD-1 implemented on `feat/article-structured-data`; no commit yet, so the change is branch-only and
  pending delivery.
- Authored diff before these doc edits: 6 files, 955 insertions / 43 deletions. Over the 400-line
  review budget as one content unit; it was not split because the six bilingual pages share one gate
  and one i18n type change.

## Next step

- Parent session: inspect the diff and commit this content unit separately.
- Reverse guide→calculator links remain a separate subtask and stay unticked in `PLAN.md`.
