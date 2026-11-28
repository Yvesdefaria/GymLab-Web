# Bilingual route manifest

## Objective

Generate one bilingual article-pair manifest from each Spanish article's `alternate` frontmatter and consume it in `astro.config.mjs` and `scripts/check-i18n.mjs`, removing the manual 787-pair tables.

## Problem and why

The same 787 article pairs are hand-maintained in three places: `ROUTE_PAIRS` in `astro.config.mjs`, `PAGES` and `ROUTES` in `scripts/check-i18n.mjs`. A new article or slug change has to be copied by hand, and a missed copy makes the sitemap and the gate disagree. The content frontmatter already carries the authoritative ES/EN pair.

## Scope and constraints

- Generate `src/data/article-pairs.json` from `src/content/articles/es/*.md`: each entry is `["/<es-slug>", "/<en-slug>"]`, derived from the file name and its `alternate: "/en/<slug>/"` frontmatter.
- Add `scripts/generate-article-pairs.mjs` with a `--check` mode that fails when the committed manifest drifts from the content.
- Add `npm run check:routes` and include it in `npm run verify` before the build.
- `astro.config.mjs`: replace the 787 manual `ROUTE_PAIRS` article entries with the generated manifest plus the small fixed core pairs; keep the sitemap contract identical.
- `scripts/check-i18n.mjs`: derive article entries in `PAGES` and `ROUTES` from the manifest; keep the core page/route entries and every assertion behavior unchanged. Article route keys may be generated (`article:<es-slug>`) because no code depends on the current hand-written keys.
- Do not edit article content, change any URL, or alter the sitemap filter/hreflang semantics.
- Keep the existing route count: 1,588 sitemap URLs and 1,592 built pages.
- No new dependency.

## Authorized scope

- `src/data/article-pairs.json`
- `scripts/generate-article-pairs.mjs`
- `astro.config.mjs`
- `scripts/check-i18n.mjs`
- `package.json`
- `PLAN.md`
- `odd/tasks/route-manifest.md`

## Route and trigger

- Route: delegated direct, one bounded writer.
- Trigger: a generated data file, a generator with a drift check, and two consumers form one architecture unit.
- TDD: add `check:routes`, observe it fail because the manifest is absent, generate the manifest, then replace the consumers and run the full gate.

## Checklist

- [x] **RM-1** — Generate and consume the single article-pair manifest, remove the manual tables, and keep the sitemap/gate counts unchanged.

## Acceptance criteria

- `src/data/article-pairs.json` contains exactly 787 unique pairs and is generated only from ES article file names + `alternate`.
- `npm run check:routes` fails on a missing/stale manifest and passes on the committed manifest.
- `astro.config.mjs` and `check-i18n.mjs` no longer contain the 787 hand-written article routes.
- `npm run verify` passes with 1,592 pages and 1,588 sitemap URLs; `check:i18n` stays strict.
- No URL, canonical, hreflang or content change.

## Checks

- TDD red: add `check:routes` and run it before creating the manifest.
- Task closure: `npm run verify` (`check:copy`, `check:routes`, build, `check:i18n`).
- Structural readback: diff must show the large manual tables removed and the generated consumer logic added.

## Evidence

- RED (missing manifest): `npm run check:routes` exited 1 with
  `check:routes failed — src/data/article-pairs.json is missing; run 'node scripts/generate-article-pairs.mjs'`.
- Generation: `node scripts/generate-article-pairs.mjs` wrote 787 pairs to `src/data/article-pairs.json`.
- GREEN: `npm run check:routes` printed `article-pairs manifest is current (787 pairs)`.
- Stale RED: appending one byte to the manifest made `check:routes` fail with
  `src/data/article-pairs.json is stale`; restoring it returned GREEN.
- Consumers: `astro.config.mjs` now composes 7 core pairs + the manifest (794 → 8 source lines of
  composition, 820 manual lines removed); `check-i18n.mjs` builds 1,588 `PAGES` rows and 794
  `ROUTES` entries from 14 + 7 core entries plus the manifest (3,020 manual lines removed).
- Equivalence: the 787 article pairs parsed from `HEAD:astro.config.mjs`, `HEAD` `PAGES` and `HEAD`
  `ROUTES` are exactly the manifest set (manifest is sorted by ES path); no URL was added or removed.
- Build and gate: `npm run build` reported 1,592 pages; `sitemap-0.xml` has 1,588 `<loc>` entries;
  `npm run check:i18n` passed 40,684/40,684; `npm run verify` exited 0.
- `git diff --check` clean; no article content or hero asset changed.

## Progress

- Started after `5ac901b` (hero cache header).
- Latest committed-only RDD assessment for the slice from `188ace6`: medium, under budget.
- RM-1 implemented and verified branch-only; not committed, pushed or deployed.

## Next step

Parent inspects the diff and commits RM-1 as its own architecture unit. The optional calculator
chrome item in Phase 7 stays pending.
