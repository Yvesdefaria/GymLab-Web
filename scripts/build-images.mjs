// Generates the two image derivatives every article page needs:
//   card.webp  480×270  → RelatedGuides thumbnails (sharp on 2× screens)
//   og.jpg     1200×630 → per-article social card
//
// The 787 published heroes stay as they are; this script never touches them.
// Derived files are ignored by git and rebuilt incrementally by `prebuild`/`predev`.
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const ROOT = join(process.cwd(), 'public', 'content');
const CONCURRENCY = 8;
const FORCE = process.argv.includes('--force');

if (!existsSync(ROOT)) {
  console.error(`build-images: ${ROOT} does not exist`);
  process.exit(1);
}

const slugs = readdirSync(ROOT, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .filter((slug) => existsSync(join(ROOT, slug, 'hero.jpg')));

const fresh = (file, sourceTime) =>
  existsSync(file) && statSync(file).mtimeMs >= sourceTime && statSync(file).size > 0;

let generated = 0;
let skipped = 0;
const failed = [];

const buildOne = async (slug) => {
  const dir = join(ROOT, slug);
  const source = join(dir, 'hero.jpg');
  const card = join(dir, 'card.webp');
  const og = join(dir, 'og.jpg');
  const sourceTime = statSync(source).mtimeMs;

  if (!FORCE && fresh(card, sourceTime) && fresh(og, sourceTime)) {
    skipped += 1;
    return;
  }

  const image = sharp(source, { failOn: 'none' });
  await Promise.all([
    image
      .clone()
      .resize(480, 270, { fit: 'cover', position: 'attention' })
      .webp({ quality: 78 })
      .toFile(card),
    image
      .clone()
      .resize(1200, 630, { fit: 'cover', position: 'attention' })
      .jpeg({ quality: 82, progressive: true })
      .toFile(og),
  ]);
  generated += 1;
};

let cursor = 0;
const worker = async () => {
  while (cursor < slugs.length) {
    const slug = slugs[cursor];
    cursor += 1;
    try {
      await buildOne(slug);
    } catch (error) {
      failed.push(`${slug}: ${error.message}`);
    }
  }
};

const started = Date.now();
await Promise.all(Array.from({ length: CONCURRENCY }, worker));
const seconds = ((Date.now() - started) / 1000).toFixed(1);

console.log(
  `build-images: ${generated} generated, ${skipped} up to date, ${failed.length} failed (${seconds}s)`,
);
if (failed.length > 0) {
  for (const failure of failed) console.error(`  ${failure}`);
  process.exit(1);
}
