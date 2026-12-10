/**
 * Serves ./out on 4000, which is the exported site exactly as it deploys.
 *
 * Why this and not `next dev`: `.next/dev/lock` is owned by root, so
 * Turbopack cannot acquire it and the dev server exits. Clearing that
 * needs `sudo rm -rf .next/dev`, which is the owner's call to run.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { existsSync } from 'node:fs';
const T = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript',
  '.json':'application/json', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg',
  '.webp':'image/webp', '.avif':'image/avif', '.woff2':'font/woff2', '.ico':'image/x-icon',
  '.txt':'text/plain', '.xml':'application/xml', '.pdf':'application/pdf', '.webmanifest':'application/manifest+json' };
createServer(async (req, res) => {
  let f = join('out', normalize(decodeURIComponent(req.url.split('?')[0])));
  if (!extname(f)) for (const c of [join(f, 'index.html'), f + '.html']) if (existsSync(c)) { f = c; break; }
  try {
    const b = await readFile(f);
    res.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(b);
  } catch {
    try { res.writeHead(404, { 'content-type': 'text/html' }); res.end(await readFile('out/404/index.html')); }
    catch { res.writeHead(404); res.end('Not found'); }
  }
}).listen(4000, () => console.log('preview on http://localhost:4000'));
