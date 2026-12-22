// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import rehypeTableVariants from './src/lib/rehype-table-variants.mjs';

const ORIGIN = 'https://gymlab.dev';

// Runs the image derivatives whether the project is built with `npm run build`
// or `astro build` directly, so a deploy cannot reference missing card/og files.
const articleImages = () => ({
  name: 'article-image-derivatives',
  hooks: {
    'astro:build:start': () => {
      execFileSync(process.execPath, [fileURLToPath(new URL('./scripts/build-images.mjs', import.meta.url))], {
        stdio: 'inherit',
      });
    },
    'astro:server:setup': () => {
      execFileSync(process.execPath, [fileURLToPath(new URL('./scripts/build-images.mjs', import.meta.url))], {
        stdio: 'inherit',
      });
    },
  },
});

const ARTICLE_PAIRS = JSON.parse(
  readFileSync(new URL('./src/data/article-pairs.json', import.meta.url), 'utf8'),
);

// Real change dates for the sitemap: every article's `updated` frontmatter, read
// from the same file the build renders, keyed by its public path. Block, section
// and home pages have no single source date, so they get no lastmod instead of a
// build date that would move on any commit.
const ARTICLE_LAST_MODIFIED = new Map();
for (const [esSlug, enSlug] of ARTICLE_PAIRS) {
  for (const [lang, slug] of [
    ['es', esSlug],
    ['en', enSlug],
  ]) {
    const source = readFileSync(
      new URL(`./src/content/articles/${lang}/${slug.slice(1)}.md`, import.meta.url),
      'utf8',
    );
    const frontmatter = source.slice(0, source.indexOf('\n---', 4));
    const updated = /^updated:\s*"(\d{4}-\d{2}-\d{2})"/m.exec(frontmatter);
    if (updated) ARTICLE_LAST_MODIFIED.set(`/${lang}${slug}/`, updated[1]);
  }
}

// Localized block and section paths for the guides cascade. The route pages,
// page alternates and the i18n gate read the same map.
const GUIDE_ROUTE_MAP = JSON.parse(
  readFileSync(new URL('./src/data/guide-route-pairs.json', import.meta.url), 'utf8'),
);
const GUIDE_ROUTE_PAIRS = GUIDE_ROUTE_MAP.blocks.flatMap((block) => [
  [block.es, block.en],
  ...block.sections.map((section) => [section.es, section.en]),
]);

const CORE_ROUTE_PAIRS = [
  ['/', '/'],
  ['/privacidad', '/privacidad'],
  ['/terminos', '/terminos'],
  ['/cookies', '/cookies'],
  ['/calculadora-1rm', '/one-rep-max-calculator'],
  ['/calculadora-imc', '/bmi-calculator'],
  ['/calcular-calorias', '/calorie-calculator'],
  ['/calculadora-agua', '/water-intake-calculator'],
  ['/calculadora-macros', '/macro-calculator'],
  ['/calculadora-grasa-navy', '/navy-body-fat-calculator'],
  ['/composicion-corporal', '/body-composition-calculator'],
  ['/calculadora-discos', '/plate-calculator'],
  ['/conversor-peso', '/weight-converter'],
  ['/guias', '/guides'],
];

// The two locales do not share slugs, so the sitemap cannot pair a page with its
// alternate by swapping the locale prefix. Core pages are fixed here; the 787
// article pairs come from the manifest generated from each ES article's
// `alternate` frontmatter. Each pair is listed once.
const ROUTE_PAIRS = [...CORE_ROUTE_PAIRS, ...GUIDE_ROUTE_PAIRS, ...ARTICLE_PAIRS];

// A paginated section keeps the pair of its base route and swaps only the page
// segment, so `pagina/N` and `page/N` stay reciprocal.
const PAGE_SEGMENT = /\/(pagina|page)\/(\d+)$/;

const pairFor = (pathname) => {
  const [locale, ...rest] = pathname.replace(/^\/+|\/+$/g, '').split('/');
  const bare = `/${rest.join('/')}`;
  const pageMatch = PAGE_SEGMENT.exec(bare);
  const base = pageMatch ? bare.replace(PAGE_SEGMENT, '') : bare;
  const page = pageMatch?.[2];
  const pair = ROUTE_PAIRS.find((candidate) => candidate[locale === 'en' ? 1 : 0] === base);
  if (!pair) return null;
  if (!page) return { es: pair[0], en: pair[1] };
  return { es: `${pair[0]}/pagina/${page}`, en: `${pair[1]}/page/${page}` };
};

const withSlash = (lang, slug) => `${ORIGIN}/${lang}${slug === '/' ? '/' : `${slug}/`}`;

export default defineConfig({
  site: 'https://gymlab.dev',
  // Directory output with an explicit slash, so a page never answers to two URLs.
  trailingSlash: 'always',
  markdown: {
    // Every table is tagged by the shape of its content (numbers, explainer,
    // matrix, prose) and every body cell carries its column name, so the
    // stylesheet can stop treating four incompatible jobs as one pattern and a
    // phone can stack a prose table into rows.
    rehypePlugins: [rehypeTableVariants],
  },
  integrations: [
    articleImages(),
    mdx(),
    sitemap({
      // The hreflang codes here must be the same annotations BaseLayout writes in
      // the markup (`es`, `en`, `x-default`). Region subtags would create a second,
      // competing set and the two methods would stop reinforcing each other.
      i18n: {
        defaultLocale: 'en',
        locales: { es: 'es', en: 'en' },
      },
      // The unprefixed paths are redirect stubs, never content. Paginated list
      // pages are noindex (see GuideLanding) and stay out of the sitemap so the
      // two signals agree.
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return /^\/(?:es|en)\//.test(pathname) && !PAGE_SEGMENT.test(pathname.replace(/\/$/, ''));
      },
      // @astrojs/sitemap pairs locales by path, which no longer works now that the
      // English calculators have their own slugs. The alternates are rebuilt from
      // ROUTE_PAIRS so the sitemap and the markup publish the same three links.
      serialize(item) {
        const url = new URL(item.url);
        const pair = pairFor(url.pathname);
        if (!pair) return item;
        const lastmod = ARTICLE_LAST_MODIFIED.get(url.pathname);
        return {
          ...item,
          ...(lastmod ? { lastmod } : {}),
          links: [
            { lang: 'es', url: withSlash('es', pair.es) },
            { lang: 'en', url: withSlash('en', pair.en) },
            { lang: 'x-default', url: withSlash('en', pair.en) },
          ],
        };
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
