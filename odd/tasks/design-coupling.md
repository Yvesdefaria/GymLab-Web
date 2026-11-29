# Design coupling inventory and colour gate

## Objective

Start Phase 10 by documenting the content-to-layout coupling and moving every literal colour out of Astro components into the `@theme` tokens, with a gate that rejects new literal colours.

## Problem and why

The design tokens are the palette source of truth, but components still carry literal hex values. Without a gate, a redesign cannot be one file and the coupling creeps back. The phase also needs a written inventory of what a redesign may change without touching content.

## Coupling inventory

- **Content → ArticleLayout:** frontmatter fields (`title`, `description`, `h1`, `block`, `section`, `hero`, `heroAlt`, `heroCredit`, `lead`, `tags`, `meta`, `alternate`, `updated`), the H2 table of contents, three-column routine tables, `text-table`, blockquote notes, hero aspect rules and the article-end CTA.
- **Tokens → CSS:** `@theme` in `src/styles/global.css` (colours, fonts); `--floor-*` layout variables in the same file.
- **Brand → app:** `gymlab-app/src/index.css` `@theme` is the source the web palette was ported from; it can drift and must be checked manually when the app palette changes.
- **Route registry:** core routes remain in `src/i18n/index.ts`; article pairs now come from `src/data/article-pairs.json` and `scripts/generate-article-pairs.mjs`.
- **Gates → structure:** `check:copy` owns frontmatter/hero/copy rules; `check:i18n` owns routes, metadata, JSON-LD, search index and the new calculator depth checks; `check:routes` owns the article-pair manifest.
- **Boundary:** a palette or typography swap must not require content edits. A structural article change (new frontmatter field, different table shape, new hero ratio) does require a content migration and a contract update.

## Scope and constraints

- Add the missing colour tokens to `@theme`: panel background, pure white, and the five flag colours.
- Replace the literal hex values in `Header.astro`, `Search.astro` and `ArticleLayout.astro` with the tokens. Keep the `BaseLayout` `theme-color` meta as the one explicit exception.
- Add `scripts/check-design.mjs` and `npm run check:design`; include it in `npm run verify` before the build.
- The gate scans `.astro` files for hex colours and fails with file:line, allowing only `src/styles/global.css` tokens and the `BaseLayout` meta exception.
- Do not extract `ArticleLayout` styles or tokenize geometry in this subtask; that is the next Phase 10 unit.
- Do not change visual output, layout, copy or content.
- No new dependency.

## Authorized scope

- `src/styles/global.css`
- `src/components/Header.astro`
- `src/components/Search.astro`
- `src/layouts/ArticleLayout.astro`
- `scripts/check-design.mjs`
- `package.json`
- `PLAN.md`
- `odd/tasks/design-coupling.md`

## Route and trigger

- Route: delegated direct, one bounded writer.
- Trigger: the inventory, token additions, three component edits and a new build gate form one coherent design-system unit.
- TDD: add `check:design`, observe RED on the current literal colours, then tokenize.

## Checklist

- [x] **DC-1** — Document the coupling inventory, tokenize every literal colour except the meta exception, and enforce the gate.
- [x] **DC-2** — Move the article chrome to `src/styles/article.css`, strip the `:global(...)` wrappers and extend the design gate.
- [x] **DC-5** — Fold the three calculator pages onto the shared `src/styles/calculator.css` and reject page-level `<style>` blocks, first outside two allowlisted exceptions and then everywhere after DC-6.

## Acceptance criteria

- `check:design` fails on a literal hex colour in an Astro component and passes on the tokenized tree.
- No visual change: the same computed colours render in the header, search panel and article.
- The exception is limited to `BaseLayout.astro`'s `theme-color` meta.
- `npm run verify` passes.

## Checks

- TDD red: add the gate and run it before tokenization.
- Task closure: `npm run verify` (`check:copy`, `check:routes`, `check:design`, build, `check:i18n`).
- Runtime: compare computed fill/background of the flags, panel and article highlight before/after at 1280; no visual change.

## Progress

