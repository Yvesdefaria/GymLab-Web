# GymLab Web — Continuation Plan

Handoff document to continue this project in a new session. Canonical project rules live in
`AGENTS.md`. Closed work and the measurement baselines are archived in `COMPLETED.md`; task-by-task
evidence lives in `odd/tasks/*.md` and in Engram (project `webgymlab`).

Last updated: 2026-12-08.

## Where we are

- **2026-12-08 — rediseño completo sobre el sistema de la app.** La web (landing, artículo, hub,
  calculadoras, legales, 404, búsqueda y menú) usa ahora el sistema de `docs/DISENO-WEB.md`:
  hairlines, atmósfera por secciones, teal como tinta de dato, cristal en las superficies de
  herramienta, movimiento de entrada y reveal al scrollear. Últimos 33+4 commits en `main`.
- **Producción sigue en `be37b2f`**: el rediseño está en vivo, pero los 4 commits de movimiento
  (`3518e3c`…`1c50c64`) no. La build de Workers Builds quedó **colgada más de 43 min** sobre
  `1c50c64`; hay que **Cancel + Retry** desde el dashboard de `gymlab-web`.
- `npx wrangler` está roto en esta máquina (`npm error Lock compromised`, caché de npm corrupta
  aunque `npm cache verify` corrió). El `wrangler` del repo de la app
  (`ProyectoGymLab/gymlab-app/node_modules/.bin/wrangler.cmd`) sí funciona y la cuenta está
  autenticada: sirve para un deploy manual con el `dist/` ya verificado.
- **Copy legal pendiente de decisión**: quitar el kicker "LEGAL" sobre el título y revisar la
  sección "Compras integradas" (la app no tiene IAP; el texto parece heredado de la plantilla).

- Repo `Yvesdefaria/GymLab-Web` → local `WebGymLab`. Stack: Astro + MDX + Tailwind v4 (CSS-first),
  TypeScript strict, fully static. Languages `es` (default) and `en-GB`, both under a locale prefix.
- Production is **live** at `https://gymlab.dev`, served by the Worker `gymlab-web` with static assets.
  It is not Cloudflare Pages. Deploy with `npx wrangler deploy`.
- Production is **live with the full content library, the global header and the site search**
  (2026-11-26): build **1,592 pages**, sitemap **1,588 URLs**. Gates: `check:copy`
  **40,137/40,137**, `check:i18n` **26,373/26,373**. The live search index
  (`/search/es.json`) returns **787 guides, 53 sections and 7 pages**; `/es/` and `/en/`
  serve the new header. Runtime suite: **55/55**.
- Production status above was last verified on 2026-11-26. The later article schema,
  visible breadcrumb and RelatedGuides changes are implemented and verified on
  `feat/article-structured-data`, but remain pending delivery and are not live.
- The header is a global bar — brand, `Explorar`, search, language, CTA — and carries no
  landing anchors. The guides cascade was replaced by the Explorar panel; the hub lives at
  `/es/guias/` + `/en/guides/`. Handoff: `odd/tasks/header-search-session.md`.
- `app.gymlab.dev` is `noindex` with a real `robots.txt`.
- The landing, the three calculators, the 404 and the legal pages all ship in both locales.
- Measurement and the SQL recipe: see "Reading analytics" below and `COMPLETED.md` Appendix B.

## Content library — 787 / 792 (2026-11-25) — COMPLETE

- **787 bilingual pages** (ES 787, EN 787), **787 unique hero paths**. Every publishable row is built:
  Entrenamiento 217/222 (the five missing rows are settled: two DESCARTADA and three FUSIONADA),
  Por Músculo 80/80, Rutinas 80/80, Ejercicios 196/196, Nutrición 191/191, Mujer Fitness 23/23.
  The five settled rows are the only unchecked boxes and they never publish.
- **Batches 33 to 79 are built, green, committed and pushed.** The build has **1,592 pages** and
  **1,588 sitemap URLs** (the two hubs and two search endpoints included).
- Gates: `npm run verify` = `check:copy` **40,137/40,137** + build **1,606 pages** + `check:i18n`
  **42,960/42,960** (1,602 sitemap URLs). The batches 78-79 render pass covered 224 page/width pairs
  with 0 clipped cells.
- Docs: `odd/tasks/content-library-session.md` (the handoff), `odd/tasks/content-pages.md` (the closed
  checklist), `odd/tasks/content-library-batch-79.md` (the last batch) and
  `odd/tasks/guides-page-contract.md` (the page contract and copy gate).
- **No content rows are pending.** The article schema, breadcrumb, RelatedGuides and route-manifest
  changes are delivered: `main` fast-forwarded to `7d68cc9` on 2026-11-30 and the Cloudflare
  Workers Build deployed it; production checks passed 17/17. Remaining planned work includes
  per-article OG images, Phase 3 CTA, Phase 5 image pipeline and the current Search Console review.
  `llms.txt` is live.
- **Follow-up:** ten hero pairs score 6 or less: the pre-existing exact duplicate
  (`remo-polea-sentado` with `superserie-de-espalda-para-terminar-tu-rutina`), and nine near pairs at
  3-6 (`aperturas-mancuernas-banco-inclinado` vs `press-inclinado-barra` at 3;
  `elevaciones-frontales-polea-una-mano` vs `jalones-cuerda` at 3; `como-respirar` vs
  `levantar-aumentar-peso` at 4; `fondos-pecho` vs `jalones-polea-agarre-inverso` at 4; `fondos-pecho`
  vs `jalones-cuerda` at 5; `press-banca-multipower` vs `press-inclinado-multipower` at 5;
  `pullover-barra` vs `repeticion-maxima` at 5; `aperturas-inclinadas-polea` vs
  `aperturas-mancuernas-banco-inclinado` at 6; `elevaciones-frontales-polea-una-mano` vs
  `fondos-pecho` at 6). Every new pair was opened and the equipment, bench angle or movement differs. A full-library scan on 2026-11-24 counts 42 pairs at 6 or less, all pre-existing; no hero from batches 72-74 is among them. A 1280x720 crop of a library hero hashes 1-6 from the original, so writers must open
  the closest hero, not only check for 0. White line art hashes 3-9 against other line art; equipment
  and arm position are what distinguish them. The batch 20 injury illustrations carry labels baked into
  the image (Spanish on the plantar fascia figure, English on the spine figure), so each shows a foreign
  label on the other locale; crop them when the Phase 5 image pipeline lands.
- **Discarded:** `/congresos-profesores-factores-clave-fivestars-fitness/` does not go to production
  (owner decision, 2026-11-07). `/aeke-s1-pro-entrenamiento-domestico-con-ia/` was published with
  batch 17 and removed the same day by owner decision (2026-11-14); its pair, hero, routes and
  checklist row are gone and the row is marked DESCARTADA.
  `/velocidad-repeticiones/` was fused into `/es/tiempos-entrenamiento/` + `/en/rep-tempo/` instead of
  published (owner decision, 2026-11-14); its row is marked FUSIONADA.
- Future batches deploy via Workers Builds on the push; run `npm run verify` first.
- Image rule: one unique hero per page; `check:copy` fails on a duplicate path. Batches 5-18 heroes are
  Wikimedia Commons (CC0/CC BY/CC BY-SA/public domain); the `alt` includes the credit.
