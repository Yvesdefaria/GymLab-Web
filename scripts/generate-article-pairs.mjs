// Single source for the 787 bilingual article pairs: the ES file name plus its
// `alternate` frontmatter. Both the sitemap config and the i18n gate read the
// generated manifest instead of keeping their own copies.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const CONTENT_DIR = new URL('../src/content/articles/es/', import.meta.url);
const MANIFEST = new URL('../src/data/article-pairs.json', import.meta.url);
const EXPECTED_PAIRS = 787;
const REGENERATE = 'node scripts/generate-article-pairs.mjs';

const fail = (message) => {
  console.error(`check:routes failed — ${message}`);
  process.exit(1);
};

const pairs = readdirSync(CONTENT_DIR)
  .filter((file) => file.endsWith('.md'))
  .map((file) => {
    const source = readFileSync(new URL(file, CONTENT_DIR), 'utf8');
    const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source)?.[1] ?? '';
    const alternate = /^alternate:\s*"\/en\/([^"/]+)\/"\s*$/m.exec(frontmatter);
    if (!alternate) {
      fail(`${file} has no valid \`alternate: "/en/<slug>/"\` frontmatter`);
    }
    return [`/${file.slice(0, -'.md'.length)}`, `/${alternate[1]}`];
  })
  .sort(([a], [b]) => (a < b ? -1 : 1));

if (pairs.length !== EXPECTED_PAIRS) {
  fail(`expected ${EXPECTED_PAIRS} article files, found ${pairs.length}`);
}
for (const [index, side] of [
  [0, 'ES'],
  [1, 'EN'],
]) {
  const seen = new Set();
  for (const pair of pairs) {
    if (seen.has(pair[index])) fail(`duplicate ${side} path ${pair[index]}`);
    seen.add(pair[index]);
  }
}

const serialized = `${JSON.stringify(pairs, null, 2)}\n`;

if (process.argv.includes('--check')) {
  if (!existsSync(MANIFEST)) {
    fail(`src/data/article-pairs.json is missing; run \`${REGENERATE}\``);
  }
  if (readFileSync(MANIFEST, 'utf8').replace(/\r\n/g, '\n') !== serialized) {
    fail(`src/data/article-pairs.json is stale; run \`${REGENERATE}\``);
  }
  console.log(`article-pairs manifest is current (${pairs.length} pairs)`);
} else {
  writeFileSync(MANIFEST, serialized);
  console.log(`wrote ${pairs.length} article pairs to src/data/article-pairs.json`);
}
