// The palette lives in `@theme` (src/styles/global.css). This gate keeps new
// literal colours out of Astro components so a restyle stays a token change.
// The only exception is the document's `theme-color` meta in BaseLayout.
import { readFileSync, readdirSync } from 'node:fs';

const SRC = new URL('../src/', import.meta.url);
const HEX = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![0-9a-fA-F])/g;
const THEME_COLOR = 'name="theme-color" content="#121214"';
const ARTICLE_LAYOUT = 'layouts/ArticleLayout.astro';
const ARTICLE_CSS = 'styles/article.css';

const files = readdirSync(SRC, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.astro'))
  .map((file) => file.replaceAll('\\', '/'))
  .sort();

const failures = [];
for (const file of files) {
  const lines = readFileSync(new URL(file, SRC), 'utf8').split(/\r?\n/);
  lines.forEach((line, index) => {
    const scanned = file.endsWith('BaseLayout.astro') ? line.replace(THEME_COLOR, '') : line;
    for (const match of scanned.matchAll(HEX)) {
      failures.push(`${file}:${index + 1} ${match[0]}`);
    }
  });
}

// Page-level styles are coupling: a page should compose global stylesheets.
// These two predate the rule and keep their block until a separate pass.
const PAGE_STYLES_ALLOWED = new Set(['pages/404.astro', 'pages/[lang]/guias.astro']);
for (const file of files) {
  if (!file.startsWith('pages/') || PAGE_STYLES_ALLOWED.has(file)) continue;
  if (readFileSync(new URL(file, SRC), 'utf8').includes('<style')) {
    failures.push(`${file} has a page-level <style> block; use a stylesheet in src/styles/`);
  }
}

// The article chrome belongs in one global stylesheet, not in the component.
const layout = readFileSync(new URL(ARTICLE_LAYOUT, SRC), 'utf8');
if (layout.includes('<style')) {
  failures.push(`${ARTICLE_LAYOUT} still has a <style> block; move it to src/${ARTICLE_CSS}`);
}
if (!layout.includes(`import '../${ARTICLE_CSS}';`)) {
  failures.push(`${ARTICLE_LAYOUT} does not import '../${ARTICLE_CSS}'`);
}

let articleCss = '';
try {
  articleCss = readFileSync(new URL(ARTICLE_CSS, SRC), 'utf8');
} catch {
  failures.push(`src/${ARTICLE_CSS} is missing`);
}
if (articleCss.includes(':global(')) {
  failures.push(`src/${ARTICLE_CSS} still has Astro :global(...) wrappers`);
}

// Article geometry lives in tokens too: a table or body-width redesign must be
// a token edit, not a selector hunt.
const articleTokens = [
  '--article-body-max',
  '--article-index-width',
  '--article-sticky-top',
  '--article-col-1',
  '--article-col-2',
  '--article-col-3',
  '--article-text-col-1',
  '--article-text-col-2',
  '--article-text-col-3',
];
const globalCss = readFileSync(new URL('styles/global.css', SRC), 'utf8');
for (const token of articleTokens) {
  if (!globalCss.includes(`${token}:`)) {
    failures.push(`src/styles/global.css is missing ${token}`);
  }
  if (!articleCss.includes(`var(${token})`)) {
    failures.push(`src/${ARTICLE_CSS} does not use var(${token})`);
  }
}
for (const literal of ['44rem', '240px']) {
  if (articleCss.includes(literal)) {
    failures.push(`src/${ARTICLE_CSS} still has the literal ${literal}`);
  }
}
for (const width of ['58%', '21%', '24%', '32%', '44%', '30%', '40%', '52%', '18%']) {
  const declaration = new RegExp(`width:\\s*${width.replace('%', '\\%')}\\s*;`);
  if (declaration.test(articleCss)) {
    failures.push(`src/${ARTICLE_CSS} still has a literal table width ${width}`);
  }
}

if (failures.length > 0) {
  console.error(`check:design failed — ${failures.length} problem(s):`);
  for (const failure of failures) console.error(`  ${failure}`);
  console.error(
    'Keep colours in @theme (src/styles/global.css) and article chrome in src/styles/article.css.',
  );
  process.exit(1);
}

console.log(`check:design passed — no literal hex colours in ${files.length} Astro files`);
