/**
 * Render the site's icon set.
 *
 * ── What was here before ─────────────────────────────────────────────────
 *
 * One hand-written `app/icon.svg`, carrying the pre-redesign palette
 * (#0A0A0A, #C8102E, #F0485A) months after those values left the site, set
 * in Arial because an inline SVG cannot reach a webfont. And nothing else:
 * no `favicon.ico`, so `/favicon.ico` returned 404 on every request from
 * every legacy client and from Google's own favicon fetcher; no
 * apple-touch icon, so adding the site to an iOS home screen produced a
 * screenshot of the page; no manifest, so Android did the same.
 *
 * ── Why the mark is a monogram and not the portrait ──────────────────────
 *
 * It was tested rather than assumed. The face crop was rendered at 16, 32,
 * 48 and 64 next to a "YR" monogram and looked at. At 16px — which is the
 * size a browser tab actually uses, and where most people see a favicon at
 * all — the face is a brown smudge with no recognisable feature. The
 * monogram is sharp at every size down to 16.
 *
 * The portrait is not wasted: it is the 36px disc in the header, where
 * there is enough room for a face to read, and it is the hero of /about/.
 * A favicon has a different job from a photograph.
 *
 * ── Why this is a browser and not a canvas library ───────────────────────
 *
 * The mark is set in Manrope, the site's display face, and there is no
 * Manrope TTF on this machine — next/font emits woff2, which PIL and most
 * raster libraries cannot read. A headless Chromium can fetch the real
 * face from Google Fonts, so the icon is typeset in the same font as the
 * wordmark rather than in whatever sans happens to be installed.
 *
 * Like scripts/og-cards.mjs this refuses to write if the font did not
 * arrive, because an icon silently rendered in Times looks plausible
 * everywhere except on a real tab.
 *
 * ── What it writes ───────────────────────────────────────────────────────
 *
 *   app/icon.svg        scalable, hand-written below, current palette
 *   app/icon.png        512, for anything that wants a big raster
 *   app/apple-icon.png  180, FULL BLEED — iOS applies its own corner mask,
 *                       so a rounded source gets rounded twice
 *   app/favicon.ico     16 + 32 + 48 in one file, for legacy and for
 *                       Google's favicon fetcher
 *
 * Next's App Router picks all four up by filename and emits the links; the
 * manifest is app/manifest.ts.
 *
 * Usage: node scripts/icons.mjs   (needs a network connection)
 */
import { writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const APP = join(ROOT, 'app');

/* Keep in step with app/globals.css. A rendered icon cannot read a custom
   property, so these are the only hand-copied colour values in the repo
   besides the share cards' stylesheet. */
const CRIMSON = '#d92d3a';
const WHITE = '#ffffff';

/** The tile, as HTML, so the monogram is set in the real Manrope. */
function page(px, { radius }) {
  return `<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@800&display=swap" rel="stylesheet">
<style>
  html,body{margin:0;padding:0;width:${px}px;height:${px}px;background:transparent}
  .t{
    width:${px}px;height:${px}px;
    border-radius:${radius}px;
    background:${CRIMSON};
    display:flex;align-items:center;justify-content:center;
  }
  /* Optically centred, not boxed: Manrope's cap height leaves more room
     under the glyphs than over them, so the lockup is nudged up by 3% of
     the tile or it reads as sitting low in the square. */
  .m{
    font-family:Manrope,sans-serif;font-weight:800;
    font-size:${Math.round(px * 0.46)}px;
    letter-spacing:${-px * 0.02}px;
    line-height:1;color:${WHITE};
    transform:translateY(-${Math.round(px * 0.03)}px);
  }
</style></head><body><div class="t"><span class="m">YR</span></div></body></html>`;
}

const browser = await chromium.launch();

async function shoot(px, radius) {
  const ctx = await browser.newContext({
    viewport: { width: px, height: px },
    deviceScaleFactor: 1,
  });
  const p = await ctx.newPage();
  await p.setContent(page(px, { radius }), { waitUntil: 'networkidle' });
  const ok = await p.evaluate(async () => {
    await document.fonts.ready;
    return document.fonts.check('800 40px Manrope');
  });
  if (!ok) {
    await browser.close();
    console.error('icons: FAILED. Manrope did not load. Nothing written.');
    process.exit(1);
  }
  const buf = await p.screenshot({ omitBackground: true, type: 'png' });
  await ctx.close();
  return buf;
}

/* 512 with an 18% radius for the general-purpose raster, and 180 FULL
   BLEED for Apple, which masks the corners itself. */
await writeFile(join(APP, 'icon.png'), await shoot(512, Math.round(512 * 0.18)));
await writeFile(join(APP, 'apple-icon.png'), await shoot(180, 0));

/* The .ico. Rendered at 48 and down-sampled by Pillow into one multi-size
   file, because a 16px tile rendered by the browser and a 16px tile
   down-sampled from 48 are not the same thing and the second is sharper. */
await writeFile(join(ROOT, '.icon-src.png'), await shoot(256, Math.round(256 * 0.18)));
await browser.close();

execFileSync(
  'python3',
  [
    '-c',
    [
      'from PIL import Image',
      "im = Image.open('.icon-src.png').convert('RGBA')",
      "im.save('app/favicon.ico', sizes=[(16,16),(32,32),(48,48)])",
      "print('favicon.ico 16/32/48')",
    ].join('\n'),
  ],
  { cwd: ROOT, stdio: 'inherit' },
);
execFileSync('rm', ['-f', join(ROOT, '.icon-src.png')]);

/* The scalable one, written here so the whole set is produced by one
   command and cannot drift apart. */
await writeFile(
  join(APP, 'icon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Yuvraj Raulji">
  <!-- Written by scripts/icons.mjs. Do not hand-edit: the raster icons
       beside it are rendered from the same values and will drift.
       ${CRIMSON} is --primary in app/globals.css. An SVG cannot read a
       custom property, so it is literal here and has to be kept in step. -->
  <rect width="64" height="64" rx="11.5" fill="${CRIMSON}"/>
  <text x="32" y="43.5" text-anchor="middle"
        font-family="Manrope, 'Helvetica Neue', Arial, sans-serif"
        font-size="29.5" font-weight="800" letter-spacing="-1.3"
        fill="${WHITE}">YR</text>
</svg>
`,
);

console.log('icons: app/icon.svg, app/icon.png (512), app/apple-icon.png (180), app/favicon.ico');