- Started after `72d3b7b` (route manifest) and `ec76f76` (overflow recheck).
- Latest committed-only RDD assessment for the slice from `188ace6`: medium, under budget.
- `scripts/check-design.mjs` scans `src/**/*.astro` for `#rgb`/`#rrggbb`/`#rgba`/`#rrggbbaa` and fails
  with `file:line`; `BaseLayout.astro`'s `name="theme-color" content="#121214"` is the only allowance.
  `@theme` gained `--color-bg-panel`, `--color-white` and the four flag colours; the eight literals in
  `Header.astro`, the one in `Search.astro` and the two in `ArticleLayout.astro` now use tokens. Flag
  colours are inline `style="fill/stroke: var(...)"` so no browser has to parse `var()` in an SVG
  presentation attribute.
- RED (before tokenization): `npm run check:design` exited 1 and listed 11 literals —
  `Header.astro` 83 `#c60b1e`, 84 `#ffc400`, 91 `#012169`, 92 `#ffffff`, 96 `#c8102e`, 99 `#ffffff`,
  100 `#c8102e`, 212 `#17171a`; `Search.astro` 431 `#17171a`; `ArticleLayout.astro` 477 `#ffffff`,
  480 `#ffffff`. The `BaseLayout` meta was correctly exempt.
- Runtime baseline before edits (build 1,592 pages; Playwright on `astro preview` at 1280 and 360,
  `/es/` + `/es/press-banca-barra/`, 0 console errors at both widths): ES flag fills
  `rgb(198, 11, 30)` / `rgb(255, 196, 0)`; EN flag fill `rgb(1, 33, 105)`; EN path strokes
  `none, rgb(255, 255, 255), rgb(200, 16, 46), rgb(255, 255, 255), rgb(200, 16, 46)`; Explorar panel
  `rgb(23, 23, 26)`; search results panel `rgb(23, 23, 26)`; article table
  `linear-gradient(color(srgb 0.175529 0.175529 0.168), rgb(36, 36, 34))` and shadow
  `rgba(255, 255, 255, 0.04) 0px 1px 0px 0px inset`; `theme-color` meta `#121214`.
- GREEN: `npm run check:design` exited 0 — "no literal hex colours in 32 Astro files". After the
  rebuild (1,592 pages) the same probes at 1280 and 360 returned identical flag fills and strokes,
  both panels `rgb(23, 23, 26)`, the same table gradient, `#121214` meta and 0 console errors. The
  article shadow now serializes as `color(srgb 1 1 1 / 0.04)` instead of `rgba(255, 255, 255, 0.04)`;
  a canvas pixel sample returns `255,255,255,10` for both, so the rendered colour is unchanged.
- Preview lifecycle: only the listener owning port 4321 was stopped; 0 listeners remained afterwards
  in both runs.
- `npm run verify` exited 0: `check:copy` 40,137/40,137, `check:routes` manifest current (787 pairs),
  `check:design` 32 Astro files, build 1,592 pages, `check:i18n` 40,684/40,684.
- Branch-only: nothing here is deployed; it stays pending delivery on `feat/article-structured-data`.

## DC-2 — Article CSS extraction

### Objective

Move the article styles out of `ArticleLayout.astro` into `src/styles/article.css` so the article
chrome can be replaced independently of the component, without changing the rendered page.

### Scope and constraints

- Copy the `<style>` block from `ArticleLayout.astro` to `src/styles/article.css` and import that
  file from the layout. Remove the component `<style>` block.
- Remove every Astro `:global(...)` wrapper; the extracted file is global CSS and the inner selectors
  must apply directly. Handle nested parentheses (for example `:global(th:nth-child(1))`).
- Do not change layout, spacing, colours, copy, content or selectors' visual effect.
- Extend `scripts/check-design.mjs` so it fails if `ArticleLayout.astro` still has a `<style>` block,
  if `src/styles/article.css` is missing/not imported, or if any `:global(` remains in the extracted
  file.
- `BaseLayout`'s `theme-color` meta remains the only colour exception.
- No new dependency; geometry tokenization stays pending.

### Authorized scope

- `src/layouts/ArticleLayout.astro`
- `src/styles/article.css`
- `scripts/check-design.mjs`
- `PLAN.md`
- `odd/tasks/design-coupling.md`

### Checks

- TDD red: extend `check:design` first and confirm it fails on the current `<style>` block.
- Closure: `npm run verify`.
- Runtime: compare one Spanish and one English article at 360 and 1280 before/after: breadcrumb,
  TOC, headings, paragraphs, tables, `text-table`, blockquote, related guides, CTA and focus rings.
  No visual change and no horizontal overflow.

