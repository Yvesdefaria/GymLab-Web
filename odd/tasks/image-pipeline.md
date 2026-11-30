# Article image pipeline

## Objective

Give every article a responsive hero (AVIF/WebP at 480/768/1200), a thumbnail for the
related-guides rail and its own 1200×630 social card, with the originals in `src/assets`
and attribution enforceable for new content.

## Specs

- **S1 — Derivatives.** `scripts/build-images.mjs` reads each `src/assets/content/<dir>/hero.jpg`
  and writes into `public/content/<dir>/`: `card.webp` (480×270, cover, attention crop, WebP q78),
  `og.jpg` (1200×630, cover, attention crop, JPEG q82 progressive) and
  `hero-{480,768,1200}.{avif,webp}` (AVIF q60 effort 2, WebP q80). Incremental: skip when every
  output is newer than the hero; `--force` regenerates.
- **S2 — Build wiring.** Astro's `build:start` and `server:setup` hooks run the script, so both
  `npm run build` and a direct `astro build` regenerate the derivatives; `npm run build:images`
  runs it by hand. Generated files are gitignored and rebuilt by Cloudflare Workers Builds.
- **S3 — RelatedGuides thumbnails.** Each card renders the hero directory's `card.webp` above the
  section label and title, with fixed `width`/`height`, `loading="lazy"`, `decoding="async"` and
  empty `alt` (the title is adjacent).
- **S4 — Per-article social card.** Article pages pass their own `og:image` and
  `twitter:image` (the hero directory's `og.jpg`) plus `og:image:alt`. Non-article pages keep
  the site card. `og:type=article` was already shipped in `78694ca`.
- **S5 — Attribution fields.** `heroSource`, `heroLicense` and `heroAuthor` are optional in
  the schema. `scripts/check-images.mjs` requires them for any article outside the 787-page
  baseline (`src/data/article-pairs.json`), and checks that every article's hero, responsive
  variants, card and og exist. Legacy entries keep `heroCredit`; the three fields cannot be
  reconstructed reliably.
- **S6 — Shared hero directories.** ES and EN share 787 hero folders for 1,574 articles, so
  derivative URLs derive from the `hero` path, never from the article slug.
- **S7 — Responsive hero.** `ArticleLayout` renders a native `<picture>` with AVIF and WebP
  `srcset` at 480/768/1200, `sizes="(min-width: 1000px) 57rem, 100vw"`, the 1200 WebP as the
  `img` fallback, and `loading="eager"` + `fetchpriority="high"`. The originals live in
  `src/assets` and are never served. Astro's `<Picture>` was abandoned: its build exceeded 20
  minutes on 787×6 variants; the manual markup is the same `<picture>` output generated ahead of
  time by Sharp in ~5.8 minutes.

## Tasks

| ID | Spec | Status | Evidence |
| --- | --- | --- | --- |
| IMG-1 | S1–S2 | done | `787 generated, 0 failed (25.2s)` for card+og; incremental `0.6s` |
| IMG-2 | S3 | done | runtime: eight cards, 480 px, lazy, no overflow |
| IMG-3 | S4 | done | ES/EN article og:image → shared `og.jpg`; landing keeps site card |
| IMG-4 | S5–S6 | done | gate RED on a new test article (3 missing fields), GREEN on 1,574 |
| IMG-5 | S7 | done | 787 heroes moved to `src/assets`; 6,299 derivatives in 104.5 s; runtime 48/48 |

## Log

- L1 (2026-11-30, owner): asked for the image pipeline, the per-article OG image and images
  in the related-guides recommendations.
- Benchmark before implementation: 24 heroes → 21 ms per article for card+og with concurrency
  8, ~111 KB per article. Full run: 787 generated in 25.2 s; cards average 16 KB, og 109 KB.
- RED for the new-article rule: a temporary article without the three fields failed with
  `missing heroSource`, `missing heroLicense`, `missing heroAuthor`; removed after the test.
- First gate run exposed the shared-directory bug: English slugs have no `/content/<slug>/`
  folder. Derivatives now resolve from the `hero` path; 1,574 articles map to 787 derivative
  sets.
- Closing `npm run verify`: 40,137 copy checks, 45 Astro files, 63 vectors, 1,606 pages,
  `check:images` 1,574 articles, 42,960 i18n checks.
- Line-ending hardening: `check:routes` and `llms.txt` now normalize CRLF, because a Windows
  checkout rewrote both files after the merge.
- Deploy failure (first push): Workers Builds runs `npm ci` with npm 10.9.2, which rejected the
  lockfile for missing optional `@emnapi/core`/`@emnapi/runtime` 1.11.3 entries. Sharp also moved
  to `dependencies` because the build hook needs it when devDependencies are omitted. The lock now
  validates under npm 10.9.2 (`npm ci --dry-run` in a clean temp dir).
- IMG-5 (2026-11-30): 787 `hero.jpg` files moved from `public/content` to `src/assets/content`
  (124 MB, no longer served). The script now writes the six responsive variants; a full run with
  AVIF `effort: 2` took 104.5 s and produced 6,299 files (301.9 MB), no failures. Effort 4 was
  4× slower (349 s) for 2.4% smaller files, so effort 2 is the build-time choice. Only 8 heroes are
  narrower than 1200, so upscaling is negligible. Article build time stayed at ~20 s because no
  Astro image service runs. Runtime 48/48 at 360/1280 in both locales: the browser picks
  `hero-480.avif` at 360 and `hero-1200.avif` at 1280, the image loads, and the original JPG is
  absent from `dist`.
- Closing verify after IMG-5: 40,137 copy, 45 Astro files, 63 vectors, 1,606 pages,
  `check:images` 1,574 articles with hero, variants, card and og, 46,108 i18n checks.

## Next step

Deploy and watch the Workers Build time (image generation adds ~6 min) and the asset upload.
The image pipeline is complete; no part of it remains deferred.
