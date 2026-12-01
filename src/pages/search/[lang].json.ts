// Search index per locale, emitted as `/search/{es,en}.json`. It is the same
// data the guides hub lists, flattened, plus the static pages. Built here so the
// client never ships the taxonomy in JavaScript.
import type { APIRoute, GetStaticPaths } from 'astro';
import { calcPath, localePath, ROUTES, useTranslations, type Lang } from '../../i18n';
import { guidePageHref, guidePagePath, guideRoutePair } from '../../lib/guide-routes';
import { getGuideNav } from '../../lib/guides-nav';
import type { SearchEntry } from '../../lib/search';

export const getStaticPaths = (() =>
  [{ params: { lang: 'es' } }, { params: { lang: 'en' } }]) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const lang: Lang = params.lang === 'en' ? 'en' : 'es';
  const t = useTranslations(lang);
  const guidesPath = localePath(lang, ROUTES.guides[lang]);

  const viewGuides = (count: number) =>
    lang === 'es'
      ? `Ver ${count === 1 ? 'la guía' : `las ${count} guías`}`
      : `View the ${count === 1 ? 'guide' : `${count} guides`}`;
  const guideHref = (blockId: string, sectionId?: string) =>
    guidePageHref(lang, guideRoutePair(blockId, sectionId));

  const entries: SearchEntry[] = [];
  const blocks = await getGuideNav(lang);

  for (const block of blocks) {
    entries.push({
      title: block.label,
      meta: viewGuides(block.total),
      href: guideHref(block.id),
      group: 'section',
    });

    for (const section of block.sections) {
      entries.push({
        title: section.label,
        meta: viewGuides(section.articles.length),
        href: guideHref(block.id, section.id),
        group: 'section',
      });

      for (const article of section.articles) {
        entries.push({
          title: article.title,
          meta: section.label,
          href: article.href,
          group: 'guide',
          keywords: article.keywords,
        });
      }
    }
  }

  const pages = [
    { title: t.search.allGuides, href: guidesPath },
    { title: t.calculators.items[0].title, href: localePath(lang, calcPath(lang, 'oneRm')) },
    { title: t.calculators.items[1].title, href: localePath(lang, calcPath(lang, 'bmi')) },
    { title: t.calculators.items[2].title, href: localePath(lang, calcPath(lang, 'calories')) },
    { title: t.calculators.items[3].title, href: localePath(lang, calcPath(lang, 'water')) },
    { title: t.calculators.items[4].title, href: localePath(lang, calcPath(lang, 'macros')) },
    { title: t.calculators.items[5].title, href: localePath(lang, calcPath(lang, 'navy')) },
    { title: t.calculators.items[6].title, href: localePath(lang, calcPath(lang, 'bodyComp')) },
    { title: t.calculators.items[7].title, href: localePath(lang, calcPath(lang, 'plates')) },
    { title: t.calculators.items[8].title, href: localePath(lang, calcPath(lang, 'converter')) },
    { title: t.footer.links.privacy, href: localePath(lang, ROUTES.privacy[lang]) },
    { title: t.footer.links.terms, href: localePath(lang, ROUTES.terms[lang]) },
    { title: t.header.contact, href: 'mailto:gymlab@gymlab.dev' },
  ];

  for (const page of pages) {
    entries.push({ ...page, meta: t.search.page, group: 'page' });
  }

  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json' },
  });
};