### Progress

- RED (before extraction): `npm run check:design` exited 1 with 3 problems — `ArticleLayout.astro` still
  has a `<style>` block, does not import `../styles/article.css`, and `src/styles/article.css` is
  missing. No hex-colour failures.
- Extraction: 553 style lines removed from `ArticleLayout.astro`; `src/styles/article.css` holds 552
  lines and 80 rule blocks, media queries included. The one-shot extractor removed all 61 `:global(`
  wrappers with a balanced-parenthesis scan, so nested arguments such as
  `:global(th:nth-child(1))` became `th:nth-child(1)`. The result is byte-identical to the HEAD
  `<style>` block with the wrappers stripped and the two-space component indent removed.
  `import '../styles/article.css';` sits after the `BaseLayout.astro` import, and the built page
  loads `BaseLayout.Bw4ttKLA.css` before the article bundle, so `article.css` still overrides
  `global.css` where selectors have equal specificity.
- GREEN: `npm run check:design` exited 0 — "no literal hex colours in 32 Astro files". The build emits
  1,592 pages; the article `h1` keeps `letter-spacing: 0.005em` over the global `0.02em` display rule,
  as the scoped selector did before.
- Runtime: Playwright + `astro preview` on `/es/press-banca-barra/`, `/en/barbell-bench-press/` (the
  real EN alternate) and `/en/bench-press-strength/` at 360 and 1280. 41 probes per page/width
  (breadcrumb, TOC and counters, h1/h2/h3, lead, chips, hero, paragraphs, inline links, routine table,
  `text-table`, blockquote, related guides, CTA, app trust) compared computed styles and bounding
  boxes: 0 differences. The only JSON change is the hashed CSS filename. All six full-page
  screenshots are pixel-identical (0 differing pixels). Focus rings on the first article link, an
  inline body link and the CTA stay `2px solid rgb(217, 179, 132)` offset `3px` at both widths;
  0 console errors; horizontal overflow false with `scrollWidth == clientWidth` (360/360 and
  1280/1280); one `h1` per page.
- Preview lifecycle: only the listener owning port 4321 was stopped; 0 listeners remained afterwards
  in both runs.
- `npm run verify` exited 0: `check:copy` 40,137/40,137, `check:routes` manifest current (787 pairs),
  `check:design` 32 Astro files, build 1,592 pages, `check:i18n` 40,684/40,684.
- Branch-only: nothing here is deployed; it stays pending delivery on `feat/article-structured-data`.

## DC-3 — Article geometry tokens

### Objective

Move the hardcoded article geometry into named tokens so a table or body-width redesign is a token
change, not a selector hunt.

### Scope and constraints

- Add tokens in `global.css` `:root`: body max width 44rem, index width 240px, sticky offset 6rem,
  routine-table columns 58/21/21, text-table columns 24/32/44.
- Replace those literals in `src/styles/article.css` with `var(--article-*)`.
- Keep the `max-width: 640px` overrides but express them as token overrides on `.article-body`
  (`52/18/30` routine, `30/30/40` text) instead of repeated literal widths.
- Extend `check-design.mjs` to fail if `article.css` still contains `44rem`, `240px`, or the listed
  literal table widths, or if the expected `var(--article-*)` tokens are absent.
- Do not change any computed geometry, copy, colour or layout.
- No new dependency.

### Authorized scope

- `src/styles/global.css`
- `src/styles/article.css`
- `scripts/check-design.mjs`
- `PLAN.md`
- `odd/tasks/design-coupling.md`

### Checks

- TDD red: add the geometry assertions first and confirm they fail on the current literals.
- Closure: `npm run verify`.
- Runtime: compare one ES and one EN article at 360/390/768/1280; measure body width, index width,
  sticky offset and both table column widths before/after; no visual change.

### Progress

- RED: `npm run check:design` failed with 29 geometry problems — missing `--article-*` tokens, missing
  `var(--article-*)` uses, and the literal `44rem`, `240px`, 58/21/21, 24/32/44 and mobile widths
  still present.
- GREEN: after adding the `:root` tokens and replacing the literals, `npm run check:design` passed.
  The 640px breakpoint now overrides the token values on `.article-body`; the width declarations
  themselves stay single-source.