- Engram topic `content-library/handoff` covers through batch 35; the scaling architecture is PLAN
  Phase 7.

## Content and growth — phased plan (2026-11-05)

Ten marketing skills were run against the repo and the live zone (`seo-audit`, `schema`,
`site-architecture`, `content-strategy`, `ai-seo`, `programmatic-seo`, `cro`, `copy-editing`,
`image`, `launch`). Conclusions are grouped into phases; each phase is a work unit. Phases 8 and 9
come from the app-side roadmap (2026-11-13).

### Superseded pre-library instructions

The old Phase 0 instructions are closed history: the 787-page bilingual guide library is deployed
(see `odd/tasks/content-library-session.md`). The deployed baseline already included article language
alternates and a `lang-switch` assertion (verified in commit `188ace6`). Only the newer Article
JSON-LD work is branch-only and pending delivery; it is not live.

### Phase 1 — Article contract

- [x] Implement `Article` + `BreadcrumbList` JSON-LD in `ArticleLayout`: author = Organization GymLab,
      `dateModified` from valid `updated`, and no `datePublished` because reliable first-publication
      metadata is unavailable. The Organization author and `updated` field already exist, so the
      content schema needs no expansion. Verified on the feature branch; pending delivery.
      Evidence: commit `b2a2cb9`; `npm run verify` passed (40,137 copy assertions, 1,592 pages,
      27,947 i18n assertions).
- [x] 1200×630 per-article OG image and `og:type=article`. Every article points `og:image` and
      `twitter:image` at its hero folder's `og.jpg`; the `og:type` half shipped in `78694ca` and the
      images in the 2026-11-30 image pipeline. Non-article pages keep the site card.
- [x] Extend `check:i18n` to assert each locale's article graph, source `updated`, Organization author,
      and localized canonical breadcrumb. Verified on the feature branch; pending delivery.
- [x] Fix the voseo in the article CTA ("Llevá" → "Lleva"); `ArticleLayout` currently uses neutral
      Spanish copy.

### Phase 2 — Information architecture and discovery

- [x] Guides hub and global discovery shipped 2026-11-26: `/es/guias/` + `/en/guides/` with
      block/section anchors, the Explorar header panel and the site search. The cascade and
      `GUIDES_ENABLED` are gone. Evidence: `odd/tasks/header-search-session.md`.
- [x] Image-led guides cascade implemented on `feat/guides-library-mosaic` (2026-12-01) and deployed
      2026-12-02 (Worker version `e03e5f2f`): hub mosaic, 6 block pages, 47 section pages, static
      pagination, `CollectionPage`/`ItemList` JSON-LD and search improvements. Production crawl
      confirmed 55 guide links per hub all 200. Evidence: commits `e8f2b9d`, `0e5ca86`, `108fd8b`,
      link fixes; `npm run verify` (1,720 pages, `check:links`, 47,874 i18n checks).
- [x] Visible article → hub breadcrumbs implemented and verified on the feature branch; pending
      delivery: homepage → localized guides hub → current article, with localized labels. Evidence:
      commit `d3bec34`; `npm run verify` passed (40,137 copy assertions, 1,592 pages,
      29,521 i18n assertions).
- [x] Add same-locale RelatedGuides cards to each article, following Phase 11's scoring, fallback,
      accessibility and responsive requirements. The owner selected six on 2026-11-27; RG-3 grew the
      rail to eight with four other-topic cards on 2026-11-30. Evidence: commit `e9701d7` and RG-3.
      Do not add a separate 2–3 link list. Per-section hubs remain optional.
- [x] Publish `llms.txt` (currently `404`) while AI Search already makes ~1,770 requests/30 d.
      Implemented on the feature branch as commit `bc41bba`; pending delivery. `public/llms.txt` is a
      curated static file at the site root, and `check:i18n` asserts the H1, the required hub,
      calculator and legal URLs, and that every listed site URL resolves in `dist/`. Evidence:
      `npm run verify` passed (40,137 copy checks, 1,592 pages, 37,443 i18n checks).
- **Legacy-URL migration: dropped.** The item was added by a plan audit (`9ae8987`), never requested
  by the owner, and the archive domain is not ours, so no 301 is possible. Do not re-add it unless
  the owner asks and controls the old domain.

### Phase 3 — Conversion

- [x] Make the offer singular and true. The hero says "Probar en el navegador" and opens the working
      web app, the status chips name the web app as available now, the stores stay upcoming, and the
      closing band is the store waitlist. Implemented branch-only in commit `d110662`. Evidence:
      `odd/tasks/cta-offer.md`; `npm run verify` passed (40,137 copy checks, 1,592 pages,
      40,617 i18n checks).
- [x] Article CTA already says "Abrir la app" in the deployed baseline (`188ace6`,
      `src/layouts/ArticleLayout.astro`). CTA-1 aligned the English label to "Open the app" and added
      the shared trust line under the article-end actions in commit `d110662`. Evidence:
      `odd/tasks/cta-offer.md`.
- [x] Add a trust line by every app CTA: "Sin cuenta · Gratis · Tus datos en tu teléfono" (all true),
      shared from one i18n value and absent from the store waitlist. Implemented branch-only in commit
      `d110662`; the same `npm run verify` run above covers it.
- [ ] **Blocked by unclear scope:** add a chooser above “the eleven tables” (goal → routine → days).
      The current landing has no eleven tables; the item predates the current layout. Needs an owner
      clarification before implementation; do not invent a table set. Reconfirmed 2026-11-29: the
      landing has no tables and routine pages are parked, so it stays blocked.

### Phase 4 — Copy and content quality

- [x] Grow the 3 calculators to 800+ words: definition, formula, worked example, comparison table,
      4–6 FAQs. Implemented on `feat/article-structured-data` as commit `ed50ffa`; pending delivery.
      The six pages now run 821–924 prose words and `check:i18n` enforces the floor. Evidence:
      `odd/tasks/calculator-depth.md`.
- [x] Normalise the article to `tú` (it mixes 8 vosotros forms with 17 tú forms), fix the three
      broken sentences, the orphan footnote asterisks and "el sitio indicado". **Done for the 46
      pages; `check:copy` enforces it.**
- [x] Add one link from each calculator to its matching guide and one from the guide to each calculator.
      Both directions are present on `feat/article-structured-data` and branch-only, pending delivery:
      calculator→guide from CD-1 (`ed50ffa`) and guide→calculator from CGR-1 (`4c3e8b8`). Evidence:
      `odd/tasks/calculator-guide-links.md`.

### Phase 5 — Images

- [x] **Article derivatives shipped (2026-11-30):** `scripts/build-images.mjs` generates
      `card.webp` (480×270) and `og.jpg` (1200×630) for the 787 hero folders, run from Astro's
      build/start hooks and gated by `check:images`. The related rail and the per-article social card
      use them. Evidence: `odd/tasks/image-pipeline.md`.
- [x] **Responsive hero shipped (2026-11-30):** the 787 originals moved to `src/assets/content`
      and `ArticleLayout` renders a native `<picture>` with AVIF/WebP `srcset` at 480/768/1200,
      `sizes="(min-width: 1000px) 57rem, 100vw"` and eager/high priority. Variants are generated by
      `scripts/build-images.mjs` (~105 s, 6,299 files); Astro's `<Picture>` exceeded 20 min on the
      same job. Evidence: `odd/tasks/image-pipeline.md` IMG-5.
