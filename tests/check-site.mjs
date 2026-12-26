import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = new URL('../dist/',import.meta.url);
const dist = root.pathname;
const pages = [];
async function walk(dir){
 for(const e of await fs.readdir(dir,{withFileTypes:true})){
  const p=path.join(dir,e.name); if(e.isDirectory())await walk(p); else if(e.name.endsWith('.html'))pages.push(p);
 }
}
await walk(dist);
assert.equal(pages.length,22,'3 languages × 7 pages + language entry');
const base = process.env.SITE_BASE||'/florian-cafiero';
const prefix = base==='/'?'':base.replace(/\/$/,'');
for(const p of pages){
 const h=await fs.readFile(p,'utf8');
 assert.match(h,/<html lang="(en|fr|it)"/);
 assert.match(h,/<title>[^<]+<\/title>/);
 for(const m of h.matchAll(/(?:href|src)="([^"]+)"/g)){
  const u=m[1].split('#')[0].split('?')[0]; if(!u.startsWith(prefix+'/')||u.startsWith('//'))continue;
  const local=path.join(dist,decodeURIComponent(u.slice(prefix.length)));
  const target=u.endsWith('/')?path.join(local,'index.html'):local;
  await fs.access(target).catch(()=>{throw Error('Missing target '+u+' in '+p)});
 }
 if(p!==path.join(dist,'index.html')){
  assert.match(h,/hreflang="en"/);assert.match(h,/hreflang="fr"/);assert.match(h,/hreflang="it"/);
 }
}
console.log('Verified '+pages.length+' static pages, internal assets/links and locale alternates.');
