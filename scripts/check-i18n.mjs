// Post-build gate for the bilingual site. The repo has no test runner, so this
// is the deterministic check that proves the locale contract after `npm run build`.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const ORIGIN = 'https://gymlab.dev';

// Article entries come from the generated manifest; core pages stay explicit.
const ARTICLE_PAIRS = JSON.parse(readFileSync(join('src', 'data', 'article-pairs.json'), 'utf8'));

const GUIDE_ROUTE_MAP_PATH = join('src', 'data', 'guide-route-pairs.json');
const GUIDE_ROUTE_MAP = existsSync(GUIDE_ROUTE_MAP_PATH)
  ? JSON.parse(readFileSync(GUIDE_ROUTE_MAP_PATH, 'utf8'))
  : null;
const GUIDE_ROUTE_SMOKE = [
  { id: 'guide-block:entrenamiento', es: '/guias/entrenamiento', en: '/guides/training' },
  {
    id: 'guide-section:ejercicios:ejercicios-de-pecho',
    es: '/guias/ejercicios/ejercicios-de-pecho',
    en: '/guides/exercises/chest-exercises',
  },
];
const GUIDE_ROUTE_ENTRIES = GUIDE_ROUTE_MAP
  ? GUIDE_ROUTE_MAP.blocks.flatMap((block) => [
      { id: `guide-block:${block.id}`, es: block.es, en: block.en, kind: 'block', blockId: block.id },
      ...block.sections.map((section) => ({
        id: `guide-section:${block.id}:${section.id}`,
        es: section.es,
        en: section.en,
        kind: 'section',
        blockId: block.id,
        sectionId: section.id,
      })),
    ])
  : [];
const GUIDE_ROUTE_EXPECTATIONS = GUIDE_ROUTE_ENTRIES.length ? GUIDE_ROUTE_ENTRIES : GUIDE_ROUTE_SMOKE;

const PAGES = [
  ['es', '/es/'],
  ['en', '/en/'],
  ['es', '/es/privacidad/'],
  ['en', '/en/privacidad/'],
  ['es', '/es/terminos/'],
  ['en', '/en/terminos/'],
  ['es', '/es/cookies/'],
  ['en', '/en/cookies/'],
  ['es', '/es/calculadora-1rm/'],
  ['en', '/en/one-rep-max-calculator/'],
  ['es', '/es/calculadora-imc/'],
  ['en', '/en/bmi-calculator/'],
  ['es', '/es/calcular-calorias/'],
  ['en', '/en/calorie-calculator/'],
  ['es', '/es/calculadora-agua/'],
  ['en', '/en/water-intake-calculator/'],
  ['es', '/es/calculadora-macros/'],
  ['en', '/en/macro-calculator/'],
  ['es', '/es/calculadora-grasa-navy/'],
  ['en', '/en/navy-body-fat-calculator/'],
  ['es', '/es/composicion-corporal/'],
  ['en', '/en/body-composition-calculator/'],
  ['es', '/es/calculadora-discos/'],
  ['en', '/en/plate-calculator/'],
  ['es', '/es/conversor-peso/'],
  ['en', '/en/weight-converter/'],
  ['es', '/es/guias/'],
  ['en', '/en/guides/'],
  ...GUIDE_ROUTE_EXPECTATIONS.flatMap((route) => [
    ['es', `/es${route.es}/`],
    ['en', `/en${route.en}/`],
  ]),
  ...ARTICLE_PAIRS.flatMap(([es, en]) => [
    ['es', `/es${es}/`],
    ['en', `/en${en}/`],
  ]),
];

// Content routes, keyed by a stable id with the slug each locale publishes. The
// locales do not share slugs, so the alternates are resolved through this table
// instead of swapping the locale prefix. Article ids are generated from the
// manifest (`article:<es-slug>`) because no check depends on their names.
const ROUTES = {
  home: { es: '/', en: '/' },
  privacy: { es: '/privacidad', en: '/privacidad' },
  terms: { es: '/terminos', en: '/terminos' },
  cookies: { es: '/cookies', en: '/cookies' },
  oneRm: { es: '/calculadora-1rm', en: '/one-rep-max-calculator' },
  bmi: { es: '/calculadora-imc', en: '/bmi-calculator' },
  calories: { es: '/calcular-calorias', en: '/calorie-calculator' },
  water: { es: '/calculadora-agua', en: '/water-intake-calculator' },
  macros: { es: '/calculadora-macros', en: '/macro-calculator' },
  navy: { es: '/calculadora-grasa-navy', en: '/navy-body-fat-calculator' },
  bodyComp: { es: '/composicion-corporal', en: '/body-composition-calculator' },
  plates: { es: '/calculadora-discos', en: '/plate-calculator' },
  converter: { es: '/conversor-peso', en: '/weight-converter' },
  guides: { es: '/guias', en: '/guides' },
  ...Object.fromEntries(GUIDE_ROUTE_ENTRIES.map(({ id, es, en }) => [id, { es, en }])),
  ...Object.fromEntries(
    ARTICLE_PAIRS.map(([es, en]) => [`article:${es.slice(1)}`, { es, en }]),
  ),
};

const routeId = (path) => {
  const [locale, ...rest] = path.replace(/^\/+|\/+$/g, '').split('/');
  const bare = `/${rest.join('/')}`;
  return Object.keys(ROUTES).find((id) => ROUTES[id][locale] === bare);
};

// Spanish words that must never reach an English page.
const SPANISH_SENTINELS = [
  'Última actualización',
  'Deja de entrenar',
  'Avísame cuando llegue a las tiendas',
  'Funciones',
  'Capturas',
  'Responsable del tratamiento',
  'Términos y Condiciones',
];

