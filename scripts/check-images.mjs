// Article images contract:
//   - every article has its hero and both derivatives (card.webp, og.jpg);
//   - articles added after the 787-page baseline must declare heroSource,
//     heroLicense and heroAuthor. Legacy entries keep their heroCredit string
//     because those three values cannot be reconstructed reliably.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const pairs = JSON.parse(readFileSync(join(ROOT, 'src', 'data', 'article-pairs.json'), 'utf8'));
const baseline = new Set(
  pairs.flatMap(([es, en]) => [`es/${es.slice(1)}`, `en/${en.slice(1)}`]),
);

const frontmatter = (text) => text.split(/^---\s*$/m)[1] ?? '';
const field = (fm, name) => {
  const match = new RegExp(`^${name}:\\s*"([^"]*)"`, 'm').exec(fm);
  return match?.[1]?.trim() ?? '';
};

const failures = [];
let legacy = 0;
let added = 0;

for (const lang of ['es', 'en']) {
  const dir = join(ROOT, 'src', 'content', 'articles', lang);
  for (const file of readdirSync(dir).filter((name) => name.endsWith('.md'))) {
    const slug = file.replace(/\.md$/, '');
    const id = `${lang}/${slug}`;
    const fm = frontmatter(readFileSync(join(dir, file), 'utf8'));
    const isBaseline = baseline.has(id);
    if (isBaseline) legacy += 1;
    else added += 1;

    if (!isBaseline) {
      for (const name of ['heroSource', 'heroLicense', 'heroAuthor']) {
        if (!field(fm, name)) failures.push(`${id}: missing ${name}`);
      }
    }

    const hero = field(fm, 'hero');
    if (!hero.startsWith('/content/')) {
      failures.push(`${id}: hero is not under /content/ (${hero || 'empty'})`);
      continue;
    }
    const publicPath = join(ROOT, 'src', 'assets', hero.replace(/^\/+/, ''));
    if (!existsSync(publicPath) || statSync(publicPath).size === 0) {
      failures.push(`${id}: hero file missing (${hero})`);
    }

    // ES and EN share the same hero directory, so derivatives come from the hero
    // path, not from the article slug.
    const heroDir = hero.replace(/^\/content\//, '').replace(/\/hero\.jpg$/, '');
    const derivatives = [
      'card.webp',
      'og.jpg',
      ...[480, 768, 1200].flatMap((width) => [`hero-${width}.avif`, `hero-${width}.webp`]),
    ];
    for (const derived of derivatives) {
      const path = join(ROOT, 'public', 'content', heroDir, derived);
      if (!existsSync(path) || statSync(path).size === 0) {
        failures.push(`${id}: ${derived} missing for ${heroDir}; run npm run build:images`);
      }
    }
  }
}

if (failures.length > 0) {
  console.error(`check:images failed — ${failures.length} problem(s):`);
  for (const failure of failures) console.error(`  ${failure}`);
  process.exit(1);
}

console.log(
  `check:images passed — ${legacy + added} articles (${legacy} legacy, ${added} new) with hero, responsive variants, card and og`,
);
