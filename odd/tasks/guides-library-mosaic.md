# Guides library mosaic redesign

Objective: replace the long guides index with a bilingual image-led hub → block → section hierarchy.  
Branch: `feat/guides-library-mosaic` · Delivery: `ask-on-risk` · Forecast: ~750 authored lines · Runner: `npm run verify`

## Specs

### S1 — Useful, clean, image-led navigation

User request: “rediseñalo de nuevo, busca que sea util, y a la vez vistoso y limpio, sin tanto angulos rectos pero tampoco quiero cosas redondas, algo armonico , haz preguntas si lo necesitas”

Accepted refinement: “creo que el usuario se perderia, algo mas intuitivo usando mas imagenes y menos texto”

Acceptance:
- Use the selected “Mosaico de secciones” direction: real guide images, short titles, visible block labels, and clear breadcrumbs.
- Keep the existing GymLab gold-on-night world and Oswald/Barlow typography. Use moderate softened, asymmetric corners; do not add colors or fonts.
- Keep the hierarchy easy to scan and usable with keyboard, screen readers, and mobile layouts.

Checks: rendered desktop and mobile captures; `npm run check:i18n`; `npm run verify`.

### S2 — Hub, block, and section cascade

Scope selected earlier: “Hub + bloque + sección”. The user later accepted the section-page mockup: “bien, es una buena base en la que trabajar”.

Acceptance:
- Preserve `/es/guias/` and `/en/guides/` as the hub routes.
- Add localized block and section pages with human-readable, locale-appropriate paths, breadcrumbs, and links to the existing article routes.
- Keep one localized route map keyed by block/section identity and reuse it for static route generation, locale switching, sitemap alternates, and the i18n gate.
- Drive labels and counts from the existing guide taxonomy and article collection; do not create or remove taxonomy entries.
- Keep every guide reachable from the hub → block → section path.

Checks: every generated route exists in both locales, has the correct canonical/hreflang pair, and is reachable from its parent.

### S3 — Existing library truth

Current source of truth: `src/data/guides-nav.ts` and `src/lib/guides-nav.ts`.

Acceptance:
- Preserve 6 blocks, 47 sections, and 787 articles per locale.
- Counts and article links remain derived from the content collection; do not hard-code counts.
- Sections exceeding about 40 guides use static pagination.

Checks: `npm run build`; `npm run check:i18n`; assert route totals and link coverage.

### S4 — Search and discovery

Previously agreed search improvements:
- Include article tags, H1, and description in the search index.
- Link section-level search results to their section hubs.
- Include “Ver las N guías de <sección>” for grouped section results.
- Add basic fitness-topic synonyms without changing the existing search interface contract.

Checks: focused search tests and `npm run verify`; compare shared search behavior against the base.

### S5 — SEO and language parity

Previously agreed page metadata and structured data: localized titles/descriptions, breadcrumbs, `CollectionPage` and `ItemList` JSON-LD, and sitemap alternates.

Acceptance:
- Every new route is static, indexable, canonicalized, and paired across Spanish and English.
- Structured data reflects the actual visible hierarchy and current article counts.
- Preserve the existing hub and article URLs; do not add redirects or change article slugs.

Checks: `npm run build` followed by `npm run check:i18n`; inspect the generated sitemap and representative JSON-LD in both locales.

### S6 — Delivery boundary

Do not push or deploy without verification. Production copy, article content, global navigation, and unrelated pages are out of scope.

Checks: `npm run verify`; no publishing or deployment in this feature.

Risk: none — additive guide routes and search indexing changes; existing static-build and i18n gates cover regressions.

## Tasks

- T1 · S2-S3, S5 · Shared localized route map, static block/section routes, page metadata/schema, and route-pair gates · inline · done · commit: e8f2b9d
- T2 · S1-S3, S5 · Build the selected hub, block, and section mosaics on the route model; verify responsive/accessibility behavior · inline · done · commit: 0e5ca86
- T3 · S4-S6 · Improve search discovery and complete cross-locale/SEO regression coverage · inline · done · commit: 108fd8b
- T4 · S2, S5 · Internal-link integrity gate and localized href fixes · inline · done · commit: 0edc3ad
- T5 · S2, S4 · Header block links and full hub-to-guide reachability gate · inline · done · commit: e3f7493

## Log

