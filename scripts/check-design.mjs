// The palette lives in `@theme` (src/styles/global.css). This gate keeps new
// literal colours out of Astro components so a restyle stays a token change.
// The only exception is the document's `theme-color` meta in BaseLayout.
import { readFileSync, readdirSync } from 'node:fs';

const SRC = new URL('../src/', import.meta.url);
const HEX = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![0-9a-fA-F])/g;
const THEME_COLOR = 'name="theme-color" content="#121214"';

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

if (failures.length > 0) {
  console.error(`check:design failed — ${failures.length} literal hex colour(s) outside @theme:`);
  for (const failure of failures) console.error(`  ${failure}`);
  console.error('Move the colour into @theme in src/styles/global.css and use var(--color-*).');
  process.exit(1);
}

console.log(`check:design passed — no literal hex colours in ${files.length} Astro files`);
