# SEO P0 — capture the queries that already earn impressions

Search Console shows ~2,300 impressions spread over a handful of English pages with
0 clicks, while the Spanish library barely surfaces (one query, 28 impressions). The
work below fixes what Google already shows, with no new pages and no new image assets:
every target is an existing file.

## Specs

- S1. The owner's Search Console export, verbatim (`Consultas principales` / `Clics` / `Impresiones`): `how to do hiit correctly 0 1.554`, `swimming workout plan 0 318`, `phytic acid 0 278`, `gymlab 4 186`, `one rep max calculator 0 65`, `1rm calculator 0 50`, `1 rep max calculator 0 50`, `smith machine squat 0 32`, `larry scott 0 28`, `calculadora de calorias 0 28`.
- S2. Constraint found in the repo: `scripts/generate-article-pairs.mjs` pins `EXPECTED_PAIRS = 787`, and `npm run check:images` requires a hero plus `heroSource`/`heroLicense`/`heroAuthor` for anything outside that baseline. New articles therefore need licensed photography and are **out of scope** for this task; `smith machine squat` (32 impressions, no page) and the planned `cuánto peso levantar` cluster move to a follow-up doc.
- S3. Voice is fixed by `AGENTS.md`: Spanish neutral/professional, no voseo, no regionalisms; code, comments and this doc in English.
- S4. Every change must keep `npm run verify` green (copy, routes, design, calculators, build, links, images, i18n).
- S5. Target queries and the file that must answer them:
  - `how to do hiit correctly` (1.554) → `src/content/articles/en/hiit-training-guide.md`
  - `swimming workout plan` (318) → `src/content/articles/en/swimming-workout-routine.md`
  - `phytic acid` (278) → `src/content/articles/en/phytic-acid.md`
  - `one rep max calculator`, `1rm calculator`, `1 rep max calculator` (165 combined) → the EN 1RM calculator page
  - `calculadora de calorias` (28) → the ES calories calculator page
  - `gymlab` (186, 4 clicks) → brand: leave the landing alone, it already ranks.

## Tasks

- T1 · S1, S5 · inline · commit `fix(seo): answer "how to do hiit correctly" on the HIIT guide`
- T2 · S1, S5 · inline · commit `fix(seo): match "swimming workout plan" in the swimming guide title`
- T3 · S1, S5 · inline · commit `fix(seo): deepen the phytic acid guide for its head query`
- T4 · S1, S5 · inline · commit `fix(seo): target "1RM calculator" and "1 rep max calculator" on the EN tool`
- T5 · S1, S5 · inline · commit `fix(seo): target "calculadora de calorias" on the ES tool`
- T6 · S1 · inline · commit `feat(guides): link every article to its block hub`
- T7 · S4 · inline · commits include the `npm run verify` result

## Log

- L1. User request, verbatim: `ok arreglalo, te doy mas datos, Consultas principales / Clics / Impresiones — how to do hiit correctly 0 1.554, swimming workout plan 0 318, phytic acid 0 278, gymlab 4 186, one rep max calculator 0 65, 1rm calculator 0 50, 1 rep max calculator 0 50, smith machine squat 0 32, larry scott 0 28, calculadora de calorias 0 28`.
- L2. Repo facts found before writing: the five EN queries map to four existing files (`hiit-training-guide.md`, `swimming-workout-routine.md`, `phytic-acid.md`, `larry-scott.md`); `smith-machine-squat` has no page (only smith-machine presses); the calculators are `src/pages/[lang]` routes backed by `src/i18n/{es,en}.ts`; `expect 787` pairs block new articles without licensed heroes.