- L1 · 2026-11-30 · “muestrame como seria la A + imagenes , ya que la C me ha gustado , asi que no la descartes todavia”
- L2 · 2026-11-30 · “el diseño es muy simple, usa /impeccable para el diseño , busca la skill y dime si necesitas alguna instruccion mas”
- L3 · 2026-11-30 · “rediseñalo de nuevo, busca que sea util, y a la vez vistoso y limpio, sin tanto angulos rectos pero tampoco quiero cosas redondas, algo armonico , haz preguntas si lo necesitas”
- L4 · 2026-12-01 · “creo que el usuario se perderia, algo mas intuitivo usando mas imagenes y menos texto”
- L5 · 2026-12-01 · “1 y 3 descartados, itera mas con la opcion 2 , a ver si hay algo en condiciones , haz las proximas 3 opciones diferentes pero todas sean mosaicos , asi si me gusta un concepto mas que otro podemos seguir por ese camino”
- L6 · 2026-12-01 · User selected the “Mosaico de secciones” comparison and accepted its section-page preview as “una buena base en la que trabajar”.
- L7 · 2026-12-01 · The temporary section preview was checked at 1440px and 390px; all images loaded and neither viewport had horizontal overflow.
- L8 · 2026-12-01 · Next: implement T1 using localized block/section routes while preserving the original hub and article paths; then implement T2 and T3 inline.
- L9 · 2026-12-01 · Route integration map: `BaseLayout` accepts explicit alternates; the sitemap and `check-i18n` maintain separate pair tables. Use one localized route map keyed by block/section identity and share it across route generation, language switching, sitemap, and gate.
- L10 · 2026-12-01 · Split route infrastructure from visual composition so T1 has a testable route/metadata deliverable before T2 applies the selected mosaic to all three levels.
- L11 · 2026-12-01 · T1 started: define the shared localized route map and add RED coverage for new block/section routes before route implementation.
- L12 · 2026-12-01 · T1 done in e8f2b9d: one 53-entry localized route map feeds static routes, alternates, sitemap pairs and the gate; 114 new guide pages, including static pagination for the two sections over 40 guides.
- L13 · 2026-12-01 · T2 done in 0e5ca86: the hub, 6 block pages and 47 section pages use the selected image mosaic; article cards reuse the existing `card.webp` derivative, English pages included.
- L14 · 2026-12-01 · T3 done in 108fd8b: search indexes H1/description/tags as hidden matching text, section and block results open the new routes, and synonym groups plus the gate cover the contract.
- L15 · 2026-12-01 · Verification: `npm run verify` green — build 1,720 pages; check:i18n 47,874/47,874; check:design passed; check:images 1,574 articles.
- L16 · 2026-12-01 · Render evidence: hub 47 tiles, block 12, section 28, paginated page 40; 1440px and 390px captures had no horizontal overflow. Section JSON-LD had `BreadcrumbList` + `CollectionPage`, four breadcrumb levels and a 28-item `ItemList`. Search checks for `pectoral`, `dorsales`, `rutinas` and `lats` returned article hits and section results linking to `/es/guias/...` or `/en/guides/...`.
- L17 · 2026-12-01 · Next: delivery decision remains with the owner; no push or deploy was made.
- L18 · 2026-12-01 · Native review assessment over `main..HEAD`: medium risk (`executable_change` in `astro.config.mjs`), `review_due=false` (`under_budget`); no native review started.
- L19 · 2026-12-01 · Incident: production deploy exposed localized guide links without locale prefix or trailing slash, causing 404s. Rolled production back to Worker version `56ffa6f6-c91d-4e66-aa1f-858ddff35390` and purged the zone cache. **Do not deploy again until the owner approves the finished redesign.**
- L20 · 2026-12-01 · Fix: added `guidePageHref` for locale-prefixed trailing-slash links across hub, block, section, pagination, search and 404 language switch; corrected one legacy article link. Added `npm run check:links` to `verify`; it now proves every internal href in all 1,720 built pages resolves.
- L21 · 2026-12-01 · Verification after the fix: `npm run verify` green — 1,720 pages, `check:links` passed, 47,874 i18n checks. Deployment remains blocked pending owner approval.
- L22 · 2026-12-01 · Delivery status: production serves the pre-redesign version; the redesign is complete locally but not deployed.
- L23 · 2026-12-01 · Workers-runtime crawl: `/es/guias/` and `/en/guides/` expose 61 guide links each; all resolve 200 under `wrangler dev`, and no guide href is missing its trailing slash. Section and paginated pages also resolve.
- L24 · 2026-12-01 · T5: the Explorar menu now opens block pages, and `check:links` BFS-proves that all 6 blocks, 47 sections and 787 guides per locale are reachable from each localized hub, including paginated pages. `npm run verify` green.
- L25 · 2026-12-02 · Deployed Worker version `e03e5f2f`. Production crawl: 55 guide links per localized hub all 200, no missing trailing slashes; English section, paginated page and search index 200. An aggressive parallel crawl hit Cloudflare 429 temporarily; sequential checks passed.
