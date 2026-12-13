// Lists the tables most likely to break a narrow layout, from the built HTML.
//
// Layout bugs in this library never show at a comfortable width: they show on the
// widest matrix, the longest cell or the longest unbroken word, at 320-390px. This
// script picks those pages deterministically, so a visual check measures the worst
// cases instead of whichever page happens to be open.
//
// Usage: npm run build && node scripts/find-table-edge-cases.mjs [--json]
// Output: one URL per line, grouped by the reason it was picked. Measure each at
// 320, 360, 390, 768, 900 and 1280px: the table must not overflow its container,
// and a container that scrolls must be a matrix or a four-column comparison.

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const DIST = 'dist';
if (!existsSync(DIST)) {
  console.error('dist/ not found: run npm run build first');
  process.exit(2);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    return statSync(full).isDirectory() ? walk(full) : entry === 'index.html' ? [full] : [];
  });

const strip = (html) =>
  html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const tables = [];
for (const file of walk(DIST)) {
  const html = readFileSync(file, 'utf8');
  const page = `/${relative(DIST, dirname(file)).replaceAll('\\', '/')}/`.replace('//', '/');
  for (const match of html.matchAll(/<table\b([^>]*)>([\s\S]*?)<\/table>/g)) {
    const variant = /data-table="(\w+)"/.exec(match[1])?.[1] ?? 'default';
    const rows = [...match[2].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)];
    const columns = Math.max(0, ...rows.map((row) => (row[1].match(/<t[hd][\s>]/g) ?? []).length));
    const cells = rows.flatMap((row) =>
      [...row[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((cell) => strip(cell[1])),
    );
    const calculator = html.slice(Math.max(0, match.index - 400), match.index).includes('calc-page__table');
    tables.push({
      page,
      variant,
      columns,
      calculator,
      longestCell: Math.max(0, ...cells.map((cell) => cell.length)),
      longestWord: Math.max(0, ...cells.flatMap((cell) => cell.split(' ').map((word) => word.length))),
    });
  }
}

const pick = (key, count = 3) =>
  [...tables].sort((a, b) => b[key] - a[key]).slice(0, count).map((table) => table.page);

const groups = {
  'most columns': pick('columns'),
  'longest cell': pick('longestCell'),
  'longest unbroken word': pick('longestWord'),
  'prose tables': [...new Set(tables.filter((t) => t.variant === 'prose').map((t) => t.page))].slice(0, 3),
  calculators: [...new Set(tables.filter((t) => t.calculator).map((t) => t.page))],
};

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ tables: tables.length, groups }, null, 2));
} else {
  console.log(`${tables.length} tables scanned`);
  for (const [reason, pages] of Object.entries(groups)) {
    console.log(`\n${reason}`);
    for (const page of [...new Set(pages)]) console.log(`  ${page}`);
  }
}
