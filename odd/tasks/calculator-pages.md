# Remaining calculator pages

## Objective

Ship the five Phase 9 calculator pages that follow the water page, each with the same bilingual
contract: server-rendered seed result, client recalculation from the copied app functions, JSON-LD,
navigation and gate coverage.

## Specs

- **S1 — Slugs (owner-approved 2026-11-28).** Every page publishes one pair, and no locale reuses
  the other's slug:
  - macros: `/es/calculadora-macros/` + `/en/macro-calculator/`
  - navy: `/es/calculadora-grasa-navy/` + `/en/navy-body-fat-calculator/`
  - body composition: `/es/composicion-corporal/` + `/en/body-composition-calculator/`
  - plates: `/es/calculadora-discos/` + `/en/plate-calculator/`
  - converter: `/es/conversor-peso/` + `/en/weight-converter/`
- **S2 — Math comes from the app copy.** Each page imports its function from
  `src/lib/app-calculators/` and never reimplements the formula. Web enum values are the app's
  Spanish enums where the function takes them.
- **S3 — Page contract.** Form with a hint per field, a seed result rendered on the server, a
  localized invalid note, and the six prose sections (`definition`, `formula`, `example`,
  `comparison`, `faqs`, `limits`) with 800+ words, one table, 4–6 `data-calc-faq` entries and the
  guide link. Shared chrome: `src/styles/calculator.css`, no page-level `<style>`.
- **S4 — Integration.** Route id in `src/i18n/index.ts`, copy in both dictionaries plus
  `calculators.items[n]`, header page list, search index, landing card, `01—0N` counter, both
  `llms.txt` links, and the `check:i18n` entries (`PAGES`, `ROUTES`, `CALC_PAGES` with a
  150–160 character description mentioning the term, `CALC_ROUTES`, `NON_ARTICLE_ROUTE_IDS`,
  llms list) plus the sitemap pair in `astro.config.mjs`.
- **S5 — Guide link per page.** macros `combinar-proteinas-carbohidratos` /
  `protein-and-carbs-together`; navy `quieres-perder-grasa-no-solo-perder-peso` /
  `lose-fat-not-weight`; body composition and plates and converter links are chosen when each page
  starts, from the existing bilingual pairs.
- **S6 — Runtime.** At 360 and 1280 in both locales: zero horizontal overflow, correct seed and
  recalculated values, invalid input shows dashes and the localized note, recovery works, keyboard
  order follows the form, and no console errors.

## Tasks

| ID | Spec | Route | Status | Evidence |
| --- | --- | --- | --- | --- |
| MACROS-1 | S1–S6 | inline | done | commit `2fd5f8e`; runtime 40/40 |
| NAVY-1 | S1–S6 | inline | done | commit `bde77f8`; runtime 48/48 |
| COMP-1 | S1–S6 | inline | done | commit `2096a71`; runtime 56/56 |
| PLATES-1 | S1–S6 | inline | done | commit `2027b20`; runtime 48/48 |
| CONVERTER-1 | S1–S6 | inline | done | commit `c100ed1`; runtime 44/44 |

## Log

- L1 (2026-11-28, owner): approved the slugs listed in S1 and asked to keep one commit per task.
- Water shipped separately in `odd/tasks/water-calculator.md` (commit `df6e192`); it is the template
  for these pages.
- Shared chrome fix found while testing macros: `1fr` let the form track grow to a `<select>`'s
  content width at 360, so the page overflowed by 16 px. `minmax(0, 1fr)`, `min-width: 0` on the
  field and a shared input/select rule fixed it. The three older pages do not overflow at 360, so
  no page outside the shared chrome changed.
- NAVY-1 (2026-11-29): the copied formula converted cm to inches before applying the metric Navy
  constants, underestimating body fat by about six points and flipping the band. The owner chose to
  fix the web copy: `navy.ts` now uses centimetres, the navy vectors were recomputed, and the app
  bug is recorded in `odd/tasks/app-calculators.md` for upstream. Seed 180/40/90/80 now shows
  18.4%, 65.3 kg lean and 14.7 kg fat in the Average band; a 10 cm waist increase moves it to
  25.2% and High.
- COMP-1: the page uses the two accessible ratios from `bodyComposition.ts` (WHtR and WHR), not the
  Jackson-Pollock skinfolds, because calipers are not a web input. Seed 180/90/100 reads 0.50
  healthy and 0.90 moderate; 110/105 reads 0.61 and 1.05, both high. Verification: 41,112 i18n
  checks, 1,600 pages, runtime 56/56 at 360 and 1280.
- PLATES-1: target weight and bar only; the inventory variant stays out because it needs seven pair
  inputs and the page contract is a quick load split. Seed 100/20 reads 25 + 15 per side and an
  exact 100 kg; 100.1 kg reports 0.1 kg short. Runtime 48/48; 1,602 pages, 41,229 i18n checks.
- CONVERTER-1: weight plus a unit select and a plate step. The rounded row always works in kilos,
  so a pound entry is converted before rounding — rounding 45 lb to a 2.5 kg step gives 20 kg, not
  a meaningless 45. Seed 100 kg reads 220.5 lb and 100 kg. Runtime 44/44; 1,604 pages, 41,350
  i18n checks, 44 Astro files.
- All five pages are shipped; the Phase 9 pages are complete and the shared chrome carries nine
  calculators in the header, the landing cards and the search index.
