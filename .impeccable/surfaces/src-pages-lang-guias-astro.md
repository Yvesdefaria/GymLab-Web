---
version: 1
slug: "src-pages-lang-guias-astro"
primary_target: "src/pages/[lang]/guias.astro"
related_targets: ["src/pages/en/guides.astro","src/pages/[lang]/guias/[...slug].astro","src/pages/en/guides/[...slug].astro","src/components/GuideSectionMosaic.astro"]
---

Mode: Read. Scope: the localized guides hub, block pages, and section pages.

## Audience and job

Readers arrive to find a known guide or discover a topic. The hub leads into six blocks, then 47 sections, then the existing article library.

## Action, proof, constraints

Primary action: recognize a relevant section through real article imagery and open it. Proof: the current article collection and taxonomy (787 guides per locale). Keep the existing GymLab visual world, bilingual routes, and article URLs; no new colors or fonts.

## Chosen direction

An image-led mosaic of sections, selected by the user after comparing three mosaic structures. Short section titles and block labels carry the hierarchy; breadcrumbs keep the reader oriented. Memorable moment: a section becomes recognizable from its real guide imagery before the reader has to scan a long list.

## Unresolved decisions

None blocking. Keep human-readable localized block and section slugs in one route map keyed by taxonomy identity; reuse it for route generation, language switching, sitemap pairs, and the i18n gate.

## Direction contract

THESIS: The guide library is a visual index of real sections, not a long ungrouped link list; it refuses both text-heavy directories and image galleries without a visible hierarchy.

OWN-WORLD: Inherit GymLab’s existing gold-on-night world, Oswald/Barlow type, and real guide imagery. Use varied mosaic tiles with moderate asymmetric corners; do not add palette roles, fonts, or pill-shaped panels.

STORY: The visitor recognizes a block or section from its image, follows a breadcrumbed path, and opens an existing guide. Search remains a direct route for readers who already know the topic.

FIRST VIEWPORT: At 1440×900, retain the global header, show the guides title and total, six localized block filters, then a varied mosaic of section images with short labels. On a section page, show the breadcrumb, section title/count, a mosaic of guide cards, and sibling sections below.

FORM: User-selected “Mosaico de secciones” from the mosaic comparison; structure 2 of 3 in that comparison. seed:8bde4675302f8919

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
