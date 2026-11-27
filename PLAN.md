# GymLab Web — Continuation Plan

Handoff document to continue this project in a new session. Canonical project rules live in
`AGENTS.md`. Closed work and the measurement baselines are archived in `COMPLETED.md`; task-by-task
evidence lives in `odd/tasks/*.md` and in Engram (project `webgymlab`).

Last updated: 2026-11-26.

## Where we are

- Repo `Yvesdefaria/GymLab-Web` → local `WebGymLab`. Stack: Astro + MDX + Tailwind v4 (CSS-first),
  TypeScript strict, fully static. Languages `es` (default) and `en-GB`, both under a locale prefix.
- Production is **live** at `https://gymlab.dev`, served by the Worker `gymlab-web` with static assets.
  It is not Cloudflare Pages. Deploy with `npx wrangler deploy`.
- Production is **live with the full content library, the global header and the site search**
  (2026-11-26): build **1,592 pages**, sitemap **1,588 URLs**. Gates: `check:copy`
  **40,137/40,137**, `check:i18n` **26,373/26,373**. The live search index
  (`/search/es.json`) returns **787 guides, 53 sections and 7 pages**; `/es/` and `/en/`
  serve the new header. Runtime suite: **55/55**.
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
- Gates: `npm run verify` = `check:copy` **40,137/40,137** + build **1,592 pages** + `check:i18n`
  **26,373/26,373** (1,588 sitemap URLs). The batches 78-79 render pass covered 224 page/width pairs
  with 0 clipped cells.
- Docs: `odd/tasks/content-library-session.md` (the handoff), `odd/tasks/content-pages.md` (the closed
  checklist), `odd/tasks/content-library-batch-79.md` (the last batch) and
  `odd/tasks/guides-page-contract.md` (the page contract and copy gate).
- **No content rows are pending.** What is left is the phased work, not more pages: Phase 1 JSON-LD and
  per-article OG, Phase 2's remaining internal links and `llms.txt`, Phase 3 CTA, Phase 5 image
  pipeline, Phase 6 the Search Console reading, Phase 7 the scaling architecture.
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

**Correction to the record:** the first guide is built locally but **not deployed**.
`https://gymlab.dev/es/rutinas-espalda/` and `/en/back-routines/` return `404`; the live
`sitemap-0.xml` still publishes 12 URLs while `dist/` has 14. Local `main` is 2 commits ahead
(`db3343b`, `ca8dd8e`).

### Phase 0 — Ship what exists

- [ ] Push `db3343b` + `ca8dd8e`; verify both article URLs return `200` and `sitemap-0.xml` has 14 URLs.
- [ ] Fix the article language switch: it renders `/en/rutinas-espalda/` and `/es/back-routines/`, both
      `404`. `localeSwitchPath` only swaps the prefix because the article pair is not in `ROUTES`.
      Pass `alternates` into `Header` or resolve the slug from the collection.
- [ ] Extend `check:i18n` to assert every `lang-switch` href resolves to a built file. The gate
      validates canonical and hreflang (correct), not the visible switcher.

### Phase 1 — Article contract

- [x] Add `Article` + `BreadcrumbList` JSON-LD to `ArticleLayout`: author = Organization GymLab,
      `dateModified` from valid `updated`, and no `datePublished` because reliable first-publication
      metadata is unavailable. The Organization author and `updated` field already exist, so the
      content schema needs no expansion. Evidence: commit `b2a2cb9`; `npm run verify` passed
      (40,137 copy assertions, 1,592 pages, 27,947 i18n assertions).
- [ ] Set `og:type=article` and a 1200×630 per-article OG image; keep pending until Phase 5 produces
      accurate per-article image derivatives.
- [x] Extend `check:i18n` to assert each locale's article graph, source `updated`, Organization author,
      and localized canonical breadcrumb.
- [x] Fix the voseo in the article CTA ("Llevá" → "Lleva"); `ArticleLayout` currently uses neutral
      Spanish copy.

### Phase 2 — Information architecture and discovery

