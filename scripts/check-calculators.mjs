// Parity/regression gate for the nine pure calculators copied read-only from
// `ProyectoGymLab/gymlab-app`. The vectors are authored in this repo because the
// app does not ship `calculators.vectors.json`; changing a copied formula without
// updating its vectors fails here.
import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';

const vectors = JSON.parse(
  readFileSync(new URL('../src/data/calculators.vectors.json', import.meta.url), 'utf8'),
);
const root = new URL('../src/lib/app-calculators/', import.meta.url);
const modules = {};

let total = 0;
const failures = [];

for (const [name, cases] of Object.entries(vectors.calculators)) {
  const file = `${name}.ts`;
  const module = await import(new URL(file, root).href);
  modules[name] = module;
  for (const { fn, args, expect } of cases) {
    total += 1;
    const callable = module[fn];
    if (typeof callable !== 'function') {
      failures.push(`${name}.${fn} is missing`);
      continue;
    }
    const actual = callable(...args);
    if (!isDeepStrictEqual(actual, expect)) {
      failures.push(
        `${name}.${fn}(${args.map((arg) => JSON.stringify(arg)).join(', ')}) ` +
          `expected ${JSON.stringify(expect)}, got ${JSON.stringify(actual)}`,
      );
    }
  }
}

if (failures.length > 0) {
  console.error(`check:calculators failed — ${failures.length}/${total} vector(s):`);
  for (const failure of failures) console.error(`  ${failure}`);
  process.exit(1);
}

console.log(
  `check:calculators passed — ${total} vectors across ${Object.keys(modules).length} calculators`,
);