// CTA offer contract shared by the landing, the articles and the calculators.
// The browser app is the offer that works today; the stores keep a waitlist.
const APP_CTA = { es: 'Abrir la app', en: 'Open the app' };
const APP_TRUST = {
  es: 'Sin cuenta · Gratis · Tus datos en tu teléfono',
  en: 'No account · Free · Your data stays on your phone',
};
const LANDING_OFFER = {
  es: {
    primary: 'Probar en el navegador',
    webStatus: 'App web, sin instalación',
    storeStatus: ['Google Play', 'App Store'],
    waitlist: 'Avísame cuando llegue a las tiendas',
    waitlistTarget: '#cierre',
  },
  en: {
    primary: 'Try it in the browser',
    webStatus: 'Web app, no install',
    storeStatus: ['Google Play', 'App Store'],
    waitlist: 'Let me know when it reaches the stores',
    waitlistTarget: '#closing',
  },
};

const failures = [];
const checks = [];

function check(name, ok, detail = '') {
  checks.push({ name, ok, detail });
  if (!ok) failures.push(`${name}${detail ? ` — ${detail}` : ''}`);
}

check('localized guide route map exists', GUIDE_ROUTE_MAP !== null);
if (GUIDE_ROUTE_MAP) {
  const sections = GUIDE_ROUTE_MAP.blocks.flatMap((block) => block.sections);
  const allRoutes = [...GUIDE_ROUTE_ENTRIES];
  const allLocalizedPaths = allRoutes.flatMap(({ es, en }) => [es, en]);
  check('guide route map has 6 blocks', GUIDE_ROUTE_MAP.blocks.length === 6);
  check('guide route map has 47 sections', sections.length === 47);
  check('guide route map has unique localized paths', new Set(allLocalizedPaths).size === allLocalizedPaths.length);
  check(
    'guide route map uses localized roots',
    allRoutes.every(({ es, en }) => es.startsWith('/guias/') && en.startsWith('/guides/')),
  );
  for (const sample of GUIDE_ROUTE_SMOKE) {
    const route = allRoutes.find(({ id }) => id === sample.id);
    check(
      `${sample.id} keeps its public path pair`,
      route?.es === sample.es && route?.en === sample.en,
      `expected ${sample.es} ↔ ${sample.en}`,
    );
  }
}

const fileFor = (path) => join(DIST, path.replace(/^\/|\/$/g, ''), 'index.html');

function alternatesFor(path) {
  const locale = path.startsWith('/en/') ? 'en' : 'es';
  const id = routeId(path);
  const withSlash = (lang, slug) => `${ORIGIN}/${lang}${slug === '/' ? '/' : `${slug}/`}`;
  return { locale, es: withSlash('es', ROUTES[id].es), en: withSlash('en', ROUTES[id].en) };
}

for (const [lang, path] of PAGES) {
  const file = fileFor(path);
  if (!existsSync(file)) {
    check(`${path} exists`, false);
    continue;
  }
  check(`${path} exists`, true);

  const html = readFileSync(file, 'utf8');
  const expected = alternatesFor(path);

  check(`${path} html lang`, new RegExp(`<html[^>]*\\slang="${lang}"`).test(html));
  check(
    `${path} canonical`,
    html.includes(`<link rel="canonical" href="${ORIGIN}${path}">`),
    `expected ${ORIGIN}${path}`,
  );
  for (const [code, url] of [
    ['es', expected.es],
    ['en', expected.en],
    ['x-default', expected.en],
  ]) {
    check(
      `${path} alternate ${code}`,
      html.includes(`<link rel="alternate" hreflang="${code}" href="${url}">`),
      `expected ${url}`,
    );
  }
  check(`${path} og:locale`, html.includes(`content="${lang === 'en' ? 'en_GB' : 'es_ES'}"`));

  // The header switch must land on the pair, not on the same slug in the other
  // locale. Articles use different slugs per language, so this is the check that
  // catches a link to /en/<spanish-slug>/ (a 404).
  const switchLinks = [...html.matchAll(/<a href="([^"]+)" class="lang-switch__link"[^>]*hreflang="(es|en)"/g)];
  for (const code of ['es', 'en']) {
    const link = switchLinks.find((match) => match[2] === code);
    const expectedPath = (code === 'es' ? expected.es : expected.en).replace(ORIGIN, '');
    check(
      `${path} language switch ${code}`,
      link?.[1] === expectedPath,
      `expected ${expectedPath}, got ${link?.[1] ?? 'no link'}`,
    );
  }

  if (lang === 'en') {
    for (const sentinel of SPANISH_SENTINELS) {
      check(`${path} has no "${sentinel}"`, !html.includes(sentinel));
    }
  }
}

