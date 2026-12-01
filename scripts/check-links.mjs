// Post-build internal-link gate. Every href in the built HTML must resolve to a
// real emitted file, using the trailing-slash directory form the site publishes.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const ASSET = /\.(?:css|js|mjs|json|xml|txt|webp|avif|jpg|jpeg|png|svg|gif|ico|woff2?|pdf|zip)$/i;
const ROUTE_MAP = JSON.parse(readFileSync(join('src', 'data', 'guide-route-pairs.json'), 'utf8'));
const ARTICLE_PAIRS = JSON.parse(readFileSync(join('src', 'data', 'article-pairs.json'), 'utf8'));

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });

function resolves(href) {
  const path = href.replace(/[?#].*$/, '');
  if (!path.startsWith('/')) return true;
  const clean = path.replace(/^\//, '');

  if (clean === '') return existsSync(join(DIST, 'index.html'));
  if (path.endsWith('/')) return existsSync(join(DIST, clean, 'index.html'));

  const direct = join(DIST, clean);
  if (existsSync(direct) && statSync(direct).isFile()) return true;
  return existsSync(`${direct}.html`);
}

const broken = new Map();
const files = walk(DIST).filter((file) => file.endsWith('.html'));

for (const file of files) {
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(/\shref="(\/[^"]*)"/g)) {
    const href = match[1];
    if (href.startsWith('//') || ASSET.test(href.replace(/[?#].*$/, ''))) continue;
    if (resolves(href)) continue;
    const page = file.replace(/\\/g, '/').replace(/^dist/, '');
    if (!broken.has(href)) broken.set(href, new Set());
    broken.get(href).add(page);
  }
}

if (broken.size > 0) {
  console.error(`check:links failed — ${broken.size} broken targets in ${files.length} pages`);
  for (const [href, pages] of [...broken].slice(0, 30)) {
    console.error(`  ${href} ← ${[...pages].slice(0, 3).join(' ')}`);
  }
  if (broken.size > 30) console.error(`  … and ${broken.size - 30} more`);
  process.exit(1);
}

// Reachability: every block, section and article must be discoverable by following
// links from the localized guides hub, including paginated section pages.
const LOCALES = ['es', 'en'];
const pageFile = (path) => join(DIST, path.replace(/^\/|\/$/g, ''), 'index.html');
const pageHrefs = (path) => {
  const file = pageFile(path);
  if (!existsSync(file)) return [];
  const html = readFileSync(file, 'utf8');
  return [...html.matchAll(/\shref="(\/[^"]*)"/g)].map((match) =>
    match[1].replace(/[?#].*$/, ''),
  );
};

const expectedGuides = new Set();
for (const block of ROUTE_MAP.blocks) {
  for (const route of [block, ...block.sections]) {
    for (const lang of LOCALES) expectedGuides.add(`/${lang}${route[lang]}/`);
  }
}

const unreachable = [];
for (const lang of LOCALES) {
  const start = lang === 'es' ? '/es/guias/' : '/en/guides/';
  const guidePrefix = start;
  const articles = new Set(
    ARTICLE_PAIRS.map(([es, en]) => `/${lang}${lang === 'es' ? es : en}/`),
  );
  const reachedArticles = new Set();
  const visited = new Set([start]);
  const queue = [start];

  while (queue.length > 0) {
    const path = queue.shift();
    for (const href of pageHrefs(path)) {
      if (href.startsWith(guidePrefix)) {
        if (!visited.has(href)) {
          visited.add(href);
          queue.push(href);
        }
      } else if (articles.has(href)) {
        reachedArticles.add(href);
      }
    }
  }

  for (const route of expectedGuides) {
    if (route.startsWith(`/${lang}/`) && !visited.has(route)) unreachable.push(route);
  }
  for (const article of articles) {
    if (!reachedArticles.has(article)) unreachable.push(article);
  }
}

if (unreachable.length > 0) {
  console.error(`check:links failed — ${unreachable.length} pages unreachable from the guides hub`);
  for (const path of unreachable.slice(0, 30)) console.error(`  ${path}`);
  if (unreachable.length > 30) console.error(`  … and ${unreachable.length - 30} more`);
  process.exit(1);
}

console.log(
  `check:links passed — ${files.length} pages, every internal href resolves; ${ARTICLE_PAIRS.length} guides per locale reachable from the hub`,
);
