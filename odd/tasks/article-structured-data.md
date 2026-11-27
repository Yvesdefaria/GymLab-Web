# Article structured data

## Objective

Add truthful `Article` and `BreadcrumbList` JSON-LD to every bilingual guide page and cover both locales with the existing build-output gate.

## Problem and why

Article pages share `ArticleLayout`, but the rendered page currently has no article-specific structured data. Existing JSON-LD rendering and breadcrumb builders can be reused. The article frontmatter has an `updated` field but no reliable first-publication date, so Git history must not be used to invent `datePublished`.

## Scope and constraints

- Add an `Article` node to the graph rendered by `ArticleLayout`.
- Use GymLab as an `Organization` author only as truthful site authorship.
- Use the existing `updated` value for `dateModified` only after checking its format and meaning.
- Omit `datePublished` unless a reliable first-publication date is available.
- Reuse existing graph rendering and breadcrumb code; the truthful article path is home → localized guides hub → article.
- Add output assertions for Spanish and English articles to `scripts/check-i18n.mjs`.
- Do not generate 1200×630 per-article OG images or change image dimensions in this task; defer those to the image pipeline.
- Keep existing canonical and hreflang behavior unchanged.

## Mapped evidence

- The shared `ArticleLayout` has title, description, optional hero, `updated`, locale, and canonical path; `BaseLayout` exposes a head slot for `StructuredData`.
- Existing schema helpers define the GymLab Organization and a home-to-page breadcrumb. The guides hub lists articles and the header links to the hub.
- All 1,574 current article `updated` values are valid `YYYY-MM-DD`; the source mapping also found them matching across bilingual pairs. This is consistent input metadata, not evidence of a first-publication date.
- Google recommends `dateModified` and `datePublished` when accurate; neither is required. Breadcrumbs should represent a typical user path and contain at least two items.

## Authorized scope

- `src/layouts/ArticleLayout.astro`
- `src/lib/schema.ts`
- `scripts/check-i18n.mjs`
- `PLAN.md`
- `odd/tasks/article-structured-data.md`

## Route and trigger

- Route: delegated direct, one bounded writer.
- Trigger: implementation requires coordinated changes to the shared article layout, schema builder, and build-output gate; the prepared source mapping is delegated to keep parent context bounded.
- TDD: add or extend article graph assertions, observe the expected failure, then implement and verify the output.

## Checklist

- [x] **AJS-1** — Add Article and navigation-accurate BreadcrumbList JSON-LD, validate dateModified without fabricating datePublished, and enforce the graph for both locales.

## Acceptance criteria

- Every built article has one valid JSON-LD graph containing an `Article` node and a truthful breadcrumb path.
- `dateModified` is present only when the existing `updated` value is valid and accurately represents the last substantive update.
- `datePublished` is absent unless reliable publication metadata exists.
- Existing page canonical, hreflang, and other structured-data assertions remain green.
- `npm run verify` passes.

## Checks

- TDD red: after adding the article-specific assertions, run `npm run build && npm run check:i18n` before production changes; the gate reads generated output.
- Task closure: `npm run verify` (`check:copy`, build, then `check:i18n`).
- Runtime check: N/A; this is static metadata emitted at build time.

## Progress

- Branch created: `feat/article-structured-data`.
- Initial state: clean worktree at `188ace6`; receipt-driven development is on globally.
- Parent spot-check: all 1,574 `updated` values parse as ISO dates (`invalid_updated=0`).
- Primary references checked: [Google Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article) and [Google Breadcrumb structured data](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb).
- Forecast: one small work unit, expected below the ~400-line delivery budget; strategy `ask-on-risk`.
- **TDD RED:** PowerShell rejected a direct `&&` invocation; `cmd /c "npm run build && npm run check:i18n"` then built 1,592 pages and failed the new article checks as expected: 26,373/27,947 passed, 1,574 failed because article pages had no JSON-LD graph.
- An initial implementation check caught that schema helpers expect locale-relative paths; passing the layout's locale-prefixed path duplicated `/es/` or `/en/`. The layout now passes the relative slug, keeping schema URLs aligned with canonical URLs.
- **Focused GREEN:** `cmd /c "npm run build && npm run check:i18n"` built 1,592 pages and passed 27,947/27,947 checks.
- **Full verification:** `npm run verify` passed: `check:copy` 40,137/40,137, build 1,592 pages, and `check:i18n` 27,947/27,947.
- Article schema uses the existing `updated` metadata when it is a valid calendar date, references the existing GymLab Organization as author, and omits `datePublished`. The gate checks both locale source entries against their generated graphs.
- `PLAN.md` now leaves `og:type=article` pending and defers per-article image derivatives to Phase 5. The neutral-Spanish CTA copy was already present and is marked complete.
- Runtime verification: N/A; static metadata is emitted at build time. No dependencies added, pushed, or deployed.
- Implementation work-unit commit: `b2a2cb9` (`feat(seo): add article structured data`).
- Committed-only RDD assessment against branch point `188ace6`: `medium`, `review_due=false`, `under_budget`; the review boundary remains at the branch point for a later slice.
- A workspace preflight requested intended-untracked selection before START; it created no lineage or review authority and was superseded by the committed-only assessment.

## Next step

AJS-1 is implemented, verified, documented in `PLAN.md`, and committed. Next: Phase 2 internal linking, after its overlap with the related-guides plan is resolved.
