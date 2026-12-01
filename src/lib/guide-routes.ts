// Shared localized paths for the guides cascade. The JSON map is the single
// source for route generation, page alternates, sitemap pairs and the i18n gate.
import routeMap from '../data/guide-route-pairs.json';
import { getGuideNav, type GuideNavBlock, type GuideNavSection } from './guides-nav';
import type { Lang } from '../i18n';

export type GuideRoutePair = { id: string; es: string; en: string };
type GuideBlockRoute = GuideRoutePair & { sections: GuideRoutePair[] };

const BLOCKS = (routeMap as { blocks: GuideBlockRoute[] }).blocks;

/** Articles per static section page. Larger sections add `pagina|page/N` routes. */
export const GUIDE_PAGE_SIZE = 40;

export const guideRoutePair = (blockId: string, sectionId?: string): GuideRoutePair => {
  const block = BLOCKS.find((candidate) => candidate.id === blockId);
  if (!block) throw new Error(`No guide route for block "${blockId}".`);
  if (!sectionId) return block;
  const section = block.sections.find((candidate) => candidate.id === sectionId);
  if (!section) throw new Error(`No guide route for section "${blockId}/${sectionId}".`);
  return section;
};

export const guidePageCount = (articles: number): number =>
  Math.max(1, Math.ceil(articles / GUIDE_PAGE_SIZE));

const pageSuffix = (lang: Lang, page: number): string =>
  page > 1 ? `/${lang === 'es' ? 'pagina' : 'page'}/${page}` : '';

export const guidePagePath = (lang: Lang, pair: GuideRoutePair, page = 1): string =>
  `${pair[lang]}${pageSuffix(lang, page)}`;

/** Localized alternates for BaseLayout; locale-prefixed paths resolve against the site. */
export const guidePageAlternates = (pair: GuideRoutePair, page = 1) => ({
  es: `/es${guidePagePath('es', pair, page)}/`,
  en: `/en${guidePagePath('en', pair, page)}/`,
});

/** Public card derivative generated for every article hero. */
export const guideCardImage = (articleHref: string): string => {
  const slug = articleHref.replace(/^\/|\/$/g, '').split('/').slice(1).join('/');
  return `/content/${slug}/card.webp`;
};

export type GuideLandingData = {
  lang: Lang;
  block: GuideNavBlock;
  section?: GuideNavSection;
  pair: GuideRoutePair;
  page: number;
  pages: number;
  articles: Array<{ href: string; title: string; image: string }>;
  sections: Array<GuideNavSection & { href: string; image: string }>;
  alternates: { es: string; en: string };
};

export async function guideLanding(
  lang: Lang,
  blockId: string,
  sectionId?: string,
  page = 1,
): Promise<GuideLandingData> {
  const blocks = await getGuideNav(lang);
  const block = blocks.find((candidate) => candidate.id === blockId);
  if (!block) throw new Error(`Block "${blockId}" is empty or missing for ${lang}.`);

  const section = sectionId
    ? block.sections.find((candidate) => candidate.id === sectionId)
    : undefined;
  if (sectionId && !section) {
    throw new Error(`Section "${blockId}/${sectionId}" is empty or missing for ${lang}.`);
  }

  const pair = guideRoutePair(blockId, sectionId);
  const pages = section ? guidePageCount(section.articles.length) : 1;
  if (!Number.isInteger(page) || page < 1 || page > pages) {
    throw new Error(`Page ${page} is outside "${blockId}/${sectionId}" (${pages}).`);
  }

  const start = (page - 1) * GUIDE_PAGE_SIZE;
  const articles = (section?.articles ?? [])
    .slice(start, start + GUIDE_PAGE_SIZE)
    .map((article) => ({ ...article, image: guideCardImage(article.href) }));

  return {
    lang,
    block,
    section,
    pair,
    page,
    pages,
    articles,
    sections: block.sections.map((candidate) => ({
      ...candidate,
      href: guidePagePath(lang, guideRoutePair(block.id, candidate.id)),
      image: guideCardImage(candidate.articles[0].href),
    })),
    alternates: guidePageAlternates(pair, page),
  };
}

/** Astro params+props for one locale; Spanish routes carry the `[lang]` segment. */
export async function guideStaticPaths(lang: Lang, prefixed: boolean) {
  const blocks = await getGuideNav(lang);
  const prefix = lang === 'es' ? '/guias/' : '/guides/';

  return blocks.flatMap((block) => {
    const blockPath = guideRoutePair(block.id)[lang].replace(prefix, '');
    const routes: Array<{
      params: Record<string, string>;
      props: { blockId: string; sectionId?: string; page: number };
    }> = [
      {
        params: prefixed ? { lang, slug: blockPath } : { slug: blockPath },
        props: { blockId: block.id, page: 1 },
      },
    ];

    for (const section of block.sections) {
      const sectionPath = guideRoutePair(block.id, section.id)[lang].replace(prefix, '');
      for (let page = 1; page <= guidePageCount(section.articles.length); page++) {
        const slug = page === 1 ? sectionPath : `${sectionPath}${pageSuffix(lang, page)}`;
        routes.push({
          params: prefixed ? { lang, slug } : { slug },
          props: { blockId: block.id, sectionId: section.id, page },
        });
      }
    }

    return routes;
  });
}
