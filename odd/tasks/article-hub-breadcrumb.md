# Visible article-to-hub breadcrumb

## Objective

Add a visible, accessible navigation trail to every bilingual article, connecting the homepage and localized guides hub to the current article.

## Problem and why

Article pages already emit a localized `BreadcrumbList` in JSON-LD, but readers have no visible breadcrumb navigation. The current page hierarchy supports the trail home → guides hub → article.

## Scope and constraints

- Render a visible breadcrumb in the shared `ArticleLayout`.
- Use localized labels and real URLs: home → `/es/guias/` or `/en/guides/` → current article.
- Ancestors are links; the current article is plain text marked `aria-current="page"`.
- Add built-output checks for both locales and preserve existing JSON-LD, canonical, and hreflang behavior.
- Do not add sibling-guide links or change article content in this subtask.
- The owner chose six RelatedGuides cards on 2026-11-27; no separate 2–3 link list is needed. See `PLAN.md` Phase 11 and the RelatedGuides task.

## Authorized scope

- `src/layouts/ArticleLayout.astro`
- `scripts/check-i18n.mjs`
- `PLAN.md`
- `odd/tasks/article-hub-breadcrumb.md`

## Route and trigger

- Route: delegated direct, one bounded writer.
- Trigger: the visible component, bilingual built-output assertions, and roadmap/task evidence require coordinated changes across multiple non-trivial files.
- TDD: add the assertion first, build the static output, observe the expected failure, then implement.

## Checklist

- [x] **AHB-1** — Render and verify the localized visible article breadcrumb, then record the completed subtask and the owner's six-card RelatedGuides decision.

## Acceptance criteria

- Every built Spanish and English article shows a visible breadcrumb with the correct home, hub, and current-page entries.
- Ancestor links resolve to built pages, the current entry is not linked, and it carries `aria-current="page"`.
- Existing article JSON-LD and route metadata remain unchanged.
- `npm run verify` passes.

## Checks

- TDD red: `cmd /c "npm run build && npm run check:i18n"` after adding assertions and before production changes.
- Task closure: `npm run verify` (`check:copy`, build, then `check:i18n`).
- Runtime check: inspect one Spanish and one English article at desktop and mobile widths for wrapping and clipping.

## Progress

- Started on `feat/article-structured-data` after AJS-1 commits `b2a2cb9` and `22c0908`.
- Last committed-only RDD assessment for the slice from `188ace6`: `medium`, `under_budget` (239 lines).
- TDD RED: `cmd /c "npm run build && npm run check:i18n"` built 1,592 pages, then failed the new visible-breadcrumb assertion on all 1,574 article routes because no breadcrumb navigation existed.
- GREEN/closure: `npm run verify` passed: 40,137/40,137 copy checks, 1,592 pages built, and 29,521/29,521 i18n checks.
- Runtime: the repo's `scripts/with_server.py` helper is absent; Python Playwright against `npm run preview` passed ES/EN articles at 1280px and 375px, confirming localized ancestor links, current-page text, wrapping, and no horizontal overflow.
- The visible breadcrumb is implemented and verified on the feature branch; it remains pending delivery and is not live in production.
- The owner chose six RelatedGuides cards on 2026-11-27. That decision is implemented in `odd/tasks/related-guides.md`; do not reopen the count or add a separate 2–3 link list.
- Parent review verified that baseline commit `188ace6` already contained article language alternates and a `lang-switch` assertion; those were not added by this breadcrumb task.
- Work-unit commit: `d3bec34` (`feat(nav): add visible article breadcrumbs`).
- Committed-only RDD assessment against `188ace6`: `medium`, `review_due=false`, `under_budget` (383 changed lines); the review boundary remains at the branch point.

## Next step

AHB-1 is complete in commit `d3bec34`, pending delivery with the feature branch. The six-card RelatedGuides decision is tracked separately in `odd/tasks/related-guides.md`; do not add a separate sibling list.