- [x] Guides hub and global discovery shipped 2026-11-26: `/es/guias/` + `/en/guides/` with
      block/section anchors, the Explorar header panel and the site search. The cascade and
      `GUIDES_ENABLED` are gone. Evidence: `odd/tasks/header-search-session.md`.
- [x] Visible article → hub breadcrumbs shipped 2026-11-27: homepage → localized guides hub → current
      article, with localized labels. Evidence: commit `d3bec34`; `npm run verify` passed
      (40,137 copy assertions, 1,592 pages, 29,521 i18n assertions).
- [x] Add six same-locale RelatedGuides cards to each article, following Phase 11's scoring, fallback,
      accessibility and responsive requirements. The owner selected six on 2026-11-27. Evidence:
      commit `e9701d7`; `npm run verify` passed (40,137 copy assertions, 1,592 pages,
      37,391 i18n assertions). Do not add a separate 2–3 link list. Per-section hubs remain optional.
- [ ] Publish `llms.txt` (currently `404`) while AI Search already makes ~1,770 requests/30 d.
- [ ] Deploy the redirect map with the first bulk publish: old slug → `/es/<slug>/` `301`, generated
      from the archive manifest, 20 sampled before release.

### Phase 3 — Conversion

- [ ] Make the offer singular and true. Today "Prueba la app" points at the working web app while the
      chips below say "Próximamente en Google Play / App Store", and the email FAQ asks to hear about
      a launch of something already usable. Split: web app = "Probar en el navegador"; stores =
      "Avísame cuando llegue".
- [ ] Change the article CTA from "Descargar la app" to "Abrir la app"; it currently promises a
      download that does not exist.
- [ ] Add a trust line by every CTA: "Sin cuenta · Gratis · Tus datos en tu teléfono" (all true).
- [ ] Add a chooser above the eleven tables: goal → routine → days, so the reader picks in ten seconds.

### Phase 4 — Copy and content quality

- [ ] Grow the 3 calculators to 800+ words: definition, formula, worked example, comparison table,
      4–6 FAQs. They are 203–241 words today and are the only link-earning assets.
- [x] Normalise the article to `tú` (it mixes 8 vosotros forms with 17 tú forms), fix the three
      broken sentences, the orphan footnote asterisks and "el sitio indicado". **Done for the 46
      pages; `check:copy` enforces it.**
- [ ] Add one link from each calculator to its matching guide and one from the guide to each calculator.

### Phase 5 — Images

- [ ] Build the image pipeline before article #2: move heroes to `src/assets`, render `<Picture>` with
      AVIF/WebP at 480/768/1200 px, quality ~80, budget ≤150 KB at 1200 px. The current hero is a
      single 3375×2250 JPEG at 462 KB with no `srcset`.
- [ ] Make `heroSource`, `heroLicense` and `heroAuthor` **required** frontmatter. 792 images cannot be
      audited retroactively; a required field is the only ledger that survives.
- [ ] Add `/content/*` to `public/_headers`; heroes carry no cache rule today.
- [ ] Keep every image vendored: the CSP is `img-src 'self'`, so hotlinked sources break when the CSP
      leaves report-only.

### Phase 6 — Scale, after the template is right

- [x] 20-article pilot and 20-exercise pilot, then measure before scaling to 792 / 873. **46 pages
      built; the measurement on 2026-11-19 is still pending.**
- [ ] Read Search Console on **2026-11-19** before adding volume.
- [ ] Ordering guard: every page must ship an asset the original lacked (unique prose, data, images) or
      792 pages repeat the same thin/duplicate-content risk as 873 template pages.

### Phase 7 — Scaling architecture (deferred, 2026-11-06)

- **Audit and acceptance criteria:** `odd/tasks/architecture-scaling.md`; this phase starts after the
  current content batch and does not change the page chrome.
- [ ] Generate one bilingual article manifest from the frontmatter `alternate` and consume it in
      `astro.config.mjs` and `scripts/check-i18n.mjs`; remove the manual `ROUTE_PAIRS` / `PAGES` /
      `ROUTES` duplication. Keep the gate strict.
