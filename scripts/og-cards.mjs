/**
 * Render the share cards in scripts/og/ to public/assets/.
 *
 * ── Why this script exists now ────────────────────────────────────────────
 *
 * The four templates and their stylesheet were already in the repo; nothing
 * rendered them. The JPEGs in public/assets/ had been produced by hand at
 * some point and then drifted from the source, which is how the shipped card
 * came to say "eCommerce, AI & Technology Consultant" months after the site
 * stopped saying it anywhere else, and how card-default.html came to point at
 * an absolute `file:///Users/.../Documents/GitHub/...` path that is not even
 * where this repository lives any more.
 *
 * A build artefact with no build step is a file nobody can regenerate.
 *
 * ── What it renders ───────────────────────────────────────────────────────
 *
 *   card-default.html    -> og-card.jpg       the site-wide card
 *   card-expertise.html  -> og-expertise.jpg
 *   card-hire.html       -> og-hire.jpg
 *   card-insights.html   -> og-insights.jpg
 *   card-section.html    -> one card for each platform and section
 *
 * 1200x630 at deviceScaleFactor 1, NOT 2. The note at the top of
 * scripts/og/_card.css explains it: the only photograph on the record is
 * 400x400, so a 2x render upscales a 330px plate from a 400px source and the
 * card goes soft. At 1x the plate is a slight downscale and stays sharp.
 *
 * JPEG at 90 rather than PNG: these are photographic cards with large
 * gradients, every social scraper takes JPEG, and the PNG was four times the
 * bytes for no visible difference at 1200px.
 *
 * ── Fonts ─────────────────────────────────────────────────────────────────
 *
 * The templates pull Manrope, Inter and JetBrains Mono from Google Fonts over
 * the network, because this renderer has no access to the self-hosted copies
 * next/font generates at build time. So this script needs a connection, and
 * it waits for `document.fonts.ready` before shooting — without that wait the
 * card renders in Times and the failure is silent, which is exactly the kind
 * of thing that produced the drift this script exists to end.
 *
 * Usage: node scripts/og-cards.mjs [--check]
 *   --check renders to a temp buffer and reports whether the committed JPEGs
 *           are byte-identical, without writing. For CI.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const CHECK = process.argv.includes('--check');

/** A section card: the words and the photo go into card-section.html. */
const section = (title, chips, photo) => `?${new URLSearchParams({ title, chips, photo })}`;

const CARDS = [
  ['card-default.html', 'og-card.jpg'],
  ['card-expertise.html', 'og-expertise.jpg'],
  ['card-hire.html', 'og-hire.jpg'],
  ['card-insights.html', 'og-insights.jpg'],
  ['card-section.html', 'og-magento.jpg', section('Magento and Adobe Commerce development.', 'Build,Upgrade,Speed,Integrations', 'suit')],
  ['card-section.html', 'og-shopify.jpg', section('Shopify and Shopify Plus development.', 'Themes,Apps,Checkout,Migration', 'laptop')],
  ['card-section.html', 'og-woocommerce.jpg', section('WooCommerce stores, built and looked after.', 'Build,Speed,Integrations,Support', 'polo')],
  ['card-section.html', 'og-wordpress.jpg', section('WordPress sites, built and looked after.', 'Build,Speed,Migration,Support', 'olive')],
  ['card-section.html', 'og-headless.jpg', section('Headless storefronts with Next.js.', 'Next.js,React,GraphQL,APIs', 'glass')],
  ['card-section.html', 'og-ai.jpg', section('AI and automation for online stores.', 'Search,Assistants,Agents,Workflows', 'dusk')],
  ['card-section.html', 'og-services.jpg', section('eCommerce development services.', 'Build,Integrate,Improve,Support', 'laptop')],
  ['card-section.html', 'og-work.jpg', section('Selected eCommerce work.', 'D2C,B2B,Marketplace,Headless', 'suit')],
];

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
const page = await ctx.newPage();

let changed = 0;
let failed = 0;

for (const [tpl, out, query = ''] of CARDS) {
  const src = resolve(ROOT, 'scripts/og', tpl);
  if (!existsSync(src)) {
    console.error(`og-cards: FAILED. ${tpl} does not exist.`);
    failed++;
    continue;
  }

  await page.goto(pathToFileURL(src).href + query, { waitUntil: 'networkidle' });

  /* The silent-failure guard. If Google Fonts did not answer, every card
     renders in the local serif and looks plausible at a glance in a terminal
     that never sees it. */
  const ready = await page.evaluate(async () => {
    await document.fonts.ready;
    return document.fonts.check('700 96px Manrope');
  });
  if (!ready) {
    console.error(`og-cards: FAILED. Manrope did not load for ${tpl}. Nothing written.`);
    failed++;
    continue;
  }

  const buf = await page.screenshot({ type: 'jpeg', quality: 90 });
  const dest = resolve(ROOT, 'public/assets', out);

  if (CHECK) {
    const current = existsSync(dest) ? await readFile(dest) : null;
    const same = current && current.equals(buf);
    console.log(`  ${same ? '    ' : 'DIFF'}  ${out}  ${(buf.length / 1024).toFixed(1)} KB`);
    if (!same) changed++;
    continue;
  }

  await writeFile(dest, buf);
  console.log(`  wrote  public/assets/${out}  ${(buf.length / 1024).toFixed(1)} KB`);
}

await browser.close();

if (failed) process.exit(1);
if (CHECK && changed) {
  console.error(
    `\nog-cards: ${changed} card(s) differ from the committed JPEG.\n` +
      'Run `node scripts/og-cards.mjs` and commit the result.',
  );
  process.exit(1);
}
console.log(`og-cards: ${CARDS.length} cards ${CHECK ? 'checked' : 'rendered'}.`);