- [x] `heroSource`, `heroLicense` and `heroAuthor` are **required for articles outside the 787-page
      baseline**: optional in the schema so legacy entries build, enforced by `check:images` for new
      ones. Legacy guides keep their `heroCredit`; the three values cannot be reconstructed.
- [x] Add `/content/*` to `public/_headers`; heroes carry no cache rule today. Implemented branch-only
      with a seven-day public cache and a build-output assertion. Evidence: `npm run verify` passed
      40,684/40,684 i18n checks.
- [x] Keep every image vendored: every article hero is checked as a local `public/content/` file by
      `check:copy`; no hotlinked hero is accepted. The CSP remains `img-src 'self'`.

### Phase 6 — Scale and measurement

- [x] Historical pilot: the 20-article and 20-exercise pilots were completed; 46 pages were built.
      The measurement due 2026-11-19 was not verified in the available evidence. The library has since
      shipped, so this is not a current pre-scale gate.
- **Ongoing guard for future additions:** each new page must add something the original lacked
  (unique prose, data or imagery). The 787-page library is already shipped; apply this gate before any
  further content expansion rather than treating it as a pending pilot task.

### Phase 7 — Remaining scaling architecture

- **Audit and acceptance criteria:** `odd/tasks/architecture-scaling.md`. The content library, guides
  hub and collection-derived navigation are already shipped; remaining architecture work is
  independent of publishing that content and does not change the page chrome.
- [x] Generate one bilingual article manifest from the frontmatter `alternate` and consume it in
      `astro.config.mjs` and `scripts/check-i18n.mjs`; removed the manual `ROUTE_PAIRS` / `PAGES` /
      `ROUTES` duplication. Branch-only in commit `72d3b7b`; pending delivery. Evidence:
      `src/data/article-pairs.json` holds 787 pairs; `npm run verify` passed 40,684/40,684 i18n checks
      with 1,592 pages and 1,588 sitemap URLs, and `check:routes` rejects a missing or stale manifest.
- [x] Derive guide navigation counts and links from the article collection; the hub is live and
      `GUIDES_ENABLED` has been removed. Evidence: `src/lib/guides-nav.ts` and
      `odd/tasks/header-search-session.md`.
- [x] Optional: extract shared calculator chrome/styles for the 3 calculator pages; keep the math in
      `src/lib/calculators.ts`; do not build a universal page component. Done: the chrome now lives
      in `src/styles/calculator.css`, imported by all nine calculator pages; the fold removed 806
      duplicated lines. Evidence: commit `e196149`, `odd/tasks/design-coupling.md` DC-5.
- [x] Keep the composition: `BaseLayout` → Header/Footer; `ArticleLayout`/`LegalLayout` →
      `BaseLayout`; no page-level chrome. Header/Footer changes remain one-file changes. Every page
      style now lives in `src/styles/` and `check:design` rejects a page-level `<style>` block.
- **Trap:** a template defect multiplies across bulk content; the pilot and hub are historical
  milestones, not pending delivery steps.

### Phase 8 — Analytics policy and Search Console

- [x] Search Console verified by DNS and sitemap submitted on 2026-10-30 (see *Owner actions*).
- **GA4 is blocked by policy:** `AGENTS.md` requires a fully static site with no data capture and
  cookieless analytics only. Do not create a GA4 property, add a tag or consent flow, or connect an
  analytics MCP unless the owner explicitly changes that policy.
- **Search Console MCP remains separate from GA4:** a read-only integration may be considered
  independently. Credentials and query status are unverified; connecting it requires appropriate
  owner authorization. Current Search Console results remain unverified.

### Phase 9 — Calculators from the app

- **App source is read-only:** the owner authorized reading `ProyectoGymLab/gymlab-app` but not
  modifying it. The app-side Fase 146 is still 0/4 and has no `calculators.vectors.json`, so the nine
  pure functions were copied verbatim into `src/lib/app-calculators/` and the vectors were authored
  in the web. This deviates from “copy the app vectors verbatim” only because those vectors do not
  exist; no formula was reimplemented. One deliberate exception on 2026-11-29: `navy.ts` converted
  cm to inches before applying the metric constants, so the web copy now uses centimetres and the
  vectors were recomputed; the app bug is recorded for upstream. Evidence: commit `3a5e38f`; app
  HEAD `d32e7497`.
- [x] Copy the nine pure calculators (`oneRepMax`, `imc`, `tdee`, `macros`, `navy`, `bodyComposition`,
      `water`, `plates`, `converter`) read-only and keep the existing bilingual 1RM, BMI and TDEE
      pages. Evidence: `odd/tasks/app-calculators.md`.
- [x] Add `scripts/check-calculators.mjs` with 63 web-owned vectors across the nine calculators and
      wire `check:calculators` into `npm run verify`. Evidence: `src/data/calculators.vectors.json`.
- [x] Build the content around the math for the six remaining calculators (`macros`, `navy`,
      `bodyComposition`, `water`, `plates`, `converter`): explanation, formula, worked example, edge
      cases and 4–6 FAQs. Each page ships 800+ prose words with the six section markers. Evidence:
      `odd/tasks/water-calculator.md` (`df6e192`) and `odd/tasks/calculator-pages.md`
      (`2fd5f8e`, `bde77f8`, `2096a71`, `2027b20`, `c100ed1`).
- [x] Add one static page per remaining calculator in both locales with the bilingual/canonical
      contract and existing calculator JSON-LD; close when `npm run build` and `npm run check:i18n`
      are green. All pairs shipped; the last `npm run verify` reads 1,604 pages, 41,350 i18n
      assertions, 63 calculator vectors and 44 Astro files.

### Phase 10 — Coupling audit and themeability (2026-11-16)

Owner question behind this phase: changing the look of the article library must not mean touching 642
pages. Measured today: the article route is a 24-line wrapper, the articles are markdown, all 86
article CSS rules live in `ArticleLayout.astro`, and the only class used inside content is
`text-table`. The coupling is real but concentrated, and this phase makes it explicit and cheap to
change.

- [x] **Inventory the coupling points and write them into `odd/tasks/design-coupling.md`:** content →
      layout (frontmatter fields, `lead`, H2 index, three-column tables, `text-table`, blockquote
      notes, hero 16:9), `@theme` tokens → CSS, brand tokens → `gymlab-app/src/index.css` (ported
      verbatim, so they can drift), route manifest duplication (`ROUTE_PAIRS` / `PAGES` / `ROUTES`,
      already scoped by Phase 7), and gates → structure (`check-copy`, `check-i18n`).
- [x] Move the eight literal hex colours in `Header.astro` into `@theme`. Acceptance: no literal
      colour outside `global.css`. Done in DC-1 together with `Search.astro` (panel background) and
      `ArticleLayout.astro` (two `#ffffff` mixes): 11 literals across the three files, now
      `--color-bg-panel`, `--color-white` and the four `--color-flag-*` tokens. The `BaseLayout`
      `theme-color` meta is the one documented exception.