- [ ] Generate or validate `src/data/guides-nav.ts` (counts, section hrefs, block hrefs) from the
      published pages; replace the hardcoded 792 and `#` hrefs. Flip `GUIDES_ENABLED` only when
      `/es/guias/` and the section hubs exist.
- [ ] Optional: extract shared calculator chrome/styles for the 3 calculator pages; keep the math in
      `src/lib/calculators.ts`; do not build a universal page component.
- [ ] Keep the composition: `BaseLayout` → Header/Footer; `ArticleLayout`/`LegalLayout` →
      `BaseLayout`; no page-level chrome. Header/Footer changes remain one-file changes.
- **Trap:** scaling either archive before the template is right ships every defect 1,584 times; the
  sequence is to ship one, fix the contract, build the hub, then scale.

### Phase 8 — Analytics: GA4 + Search Console + MCP

- [x] Search Console verified by DNS and sitemap submitted on 2026-10-30 (see *Owner actions*).
- [ ] Create the GA4 property and a web data stream for `gymlab.dev`; obtain the `G-XXXXXXXXXX`
      measurement ID. GA4 does not exist today: no `gtag`, no measurement ID, no analytics vendor.
- [ ] Add the tag in the Astro layout, gated by an explicit consent banner: default state *denied*,
      `gtag` never fires before an explicit choice, reject as prominent as accept, no pre-checked box,
      and the privacy page explains what is collected and how to withdraw.
- [ ] Confirm the tag with Realtime, then link Search Console to GA4 for query-level joins.
- [ ] Install the GA4 and Search Console MCP servers and prove each with a real query against this
      property, not a handshake. An MCP pointed at a property with no tag returns nothing, so this
      step comes last.

### Phase 9 — Calculators from the app

- [ ] Copy the nine pure calculators (`oneRepMax`, `imc`, `tdee`, `macros`, `navy`, `bodyComposition`,
      `water`, `plates`, `converter`) and `calculators.vectors.json` verbatim from
      `ProyectoGymLab/odd/tasks/fase-146-calculadoras-compartidas.md`; do not reimplement any formula.
- [ ] Add a parity test that runs the vectors against the local copy; a drifted formula fails here.
- [ ] Build the content around the math: explanation, formula used, worked example, edge cases.
- [ ] Ship one static page per calculator in both locales with the bilingual/canonical contract and
      the existing calculator JSON-LD; close when `npm run build` and `npm run check:i18n` are green.

### Phase 10 — Coupling audit and themeability (2026-11-16)

Owner question behind this phase: changing the look of the article library must not mean touching 642
pages. Measured today: the article route is a 24-line wrapper, the articles are markdown, all 86
article CSS rules live in `ArticleLayout.astro`, and the only class used inside content is
`text-table`. The coupling is real but concentrated, and this phase makes it explicit and cheap to
change.

- [ ] **Inventory the coupling points and write them into `odd/tasks/design-coupling.md`:** content →
      layout (frontmatter fields, `lead`, H2 index, three-column tables, `text-table`, blockquote
      notes, hero 16:9), `@theme` tokens → CSS, brand tokens → `gymlab-app/src/index.css` (ported
      verbatim, so they can drift), route manifest duplication (`ROUTE_PAIRS` / `PAGES` / `ROUTES`,
      already scoped by Phase 7), and gates → structure (`check-copy`, `check-i18n`).
- [ ] Move the eight literal hex colours in `Header.astro` into `@theme`. Acceptance: no literal
      colour outside `global.css`.
- [ ] Extract the `<style>` block of `ArticleLayout.astro` (86 rules) to `src/styles/article.css` so
      the chrome and the theme can be replaced independently of the component.
- [ ] Tokenize the article geometry that is hardcoded today: 58/21/21 routine-table grid, 44rem body,
      240px sticky index, the 390px overrides. Acceptance: a table redesign is a token change.
- [ ] Document the content → layout contract as a boundary: what a redesign may change without
      touching content, and what requires a content migration.
