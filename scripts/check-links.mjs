// Post-build internal-link gate. Every href in the built HTML must resolve to a
// real emitted file, using the trailing-slash directory form the site publishes.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const ASSET = /\.(?:css|js|mjs|json|xml|txt|webp|avif|jpg|jpeg|png|svg|gif|ico|woff2?|pdf|zip)$/i;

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

console.log(`check:links passed — ${files.length} pages, every internal href resolves`);