- [x] Extract the `<style>` block of `ArticleLayout.astro` (86 rules) to `src/styles/article.css` so
      the chrome and the theme can be replaced independently of the component. Done in DC-2: 553 style
      lines moved, 61 Astro `:global(...)` wrappers stripped, and the gate now rejects a `<style>` block
      in the layout, a missing import or file, and any remaining `:global(` in the CSS.
- [x] Tokenize the article geometry that is hardcoded today: 58/21/21 routine-table grid, 44rem body,
      240px sticky index, the 390px overrides. Done in DC-3 with `--article-body-max`,
      `--article-index-width`, `--article-sticky-top`, `--article-col-*` and `--article-text-col-*`;
      `check:design` rejects the old literals. Runtime: body 704px, index 240px/sticky 96px, text-table
      24/32/44% at 1280 and 30/30/40% at 360. `npm run verify` passed 40,684/40,684 i18n checks.
- [x] Document the content → layout contract as a boundary: `odd/tasks/design-coupling.md` now lists
      what a redesign may change without touching content (tokens, geometry, chrome) and what requires
      a content migration (frontmatter, table shape, `text-table`, hero ratios, slugs, H2 index).
- [x] Add a gate that fails on a literal colour outside `@theme`: `scripts/check-design.mjs`, wired as
      `npm run check:design` inside `npm run verify` before the build. It scans `src/**/*.astro` for
      hex colours and fails with `file:line`; only the `BaseLayout` `theme-color` meta is allowed.
- [x] Extend the design gate to page-level `<style>` blocks outside the allowed files, so the coupling
      cannot creep back between redesigns. The 404 and guides-hub blocks moved to
      `src/styles/notfound.css` and `src/styles/guides.css`, so the gate has no allowlist left: every
      page fails on a `<style>` block. Evidence: commits `e196149`, `31eaa90`.
- [x] Fold the three calculator pages onto the shared chrome scoped in Phase 7; do not build a
      universal page component. Evidence: commit `e196149`; computed-style probe at 360 and 1280
      before/after.
- **Acceptance for the phase:** a palette swap is one file, a typography swap is one file, and an
  article redesign is `ArticleLayout` plus `article.css`. **Proved:** at 1280, a temporary `:root`
  override changed the h1 font and accent colour on three pages (one per block) without editing
  content or components; article chrome now lives in `ArticleLayout` + `article.css`.
- **Trap:** this phase is not a redesign and ships no visual change. Its only product is that the next
  redesign is cheap; mixing it with a visual refresh hides regressions in both.
- **Status:** DC-1 (inventory, colour tokens, literal-colour gate), DC-2 (article CSS extraction),
  DC-3 (geometry tokens), DC-4 (content → layout contract), DC-5 (calculator chrome fold, page-style
  gate) and DC-6 (last page styles) are implemented, verified and deployed. Every page now composes
  global stylesheets; the gate has no allowlist.

### Phase 11 — Related guides at the end of every article (2026-11-21)

Owner question behind this phase: every article should end with a carousel of similar or interesting
pages. The library has 787 guides per locale (1,574 article files); every article renders through the
shared `ArticleLayout.astro`, so the section can be added once without per-article edits. The
frontmatter carries `block`, `section` and 3-5 `tags`, and relevance can be computed at build time.

- [x] Build `src/components/RelatedGuides.astro`: `getCollection('articles')`, keep the same `lang`,
      exclude the current entry, score same `section` +3, same `block` +1, each shared tag +1. Since
      RG-3 (2026-11-30) the rail has eight cards: four from the same section (falling back to the same
      block, then ranked), plus four from **other sections**, one per section, picked from a shuffle
      seeded by the article id. The collection is cached by Astro, so build time does not grow per page.
