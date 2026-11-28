# CTA offer clarity

## Objective

Make the landing, article and calculator calls to action describe the working web app and the unlaunched stores as separate offers, and add the true trust line beside the app CTAs.

## Problem and why

The landing primary CTA says "Prueba la app" and its status chips say the app is coming to Google Play and the App Store, while the web app already works at `app.gymlab.dev`. The same "Prueba la app" label appears on calculators. The store waitlist belongs to a different offer.

## Scope and constraints

- Landing primary CTA: "Probar en el navegador" / "Try it in the browser", linking to `https://app.gymlab.dev`.
- Hero status must distinguish the available web app from the upcoming stores. Keep the store waitlist action separate, pointing to the existing closing section or its mailto.
- Header CTA becomes "Abrir la app" / "Open the app"; the short label may remain.
- Article and calculator CTAs use "Abrir la app" / "Open the app".
- Add one shared trust line beside the app CTAs: "Sin cuenta · Gratis · Tus datos en tu teléfono" / "No account · Free · Your data stays on your phone". Verify each claim before shipping; do not add it to a store waitlist CTA.
- Update the FAQ answer so the web app being available now and the stores being in preparation are both clear.
- Closing band copy stays a store waitlist: "Avísame cuando llegue a las tiendas" / "Let me know when it reaches the stores".
- Add build-output assertions for the landing, articles and calculator CTAs/trust line; keep existing copy and i18n gates green.
- No new dependency, no analytics, no content-file edits, no typography or layout redesign.

## Authorized scope

- `src/i18n/es.ts`
- `src/i18n/en.ts`
- `src/components/sections/Hero.astro`
- `src/components/sections/ClosingBand.astro`
- `src/layouts/ArticleLayout.astro`
- `src/pages/[lang]/calculadora-imc.astro`
- `src/pages/[lang]/calculadora-1rm.astro`
- `src/pages/[lang]/calcular-calorias.astro`
- `scripts/check-i18n.mjs`
- `PLAN.md`
- `odd/tasks/cta-offer.md`

## Route and trigger

- Route: delegated direct, one bounded writer.
- Trigger: bilingual copy, four CTA surfaces and build-output assertions form one coordinated copy/UI unit.
- TDD: add HTML assertions first, observe RED on the current "Prueba la app"/status text, then change copy and markup.

## Checklist

- [x] **CTA-1** — Split the web-app and store offers, add the trust line beside app CTAs, and enforce both locales in the gate.

## Acceptance criteria

- The landing primary CTA names the browser app and links to `app.gymlab.dev`; store availability is clearly marked as upcoming and has a separate waitlist action.
- Header, article and calculator app CTAs say "Abrir la app" / "Open the app".
- The trust line appears beside the landing, article and calculator app CTAs and is truthful.
- FAQ and closing copy do not imply the web app is unavailable.
- Spanish copy stays neutral; English copy remains idiomatic en-GB.
- `npm run verify` passes.

## Checks

- TDD red: add build-output assertions, then run `cmd /c "npm run build && npm run check:i18n"` before copy changes.
- Task closure: `npm run verify` (`check:copy`, build, then `check:i18n`).
- Runtime: inspect the landing and one article at 360 and 1280 for wrapping and focus order; no layout overflow.

## Progress

- Created after `llms.txt` at `bc41bba`.
- Latest committed-only RDD assessment for the slice from `188ace6`: medium, under budget.
- CTA-1 implemented on `feat/article-structured-data` from parent HEAD `bc41bba`; branch-only, no
  commit yet.
- RED: `cmd /c "npm run build && npm run check:i18n"` failed 3,172 of 40,617 assertions on the old
  "Prueba la app" / "Try the app" / "Get the app" labels, the missing trust line, the missing
  web-now chip and the missing store waitlist.
- GREEN: after the copy, markup and gate-extraction changes,
  `cmd /c "npm run build && npm run check:i18n"` passed 40,617/40,617.
- `npm run verify`: 40,137/40,137 copy checks, 1,592 pages built, 40,617/40,617 i18n checks.
- Runtime: Python Playwright against Astro preview, landing ES/EN plus `/es/dominadas/` and
  `/en/pull-ups/` at 360×800 and 1280×900: 82/82 checks (CTA labels and targets, trust line, status
  chips, store waitlist, no horizontal overflow, hero and article focus order, waitlist anchor jump).
  The exact preview process was stopped and port 4321 confirmed clear.
- `git diff --check` clean.
- The chooser above the eleven tables remains unresolved and untouched.

## Next step

Parent will inspect and commit this copy/UI work unit. Do not tick the chooser item.
