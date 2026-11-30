# Article image pipeline

## Objective

Give every article a small thumbnail for the related-guides rail and its own 1200×630
social card, and make image attribution enforceable for new content, without retrofitting
the 787 legacy heroes into a responsive `<Picture>` pipeline.

## Specs

- **S1 — Derivatives.** `scripts/build-images.mjs` reads each `public/content/<dir>/hero.jpg`
  and writes `card.webp` (480×270, cover, attention crop, WebP q78) and `og.jpg`
  (1200×630, cover, attention crop, JPEG q82 progressive) into the same directory.
  Incremental: skip when both outputs are newer than the hero; `--force` regenerates.
- **S2 — Build wiring.** Astro's `build:start` and `server:setup` hooks run the script, so both
  `npm run build` and a direct `astro build` regenerate the derivatives; `npm run build:images`
  runs it by hand. Generated files are gitignored and rebuilt by Cloudflare Workers Builds.
- **S3 — RelatedGuides thumbnails.** Each of the six cards renders the hero directory's
  `card.webp` above the section label and title, with fixed `width`/`height`,
  `loading="lazy"`, `decoding="async"` and empty `alt` (the title is adjacent).
- **S4 — Per-article social card.** Article pages pass their own `og:image` and
  `twitter:image` (the hero directory's `og.jpg`) plus `og:image:alt`. Non-article pages keep
  the site card. `og:type=article` was already shipped in `78694ca`.
- **S5 — Attribution fields.** `heroSource`, `heroLicense` and `heroAuthor` are optional in
  the schema. `scripts/check-images.mjs` requires them for any article outside the 787-page
  baseline (`src/data/article-pairs.json`), and checks that every article's hero, card and og
  exist. Legacy entries keep `heroCredit`; the three fields cannot be reconstructed reliably.
- **S6 — Shared hero directories.** ES and EN share 787 hero folders for 1,574 articles, so
  derivative URLs derive from the `hero` path, never from the article slug.

## Tasks

| ID | Spec | Status | Evidence |
| --- | --- | --- | --- |
| IMG-1 | S1–S2 | done | `787 generated, 0 failed (25.2s)`; incremental `0.1s` |
| IMG-2 | S3 | done | runtime 28/28: six cards, 480 px, lazy, no overflow |
| IMG-3 | S4 | done | ES/EN article og:image → shared `og.jpg`; landing keeps site card |
| IMG-4 | S5–S6 | done | gate RED on a new test article (3 missing fields), GREEN on 1,574 |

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

## Next step

Deploy and observe the related rail and social previews. The responsive hero migration
(`src/assets` + `<Picture>` at 480/768/1200 AVIF/WebP) remains deferred; it is the only part
of the Phase 5 pipeline still open.