// Legacy paths are redirect stubs in dev, never indexed content.
for (const path of ['/', '/privacidad/', '/terminos/']) {
  const file = fileFor(path);
  if (!existsSync(file)) {
    check(`stub ${path} exists`, false);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  check(`stub ${path} is noindex`, html.includes('name="robots" content="noindex"'));
  check(`stub ${path} never canonicalises to itself`, !html.includes(`href="${ORIGIN}${path}"`));
}

// English is the default locale: without a language cookie the stub goes to /en/,
// and with one it honours the visitor's choice.
const rootStub = readFileSync(fileFor('/'), 'utf8');
check(
  'stub / defaults to /en/',
  rootStub.includes('url=/en/') && rootStub.includes("'/en/'"),
);
check('stub / reads the language cookie', rootStub.includes('gymlab_lang'));

const redirects = readFileSync(join(DIST, '_redirects'), 'utf8');
for (const rule of [
  '/privacidad /es/privacidad/ 301',
  '/terminos /es/terminos/ 301',
  '/sitemap.xml /sitemap-index.xml 301',
  '/en/calculadora-1rm/ /en/one-rep-max-calculator/ 301',
  '/en/calculadora-imc/ /en/bmi-calculator/ 301',
  '/en/calcular-calorias/ /en/calorie-calculator/ 301',
]) {
  check(`_redirects "${rule}"`, redirects.includes(rule));
}

const headers = readFileSync(join(DIST, '_headers'), 'utf8');
check(
  '_headers caches /content/*',
  /^\/content\/\*\r?\n\s+Cache-Control: public, max-age=604800$/m.test(headers),
);

const sitemapFile = join(DIST, 'sitemap-0.xml');
if (!existsSync(sitemapFile)) {
  check('sitemap-0.xml exists', false);
} else {
  const sitemap = readFileSync(sitemapFile, 'utf8');
  for (const [, path] of PAGES) {
    check(`sitemap has ${path}`, sitemap.includes(`<loc>${ORIGIN}${path}</loc>`));
  }
  check('sitemap has hreflang alternates', sitemap.includes('xhtml:link'));
  for (const stub of ['<loc>https://gymlab.dev/</loc>', `${ORIGIN}/privacidad/`, `${ORIGIN}/terminos/`]) {
    check(`sitemap excludes ${stub}`, !sitemap.includes(stub));
  }
}

// The sitemap and the markup must publish the same hreflang annotations: same
// codes and same targets. Region subtags on one side and not the other, or a
// missing x-default, leaves two competing sets instead of one reinforced set.
if (existsSync(sitemapFile)) {
  const xml = readFileSync(sitemapFile, 'utf8');
  const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => {
    const body = match[1];
    return {
      loc: /<loc>([^<]+)<\/loc>/.exec(body)?.[1],
      links: [...body.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)]
        .map((link) => `${link[1]}=${link[2]}`)
        .sort(),
    };
  });

  for (const [lang, path] of PAGES) {
    const file = fileFor(path);
    if (!existsSync(file)) continue; // The page-existence check above already records this failure.
    const html = readFileSync(file, 'utf8');
    const htmlLinks = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
      .map((link) => `${link[1]}=${link[2]}`)
      .sort();
    const entry = entries.find((candidate) => candidate.loc === `${ORIGIN}${path}`);

    check(`sitemap has an entry for ${path}`, Boolean(entry));
    check(
      `${path} hreflang annotations match the sitemap`,
      entry !== undefined && JSON.stringify(entry.links) === JSON.stringify(htmlLinks),
      `markup [${htmlLinks.join(' ')}] vs sitemap [${(entry?.links ?? []).join(' ')}]`,
    );
  }
}

// Search discovery contract: article entries carry hidden matching text, and
// section results land on static section pages with a "view N guides" action.
const SEARCH_SYNONYMS = JSON.parse(
  readFileSync(join('src', 'data', 'search-synonyms.json'), 'utf8'),
);
for (const lang of ['es', 'en']) {
  const file = join(DIST, 'search', `${lang}.json`);
  if (!existsSync(file)) {
    check(`search ${lang} index exists`, false);
    continue;
  }
  const index = JSON.parse(readFileSync(file, 'utf8'));
  const guides = index.filter((entry) => entry.group === 'guide');
  const sections = index.filter((entry) => entry.group === 'section');
  const root = `/${lang}/${lang === 'en' ? 'guides' : 'guias'}/`;
  const action = lang === 'es' ? 'Ver la' : 'View the';

  check(`search ${lang} guide entries carry keywords`, guides.every((entry) => typeof entry.keywords === 'string' && entry.keywords.length > 20));
  check(`search ${lang} section entries land on section pages`, sections.every((entry) => entry.href.startsWith(root)));
  check(`search ${lang} section entries name the guide count`, sections.every((entry) => entry.meta.startsWith(action)));
  check(
    `search ${lang} has no duplicate targets`,
    new Set(index.map((entry) => entry.href)).size === index.length,
  );
  check(
    `search ${lang} synonyms include bodybuilding terms`,
    SEARCH_SYNONYMS[lang].some((group) =>
      (lang === 'es' ? ['pectoral', 'pecho'] : ['lat', 'back']).every((term) =>
        group.includes(term),
      ),
    ),
  );
}