- [ ] Add a gate that fails on a literal colour or a page-level `<style>` outside the allowed files,
      so the coupling cannot creep back between redesigns.
- [ ] Fold the three calculator pages onto the shared chrome scoped in Phase 7; do not build a
      universal page component.
- **Acceptance for the phase:** a palette swap is one file, a typography swap is one file, and an
  article redesign is `ArticleLayout` plus `article.css`. Prove it by restyling three pages (one per
  block) from the tokens alone.
- **Trap:** this phase is not a redesign and ships no visual change. Its only product is that the next
  redesign is cheap; mixing it with a visual refresh hides regressions in both.

### Phase 11 — Related guides at the end of every article (2026-11-21)

Owner question behind this phase: every article should end with a carousel of similar or interesting
pages, without editing 1,002 files. Measured today: every article renders through `ArticleLayout.astro`,
the frontmatter already carries `block`, `section` and 3-5 `tags`, the content has zero inline images
and zero per-page CSS, and the route is a 24-line wrapper that already reads the collection. The
relevance can be computed at build time and the section added once.

- [x] Build `src/components/RelatedGuides.astro`: `getCollection('articles')`, keep the same `lang`,
      exclude the current entry, score same `section` +3, same `block` +1, each shared tag +1, take six,
      break ties by title. Fallback to the same block when the section has fewer than six. The
      collection is cached by Astro, so build time does not grow per page.
- [x] Render a `<section>` with a heading ("Más de <section>", EN "More on <section>") and a horizontal
      scroller with `scroll-snap-type: x mandatory`; cards show the section label, the title and an
      arrow. No autoplay, no infinite loop, no framework.
- [x] Text cards first. Do not put the 1280 px hero inside a 300 px card before Phase 5 produces
      thumbnails; the waste is 40-250 KB per card.
- [x] Arrows as `<button>` with `aria-label`, shown only when the scroller overflows, plus
      `prefers-reduced-motion`; keyboard users get the native scroller and focus-visible rings.
- [x] Clamp titles to two lines and size cards so a 45-60 character title does not overflow at 360 px.
      The page itself must never gain horizontal scroll.
- [ ] Optional editorial override as a later step: `related: []` in the frontmatter schema, used only
      when present. The automatic path must ship without any content migration.
- [x] QA with the render pass on one page per block at 360/390/768/1280, including a page whose title
      is exactly 60 characters.
- **Decisions:** six cards, automatic relevance by default, manual override optional, no autoplay,
  text-first. The section does not go on the landing, the calculators or the legal pages in this phase.
- **Acceptance:** every article ends with six working links to same-locale pages, no content file is
  edited, `check:copy` / build / `check:i18n` stay green, and no page overflows horizontally.
- **Evidence:** commit `e9701d7`; `npm run verify` passed (40,137 copy assertions, 1,592 pages,
  37,391 i18n assertions). The optional editorial override remains deferred.
- **Trap:** a carousel that hides the links behind an interaction, or a card grid that ships the full
  hero in a thumbnail slot. This phase adds internal linking and navigation, not a new image pipeline.

## Legal and compliance — audit (2026-11-25)

Measured today: the site sets **no cookies**. The live response carries no `set-cookie`, and the source
has zero third-party scripts (`gtag`, Plausible, Matomo, Fathom), zero `<form>`/`<input>` and zero
`document.cookie`/`localStorage`/`sessionStorage`. The cookie question is therefore a decision about
analytics, not a technical debt.

- [ ] **Aviso Legal (LSSI art. 10).** The site has no provider identification; the only contact published
      is `gymlab@gymlab.dev`. Add `/es/aviso-legal/` + `/en/legal-notice/` with titular, NIF, domicilio,
      correo y actividad. **Blocked by owner data**: a NIF and an address cannot be invented.
- [ ] **Privacy policy: the controller and the website.** Section 1 says the app is "developed independently"
      but never names the controller, which art. 13.1.a RGPD requires, and the policy describes only the
      app (IndexedDB, Health Connect, Sentry, PostHog). Add the identity and one website section: no
      cookies, no analytics, no forms; the only personal data is the email a reader sends; Cloudflare
      processes technical logs for security. Keep it true or do not publish it.
