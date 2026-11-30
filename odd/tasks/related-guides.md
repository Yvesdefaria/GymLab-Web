# Related guides

## Objective

Add six useful, same-locale guide recommendations at the end of every article without editing article content.

## Problem and why

Articles currently provide a route back to the guides hub but no links to related articles. Phase 11 specifies an automatic build-time component and defines the six-card experience selected by the owner.

## Scope and constraints

- Add `src/components/RelatedGuides.astro` and render it from `ArticleLayout`.
- Use only articles in the current locale; exclude the current article.
- Rank by same section (+3), same block (+1), and each shared tag (+1); break ties by title and take six.
- If the section has fewer than six candidates, fill from the same block.
- Render six text-first cards with a localized heading, section label, title, arrow, and horizontal scroll snapping.
- Add accessible previous/next buttons only when the scroller overflows; respect `prefers-reduced-motion` and retain native keyboard scrolling.
- Clamp titles to two lines and prevent page-level horizontal overflow at narrow widths.
- Do not add hero thumbnails, autoplay, infinite looping, a framework, or a new dependency. The
  article-file override was out of scope for RG-1 and lands later as RG-2, per PLAN.
- Keep the Phase 2 sibling-link count aligned with the selected six-card Phase 11 design; do not render a separate 2–3 link list.
- If a section and its block together have fewer than six articles, fill remaining cards from the ranked same-locale collection without duplicates.

## Authorized scope

- `src/components/`
- `src/components/RelatedGuides.astro`
- `src/layouts/ArticleLayout.astro`
- `scripts/check-i18n.mjs`
- `PLAN.md`
- `odd/tasks/related-guides.md`

## Route and trigger

- Route: delegated direct, one bounded writer.
- Trigger: the behavior spans a new component, the shared article layout, build-output assertions, and roadmap/task evidence.
- TDD: add the generated-output assertions first, observe RED, then implement the component and integration.

## Checklist

- [x] **RG-1** — Implement the six-card related-guides component, localized layout integration, build gate, and documentation. Verification passed; task commit is deferred to the parent.
- [x] **RG-2** — Optional editorial override: `related: []` (same-locale slugs, max 8) replaces the automatic selection when present; the automatic path ships without content migration.
- [x] **RG-3** — Grow the rail to eight cards: four same-section neighbours plus four other-section cards (one per section where possible, seeded by article id) so recommendations stop looping on the same topic.

## Acceptance criteria

- Every built article has exactly eight recommendations from its own locale, with no self-link and only built destinations.
- At least four of the eight belong to a different section than the article; the other four follow the section/block/tag scoring.
- The scroller and conditional controls meet Phase 11 keyboard, reduced-motion, and responsive requirements.
- Visual QA covers one article per block at 360, 390, 768, and 1280 pixels, including an article title exactly 60 characters long.
- No content files are edited; `npm run verify` passes.

## Checks

- TDD red: add checks to `scripts/check-i18n.mjs`, then run `cmd /c "npm run build && npm run check:i18n"` before production changes.
- Task closure: `npm run verify` (`check:copy`, build, then `check:i18n`).
- Runtime: local Playwright coverage for recommendation count, same-locale destinations, no self-link, overflow controls, keyboard scrolling, reduced motion, and required responsive widths.

## Progress

- Owner selected six cards from Phase 11; this supersedes Phase 2's older 2–3 link count.
- Started on `feat/article-structured-data` after breadcrumb commits `d3bec34` and `f2c370f`.
- Starting committed-only RDD assessment against branch point `188ace6`: `medium`, `under_budget` (386 changed lines). Keep `188ace6` as the review boundary.
- TDD RED: `cmd /c "npm run build && npm run check:i18n"` built successfully, then failed as expected with 3,148 RelatedGuides/link assertions failing because the section was absent.
- The English `By Muscle` block has only four articles total. Selection therefore prefers same-section results, fills from the same block, then uses remaining ranked same-locale articles to preserve exactly six links.
- Runtime QA covered 28 route/viewport combinations across all observed locale/block values at 360, 390, 768, and 1280px, including an existing 60-character H1. It verified six built same-locale links, no self-link/page overflow, overflow-only controls, button endpoint states, keyboard scrolling, and reduced-motion behavior.
- Screenshot review found no responsive overflow; Playwright screenshots are in the approved temp directory, not the repository.
- The preview helper left its exact `astro preview` child listening after reporting shutdown; that process was stopped and port 4321 was confirmed clear.
- Final `npm run verify` passed: 40,137/40,137 copy checks, 1,592 built pages, and 37,391/37,391 i18n checks.
- RG-1 work-unit commit: `e9701d7` (`feat(content): add related guide cards`).
- Committed-only RDD assessment against `188ace6`: `medium`, `review_due=false`, `under_budget` (776 changed lines); keep the review boundary at `188ace6`.
- No push, deploy, or native review has been performed for RG-1.

## Next step

RG-1 and RG-2 are implemented, verified, documented, and committed on
`feat/article-structured-data`; both are branch-only and pending delivery.

## RG-2 — Editorial override

- `src/content.config.ts` gains `related: z.array(z.string()).max(6).optional()`; no article file
  changes.
- `RelatedGuides.astro` resolves the listed slugs against the same-locale collection in the given
  order and renders exactly those cards; the automatic scoring path is untouched when the field is
  absent.
- RED: with `related: ["no-existe-esta-guia"]` on `rutinas-espalda`, the build failed with
  `related: "no-existe-esta-guia" in es/rutinas-espalda is not a same-locale article.`
- GREEN: with two real slugs the built page rendered exactly those two cards in order; after
  reverting the article, the same page returned six automatic cards and the build stayed at 1,604
  pages.
- RG-3 (2026-11-30): owner asked for more variety after seeing the same-topic loop. The rail now
  renders eight cards: four same-section (block and ranked fallbacks preserved) plus four from other
  sections, one per section, chosen from a shuffle seeded by `entry.id`. The heading changed to
  “También te puede interesar” / “You may also like”. `check:i18n` now asserts eight unique links and
  at least four other-section labels per article (editorial overrides exempt). Runtime: 38/38 at
  360/1280 in both locales, including scroller controls and images; entering a recommended guide
  returns a different rail. Verify: 46,108 i18n checks, 1,606 pages.