// llms.txt is the machine-facing map of the public site. Every absolute site URL
// in it must open a built file, or the crawler learns a 404 from the file that
// exists to prevent them.
const llmsFile = join(DIST, 'llms.txt');if (!existsSync(llmsFile)) {
  check('llms.txt exists', false);
} else {
  check('llms.txt exists', true);
  const llms = readFileSync(llmsFile, 'utf8').replace(/\r\n/g, '\n');
  check(
    'llms.txt has one exact "# GymLab" H1',
    llms.startsWith('# GymLab\n') && (llms.match(/^# /gm) ?? []).length === 1,
  );

  for (const path of [
    '/es/guias/',
    '/en/guides/',
    '/es/calculadora-imc/',
    '/es/calculadora-1rm/',
    '/es/calcular-calorias/',
    '/es/calculadora-agua/',
    '/es/calculadora-macros/',
    '/es/calculadora-grasa-navy/',
    '/es/composicion-corporal/',
    '/es/calculadora-discos/',
    '/es/conversor-peso/',
    '/en/bmi-calculator/',
    '/en/one-rep-max-calculator/',
    '/en/calorie-calculator/',
    '/en/water-intake-calculator/',
    '/en/macro-calculator/',
    '/en/navy-body-fat-calculator/',
    '/en/body-composition-calculator/',
    '/en/plate-calculator/',
    '/en/weight-converter/',
    '/es/privacidad/',
    '/es/terminos/',
    '/es/cookies/',
    '/en/privacidad/',
    '/en/terminos/',
    '/en/cookies/',
  ]) {
    check(`llms.txt links ${path}`, llms.includes(`](${ORIGIN}${path})`));
  }

  for (const hub of ['/es/guias/', '/en/guides/']) {
    for (const block of [
      'entrenamiento',
      'por-musculo',
      'rutinas',
      'ejercicios',
      'nutricion',
      'mujer-fitness',
    ]) {
      check(
        `llms.txt links ${hub}#${block}`,
        llms.includes(`](${ORIGIN}${hub}#${block})`),
      );
    }
  }

  for (const [url] of llms.matchAll(/https:\/\/gymlab\.dev\/[^\s)"'<>]*/g)) {
    const path = url.slice(ORIGIN.length).replace(/[?#].*$/, '');
    const page = fileFor(path);
    // `fileFor` maps directories to index.html; the search indexes are files.
    const built = existsSync(page) ? page : join(DIST, path.replace(/^\/|\/$/g, ''));
    check(`llms.txt ${url} resolves`, existsSync(built), `no built file for ${path}`);
  }
}

// Landing SEO contract: the meta description, the visible FAQ and the JSON-LD
// graphs must describe the same page. Only the landing carries structured data.
const LANDINGS = [
  {
    path: '/es/',
    inLanguage: 'es-ES',
    terms: ['app de entrenamiento', 'gratis', 'sin conexión'],
    questions: ['¿GymLab es gratis?', '¿Necesito crear una cuenta?'],
  },
  {
    path: '/en/',
    inLanguage: 'en-GB',
    terms: ['training app', 'free', 'offline'],
    questions: ['Is GymLab free?', 'Do I need an account?'],
  },
];

for (const landing of LANDINGS) {
  const { path } = landing;
  const file = fileFor(path);
  if (!existsSync(file)) {
    check(`seo ${path} exists`, false);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  const lang = path.startsWith('/en/') ? 'en' : 'es';
  const offer = LANDING_OFFER[lang];

  // The hero sells the browser app that works today; the stores keep a separate
  // waitlist. The trust line rides with the app CTA, never with the waitlist.
  const actionsStart = html.indexOf('<div class="hero__actions"');
  const actionsEnd = html.indexOf('</div>', actionsStart);
  const heroActions = actionsStart === -1 ? '' : html.slice(actionsStart, actionsEnd);
  const primary = /<a\b[^>]*href="https:\/\/app\.gymlab\.dev"[^>]*>([\s\S]*?)<\/a>/
    .exec(heroActions)?.[1]
    ?.replace(/\s+/g, ' ')
    .trim();
  check(`cta ${path} hero primary text`, primary === offer.primary, `got ${primary}`);
  check(`cta ${path} hero trust line`, heroActions.includes(APP_TRUST[lang]));

  // Availability is a hairline row of three cells, not a list of pills.
  const statusBand = /<div class="status-band"[^>]*>([\s\S]*?)<\/section>/.exec(html)?.[1] ?? '';
  check(`cta ${path} status says the web app is available`, statusBand.includes(offer.webStatus));
  check(
    `cta ${path} status says the stores are upcoming`,
    offer.storeStatus.every((store) => statusBand.includes(store)),
  );

  // The only waitlist is the closing CTA, and it is a mailto with a subject.
  const closingArea = html.slice(html.indexOf(`<section id="${offer.waitlistTarget.slice(1)}"`));
  check(`cta ${path} store waitlist text`, closingArea.includes(offer.waitlist));
  check(
    `cta ${path} store waitlist target`,
    closingArea.includes('href="mailto:gymlab@gymlab.dev?subject='),
    'expected a mailto with subject',
  );

  // Description: 150-160 characters and carrying the primary keyword.
  const metaDescription = html.match(/<meta name="description" content="([^"]*)">/)?.[1] ?? '';
  check(
    `seo ${path} description length`,
    metaDescription.length >= 150 && metaDescription.length <= 160,
    `got ${metaDescription.length} characters`,
  );
  for (const term of landing.terms) {
    check(
      `seo ${path} description mentions "${term}"`,
      metaDescription.toLowerCase().includes(term.toLowerCase()),
    );
  }

  // Both new FAQ entries must reach the rendered page.
  for (const question of landing.questions) {
    check(`seo ${path} renders FAQ "${question}"`, html.includes(question));
  }

  // Social card completeness: the alt is the only thing a screen reader gets from
  // the image, and the type lets consumers skip a content sniff.
  check(
    `seo ${path} has twitter:image:alt`,
    /<meta name="twitter:image:alt" content="[^"]+">/.test(html),
  );
  check(
    `seo ${path} has og:image:type`,
    /<meta property="og:image:type" content="image\/jpeg">/.test(html),
  );
  check(
    `seo ${path} has og:locale:alternate`,
    /<meta property="og:locale:alternate" content="(?:es_ES|en_GB)">/.test(html),
  );

  // One graph per page. A second block was the old shape; the site now composes
  // every node into a single `@graph` so references resolve inside the document.
  const blocks = [
    ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ].map((match) => match[1]);
  check(`seo ${path} has 1 json-ld block`, blocks.length === 1, `got ${blocks.length}`);

  let graph = null;
  try {
    graph = JSON.parse(blocks[0] ?? '{}');
  } catch (error) {
    check(`seo ${path} json-ld parses`, false, String(error));
  }
  check(`seo ${path} json-ld parses`, Boolean(graph));

  const nodes = graph?.['@graph'] ?? [];
  const byType = (type) => nodes.find((node) => node['@type'] === type);
  const app = byType('SoftwareApplication');
  const site = byType('WebSite');
  const org = byType('Organization');

  check(`seo ${path} has Organization`, Boolean(org));
  check(`seo ${path} has WebSite`, Boolean(site));
  check(`seo ${path} has SoftwareApplication`, Boolean(app));

  // The FAQ rich result was retired in May 2026. The page still renders the
  // questions; the schema node is the part that no longer earns anything.
  check(`seo ${path} ships no FAQPage`, !html.includes('"FAQPage"'));

  if (site && org) {
    check(
      `seo ${path} WebSite.publisher resolves to Organization`,
      site.publisher?.['@id'] === org['@id'],
      `got ${site.publisher?.['@id']}`,
    );
  }

  if (app) {
    check(`seo ${path} offer price is "0"`, app.offers?.price === '0', `got ${app.offers?.price}`);
    check(
      `seo ${path} has no aggregateRating`,
      !Object.hasOwn(app, 'aggregateRating'),
    );
    // The stores are announced, not shipped. Web is the only honest platform.
    check(
      `seo ${path} operatingSystem is "Web"`,
      app.operatingSystem === 'Web',
      `got ${app.operatingSystem}`,
    );
    check(
      `seo ${path} inLanguage is ${landing.inLanguage}`,
      app.inLanguage === landing.inLanguage,
      `got ${app.inLanguage}`,
    );
  }
}

// Calculator pages: the same metadata rule as the landing, one H1 (a single topic)
// and a live CTA. Each entry names the term its own copy has to match; the BMI
// descriptions spell the concept out, so the term follows the copy, not the slug.
const CALC_PAGES = [
  { path: '/es/calculadora-1rm/', term: '1rm', guide: '/es/repeticion-maxima/' },
  {
    path: '/en/one-rep-max-calculator/',
    term: 'one rep max',
    guide: '/en/calculate-one-rep-max/',
  },
  {
    path: '/es/calculadora-imc/',
    term: 'índice de masa corporal',
    guide: '/es/quieres-perder-grasa-no-solo-perder-peso/',
  },
  { path: '/en/bmi-calculator/', term: 'body mass index', guide: '/en/lose-fat-not-weight/' },
  {
    path: '/es/calcular-calorias/',
    term: 'calorías',
    guide: '/es/cuanta-energia-calorias-necesita-nuestro-cuerpo/',
  },
  { path: '/en/calorie-calculator/', term: 'calories', guide: '/en/daily-energy-needs/' },
  {
    path: '/es/calculadora-agua/',
    term: 'agua',
    guide: '/es/agua-hidratacion-deporte/',
  },
  {
    path: '/en/water-intake-calculator/',
    term: 'water',
    guide: '/en/hydration-for-training/',
  },
  {
    path: '/es/calculadora-macros/',
    term: 'macros',
    guide: '/es/combinar-proteinas-carbohidratos/',
  },
  {
    path: '/en/macro-calculator/',
    term: 'macros',
    guide: '/en/protein-and-carbs-together/',
  },
  {
    path: '/es/calculadora-grasa-navy/',
    term: 'grasa',
    guide: '/es/guia-definitiva-de-recomposicion-corporal/',
  },
  {
    path: '/en/navy-body-fat-calculator/',
    term: 'body fat',
    guide: '/en/body-recomposition-guide/',
  },
  {
    path: '/es/composicion-corporal/',
    term: 'cintura',
    guide: '/es/enfermedades-exceso-grasa/',
  },
  {
    path: '/en/body-composition-calculator/',
    term: 'waist',
    guide: '/en/diseases-from-excess-fat/',
  },
  {
    path: '/es/calculadora-discos/',
    term: 'discos',
    guide: '/es/fuerza-3x2-6-semanas/',
  },
  {
    path: '/en/plate-calculator/',
    term: 'plates',
    guide: '/en/six-week-strength-ramp/',
  },
  {
    path: '/es/conversor-peso/',
    term: 'libras',
    guide: '/es/cuanto-peso-cargar-en-el-gimnasio/',
  },
  {
    path: '/en/weight-converter/',
    term: 'pounds',
    guide: '/en/how-much-weight-to-lift/',
  },
];

for (const { path, term, guide } of CALC_PAGES) {
  const file = fileFor(path);
  if (!existsSync(file)) {
    check(`calc ${path} exists`, false);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  const lang = path.startsWith('/en/') ? 'en' : 'es';
  const metaDescription = html.match(/<meta name="description" content="([^"]*)">/)?.[1] ?? '';

  const actionGroup = /<div class="calc-page__actions"[^>]*>([\s\S]*?)<\/div>/.exec(html)?.[1] ?? '';
  check(`calc ${path} action says "${APP_CTA[lang]}"`, actionGroup.includes(APP_CTA[lang]));
  check(`calc ${path} action carries the trust line`, actionGroup.includes(APP_TRUST[lang]));

  check(
    `calc ${path} description length`,
    metaDescription.length >= 150 && metaDescription.length <= 160,
    `got ${metaDescription.length} characters`,
  );
  check(`calc ${path} description mentions "${term}"`, metaDescription.toLowerCase().includes(term));
  check(`calc ${path} has exactly one h1`, (html.match(/<h1[\s>]/g) ?? []).length === 1);
  check(`calc ${path} links to the app`, html.includes('https://app.gymlab.dev'));

  // Depth contract: the calculator answers the reader's follow-up questions, not
  // only the formula. The prose block carries the definition, the formula with its
  // variables, a worked example, a comparison table, 4–6 FAQs and the limits, and
  // links the guide that explains the same metric in this locale.
  const prose =
    /<div class="calc-page__prose"[^>]*>([\s\S]*?)<div class="calc-page__actions"/.exec(html)?.[1] ??
    '';
  const proseWords = prose
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(?:[a-z]+|#\d+);/gi, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  check(`calc ${path} prose has 800+ words`, proseWords >= 800, `got ${proseWords}`);
  for (const section of ['definition', 'formula', 'example', 'comparison', 'faqs', 'limits']) {
    check(
      `calc ${path} prose has the ${section} section`,
      prose.includes(`data-calc-section="${section}"`),
    );
  }
  check(`calc ${path} prose has a comparison table`, /<table\b/.test(prose));
  const faqCount = (prose.match(/<details\b[^>]*\bdata-calc-faq\b/g) ?? []).length;
  check(`calc ${path} prose has 4–6 FAQs`, faqCount >= 4 && faqCount <= 6, `got ${faqCount}`);
  check(`calc ${path} prose links its guide`, prose.includes(`href="${guide}"`), `expected ${guide}`);
  // A unit or label placed on its own line after <output> loses its space: the
  // built page renders "90kg" instead of "90 kg".
  check(
    `calc ${path} keeps a space after every output`,
    !/<\/output>[0-9A-Za-zÀ-ÿ]/.test(html),
  );

  // Each calculator composes its own graph: the site nodes travel with it so no
  // `@id` reference points at a node that lives on another page.
  const schemaBlocks = [
    ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ].map((match) => match[1]);
  check(
    `calc ${path} has 1 json-ld block`,
    schemaBlocks.length === 1,
    `got ${schemaBlocks.length}`,
  );

  let calcNodes = [];
  try {
    calcNodes = JSON.parse(schemaBlocks[0] ?? '{}')['@graph'] ?? [];
  } catch (error) {
    check(`calc ${path} json-ld parses`, false, String(error));
  }
  check(`calc ${path} json-ld parses`, calcNodes.length > 0);

  const calcTypes = calcNodes.map((node) => node['@type']);
  check(`calc ${path} has WebApplication`, calcTypes.includes('WebApplication'));
  check(`calc ${path} has BreadcrumbList`, calcTypes.includes('BreadcrumbList'));
  check(`calc ${path} ships no FAQPage`, !html.includes('"FAQPage"'));

  const calcApp = calcNodes.find((node) => node['@type'] === 'WebApplication');
  const canonical = html.match(/<link rel="canonical" href="([^"]*)">/)?.[1];
  if (calcApp) {
    check(
      `calc ${path} operatingSystem is "Web"`,
      calcApp.operatingSystem === 'Web',
      `got ${calcApp.operatingSystem}`,
    );
    check(
      `calc ${path} app url matches canonical`,
      calcApp.url === canonical,
      `${calcApp.url} vs ${canonical}`,
    );
  }

  const calcIds = new Set(calcNodes.map((node) => node['@id']).filter(Boolean));
  const refs = [];
  const collect = (value) => {
    if (!value || typeof value !== 'object') return;
    if (Array.isArray(value)) {
      value.forEach(collect);
      return;
    }
    if (Object.keys(value).length === 1 && typeof value['@id'] === 'string') refs.push(value['@id']);
    Object.values(value).forEach(collect);
  };
  calcNodes.forEach(collect);
  const dangling = refs.filter((ref) => !calcIds.has(ref));
  check(`calc ${path} has no dangling @id`, dangling.length === 0, dangling.join(', '));
}

// Every non-site route in ROUTES is a bilingual article. Compare dateModified
// with the matching collection entry for each locale.
const NON_ARTICLE_ROUTE_IDS = new Set([
  'home',
  'privacy',
  'terms',
  'cookies',
  'oneRm',
  'bmi',
  'calories',
  'water',
  'macros',
  'navy',
  'bodyComp',
  'plates',
  'converter',
  'guides',
]);

for (const [id, route] of Object.entries(ROUTES)) {
  if (NON_ARTICLE_ROUTE_IDS.has(id) || id.startsWith('guide-')) continue;

  for (const lang of ['es', 'en']) {
    const path = `/${lang}${route[lang]}/`;
    const sourcePath = join('src', 'content', 'articles', lang, `${route[lang].slice(1)}.md`);
    const source = readFileSync(sourcePath, 'utf8');
    const expectedUpdated = /^updated:\s*"([^"]+)"$/m.exec(source)?.[1];
    const html = readFileSync(fileFor(path), 'utf8');
    const articleEnd = /<aside class="article-end"[^>]*>([\s\S]*?)<\/aside>/.exec(html)?.[0] ?? '';
    check(
      `article ${path} end CTA`,
      articleEnd.includes('href="https://app.gymlab.dev"') && articleEnd.includes(APP_CTA[lang]),
    );
    check(`article ${path} end trust line`, articleEnd.includes(APP_TRUST[lang]));
    check(
      `article ${path} declares og:type=article`,
      html.includes('<meta property="og:type" content="article">'),
    );
    const canonical = `${ORIGIN}${path}`;
    const blocks = [
      ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
    ].map((match) => match[1]);
    let nodes = [];
    let parseError = '';

    try {
      nodes = JSON.parse(blocks[0] ?? '{}')['@graph'] ?? [];
    } catch (error) {
      parseError = String(error);
    }

    const articles = nodes.filter((node) => node['@type'] === 'Article');
    const organizations = nodes.filter((node) => node['@type'] === 'Organization');
    const breadcrumbs = nodes.filter((node) => node['@type'] === 'BreadcrumbList');
    const article = articles[0];
    const organization = organizations[0];
    const breadcrumb = breadcrumbs[0];
    const breadcrumbItems = breadcrumb?.itemListElement ?? [];
    const expectedHub = `${ORIGIN}/${lang}/${lang === 'en' ? 'guides' : 'guias'}/`;
    const problems = [];

    if (blocks.length !== 1 || !nodes.length) problems.push(parseError || `got ${blocks.length} graph blocks`);
    if (articles.length !== 1) problems.push(`expected one Article, got ${articles.length}`);
    if (organizations.length !== 1) problems.push(`expected one Organization, got ${organizations.length}`);
    if (breadcrumbs.length !== 1) problems.push(`expected one BreadcrumbList, got ${breadcrumbs.length}`);
    if (article) {
      if (article.author?.['@id'] !== organization?.['@id']) problems.push('author does not reference Organization');
      if (Object.hasOwn(article, 'datePublished')) problems.push('datePublished must be absent');
      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(expectedUpdated ?? '') ||
        article.dateModified !== expectedUpdated
      ) {
        problems.push(`dateModified ${article.dateModified} does not match updated ${expectedUpdated}`);
      }
      if (article.mainEntityOfPage?.['@id'] !== canonical) {
        problems.push(
          `mainEntityOfPage ${article.mainEntityOfPage?.['@id']} does not match ${canonical}`,
        );
      }
    }
    if (
      breadcrumbItems.length !== 3 ||
      breadcrumbItems[0]?.position !== 1 ||
      breadcrumbItems[0]?.name !== 'GymLab' ||
      breadcrumbItems[0]?.item !== `${ORIGIN}/${lang}/` ||
      breadcrumbItems[1]?.position !== 2 ||
      breadcrumbItems[1]?.name !== (lang === 'en' ? 'Guides' : 'Guías') ||
      breadcrumbItems[1]?.item !== expectedHub ||
      breadcrumbItems[2]?.position !== 3 ||
      breadcrumbItems[2]?.name !== article?.headline ||
      breadcrumbItems[2]?.item !== canonical
    ) {
      problems.push(`unexpected breadcrumb ${JSON.stringify(breadcrumbItems)}`);
    }

    check(`article ${path} structured data`, problems.length === 0, problems.join('; '));

    const visibleBreadcrumb = /<nav class="article-breadcrumb" aria-label="([^"]+)"[^>]*>([\s\S]*?)<\/nav>/.exec(html);
    const visibleNav = visibleBreadcrumb?.[2] ?? '';
    const visibleLinks = [...visibleNav.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    const visibleItems = [...visibleNav.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)];
    const currentPage = /<li aria-current="page"[^>]*>([\s\S]*?)<\/li>/.exec(visibleNav)?.[1];
    const visibleTitle = /<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/.exec(html)?.[1];
    const expectedHome = `/${lang}/`;
    const expectedHubPath = `/${lang}${lang === 'en' ? '/guides/' : '/guias/'}`;
    const visibleProblems = [];

    if (!visibleBreadcrumb) visibleProblems.push('missing visible breadcrumb navigation');
    if (visibleBreadcrumb?.[1] !== (lang === 'en' ? 'Breadcrumb navigation' : 'Ruta de navegación')) {
      visibleProblems.push(`unexpected accessible label ${visibleBreadcrumb?.[1]}`);
    }
    if (!/^\s*<ol\b[^>]*>/.test(visibleNav)) visibleProblems.push('breadcrumb must use an ordered list');
    if (visibleItems.length !== 3 || !/^<li aria-current="page"/.test(visibleItems[2]?.[0] ?? '')) {
      visibleProblems.push('breadcrumb must have three ordered entries with the current article last');
    }
    if (
      visibleLinks.length !== 2 ||
      visibleLinks[0]?.[1] !== expectedHome ||
      visibleLinks[0]?.[2] !== 'GymLab' ||
      visibleLinks[1]?.[1] !== expectedHubPath ||
      visibleLinks[1]?.[2] !== (lang === 'en' ? 'Guides' : 'Guías')
    ) {
      visibleProblems.push(`unexpected visible breadcrumb links ${JSON.stringify(visibleLinks)}`);
    }
    if (!currentPage || currentPage.includes('<a ') || currentPage !== visibleTitle) {
      visibleProblems.push('current article must be plain text marked aria-current="page"');
    }

    check(`article ${path} visible breadcrumb`, visibleProblems.length === 0, visibleProblems.join('; '));

    const relatedSection = /<section class="related-guides"[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
    const relatedPaths = [...relatedSection.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)]
      .map((match) => match[1]);
    check(`article ${path} has RelatedGuides`, relatedSection.length > 0);
    check(`article ${path} has eight related links`, relatedPaths.length === 8, `got ${relatedPaths.length}`);
    check(
      `article ${path} related links are unique`,
      new Set(relatedPaths).size === relatedPaths.length,
      relatedPaths.join(', '),
    );
    const currentSection = /^section:\s*"([^"]*)"/m.exec(source)?.[1] ?? '';
    const relatedSections = [
      ...relatedSection.matchAll(/class="related-guides__section"[^>]*>([^<]*)</g),
    ].map((match) => match[1]);
    const hasOverride = /^related:\s*\[/m.test(source);
    const otherTopics = relatedSections.filter((name) => name !== currentSection).length;
    check(
      `article ${path} recommends at least four other topics`,
      hasOverride || otherTopics >= 4,
      `got ${otherTopics} of ${relatedSections.length}`,
    );
    check(
      `article ${path} related links stay in ${lang}`,
      relatedPaths.every((relatedPath) => relatedPath.startsWith(`/${lang}/`)),
      relatedPaths.join(', '),
    );
    check(
      `article ${path} related links exclude itself`,
      relatedPaths.every((relatedPath) => relatedPath !== path),
      relatedPaths.join(', '),
    );
    check(
      `article ${path} related destinations are built`,
      relatedPaths.every((relatedPath) => existsSync(fileFor(relatedPath))),
      relatedPaths.filter((relatedPath) => !existsSync(fileFor(relatedPath))).join(', '),
    );
  }
}