- [ ] **Cookie policy and consent banner only when non-exempt cookies exist.** If Phase 8 adds GA4, then
      and only then: a page with a real inventory (name, provider, purpose, expiry) and a banner where
      reject is as easy as accept, default denied, nothing fires before the choice. Do not publish a
      cookie policy for cookies the site does not set: an inaccurate inventory is worse than none.
- **Verified, nothing to do:** slugs are already translated per locale in all 787 pairs (the `/content/`
      path is the hero folder, not a route); hreflang is reciprocal with `x-default` pointing at the
      Spanish URL and `check:i18n` asserts it; `/` answers `302 → /es/` and every pair carries its
      alternates in the sitemap.
- **Rejected:** one Search Console property per subdirectory (`/es/`, `/en/`). The Domain property
      already covers both; the language split is a filter or a regex in the Pages report, not a second
      property that needs its own verification and divides the data.
- **Reference reviewed (2026-11-25):** `gymlab-ibiza.com/politica-de-cookies/` belongs to a different
      business (a gym in Ibiza). Its page names no concrete cookie, no provider and no duration, only
      categories, which is exactly what the AEPD requires. Useful as a section list, not as a model.

## Open work

### T15 — SEO, open items

- [ ] **Routine pages** from the app seed — **blocked by decision**: which routines to publish and the
      shape of the seed.
- [ ] **Search Console reading at 4 weeks** — first useful read ~**2026-11-19**. Prioritise by real
      impressions, not intuition. Verification is done; submitting the sitemap is the open step and
      lives under *Search Console* in owner actions below.
- [x] **Social card completed** (2026-10-29, `99f1ed2`): `twitter:image:alt`, `og:image:type` and
      `og:locale:alternate`, plus three gate assertions per landing.
- **Deliberately not done, with reasons:**
      - `lastmod` in the sitemap: the only value available is the build date, which moves on
        docs-only commits. A `lastmod` that is not the content's real change date teaches Google to
        distrust the field, which is the opposite of what it is for.
      - A per-locale OG image: there is one card for both locales; `og:locale:alternate` declares the
        other audience without inventing a second design. Worth doing only when someone can compose
        an English card that matches the Spanish one.

### T16 — Cloudflare, open items

- [ ] **Web Analytics beacon on `app.gymlab.dev`** — **blocked by decision, not technique**: it is a new
      collection that the privacy policy and Play Data Safety do not declare yet, and the app repo
      requires an approved manual push. The three steps go together.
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
- [ ] **Zero external referrers**: nobody arrives from search or social. Crosses with T15.
      **Unverifiable with the current token**: `clientRefererHost` returns `403` (see the blockers
      table). Needs a wider analytics scope before this claim can be confirmed or denied.

### T17 — Layout, open items

- [ ] **Site-wide horizontal overflow at 768-820 px.** Every page, including the landing (`/es/`),
      scrolls ~51 px sideways at exactly 768 px and ~1 px at 820; 700 and 900 are clean. It predates
      batches 33-35 and is not caused by the article tables. Find the element that keeps its width
      when the article grid switches at 900 px.
- [x] **Long rep strings in routine tables** (2026-11-17): the reps column was `nowrap` above the
      mobile breakpoint, so five-number strings clipped between 768 and 1280 px. The cells now wrap
      at every width; short strings look identical.

## Owner actions (not delegable)

- [ ] **2FA on the Cloudflare account.** Verified still off on 2026-10-28. The account has a single
      user holding Super Administrator - All Privileges, so one password is the whole domain.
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

**State:** the Domain property is **already verified by DNS**. The `google-site-verification=4FZDknwez…`
TXT sits on the apex, so it covers `gymlab.dev`, `www.gymlab.dev` and `app.gymlab.dev`. What is *not*
confirmed is the sitemap submission — and nothing gets indexed until Google crawls.

