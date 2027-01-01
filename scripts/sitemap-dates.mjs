/**
 * Gives every page in the sitemap the date its words last changed.
 *
 * A build date would tell Google that all pages changed on every deploy, and
 * Google ignores dates it finds to be wrong. So each page's title, description
 * and main text are hashed and compared with lib/page-dates.json. Same hash,
 * same date. New hash, today. A change to styling alone does not count.
 *
 * Runs after `next build`, against `out/`. Commit lib/page-dates.json with the
 * change that caused it. If that is forgotten, the deploy still dates the page,
 * with the day of the deploy. A page with no known date gets none. Articles
 * keep the dates app/sitemap.ts gives them.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.argv[2] ?? 'out';
const SAVED = 'lib/page-dates.json';
const today = new Date().toISOString().slice(0, 10);

const first = !existsSync(SAVED);
const before = first ? {} : JSON.parse(readFileSync(SAVED, 'utf8'));
const after = {};
const changed = [];

function wordsOf(html) {
  const pick = (re) => html.match(re)?.[1] ?? '';
  const main = pick(/<main[^>]*>([\s\S]*?)<\/main>/)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  if (!main.trim()) return null;
  return [pick(/<title>([^<]*)/), pick(/<meta name="description" content="([^"]*)"/), main]
    .join('\n')
    .replace(/\s+/g, ' ');
}

const file = join(OUT, 'sitemap.xml');
const xml = readFileSync(file, 'utf8').replace(/<url>[\s\S]*?<\/url>/g, (entry) => {
  const loc = entry.match(/<loc>([^<]+)<\/loc>/)[1];
  const path = new URL(loc).pathname;
  const words = wordsOf(readFileSync(join(OUT, path, 'index.html'), 'utf8'));
  if (!words) throw new Error(`sitemap-dates: no <main> text on ${path}`);
  const hash = createHash('sha256').update(words).digest('hex').slice(0, 16);
  const old = before[path];
  const date = old?.hash === hash ? old.date : first ? null : today;
  if (old?.hash !== hash) changed.push(path);
  after[path] = { hash, date };
  if (!date || entry.includes('<lastmod>')) return entry;
  return entry.replace('</loc>', `</loc>\n<lastmod>${date}</lastmod>`);
});

writeFileSync(file, xml);
const sorted = Object.fromEntries(Object.entries(after).sort(([a], [b]) => (a < b ? -1 : 1)));
writeFileSync(SAVED, `${JSON.stringify(sorted, null, 2)}\n`);

console.log(
  `sitemap-dates: ${Object.keys(after).length} pages, ${changed.length} changed since ${SAVED} was saved.`,
);
if (!first) for (const path of changed) console.log(`  ${today}  ${path}`);