- `npm run verify` passed: `check:copy` 40,137/40,137, `check:routes` 787 pairs, `check:design` 32
  Astro files, build 1,592 pages, `check:i18n` 40,684/40,684.
- Runtime (Playwright, `astro preview`, `/es/press-banca-barra/` and `/en/barbell-bench-press/` at
  360/390/768/1280): body max-width stays 704px; the index column is 240px with `top: 96px` at 1280
  and hidden below 900; the text table measures 30/30/40% at 360/390 and 24/32/44% at 768/1280;
  `overflow: 0` at every width. The preview listener was stopped and port 4321 is clear.
- Branch-only: nothing here is deployed; it stays pending delivery.

## DC-4 — Content → layout contract

### Contract

A redesign may change these without touching article content:

- colours, typography and motion through `@theme` / `:root` tokens;
- article body width, index width, table column widths, paddings, gaps and responsive breakpoints;
- hero presentation (crop, aspect box, responsive sources) when the source image remains representative;
- breadcrumb, related guides, CTA and trust-line chrome;
- section order, heading scale and table borders.

A content migration is required when:

- a frontmatter field is added, removed or made mandatory (`heroSource`, `heroLicense`, `heroAuthor`,
  `related`, dates, etc.);
- the routine table changes from three columns to another shape;
- `text-table` stops meaning “balanced text table” or new markup classes enter content;
- the hero aspect changes beyond what the stored crop supports;
- a slug, `alternate` pair or canonical path changes;
- the H2 index contract changes (every H2 is indexed and numbered).

### Gates

- `check:copy` owns frontmatter, hero files/credits, neutral Spanish and the copy rules.
- `check:i18n` owns routes, canonical/hreflang, JSON-LD, search, calculator depth and article graphs.
- `check:design` owns literal colours, the article stylesheet boundary and the geometry tokens.
- `check:routes` owns the generated bilingual article-pair manifest.

### Token proof

- At 1280, injecting `:root { --color-accent: rgb(255, 0, 0); --font-display: Georgia, serif; }`
  changed the h1 font from `Oswald, sans-serif` to `Georgia, serif` and the article label from
  `rgb(217, 179, 132)` to `rgb(255, 0, 0)` on `/es/press-banca-barra/`, `/es/rutinas-espalda/` and
  `/es/agua-hidratacion-deporte/`. No content or component file was edited; overflow stayed 0 at 1280.
  This is the three-page, token-only proof for palette and typography.

## DC-5 — Calculator chrome fold

- Replace the three inline `<style>` blocks (`calculadora-1rm`, `calculadora-imc`,
  `calcular-calorias`, 806 lines) with one import of `src/styles/calculator.css`, the file the six
  Phase 9 pages already use.
- `check:design` now fails when any `.astro` under `src/pages/` carries a `<style>` block, with
  `404.astro` and `[lang]/guias.astro` as the only allowlisted exceptions until a separate pass.
- No visual change proof: computed styles and bounding rects for 37 selectors at 360 and 1280 on the
  three pages, before and after. The only differences are the intended ones: inputs gain
  `min-width: 0` (the overflow fix the Phase 9 pages needed) and the calories page's `<select>`
  moves from the 16 px browser default to the same 1.25rem as its inputs.
- `npm run verify` green: 40,137 copy, 44 Astro files, 63 vectors, 1,604 pages, 41,350 i18n checks.

## DC-6 — Last page-level styles

- Move `404.astro` (42 lines) to `src/styles/notfound.css` and `[lang]/guias.astro` (143 lines) to
  `src/styles/guides.css`. The hub's only unscoped selector, `.section-frame h1`, becomes
  `.guides-hub .section-frame h1` so it cannot touch the calculator pages that share the class.
- `check:design` now has no allowlist: any page-level `<style>` fails.
- Proof: computed styles and bounding rects for 16 selectors on `/404.html` and `/es/guias/` at
  360, 768 and 1280, before and after → **0 differences**.
- Final `npm run verify`: 40,137 copy, 44 Astro files, 63 vectors, 1,604 pages, 41,350 i18n checks.

## Next step

DC-1, DC-2, DC-3, DC-5 and DC-6 are implemented and verified on
`feat/article-structured-data`; all are branch-only and pending delivery. The content → layout
contract is written above, and every page now composes global stylesheets.
