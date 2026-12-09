/**
 * Generate lib/stack.ts — the technology expertise block.
 *
 * ── The taxonomy ─────────────────────────────────────────────────────────
 *
 * Seven groups, owner-supplied, in his order. Roughly half the items are
 * PRODUCTS with a mark (Magento, Redis, Docker) and roughly half are
 * PRACTICES with none (Headless Commerce, Technical SEO, RAG). That split
 * is the whole design problem of this section: a row where some items have
 * a logo and some do not reads as a row with missing images.
 *
 * So the item is the unit, not the logo. Every item renders the same chip;
 * a mark appears inside it when one exists, and the chip is complete
 * without one. Nothing is dropped for lacking a logo, and no logo is
 * invented to fill a gap — reaching for the OpenAI mark to stand for
 * "Generative AI", or a cloud glyph for "API-First Architecture", would
 * state a relationship or a product that is not there.
 *
 * ── Colour ───────────────────────────────────────────────────────────────
 *
 * Each mark in its own official brand colour, taken from Simple Icons'
 * data rather than typed in. A Simple Icons glyph is one flat tone by
 * construction, so unlike the client logos — which are type plus
 * illustration and need white tiles — these sit straight on the charcoal.
 *
 * The one rule: a brand colour under 3:1 on the ground (WCAG 1.4.11, the
 * floor for a graphic carrying meaning) is replaced with ivory. Next.js is
 * #000000, which is 1.11:1 and invisible. The rule is in code, not in a
 * list of exceptions, so a brand that rebrands into the dark is caught the
 * next time this runs.
 *
 * ── What has no mark, and is not pretending to ───────────────────────────
 *
 * Shopify Plus uses the Shopify mark; they are one company and one glyph.
 * Linux / Ubuntu uses the Ubuntu mark. REST APIs, every item in eCommerce
 * Architecture, most of AI & Automation and most of SEO are practices, and
 * they render as chips with a label and no glyph.
 *
 * Usage: node scripts/stack-icons.mjs   (needs a network connection)
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');

/* Versioned, like the client logos and for the same reason: Vercel serves
   public/ as `immutable` for a year, so a changed file under an unchanged
   URL ships a deploy nobody sees. Keep in step with STACK_VERSION in
   lib/stack.ts. */
const VERSION = 'v1';
const OUT = join(ROOT, 'public/assets/stack', VERSION);

/* The site's ground and ink, from app/globals.css. Hand-copied because this
   runs outside the browser and cannot read a custom property. */
const GROUND = '#101113';
const IVORY = '#f3f0eb';
const FLOOR = 3.0;

/** [label, simple-icons slug | null] */
const GROUPS = [
  [
    'eCommerce Platforms',
    [
      ['Magento 2', 'magento'],
      ['Adobe Commerce', 'adobe'],
      ['Shopify', 'shopify'],
      ['Shopify Plus', 'shopify'],
      ['WooCommerce', 'woocommerce'],
    ],
  ],
  [
    'Frontend Development',
    [
      ['Next.js', 'nextdotjs'],
      ['React.js', 'react'],
      ['JavaScript', 'javascript'],
      ['TypeScript', 'typescript'],
      ['HTML5', 'html5'],
      ['CSS3', 'css3'],
      ['Tailwind CSS', 'tailwindcss'],
    ],
  ],
  [
    'Backend Development',
    [
      ['PHP', 'php'],
      ['Node.js', 'nodedotjs'],
      ['Laravel', 'laravel'],
      ['REST APIs', null],
      ['GraphQL', 'graphql'],
      ['MySQL', 'mysql'],
      ['MariaDB', 'mariadb'],
    ],
  ],
  [
    'eCommerce Architecture',
    [
      ['Headless Commerce', null],
      ['API-First Architecture', null],
      ['Custom Module Development', null],
      ['Third-Party Integrations', null],
      ['Multi-Store & Multi-Website', null],
      ['B2B & B2C Commerce', null],
    ],
  ],
  [
    'Cloud & Infrastructure',
    [
      ['AWS', 'amazonwebservices'],
      ['DigitalOcean', 'digitalocean'],
      ['Linux / Ubuntu', 'ubuntu'],
      ['Nginx', 'nginx'],
      ['Redis', 'redis'],
      ['Elasticsearch', 'elasticsearch'],
      ['OpenSearch', 'opensearch'],
      ['Docker', 'docker'],
      ['Git', 'git'],
    ],
  ],
  [
    'AI & Automation',
    [
      ['Generative AI', null],
      ['Large Language Models', null],
      ['AI Agents', null],
      ['Retrieval-Augmented Generation', null],
      ['n8n Automation', 'n8n'],
      ['AI API Integrations', null],
    ],
  ],
  [
    'SEO & Digital Optimization',
    [
      ['Technical SEO', null],
      ['Generative Engine Optimization', null],
      ['Answer Engine Optimization', null],
      ['AI Search Optimization', null],
      ['Conversion Rate Optimization', null],
      ['Google Analytics 4', 'googleanalytics'],
      ['Google Search Console', 'googlesearchconsole'],
      ['Google Tag Manager', 'googletagmanager'],
    ],
  ],
];

