# GymLab Web — Agent Guide

Public website for **GymLab** (local-first training app; app repo: `ProyectoGymLab`, app lives in `gymlab-app/`). This repo holds the marketing landing, the three calculators, the legal pages, the 787-page bilingual guides library with its hub, and the global header with site search.

- Production: `https://gymlab.dev`, served by the **Worker `gymlab-web`** with static assets declared in `wrangler.jsonc`. It is **not** Cloudflare Pages: the account's Pages project list is empty.
- Deploy: `npx wrangler deploy`. Any change to `wrangler.jsonc` — `not_found_handling`, for example — only reaches production through it.
- Language: site content in **Spanish, neutral/professional — no voseo or regionalisms**; code, comments, docs in **English**

## Stack

- Astro + MDX, Tailwind CSS v4 (CSS-first, no JS config), TypeScript strict
- Fully static; no backend, no data capture, no analytics; one first-party technical
  language cookie (`gymlab_lang`), documented in `/es/cookies/` + `/en/cookies/`

## Commands

- `npm run dev` — dev server (regenerates missing image derivatives first)
- `npm run build` — production build → `dist/` (same prebuild step)
- `npm run build:images` — generate the card, og and responsive hero variants from `src/assets/content`
- `npm run preview` — preview the build
- `npm run check:images` — hero, responsive variants, card and og exist; new articles carry the attribution fields
- `node scripts/find-table-edge-cases.mjs` — after a build, lists the pages whose tables are most likely to break a narrow layout (most columns, longest cell, longest unbroken word, prose tables, calculators). Measure those at 320, 360, 390, 768, 900 and 1280px, never only at a comfortable width.
- `node scripts/tag-html-tables.mjs [--check]` — tags HTML tables in the articles with their content shape (`numbers`, `matrix`, `prose`); Markdown tables get the same tag from `src/lib/rehype-table-variants.mjs` at build time.
- `npm run check:i18n` — post-build gate, 46,108 assertions: routes, canonical/hreflang agreement, redirects, sitemap alternates, the JSON-LD shape, the search index and the header hooks. Run it **after** `npm run build`.

## Structure

- `src/pages/[lang]/` — localized routes: landing, legal, calculators, the guides hub (`guias`) and the library catch-all (`[...slug]`)
- `src/pages/en/` — English wrappers for the calculator slugs and `/en/guides/`
- `src/pages/search/[lang].json.ts` — build-time search index per locale
- `src/pages/` — `404.astro` (served through `not_found_handling`) and the redirect stubs for `/`, `/privacidad`, `/terminos`
- `src/content/articles/{es,en}/` — 787 guides per locale; schema in `src/content.config.ts`
- `src/assets/content/<slug>/hero.jpg` — the 787 original hero JPGs, never served; `scripts/build-images.mjs` derives every size from them
- `src/components/Header.astro` + `Search.astro` — global bar, Explorar panel and search
- `src/lib/guides-nav.ts` — derives blocks, sections and counts; `src/data/guides-nav.ts` is the taxonomy
- `src/lib/search.ts` — search scoring
- `src/lib/schema.ts` — JSON-LD builders; `src/components/StructuredData.astro` renders one `@graph` per page
- `src/styles/global.css` — Tailwind entry + brand tokens (ported from the app)
- `public/` — fonts, `favicon.svg`, `site.webmanifest`, static assets. `public/brand/logo_marca.svg` is the emblem cropped to its content: use it for small marks, never the 600×600 source. `public/content/` holds the generated derivatives (`card.webp`, `og.jpg`, `hero-{480,768,1200}.{avif,webp}`), gitignored and built by `scripts/build-images.mjs` from the originals in `src/assets/content/`.
- `odd/tasks/` — ODD feature docs

## Brand system (source of truth: app `gymlab-app/src/index.css` @theme)

- Dark gold: accent `#d9b384`, accent-soft `#fdddb4`, cta-deep `#b99050`; bg `#121214`; bg-elevated `#242422`; fg `#f8fafc`; border `#3a352b`; muted `#a39b8c`
- Fonts: Oswald (display), Barlow (body) — self-hosted woff2, no Google Fonts
- No palette switcher or day/night toggle on the web (default gold × night look only)

## Conventions

- Conventional Commits; no AI attribution in commits; work-unit commits
- New articles must declare `heroSource`, `heroLicense` and `heroAuthor`; `npm run check:images` enforces it outside the 787-page legacy baseline
- Work-unit pushes to `main` are standing-authorized by the repo owner (announced per push); force-push, PRs, and merges remain owner decisions
- Feature plan + evidence: `odd/tasks/web-landing-legales.md`, `odd/tasks/header-search.md`, `odd/tasks/image-pipeline.md`; session handoff: `odd/tasks/header-search-session.md`
- Engram: project `webgymlab`

## Roadmap

- Open work, owner actions and resume instructions: `PLAN.md`
- Closed work and measurement baselines: `COMPLETED.md`
- Task history + evidence: `odd/tasks/*.md`
- No deploy blockers remain. The live owner actions are 2FA on the Cloudflare account, DonDominio
  auto-renewal and the DNSSEC DS record; see `PLAN.md`.