This is the bottleneck for every SEO change shipped on 2026-10-29: 12 URLs, the calculator schema and
the landing graph are invisible until they are crawled.

- [x] **Submit `https://gymlab.dev/sitemap-index.xml`** under *Sitemaps* — **done 2026-10-30**, status
      *Correcto*. It publishes 12 URLs (6 pages × 2 locales) with `hreflang` alternates.
      Gotcha that cost a round trip: the field takes a **full URL on a Domain property** and **a bare
      path on a URL-prefix property**. Typing the wrong one for the selected property returns
      "not a valid path".
- [ ] **Request indexing** in *URL Inspection* for the four that matter most, one at a time (the daily
      quota is small): `/es/`, `/en/`, `/es/calculadora-imc/`, `/es/calcular-calorias/`.
- [ ] **Check coverage after 48–72 h**: 12 discovered, and the only exclusions should be the `noindex`
      redirect stubs plus `app.gymlab.dev`.
- [ ] **Confirm the enhancements appear**: `SoftwareApplication` on the landing and `BreadcrumbList` on
      the calculators show up under *Enhancements* once crawled.
- [ ] **First useful Performance read ~2026-11-19.** Anything optimised before that date is a guess.

## Pending native review

**Open transaction `review-bf1585fd7f8b1c1f` (2026-11-08/09).** Created for the batch 10 route
registration only: base tree `1c601a15…b0643`, candidate `a0c88663…d2dde`, 6 files, 279 changed
lines, risk `medium` (executable change in `astro.config.mjs`), one selected lens `review-reliability`,
correction budget 140. The reviewer task was interrupted before it produced a capture, so the
transaction is still in state `reviewing` with **no verdict and no receipt**. Nothing was mutated:
no correction ran, no authority was burned. Resume with the bound
`gentle-ai review status` for that lineage and repository context, or leave it open; delivery is
under ordinary repository policy either way.

Two facts worth keeping:

- The **whole batch** (base `6547621`, 36 files, 2,131 lines) was consented to and refused by the
  native preflight with `lens_context_budget_exceeded`. That stop is terminal: no authority is
  created, retrying the same candidate cannot succeed, and the fix is smaller candidates. The 20
  article files are therefore **not** natively reviewed; they are covered by `check:copy`,
  `check:i18n`, the internal-link resolution check and the TOC-anchor check.
- The stale `review-bb1b28cdd5e6324c` record (2026-10-24) no longer exists in the authority store:
  `review status` reports zero lineages. There is nothing to resolve there.

A decline or an open transaction never disables RDD: `gentle-ai review mode status` reads `on`,
decided by the global scope, with the clone-local scope unset.

## Pending in the app repo

**Nothing.** On 2026-11-04 the owner authorized the pushes: `main` went `bdad47f7` → `7e575b8f`
(58 commits, including the PWA auto-update merge) and then `7e575b8f` → `4e5f5c55` (F139.18 plus the
`app.gymlab.dev` soft-404 fix). Local and `origin/main` are in sync, and the soft-404 fix is deployed
as Worker version `383f72c2`.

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
- [ ] Grow the three calculator pages to 800+ words before building new ones.
- [ ] Publish `llms.txt`.
- [ ] 20-exercise pilot before the full 873-page catalogue (thin-content risk).
- [ ] Revisit the `/signup` 403 before F133 ships accounts.

### Strategic read

The bottleneck is not security or performance: it is 12 indexable URLs against 873 exercises,
68 routines and 9 calculators. The pSEO catalogue stays a product decision (see Backlog), but the
sequence is now explicit: fix measurement, ship the 20-exercise pilot, measure, then scale.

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
4. **The content library is finished (787/792, fully deployed)** and the header/search shipped
   (handoff: `odd/tasks/header-search-session.md`). Start from *Legal and compliance*, then Phase 1
   (JSON-LD/OG), Phase 2's remaining `llms.txt` and the redirect map.
5. Pick the first unchecked item above; follow repo conventions (work-unit commits, no AI attribution).
6. Verify with `npm run build` **then** `npm run check:i18n`.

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