const lin = (c) => {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
};
const lum = (hex) => {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};
const ratio = (a, b) => {
  const x = lum(a);
  const y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

const data = await (
  await fetch('https://cdn.jsdelivr.net/npm/simple-icons@13/_data/simple-icons.json')
).json();
const byTitle = new Map((data.icons ?? data).map((i) => [i.title, i]));

/* One fetch per distinct slug, not per item: Shopify and Shopify Plus share
   a mark and must not be fetched twice. */
const slugs = [...new Set(GROUPS.flatMap(([, items]) => items.map(([, s]) => s).filter(Boolean)))];
const marks = new Map();
await mkdir(OUT, { recursive: true });

for (const slug of slugs) {
  const res = await fetch(`https://cdn.jsdelivr.net/npm/simple-icons@13/icons/${slug}.svg`);
  if (!res.ok) {
    console.error(`stack-icons: FAILED. ${slug} returned ${res.status}. Nothing written.`);
    process.exit(1);
  }
  const svg = await res.text();
  const title = svg.match(/<title>([^<]+)<\/title>/)?.[1];
  const body = svg
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .replace(/<title>[^<]*<\/title>/, '')
    .trim();
  if (!body || !title) {
    console.error(`stack-icons: FAILED. could not parse ${slug}. Nothing written.`);
    process.exit(1);
  }
  const brand = `#${byTitle.get(title)?.hex ?? '000000'}`.toLowerCase();
  const contrast = ratio(brand, GROUND);
  const colour = contrast >= FLOOR ? brand : IVORY;
  marks.set(slug, { body, brand, colour, contrast });
  /* A FILE, not an inline string.
     These were inlined in the markup for one release, and 31 of them cost
     91 KB of document: 47 KB of SVG in the rendered HTML and the same
     strings again in the RSC flight payload, which serialises every prop.
     As files they leave the document entirely, cache, and can be lazy. */
  await writeFile(
    join(OUT, `${slug}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${colour}">${body}</svg>\n`,
  );
  console.log(
    `  ${slug.padEnd(20)} ${brand}  ${contrast.toFixed(2)}:1  ${
      colour === brand ? '' : `-> ivory (under ${FLOOR}:1)`
    }`,
  );
}

const esc = (v) => v.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

const body = GROUPS.map(([group, items]) => {
  const rows = items
    .map(([label, slug]) => {
      const m = slug ? marks.get(slug) : null;
      return m
        ? `      { label: '${esc(label)}', icon: '${slug}' },`
        : `      { label: '${esc(label)}' },`;
    })
    .join('\n');
  return `  {\n    group: '${esc(group)}',\n    items: [\n${rows}\n    ],\n  },`;
}).join('\n');

const withMark = GROUPS.flatMap(([, i]) => i).filter(([, s]) => s).length;
const total = GROUPS.flatMap(([, i]) => i).length;

const file = `/**
 * The technology expertise block. GENERATED — do not hand-edit.
 *
 * Written by scripts/stack-icons.mjs; the taxonomy, the colour rule and
 * the reason half of these have no mark are documented at the top of that
 * file. Re-run it to refresh:
 *
 *     node scripts/stack-icons.mjs
 *
 * ${total} items in ${GROUPS.length} groups, ${withMark} of them with a brand mark.
 *
 * \`icon\` is a file stem under public/assets/stack/\${VERSION}/. The marks
 * are FILES and not inline SVG: inlined, 31 of them cost 91 KB of document
 * — 47 KB in the rendered HTML and the same strings again in the RSC
 * flight payload, which serialises every prop.
 *
 * Each file has its colour baked in: the brand's own hex, EXCEPT where
 * that measures under 3:1 on the #101113 ground and would be an invisible
 * graphic.
 */

export interface StackItem {
  /** The visible label, and the accessible name. */
  label: string;
  /** File stem under public/assets/stack/. Absent for a practice. */
  icon?: string;
}

/** Bump with the files. See the note above. */
export const STACK_VERSION = '${VERSION}';

/** The src for a mark. Never build this path by hand. */
export function stackIcon(slug: string): string {
  return \`/assets/stack/\${STACK_VERSION}/\${slug}.svg\`;
}

export interface StackGroup {
  group: string;
  items: readonly StackItem[];
}

export const STACK_GROUPS: readonly StackGroup[] = [
${body}
] as const;
`;

await writeFile(join(ROOT, 'lib/stack.ts'), file);
console.log(
  `stack-icons: ${total} items in ${GROUPS.length} groups, ${slugs.length} svg files -> ${OUT}`,
);
