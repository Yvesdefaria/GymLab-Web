// Ranking for the header search. The index is built once per locale at
// `/search/{lang}.json`; this module runs on the client, so it stays pure and
// small: fold case and accents, score by title match, then cap each group.
import type { Lang } from '../i18n';
import synonymGroups from '../data/search-synonyms.json';

export type SearchEntryGroup = 'guide' | 'section' | 'page';

export type SearchEntry = {
  title: string;
  meta: string;
  href: string;
  group: SearchEntryGroup;
  /** Search-only matching text; never rendered in the result row. */
  keywords?: string;
};

export type SearchGroup = {
  group: SearchEntryGroup;
  entries: SearchEntry[];
};

const GROUPS: SearchEntryGroup[] = ['guide', 'section', 'page'];
const LIMITS: Record<SearchEntryGroup, number> = { guide: 6, section: 4, page: 3 };

export function normalize(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function containsWord(text: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(text);
}

function score(entry: SearchEntry, query: string, queryVariants: string[]): number {
  const title = normalize(entry.title);

  for (const variant of queryVariants) {
    if (title === variant) return 5;
  }

  if (queryVariants.some((variant) => containsWord(title, variant))) return 3;

  const keywords = normalize(entry.keywords ?? '');
  if (queryVariants.some((variant) => containsWord(keywords, variant))) return 2;
  if (queryVariants.some((variant) => containsWord(normalize(entry.meta), variant))) return 1;
  return 0;
}

/** Query plus the bodybuilding synonyms that share a group with it. */
function queryVariants(query: string, lang: Lang): string[] {
  const variants = new Set([query]);
  for (const group of synonymGroups[lang]) {
    const terms = group.map(normalize);
    if (terms.some((term) => query.includes(term) || term.includes(query))) {
      for (const term of terms) variants.add(term);
    }
  }
  return [...variants];
}

/** Grouped hits, in the order guides, sections, pages. Empty groups are dropped. */
export function searchEntries(entries: SearchEntry[], query: string, lang: Lang): SearchGroup[] {
  const normalized = normalize(query);
  if (normalized.length < 2) return [];

  const variants = queryVariants(normalized, lang);
  const ranked = entries
    .map((entry) => ({ entry, score: score(entry, normalized, variants) }))
    .filter((item) => item.score > 0)
    .sort(
      (a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title, lang),
    );

  return GROUPS.map((group) => ({
    group,
    entries: ranked
      .filter((item) => item.entry.group === group)
      .slice(0, LIMITS[group])
      .map((item) => item.entry),
  })).filter((result) => result.entries.length > 0);
}
