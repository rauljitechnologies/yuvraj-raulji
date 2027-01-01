/**
 * Completes llms.txt from the sitemap, so a new page is never forgotten.
 *
 * public/llms.txt is written by hand and describes the main pages. This adds
 * every other page in the sitemap to the built copy, under "More pages", with
 * the page's own title and description. It changes out/ only.
 *
 * Runs after `next build`, against `out/`.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.argv[2] ?? 'out';
const file = join(OUT, 'llms.txt');
const MARK = '## More pages';
const AFTER = '## Stated positions';

const text = readFileSync(file, 'utf8');
if (!text.includes(AFTER)) throw new Error(`llms-pages: "${AFTER}" is not in llms.txt`);
const [head, rest] = [text.slice(0, text.indexOf(AFTER)), text.slice(text.indexOf(AFTER))];
const written = head.split(MARK)[0];

const plain = (s) =>
  s
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();

const locs = [...readFileSync(join(OUT, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)];
const lines = [];
for (const [, loc] of locs) {
  if (written.includes(`(${loc})`)) continue;
  const html = readFileSync(join(OUT, new URL(loc).pathname, 'index.html'), 'utf8');
  const title = plain(html.match(/<title>([^<]*)/)?.[1] ?? '').replace(/ \| Yuvraj Raulji$/, '');
  const about = plain(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  if (!title || !about) throw new Error(`llms-pages: no title or description on ${loc}`);
  lines.push(`- [${title.replace(/[[\]]/g, '')}](${loc}): ${about}`);
}

const more = lines.length
  ? `${MARK}\n\nArticles, case studies and the detailed platform pages.\n\n${lines.join('\n')}\n\n`
  : '';
writeFileSync(file, written + more + rest);
console.log(`llms-pages: ${locs.length} pages, ${lines.length} added to the written list.`);