- [x] Render a `<section>` with the generic heading ("También te puede interesar", EN "You may also
      like") and a horizontal scroller with `scroll-snap-type: x mandatory`; cards show the section
      label, the title and an arrow. No autoplay, no infinite loop, no framework.
- [x] Text cards first. Do not put the 1280 px hero inside a 300 px card. Since 2026-11-30 the cards
      use the generated 480×270 `card.webp` (~16 KB), lazy loaded, so the rail never ships the
      original hero.
- [x] Arrows as `<button>` with `aria-label`, shown only when the scroller overflows, plus
      `prefers-reduced-motion`; keyboard users get the native scroller and focus-visible rings.
- [x] Clamp titles to two lines and size cards so a 45-60 character title does not overflow at 360 px.
      The page itself must never gain horizontal scroll.
- [x] Optional editorial override as a later step: `related: []` in the frontmatter schema, used only
      when present. The automatic path ships without any content migration. Done in `2052965`: up to
      eight same-locale slugs replace the automatic selection in the listed order; an unknown or self
      slug fails the build. Evidence: `odd/tasks/related-guides.md` RG-2.
- [x] **RG-3:** grow the rail to eight cards and guarantee variety. Four come from the same section
      and four from other sections, one per section where possible, so entering a recommendation no
      longer returns the same topic loop. `check:i18n` asserts eight unique links and at least four
      other-section labels per article (except editorial overrides).
- [x] QA with the render pass on one page per block at 360/390/768/1280, including a page whose title
      is exactly 60 characters. RG-3 rechecked eight-card rails at 360/1280 in both locales.
- **Decisions:** eight cards with at least four other topics, automatic relevance by default, manual
  override optional, no autoplay, text-first. The section does not go on the landing, the calculators
  or the legal pages in this phase.
- **Acceptance:** every article ends with eight working links to same-locale pages, at least four from
  other sections, no content file is edited, `check:copy` / build / `check:i18n` stay green, and no
  page overflows horizontally.
- **Evidence:** RG-1 commit `e9701d7`; RG-2 `2052965`; RG-3 `d0abd5e`, deployed to `main`. Current
  `npm run verify`: 46,108 i18n assertions, 1,606 pages. Images in the cards are the 480×270
  derivatives, not the original hero.
- **Trap:** a carousel that hides the links behind an interaction, or a card grid that ships the full
  hero in a thumbnail slot. This phase adds internal linking and navigation, not a new image pipeline.

## Legal and compliance — audit (2026-11-25)

Measured today: the site sets **one first-party technical cookie** (`gymlab_lang`), installed
only when the visitor uses the language switcher; it has no analytics, no third-party scripts
and no forms. The cookie policy ships at `/es/cookies/` + `/en/cookies/` and the footer links it.
The rest of the audit below still applies.

- [ ] **Aviso Legal (LSSI art. 10).** The site has no provider identification; the only contact published
      is `gymlab@gymlab.dev`. Add `/es/aviso-legal/` + `/en/legal-notice/` with titular, NIF, domicilio,
      correo y actividad. **Blocked by owner data**: a NIF and an address cannot be invented.
- [ ] **Privacy policy: the controller and the website.** Section 1 says the app is "developed independently"
      but never names the controller, which art. 13.1.a RGPD requires, and the policy describes only the
      app (IndexedDB, Health Connect, Sentry, PostHog). Add the identity and one website section: no
      analytics, no forms; one technical language cookie; the only personal data is the email a reader
      sends; Cloudflare processes technical logs for security. Keep it true or do not publish it.
- [x] **Cookie policy shipped** (2026-11-29): `/es/cookies/` + `/en/cookies/` document the one
      technical cookie `gymlab_lang`, installed only from the language switcher, 1 year, no third
      parties. No consent banner is shown because there are no non-essential cookies. If the owner
      changes the analytics policy, the policy and banner must be updated before any tracking ships.
- **Verified, nothing to do:** slugs are already translated per locale in all 787 pairs (the `/content/`
      path is the hero folder, not a route); hreflang is reciprocal with `x-default` pointing at the
      English URL and `check:i18n` asserts it; `/` answers `302 → /en/` and every pair carries its
      alternates in the sitemap. English became the default locale on 2026-11-29.
- **Rejected:** one Search Console property per subdirectory (`/es/`, `/en/`). The Domain property
      already covers both; the language split is a filter or a regex in the Pages report, not a second
      property that needs its own verification and divides the data.
- **Reference reviewed (2026-11-25):** `gymlab-ibiza.com/politica-de-cookies/` belongs to a different
      business (a gym in Ibiza). Its page names no concrete cookie, no provider and no duration, only
      categories, which is exactly what the AEPD requires. Useful as a section list, not as a model.

## Open work

### T15 — SEO, open items

- [ ] **En pausa hasta la revisión de Search Console:** routine pages from the app seed. The plan
      never wrote a business case; the seed has 68 routines (days, exercises, sets, reps, rest) and
      bilingual copy, but publishing them now would be 12–136 generated pages without query evidence.
      Revisit only if Search Console shows real routine demand.
- [x] **Social card completed** (2026-10-29, `99f1ed2`): `twitter:image:alt`, `og:image:type` and
      `og:locale:alternate`, plus three gate assertions per landing.
- **Deliberately not done, with reasons:**
      - ~~`lastmod` in the sitemap~~ — done on 2026-12-22: the date is each article's own
        `updated` frontmatter, read when the config loads, so it is the content's real
        change date and not the build date. Guide, section and home pages have no single
        source date and carry no `lastmod`. Paginated list pages became `noindex` and left
        the sitemap in the same change (1,708 URLs, 1,574 with a date, 0 paginated).
      - A per-locale OG image: there is one card for both locales; `og:locale:alternate` declares the
        other audience without inventing a second design. Worth doing only when someone can compose
        an English card that matches the Spanish one.

### T16 — Cloudflare, open items

- [ ] **DNSSEC DS record at DonDominio** (started 2026-12-22): DNSSEC is `pending` at Cloudflare
      with DS `gymlab.dev. 3600 IN DS 2371 13 2
      43A41D0594573D313F7B22E2E66B5171E3CC03F96A03AC54F68C87A06FA24440` (key tag 2371,
      algorithm 13, digest SHA-256). Add that DS at the registrar; the zone only becomes `active`
      once it resolves there. Until then the domain resolves but is not validated.
- [x] **Cloudflare hardening applied on 2026-12-22** (all read back after the write):
      - *Rate limit*: the existing 100 req/10 s per IP rule no longer counts verified bots
        (`not cf.client.bot`) nor `/robots.txt`, `/sitemap-index.xml`, `/sitemap-0.xml`; it was
        throttling the crawlers of the 1,139 URLs still waiting for a first crawl.
      - *WAF custom rules*: added `(not cf.edge.server_port in {80 443}) or (not http.host in
        {"gymlab.dev" "www.gymlab.dev" "app.gymlab.dev"})` — Cloudflare serves proxied zones on
        alternate ports (verified: 8443, 2053, 2083 returned 200) and the wildcard certificate
        accepted forged hosts (24 requests became 530 origin DNS errors). The exploit-probe rule
        now also covers `.svn`, `telescope`, `*.js.map`, `squirrelmail`, `roundcube`,
        `includes/config.inc.php`, `actuator`, `nomad`, `secrets`, `info.php`, `appsettings.json`,
        `env.js`, `config.js`. Live check: ports, unknown hosts and every probe path answer 403.
      - *Cache*: immutable 1-year rule for `gymlab.dev`/`www` `/_astro/*` and `/fonts/*` (echoed as
        `CF-Cache-Status: HIT`, `Cache-Control: public, max-age=31536000, immutable`). It mirrors the
        `app.gymlab.dev/assets/*` rule; only those two rules are set.
      - *SSL*: `full` → `full (strict)`.
      - *Bot Fight Mode*: on (`fight_mode` + `enable_js`); `ai_bots_protection` stays `disabled` on
        purpose so AI answers can still cite the site.
      - *`workers.dev`*: the worker subdomain is off; `gymlab.dev` and `www.gymlab.dev` stay.
- [ ] **Web Analytics beacon on `app.gymlab.dev`** — **blocked by decision, not technique**: it is a new
      collection that the privacy policy and Play Data Safety do not declare yet, and the app repo
      requires an approved manual push. The three steps go together. Owner chose to pause it on
      2026-11-29; revisit only if app analytics becomes a requirement.
- [ ] **Re-measure with the SQL API**: cache hit ratio and 404 volume after the WAF, plus the effect of
      the new `/assets/*` rate-limit exclusion. The 6,551 404s (39%) in `COMPLETED.md` Appendix B predate
      the WAF, so the next reading should drop hard.
- [x] **`early_hints` reverted to `off`** (2026-10-29). Turning it on in T16b produced **832**
      weighted `504` responses in six days (24–29 Oct, re-measured; the earlier note said 671), every one
      with `requestSource = "earlyHintsCache"`, against **zero** in the baseline window. The prefetch
      fails consistently and warms almost nothing at this traffic level. Evidence in `COMPLETED.md`
      → Appendix C.
- [ ] **LCP**: re-check the hero `preload` and the five `woff2`. The 3.31 s baseline (12 of 28 samples
      above 2.5 s) was measured **with** `early_hints` on, so it is not a clean baseline either way.
      Needs a fresh reading after the revert.
- [ ] **Verify external referrers from search/social.** The earlier zero-referrer claim is unverified;
      `clientRefererHost` returned `403` with the available token. A wider analytics scope is needed
      before the claim can be confirmed or denied.

### T17 — Layout, open items

- [x] **Mobile table overflow fixed (2026-11-30):** the 58/21/21 fixed geometry and `nowrap` headers
      now apply only from 768 px; on phones tables use auto layout, cells wrap/hyphenate and headers
      break at spaces. Long H1 words also break. Scan: 467 ES + 466 EN table pages at 320 and 360 px,
      zero page or table overflows. Desktop keeps the fixed columns.
- [x] **Rechecked site-wide horizontal overflow at 768-820 px** (2026-11-28): not reproducible in the
      current build. Chromium reported `documentElement.scrollWidth === clientWidth` (768/768 and
      820/820) on `/es/`, `/en/`, `/es/dominadas/` and `/es/guias/`; the only wide elements were the
      clipped hero beam and the RelatedGuides cards inside their own scroller. Keep a real-device watch
      item; no code change was made.
- [x] **Long rep strings in routine tables** (2026-11-17): the reps column was `nowrap` above the
      mobile breakpoint, so five-number strings clipped between 768 and 1280 px. The cells now wrap
      at every width; short strings look identical.

## Owner actions (not delegable)

- [ ] **2FA on the Cloudflare account.** Last verified off on 2026-10-28; current state is unverified.
      The account had a single user holding Super Administrator - All Privileges at that check.
- [ ] **Automatic renewal at DonDominio** — the only open item left from T9.
- [ ] **DNSSEC** — load the DS record at DonDominio.
- [ ] **DMARC: `p=none` → `p=quarantine`.** The record exists and is valid, so mail is not being
      rejected; it just enforces nothing, which is what Cloudflare flags as "DMARC policy is
      insecure". Read a few days of reports in `gymlab@gymlab.dev` first, then tighten. Doing it blind
      can drop legitimate mail from any sender that is not aligned.
- [ ] **Play Console declarations** (Health apps + Data safety), tied to the app beacon below.
- [ ] **Datos del Aviso Legal**: nombre o razón social, NIF y domicilio para publicar el aviso legal que
      exige el art. 10 de la LSSI. Sin esos datos la página no se puede escribir.

### Search Console — get the site indexed

**Historical baseline:** the Domain property was verified by DNS and
`https://gymlab.dev/sitemap-index.xml` was submitted on 2026-10-30; at that time it reported *Correcto*
for 12 URLs (6 pages × 2 locales), before the current 1,588-URL sitemap was built. That historical
submission does not establish current sitemap, indexing, coverage or performance status.

- [ ] **Current Search Console review (owner/external check):** inspect the current sitemap status and
      indexing, coverage and performance data against the 1,588-URL sitemap. Record only live results;
      current Search Console state is unverified. Decide from that evidence whether a submission update
      or URL Inspection requests are needed. Do not assume discovered/indexed counts.

## Pending native review

**Historical snapshot from 2026-11-08/09; current authority state is unverified.** The notes below
describe what was recorded then, not a live review status. Do not treat them as a runnable command or
infer current lineage/status tokens. Any follow-up requires the owner/operator to establish authority
through the current approved native workflow.

The snapshot concerned transaction `review-bf1585fd7f8b1c1f`, created for batch 10 route registration:
base tree `1c601a15…b0643`, candidate `a0c88663…d2dde`, 6 files, 279 changed lines, risk `medium`
(executable change in `astro.config.mjs`), one selected lens `review-reliability`, correction budget
140. At the time, the reviewer task had been interrupted before capture, with no verdict or receipt.
No correction had run and no authority had been burned.

Two historical learnings worth keeping:

- The **whole batch** (base `6547621`, 36 files, 2,131 lines) was consented to and refused by the
  native preflight with `lens_context_budget_exceeded`. The recorded preflight stop was terminal:
  no authority was created, retrying the same candidate could not succeed, and the fix was smaller
  candidates. At the time, the 20 article files were not natively reviewed; the recorded coverage
  was `check:copy`, `check:i18n`, the internal-link resolution check and the TOC-anchor check.
- At the time of the snapshot, the stale `review-bb1b28cdd5e6324c` record (2026-10-24) was absent
  from the authority store, and the recorded review mode was on at global scope. Neither observation
  establishes current native-review state.

## Pending in the app repo

The authorized app code pushes and `app.gymlab.dev` soft-404 deployment were completed on 2026-11-04:
`main` went `bdad47f7` → `7e575b8f` (58 commits, including the PWA auto-update merge), then
`7e575b8f` → `4e5f5c55` (F139.18 plus the soft-404 fix), deployed as Worker version `383f72c2`.
App repository status was last verified on 2026-11-04, not currently. The app beacon and Play Console
declarations remain owner-gated open items above; the earlier code push does not close them.

## Deployed on 2026-10-29

`main` is at `10df7a4` and Workers Builds deployed it on the push. The 404, the favicon, the brand
mark and the JSON-LD graph are live. Full detail in `COMPLETED.md` → T17.

Verified against production, not the build:

```
/pagina-que-no-existe/   404 · 7076 bytes · text/html   (was: 404 · 0 bytes · no content-type)
/favicon.svg             200 · image/svg+xml
/favicon.ico             200 · image/vnd.microsoft.icon
/site.webmanifest        200 · application/manifest+json
/brand/logo_marca.svg    200 · image/svg+xml
/es/calculadora-imc/     @graph with WebApplication + BreadcrumbList
```

The zone rate-limit rule also changed and is live: it now reads
`not starts_with(http.request.uri.path, "/assets/")` (ruleset version 2). The 216-entry service-worker
precache could not install while chunk downloads counted against 100 requests per 10 s of the Free
plan. Verified: 140 requests to `/assets/*` return 200; 120 requests to `/` still get blocked after
~100.

Two more zone changes happened the same day, both evidence-driven (see `COMPLETED.md` → Appendix C):

- `early_hints` was turned **off**. On, it produced 832 weighted `504` responses in six days
  (re-measured 2026-11-04; the original note said 671), all from
  `requestSource = "earlyHintsCache"`, against zero before.
- The social card gained `twitter:image:alt`, `og:image:type` and `og:locale:alternate` (`99f1ed2`).

## Review 2026-11-04 — traffic, SEO and security audit

Independent audit against the live zone (`64ab68…1063` / `bc4d1b…b05b`), the public HTML,
`sitemap-0.xml`, response headers and the deployed bundle. Raw dumps live in the sibling
`ProyectoGymLab/reports/` folder: `cloudflare-gymlab-2026-11-04.md` and
`auditoria-gymlab-2026-11-04.md`.

### Headline numbers (30 days)

Re-measured on 2026-11-04 against the live zone with the Cloudflare SQL API
(`events.httpRequests`, `2026-10-05T00:00Z` → `2026-11-04T00:00Z`):

| Metric | Value | Note |
| --- | --- | --- |
| Total requests (weighted) | 52,514 | 37,788 observed rows |
| `app.gymlab.dev` | 15,908 (30.3%) | the app itself, not a preview |
| Indexable URLs in sitemap | 12 | matches the T15 baseline |
| Web Analytics (RUM) | unusable here | the beacon is never injected on Worker responses; see below |
| Verified bots | 3,110 | AI Search 1,770 · Crawler 600 · AI Crawler 590 (audit, not re-measured) |
| Top content path after `/` | `/wp-admin/install.php` | 1,341 requests — scanning noise |

### Human traffic: what is measurable and what is not (verified 2026-11-04)

**Web Analytics (RUM) cannot measure this site.** Cloudflare's own FAQ says RUM *"cannot collect
metrics from Worker subrequests"*, and both `gymlab.dev` and `app.gymlab.dev` are served by Workers.
Confirmed in the served HTML: no `cloudflareinsights`, `data-cf-beacon` or `/cdn-cgi/rum` reference,
even though the Web Analytics site is configured with `auto_install: true`. The 30 "pageviews" the
RUM dataset reports are therefore not a human signal — they arrive from US, Taiwan, China, Belarus,
Russia, Korea, Canada and Uruguay, including a `browser: Unknown` row, which is a headless-client
pattern, not an audience.

**Cloudflare has no "real human" metric.** Per
[About Cloudflare Analytics](https://developers.cloudflare.com/analytics/faq/about-analytics/):
*"Once Cloudflare identifies a unique IP address for a request, we identify such request as a visit"*,
and a bot, plugin or API consuming partial content *"counts as a unique visitor"*. The Free-plan
`Analytics → Traffic → Web Traffic` panel exposes **Unique Visitors**, and the doc warns those
metrics *"include legitimate user requests as well as crawlers and threats"*.

**The only signal an HTML-only scraper cannot fake is rendering.** A client that renders the page
also fetches the CSS bundle and the fonts:

| Signal (30 days) | Weighted |
| --- | --- |
| HTML document loads (`/es/`, `/en/`, calculators) | 1,647 |
| CSS bundle loads | 210 |
| Font loads (`woff2`) | 882 |

So **87% of the page traffic never rendered**, and part of the remaining 210 has impossible UAs
(`Chrome/125` paired with `Edge/12.246`, `Chrome/134.0.0.0 Safari/537.3`, `HeadlessChrome/155`).
Plausible real browsers: **between ~30 and ~130 in 30 days**. That is the honest range; anything
more precise is invented.

**The right method from here:** read **Unique Visitors** in `Analytics → Traffic` (edge, server-side,
unblockable, 24 h delay on Free) and separate bots with `botScore` / Security Analytics — never with
a JS beacon. The SQL API does not expose `uniques`; only the GraphQL API
(`httpRequests1dGroups.uniq.uniques`) and the dashboard do.

### Confirmations of open items

- **T16 WAF works, with corrected numbers.** Daily `gymlab.dev` 404s: 188 / 969 / 5,309 / 645 /
  1,329 (19–23 Oct) → 60 / 594 / 374 / 804 / 2 / 98 / 167 / 395 / 2 / 161 / 129 (24 Oct–3 Nov),
  while 403s rose to 84–1,269/day. The direction holds; the audit's "1,056–2,432" and "2–359"
  ranges do not.
- **T16 `early_hints` revert holds.** Every 504 in the window is `requestSource = earlyHintsCache`,
  24–29 Oct (**832 weighted** on re-measurement; the earlier note said 671 — different window and
  sampling); zero after 29 Oct.
- **T15 sitemap baseline.** 12 URLs, 6 pages × 2 locales, correct `hreflang`.
- **`botScore` still 403.** Confirms the scope block in "Reading analytics".
- **No secrets in the app bundle.** `/assets/index-C7OKhvMt.js` (92 KB) has no `service_role`,
  JWT, `sk-`, `AIza`, private key or AWS key.

### Corrections to the audit (verified 2026-11-04)

Three claims did not survive re-verification against the live zone and the repo:

1. **`app.gymlab.dev` is not a preview/dev surface — it is the product.** `gymlab-app/wrangler.jsonc`
   declares it as the Worker's custom domain (`"name": "gymlab-app"`) and serves the built SPA from
   `./dist`. It must stay public: putting Cloudflare Access there locks every user out of the app.
   The audit's "if it is preview/dev" was an unverified hypothesis. **Drop the Access item.**
2. **`www` already answers `301` → `https://gymlab.dev/`.** Verified live. No action needed.
3. **The CSP is not missing.** `gymlab.dev` sends `content-security-policy-report-only` with
   `default-src 'self'`. It is report-only, not enforcing — a different (smaller) problem.
   `app.gymlab.dev` is the host that lacks `X-Frame-Options` and `Permissions-Policy`.

### New findings (not in T15/T16)

1. **Soft-404 on `app.gymlab.dev` — confirmed, and it is a code bug.** `not_found_handling:
   "single-page-application"` in `gymlab-app/wrangler.jsonc` makes every unknown path return `200`
   + `index.html` (3,999 B). Verified live: `/pinfo.php`, `/beta/phpinfo.php` and
   `/backend/web/phpinfo.php` all answer `200 text/html`. Volume: **1,168 weighted requests/30 d**
   on scanner-shaped paths (`.php`, `.env`, `.git`, `.bak`) got a `200` on that host, and the same
   paths on `:80`, `:8080`, `:8443` and `:8880` also return `200`.
   **Fix:** return `404` when the path looks like a file (has an extension), keep the SPA fallback
   for real client routes. A blanket `404` breaks the router.
2. **The app host carries real traffic, not only scanners.** Real browser UAs (Chrome on macOS,
   Windows, Android and iPhone Safari), Applebot, HeadlessChrome and agents all appear in the same
   window. So 15,908 requests is a product being used plus scanners the soft-404 rewards — not
   "33% of noise".
3. **EN slug regression — fixed 2026-11-05.** The English calculators now publish
   `/en/bmi-calculator/`, `/en/one-rep-max-calculator/` and `/en/calorie-calculator/`; the old
   Spanish-slug URLs `301` to them. Evidence in `odd/tasks/en-calculator-slugs.md`.
4. **Calculator pages are thin.** Re-measured: 203 words (`calculadora-imc`), 226 (`1rm`),
   241 (`calorias`). Below what ranks against 1,000+ word competitors.
5. **6 of 9 app calculators are unpublished.** Only BMI, 1RM and TDEE exist on the web.
6. **WAF probe coverage gap.** The custom rule blocks only `/.env`, `/.git/`, `/wp-*`,
   `xmlrpc.php`, `wlwmanifest.xml` and `/config.json`. The account-level **Cloudflare Managed Free
   Ruleset v84** is active (2026-11-03) and catches many probes, but not all: `/pinfo.php` still
   answers `200`. `phpinfo`, `/actuator`, `/server-status`, `/cgi-bin`, `/.aws`, `/.ssh`,
   `/vendor/` and `/storage/` are still worth adding to the custom rule.
7. **No `llms.txt`.** Verified `404`. AI Search already crawls 1,770 requests/30 d.
8. **`/signup`, `/login`, `/signin` and `/register` return `403` on the app host** with
   `securityAction = block`, and no custom rule matches them — the managed ruleset does. Harmless
   today because accounts are not shipped, but a landmine for F133 (accounts + sync).

### Blocking audit (2026-11-04)

Every block active on the zone, what it actually stopped in 30 days, and whether it can hit a real
user. State after reverting the Bot Fight Mode experiment:

| Block | Config | Volume | Hits | Real-traffic risk |
| --- | --- | --- | --- | --- |
| Custom WAF rule | `/.env`, `/.git/`, `/wp-*`, `xmlrpc.php`, `wlwmanifest.xml`, `/config.json` | ~2,500 | scanner paths only | none observed |
| Cloudflare Managed Free Ruleset v84 | account level, 30+ CVE rules + Validate Headers | ~2,600 (403) | exploits, `/signup` `/login` `/signin` `/register`, `/` | none today; **breaks F133 logins** |
| Rate limit v2 | 100 req/10 s per IP, 10 s block, excludes `/assets/` | ~400 (429) | `opencode` tooling, `/Jenkinsfile`, scanners | low; CGNAT caveat |
| Security level `medium` + browser check | challenges, not blocks | — | — | low |
| DDoS L7 · Normalization · Response Firewall | managed, automatic | — | — | none |
| IP Access rules · Page Rules · Lockdowns | 0 | — | — | none |

Blocks on legitimate pages in the window: **38 on `/es/`** (2.3% of 1,647 HTML loads), all from the
same `Chrome/131` UA that probes `/.env.uat` and `/build/.env`; **zero** on `/en/`, the calculators
and the legal pages; and — after 2026-10-29 10:06 UTC — **zero** on `/assets/*`, `/sw.js` or
`/manifest.webmanifest`. The 106 asset `429`s on 29 Oct all landed at 09:00 UTC, before the rate
limit v2 deploy, so the `/assets/` exclusion works.

**Reverted:** Bot Fight Mode (`fight_mode` + `enable_js`) and the `managed_challenge` rule for the
spoofed iOS 13.2.3 UA. Bot Fight Mode cannot be excepted by WAF rules on Free, and it injects
JavaScript Detections into every HTML response — on a site that ships no JS of its own. Verified
after the revert: no `challenge-platform` in the served HTML, the spoofed UA back to `200`, and the
custom ruleset back to its single original rule.

### Actions this review adds

- [x] Fix the `app.gymlab.dev` soft-404 with a file-extension rule; keep the SPA fallback.
      **Shipped 2026-11-04** in `gymlab-app` (`4e5f5c55`, deployed as Worker version `383f72c2`).
      Production verified: `/pinfo.php`, `/beta/phpinfo.php`, `/backend/web/phpinfo.php`,
      `/backup.bak` → 404; `/`, `/entrenar`, `/entrenamiento/active`, `/sw.js`,
      `/manifest.webmanifest` and real `/assets/` chunks → 200.
- [ ] Extend the custom WAF rule with `phpinfo`, `/actuator`, `/server-status`, `/cgi-bin`,
      `/.aws`, `/.ssh`, `/vendor/`, `/storage/`.
- [x] **Bot Fight Mode evaluated and reverted** (2026-11-04). Turning it on (`fight_mode` +
      `enable_js`) injected JavaScript Detections into every HTML response and cannot be excepted by
      WAF rules on Free; the spoofed-UA `managed_challenge` rule that came with it was also removed.
      The site is back to zero client JS and the fake iPhone UA back to `200`.
- [ ] Add `X-Frame-Options` and `Permissions-Policy` to `app.gymlab.dev`.
- [ ] Promote the CSP from report-only to enforcing once the reports are clean. If Bot Fight Mode is
      ever re-enabled, allow `/cdn-cgi/challenge-platform/` (or use nonces) first: JavaScript
      Detections is injected there and an enforcing `script-src 'self'` would block it.
- [x] Localise the EN calculator slugs and 301 the current ones. **Shipped 2026-11-05**; gate
      **317/317**. Evidence in `odd/tasks/en-calculator-slugs.md`.
- [x] Grow the three calculator pages to 800+ words before building new ones. Implemented on the
      feature branch; pending delivery. Evidence: `odd/tasks/calculator-depth.md`.
- [x] Publish `llms.txt`. Implemented on the feature branch; pending delivery, with no commit yet.
      The build gate asserts the file plus every site URL it lists.
- [x] 20-exercise pilot completed; its measurement was not verified in the available evidence.
      See Phase 6 and the current Search Console review above before planning further scale.
- [ ] Revisit the `/signup` 403 before F133 ships accounts.

### Strategic read

Current Search Console coverage is unverified. The 12-URL submission was only the 2026-10-30
baseline, before the current 1,588-URL sitemap; it is not a current indexed/discovered count. The
pSEO catalogue remains a product decision (see Backlog). Use the current Search Console review above
to inform any further scaling rather than assuming indexation.

## Reading analytics

`GET /accounts/{account_tag}/analytics/sql?query=…`, ClickHouse-like dialect.

- The time range must be in the SQL (`timestamp >= '…' AND timestamp < '…'`), and `LIMIT` is required
  with `ORDER BY`.
- `events.httpRequests` filters by `zoneTag`; `events.rumPageloadEvents` and `events.rumWebvitalsEvents`
  need **both** `accountTag` and `siteTag` (with `siteTag` alone they return `422`).
- No `quantile()`/`APPROX_QUANTILE()`, and no `MIN()` over sampled datasets: use `avg()` and `countIf()`.
  91 datasets exist (`/analytics/sql/introspection`).
- `botScore` on `httpRequests` returns `403` (missing scope).

### MCP blockers and how to unblock them

| Block | Evidence | Way out |
| --- | --- | --- |
| Token management (`/user/tokens`) | `403 · 9109 · "No OAuth scope covers this endpoint"` | Connect with an **API token** (Bearer) holding *API Tokens Read* |
| Billing/subscriptions | `403 · 10000 Authentication error` | API token with *Billing Read* |
| `botScore` in analytics | `403 · "not permitted to access column"` | Re-authorise with a wider scope, or infer from `userAgent` + `ja4` |
| `clientRefererHost` in analytics | `403 · "not permitted to access column on events.httpRequests: clientRefererHost"` | Wider analytics scope; blocks verifying the "zero external referrers" claim |
| R2 | `403 · 10042 · "Please enable R2 through the Cloudflare Dashboard"` | Enable R2 in the dashboard (asks for a payment method), only if the app needs storage |
| Free plan | `custom_certificate_quota: 0`, `page_rule_quota: 3` | Plan ceiling, not a permission problem |
| `?codemode=false` | — | **Do not use it**: expands ~3,780 tools (~244k tokens) |

## How to resume

1. Read `AGENTS.md`, this file and `COMPLETED.md`; then `odd/tasks/` for the task at hand.
2. Optional memory context: Engram project `webgymlab`.
3. `npm install` if `node_modules` is missing → `npm run dev` to preview.
4. The content library (787 bilingual pages), guides hub, header and search are deployed
   (`odd/tasks/header-search-session.md`). The `feat/article-structured-data` work was merged into
   `main` and deployed on 2026-11-30 (`7d68cc9`): article schema, visible breadcrumbs, RelatedGuides,
   `llms.txt`, CTA clarity, nine calculators, route manifest, design tokens/CSS extraction, English
   default and the language cookie. Production checks passed 17/17.
5. Resolve a blocker before picking its item. Remaining open work is owner/external: legal data and
   controller identity; live Search Console review; the app beacon decision; Cloudflare/Search
   Console access; image-pipeline authorization; and the parked routine pages and chooser scope.
   Owner-gated actions remain subject to owner authorization.
6. Verify with `npm run verify` (`check:copy`, `check:routes`, `check:design`, build, `check:i18n`).

## Useful commands

- Dev `npm run dev` · Build `npm run build` · Preview `npm run preview` · Deploy `npx wrangler deploy`
- Bilingual gate `npm run check:i18n` — run after a build: route set, canonical/hreflang agreement,
  no Spanish leftovers under `/en/`, redirect rules, sitemap alternates, JSON-LD shape.
- Re-capture app screenshots (from the app repo):
  `cd ProyectoGymLab/gymlab-app` then
  `python tests/e2e/scripts/with_server.py "<path-to-WebGymLab>\scripts\capture-screens.py" --port 5180`
  (add `$env:GYMLAB_RECON='1'` for a broad sweep into `%TEMP%/gymlab-recon`).

## Backlog (not scheduled)

- Waitlist/email capture (deferred by decision — needs a backend and privacy updates).
- Palettes/day-night on the web (explicitly out of scope: gold × night only).
- Store listing assets: reuse the vertical screenshots from `public/screens/`.
- Informational guides for real long-tail queries (routine for beginners, sets per muscle, how to
  progress when stuck) and one page per exercise from the 873-item catalogue. Both are product
  decisions before they are content decisions.