// Orphan pages are invisible: the landing must link to every calculator, and the
// calculators must link to each other, or the surface exists but nobody reaches it.
const CALC_ROUTES = [
  { id: 'oneRm', es: '/calculadora-1rm', en: '/one-rep-max-calculator' },
  { id: 'bmi', es: '/calculadora-imc', en: '/bmi-calculator' },
  { id: 'calories', es: '/calcular-calorias', en: '/calorie-calculator' },
  { id: 'water', es: '/calculadora-agua', en: '/water-intake-calculator' },
  { id: 'macros', es: '/calculadora-macros', en: '/macro-calculator' },
  { id: 'navy', es: '/calculadora-grasa-navy', en: '/navy-body-fat-calculator' },
  { id: 'bodyComp', es: '/composicion-corporal', en: '/body-composition-calculator' },
  { id: 'plates', es: '/calculadora-discos', en: '/plate-calculator' },
  { id: 'converter', es: '/conversor-peso', en: '/weight-converter' },
];

// The calculator pair only works both ways: each guide must open its calculator.
const GUIDE_CALC_LINKS = [
  { guide: '/es/repeticion-maxima/', href: '/es/calculadora-1rm/' },
  { guide: '/en/calculate-one-rep-max/', href: '/en/one-rep-max-calculator/' },
  { guide: '/es/cuanta-energia-calorias-necesita-nuestro-cuerpo/', href: '/es/calcular-calorias/' },
  { guide: '/en/daily-energy-needs/', href: '/en/calorie-calculator/' },
  { guide: '/es/quieres-perder-grasa-no-solo-perder-peso/', href: '/es/calculadora-imc/' },
  { guide: '/en/lose-fat-not-weight/', href: '/en/bmi-calculator/' },
];

