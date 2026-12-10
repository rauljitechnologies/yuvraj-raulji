import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
const T={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.avif':'image/avif','.ico':'image/x-icon','.txt':'text/plain','.xml':'application/xml'};
const s=createServer(async(q,r)=>{let f=join('out',normalize(decodeURIComponent(q.url.split('?')[0])));if(!extname(f)){for(const c of [join(f,'index.html'),f+'.html'])if(existsSync(c)){f=c;break;}}try{const b=await readFile(f);r.writeHead(200,{'content-type':T[extname(f)]??'application/octet-stream'});r.end(b);}catch{r.writeHead(404);r.end('x');}});
await new Promise(r=>s.listen(0,r));
const local=`http://127.0.0.1:${s.address().port}/`;
const b=await chromium.launch();
const PROPS=['fontFamily','fontSize','fontWeight','fontStyle','fontStretch','fontVariationSettings','fontOpticalSizing','fontFeatureSettings','fontSynthesis','letterSpacing','lineHeight','wordSpacing','color','textRendering','webkitFontSmoothing','textWrap','textTransform'];
for (const [label,url] of [['REFERENCE','https://mdsajibfreelancer.com/'],['OURS',local]]) {
  const p=await b.newPage({viewport:{width:1440,height:1000}});
  const fontFiles=[];
  p.on('response',r=>{const u=r.url(); if(/\.woff2?(\?|$)/i.test(u)) fontFiles.push(u.split('/').pop().split('?')[0]);});
  try{ await p.goto(url,{waitUntil:'domcontentloaded',timeout:45000}); }catch(e){ console.log(label,'nav',e.message.slice(0,60)); }
  await p.waitForTimeout(3000);
  const r=await p.evaluate((PROPS)=>{
    const h=document.querySelector('h1'); const c=getComputedStyle(h);
    const o={}; for(const k of PROPS) o[k]=c[k];
    o.bodySmoothing=getComputedStyle(document.body).webkitFontSmoothing;
    o.rootSmoothing=getComputedStyle(document.documentElement).webkitFontSmoothing;
    const faces=[...document.fonts].map(f=>`${f.family} ${f.weight} ${f.style} ${f.status}`);
    o.faces=[...new Set(faces)].slice(0,8);
    return o;
  },PROPS);
  console.log(`\n═══ ${label} ═══`);
  for (const k of PROPS) console.log(`  ${k.padEnd(22)} ${r[k]}`);
  console.log(`  ${'body smoothing'.padEnd(22)} ${r.bodySmoothing}   root: ${r.rootSmoothing}`);
  console.log(`  faces: ${r.faces.join(' | ')}`);
  console.log(`  font files: ${[...new Set(fontFiles)].join(', ')}`);
  await p.close();
}
await b.close(); s.close();
