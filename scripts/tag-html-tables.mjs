// Tags the HTML tables that live directly in the article Markdown with the same
// content-shape variants the rehype plugin gives to Markdown tables. Raw HTML
// bypasses the Markdown pipeline, so `data-table` has to be written into the
// source for those.
//
// Idempotent: it adds the attribute once, updates it if the shape changed, and
// never touches anything else in the file. Run it after editing tables by hand.
//
// Usage: node scripts/tag-html-tables.mjs [--check]

import { readFileSync, readdirSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = 'src/content/articles';
const CHECK = process.argv.includes('--check');

const walk = (dir) =>
  readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    return statSync(full).isDirectory() ? walk(full) : full.endsWith('.md') ? [full] : [];
  });

const stripTags = (html) =>
  html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(?:[a-z]+|#\d+);/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const numeric = /^[\d.,%x×/\s-]+$/;

// `explainer` is the default pattern, so tagging it would rewrite a thousand files
// to say nothing. Only the three shapes that need different rules get written;
// an existing `data-table="explainer"` is removed.
const DEFAULT_VARIANT = 'explainer';

const classify = (cells) => {
  const texts = cells.map(stripTags).filter(Boolean);
  const average = texts.length ? texts.join(' ').length / texts.length : 0;
  const numericShare = texts.length
    ? texts.filter((text) => text.length <= 12 && numeric.test(text)).length / texts.length
    : 0;
  if (numericShare >= 0.4) return 'numbers';
  if (average > 70) return 'prose';
  return 'explainer';
};

const shapeOf = (tableHtml) => {
  const rows = [...tableHtml.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];
  if (rows.length === 0) return null;
  const columnsOf = (row) => (row[1].match(/<t[hd][^>]*>/gi) ?? []).length;
  const columns = Math.max(...rows.map(columnsOf));
  const bodyCells = rows
    .slice(1)
    .flatMap((row) => (row[1].match(/<td[^>]*>[\s\S]*?<\/td>/gi) ?? []));
  const variant = columns >= 4 ? 'matrix' : classify(bodyCells);
  return { columns, variant };
};

// A prose table becomes stacked rows on a phone, so each body cell needs the name
// of the column it belongs to. Read from the header row, one label per column.
const labelCells = (tableHtml) => {
  const headerRow = /<tr[^>]*>([\s\S]*?)<\/tr>/i.exec(tableHtml);
  if (!headerRow) return tableHtml;
  const labels = [...headerRow[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/gi)].map((cell) =>
    stripTags(cell[1]),
  );
  if (labels.length === 0) return tableHtml;

  let index = 0;
  return tableHtml.replace(/<td\b[^>]*>/gi, (tag) => {
    const label = labels[index % labels.length];
    index += 1;
    if (!label) return tag.replace(/\sdata-label="[^"]*"/i, '');
    const clean = label.replace(/"/g, '&quot;');
    return /\sdata-label="/i.test(tag)
      ? tag.replace(/\sdata-label="[^"]*"/i, ` data-label="${clean}"`)
      : tag.replace(/>$/, ` data-label="${clean}">`);
  });
};

let changed = 0;
let tables = 0;
const offenders = [];

for (const file of walk(ROOT)) {
  const source = readFileSync(file, 'utf8');
  let out = '';
  let cursor = 0;
  let touched = false;

  for (const match of source.matchAll(/<table\b[^>]*>[\s\S]*?<\/table>/gi)) {
    const tableHtml = match[0];
    const start = match.index;
    const shape = shapeOf(tableHtml);
    if (!shape) continue;
    tables += 1;

    const openTag = /<table\b[^>]*>/i.exec(tableHtml)[0];
    const withAttribute = /^<table\b[^>]*\sdata-table="([a-z]+)"[^>]*>/i.exec(openTag);
    const current = withAttribute ? withAttribute[1] : null;
    if (current === shape.variant) continue;

    let replacement;
    if (shape.variant === DEFAULT_VARIANT) {
      if (current === null) continue;
      replacement = tableHtml.replace(openTag, openTag.replace(/\sdata-table="[a-z]+"/i, ''));
      offenders.push(`${file}: ${current} -> (default)`);
    } else {
      const rebuilt = openTag
        .replace(/\sdata-table="[a-z]+"/i, '')
        .replace(/^<table\b/i, `<table data-table="${shape.variant}"`);
      const retagged = tableHtml.replace(openTag, rebuilt);
      replacement = shape.variant === 'prose' ? labelCells(retagged) : retagged;
      offenders.push(`${file}: ${current ?? 'sin variante'} -> ${shape.variant}`);
    }

    out += source.slice(cursor, start) + replacement;
    cursor = start + tableHtml.length;
    changed += 1;
    touched = true;
  }

  if (!touched) continue;
  out += source.slice(cursor);
  if (CHECK) console.error(`needs tagging: ${file}`);
  else writeFileSync(file, out);
}

console.log(
  CHECK
    ? `${tables} HTML tables, ${changed} without the right variant`
    : `${tables} HTML tables, ${changed} tagged`,
);
for (const line of offenders.slice(0, 20)) console.log(`  ${line}`);
if (CHECK && changed > 0) process.exit(1);