for (const { guide, href } of GUIDE_CALC_LINKS) {
  const html = readFileSync(fileFor(guide), 'utf8');
  // The Explore panel already links every calculator on every page, so only the
  // article body counts as the guide's own link.
  const bodyStart = html.indexOf('class="article-body"');
  const bodyEnd = html.indexOf('class="article-end"', bodyStart);
  const body = bodyStart === -1 || bodyEnd === -1 ? '' : html.slice(bodyStart, bodyEnd);
  check(`links ${guide} → ${href}`, body.includes(`href="${href}"`), `expected href="${href}" in the article body`);
}

for (const landing of LANDINGS) {
  const html = readFileSync(fileFor(landing.path), 'utf8');
  const lang = landing.path.startsWith('/en/') ? 'en' : 'es';
  const prefix = `/${lang}`;
  const anchor = lang === 'en' ? 'id="calculators"' : 'id="calculadoras"';

  check(`links ${landing.path} anchors the calculators`, html.includes(anchor));
  for (const route of CALC_ROUTES) {
    check(
      `links ${landing.path} → ${route[lang]}`,
      html.includes(`href="${prefix}${route[lang]}/"`),
      `expected href="${prefix}${route[lang]}/"`,
    );
  }
}

for (const lang of ['es', 'en']) {
  for (const route of CALC_ROUTES) {
    const file = fileFor(`/${lang}${route[lang]}/`);
    if (!existsSync(file)) continue;
    const html = readFileSync(file, 'utf8');
    for (const other of CALC_ROUTES) {
      if (other.id === route.id) continue;
      check(
        `links ${lang}${route[lang]} → ${other[lang]}`,
        html.includes(`href="/${lang}${other[lang]}/"`),
        `expected href="/${lang}${other[lang]}/"`,
      );
    }
  }
}

