# Water intake calculator page

## Objective

Ship the first Phase 9 page: a bilingual daily-water calculator using the app's copied `calcDailyWater` and `calcVasosAgua` functions, with the same calculator contract as the existing three pages.

## Slugs

- ES: `/es/calculadora-agua/`
- EN: `/en/water-intake-calculator/`

## Scope and constraints

- Use `src/lib/app-calculators` (`calcDailyWater`, `calcVasosAgua`); do not reimplement the formula.
- Add `water` to the core route registry and calculator cards:
  `src/i18n/index.ts` (`RouteId`, `ROUTES`, `CALC_ROUTE_IDS`), both dictionaries (`calc.water`, `calculators.items[3]`), `Header.astro`, `search/[lang].json.ts`, and `Calculators.astro` (`01—03` → `01—04`, grid adapts to four cards).
- Add the ES page and the EN wrapper. Use the existing calculator page contract: form, server-rendered seed result, client recalculation, JSON-LD (`WebApplication` + `BreadcrumbList`), canonical/hreflang, CTA and trust line.
- Inputs: weight (kg) and exercise minutes (optional). Outputs: litres/day and glasses of 250 ml.
- Prose inside `.calc-page__prose`: definition, formula and variables (30 ml/kg + 0.6 L per exercise hour), worked example, comparison table (water needs vs thirst/urine colour vs sports drinks), 5 FAQs and limits. Target 800+ prose words per locale; use the same section markers as the existing depth gate.
- Guide link: `/es/agua-hidratacion-deporte/` + `/en/hydration-for-training/`.
- Keep neutral/professional Spanish and en-GB English. No medical diagnosis claims; state that needs vary with climate, sweat and health.
- Add the route to `check:i18n` core `PAGES`/`ROUTES`, `CALC_PAGES` depth assertions and `CALC_ROUTES`; add both URLs to `public/llms.txt` and its gate list.
- No new dependency, no analytics, no article edits.

## Authorized scope

- `src/i18n/index.ts`
- `src/i18n/es.ts`
- `src/i18n/en.ts`
- `src/pages/[lang]/calculadora-agua.astro`
- `src/pages/en/water-intake-calculator.astro`
- `src/components/Header.astro`
- `src/components/sections/Calculators.astro`
- `src/pages/search/[lang].json.ts`
- `scripts/check-i18n.mjs`
- `public/llms.txt`
- `src/styles/calculator.css` (shared chrome extracted from the BMI page)
- `PLAN.md`
- `odd/tasks/water-calculator.md`

## Route and trigger

- Route: delegated direct, one bounded writer was planned.
- Trigger: a new bilingual page, route registry, navigation/search integration and gate coverage form one page unit.
- Deviation: the writer launch was denied, so WATER-1 ran inline under the same scope.
- TDD: add the route/gate entries first, observe the missing page fail, then implement.

## Checklist

- [x] **WATER-1** — Ship the bilingual water calculator page, route/nav/search integration and gate coverage.

## Acceptance criteria

- Both URLs build, render the form and seed result, and recalculate on input.
- The page has 800+ prose words, the six section markers, one table, 5 FAQs and the guide link per locale.
- Header, landing calculators, search index and `llms.txt` include the page.
- `npm run verify` passes; no existing calculator behavior changes.

## Checks

- TDD red: add routes/gates, run `cmd /c "npm run build && npm run check:i18n"`, confirm the missing page fails.
- Closure: `npm run verify`.
- Runtime: `/es/calculadora-agua/` and `/en/water-intake-calculator/` at 360 and 1280; change weight/minutes, confirm litres/glasses, no overflow, keyboard order.

## Progress

- Slugs approved by owner on 2026-11-28. App functions copied read-only in commit `3a5e38f`.
- WATER-1 shipped in commit `df6e192`. Red first: with the route and gate entries in place and no
  page, `check:i18n` crashed on `ENOENT src/content/articles/es/calculadora-agua.md`. The first green
  attempt left four failures — hreflang pair missing from the sitemap and no space after each
  `<output>` — both fixed.
- Closure evidence at `df6e192`: `npm run verify` → copy 40,137/40,137; design 34 Astro files;
  calculators 63 vectors; build 1,594 pages; i18n 40,785/40,785.
- Runtime (Playwright, headless Chromium, 360 and 1280, both locales): horizontal overflow 0; seed
  80 kg / 60 min shows 3 L and 12 glasses; 60 kg / 30 min shows 2,1 L / 9 glasses in Spanish and
  2.1 / 9 in English; weight 0 shows “—” with the localized note; returning to 80/60 recovers 3;
  Tab from the weight lands on the minutes input; no console errors.
- RDD: `gentle-ai review assess --base-ref 188ace6 --committed-only` → `medium`,
  `review_due: false`, `under_budget`; no review started.

## Next step

Ship the five remaining pages with the approved slugs, one commit each: macros, navy,
bodyComposition, plates, converter.
