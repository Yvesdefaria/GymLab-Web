# Cluster navigation, phase 1

The library is 6 blocks, 47 sections and 787 guides per locale, and the navigation
between them is thin: Explorar reaches the 6 blocks and none of the sections, the hub
has no per-section anchors and no structured data, and an article offers a table of
contents for itself, two upward links and eight related guides, with no way to walk
the section it belongs to.

## Specs

- S1. Owner request, verbatim: `navegacion por cluster , como podemos implementarlo en la web`. Chosen scope, verbatim: `Fase 1: entrada global + recorrido (B + A + E)`.
- S2. **Reachability contract**: `scripts/check-links.mjs:76,88-98` runs a BFS that starts at `/es/guias/` and `/en/guides/` and follows only `href`s under the guide prefix, stripping fragments. Every block, section and article page must be linked from guide-page HTML. The header renders on guide pages, so section links in Explorar count; links added inside an article do not.
- S3. **Hub anchor contract**: `llms.txt` must link `[/es/guias/]#<block-id>` for the six blocks and every URL in it must resolve (`scripts/check-i18n.mjs:398-419`). Section anchors are additive and must not replace or rename the block anchors.
- S4. **RelatedGuides contract**: exactly 8 unique links, at least 4 from other topics unless the article carries a `related:` override (`scripts/check-i18n.mjs:897-933`). Previous/next must be a separate element, never extra links inside `RelatedGuides`.
- S5. Data already exists: `getGuideNav(lang)` returns each section with its full, title-sorted `articles` list (`src/lib/guides-nav.ts:20-30`), cached per process. No new loader, no new index.
- S6. Labels: the taxonomy is the source of truth (`src/data/guides-nav.ts`). `ArticleLayout` already folds and aliases legacy section labels; new navigation reuses that resolution instead of adding a third vocabulary.
- S7. Keep `npm run verify` green, including `check:i18n`'s header-hook and JSON-LD assertions.

## Tasks

- T1 · S3, S6 · hub: per-section anchors and links, plus CollectionPage JSON-LD · commit `feat(guides): reach every section from the hub`
- T2 · S2, S6 · Explorar: each block expands into its sections · commit `feat(header): list the 47 sections in the Explorar panel`
- T3 · S4, S5 · article: previous and next inside the section · commit `feat(guides): walk a section with previous and next`
- T4 · S7 · `npm run verify` with the real exit code, plus a measurement of section reachability in the built HTML

## Log

- L1. Owner request and scope choice: quoted verbatim in S1.
- L2. Measurement before the work: 1,505 of 1,574 articles linked upward before the alias map, 1,574 after (`f98804d`); Explorar reaches 0 of 47 sections; the hub emits no JSON-LD and no section anchors.