for (const lang of ['es', 'en']) {
  const file = join(DIST, 'search', `${lang}.json`);
  if (!existsSync(file)) {
    check(`search/${lang}.json exists`, false);
    continue;
  }
  check(`search/${lang}.json exists`, true);

  let entries;
  try {
    entries = JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    check(`search/${lang}.json parses`, false, String(error));
    continue;
  }
  check(`search/${lang}.json parses`, true);
  check(`search/${lang}.json is an array`, Array.isArray(entries));

  const list = Array.isArray(entries) ? entries : [];
  for (const group of ['guide', 'section', 'page']) {
    check(
      `search/${lang}.json has ${group} entries`,
      list.some((entry) => entry.group === group),
    );
  }

  // Every page link must open a built file; hub anchors are checked by hand
  // because `fileFor` only resolves full paths.
  for (const entry of list) {
    const href = entry.href;
    if (
      typeof href !== 'string' ||
      href.startsWith('mailto:') ||
      href.includes('#') ||
      !href.startsWith('/')
    ) {
      continue;
    }
    check(`search/${lang}.json href ${href} resolves`, existsSync(fileFor(href)));
  }
}

// The bar is the only site navigation now: every landing must ship the trigger
// and the desktop search, and must not carry section anchors in the header.
for (const landing of LANDINGS) {
  const html = readFileSync(fileFor(landing.path), 'utf8');
  const lang = landing.path.startsWith('/en/') ? 'en' : 'es';
  const start = html.indexOf('<header');
  const header = html.slice(start, html.indexOf('</header>', start));

  check(`header ${landing.path} has the Explorar trigger`, header.includes('data-explore-trigger'));
  check(`header ${landing.path} has the search bar`, header.includes('data-search="bar"'));
  check(`header ${landing.path} has no landing anchors`, !header.includes(`href="/${lang}/#`));

  const shortCta = { es: 'La app', en: 'Open app' }[lang];
  const longLabel = /<span class="site-header__cta-long"[^>]*>([^<]*)<\/span>/.exec(header)?.[1]?.trim();
  const shortLabel = /<span class="site-header__cta-short"[^>]*>([^<]*)<\/span>/.exec(header)?.[1]?.trim();
  check(
    `header ${landing.path} app CTA`,
    header.includes('href="https://app.gymlab.dev"') &&
      longLabel === APP_CTA[lang] &&
      shortLabel === shortCta,
    `got "${longLabel}" / "${shortLabel}"`,
  );
}

const failed = checks.filter((c) => !c.ok);
for (const c of checks) {
  if (!c.ok) console.log(`FAIL  ${c.name}${c.detail ? ` — ${c.detail}` : ''}`);
}
console.log(
  `\n${checks.length - failed.length}/${checks.length} i18n checks passed` +
    (failed.length ? ` — ${failed.length} failed` : ''),
);
process.exit(failed.length ? 1 : 0);
