// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';

const ORIGIN = 'https://gymlab.dev';

const ARTICLE_PAIRS = JSON.parse(
  readFileSync(new URL('./src/data/article-pairs.json', import.meta.url), 'utf8'),
);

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
const ROUTE_PAIRS = [...CORE_ROUTE_PAIRS, ...ARTICLE_PAIRS];

const pairFor = (pathname) => {
  const [locale, ...rest] = pathname.replace(/^\/+|\/+$/g, '').split('/');
  const bare = `/${rest.join('/')}`;
  const pair = ROUTE_PAIRS.find((candidate) => candidate[locale === 'en' ? 1 : 0] === bare);
  return pair ? { es: pair[0], en: pair[1] } : null;
};

const withSlash = (lang, slug) => `${ORIGIN}/${lang}${slug === '/' ? '/' : `${slug}/`}`;

export default defineConfig({
  site: 'https://gymlab.dev',
  // Directory output with an explicit slash, so a page never answers to two URLs.
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({
      // The hreflang codes here must be the same annotations BaseLayout writes in
      // the markup (`es`, `en`, `x-default`). Region subtags would create a second,
      // competing set and the two methods would stop reinforcing each other.
      i18n: {
        defaultLocale: 'en',
        locales: { es: 'es', en: 'en' },
      },
      // The unprefixed paths are redirect stubs, never content.
      filter: (page) => /^\/(?:es|en)\//.test(new URL(page).pathname),
      // @astrojs/sitemap pairs locales by path, which no longer works now that the
      // English calculators have their own slugs. The alternates are rebuilt from
      // ROUTE_PAIRS so the sitemap and the markup publish the same three links.
      serialize(item) {
        const url = new URL(item.url);
        const pair = pairFor(url.pathname);
        if (!pair) return item;
        return {
          ...item,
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
