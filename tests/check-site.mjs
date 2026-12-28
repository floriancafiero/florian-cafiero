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
const themes=['style','discourse','diplomacy','methods'];
for(const [locale,research,bibliography,title] of [
 ['en','research','publications','What texts reveal'],
 ['fr','recherche','publications','Ce que les textes nous révèlent'],
 ['it','ricerca','pubblicazioni','Ciò che i testi ci rivelano']
]){
 const home=await fs.readFile(path.join(dist,locale,'index.html'),'utf8');
 const h=await fs.readFile(path.join(dist,locale,research,'index.html'),'utf8');
 assert.ok(h.includes(title));
 assert.equal([...h.matchAll(/class="research-subtitle"/g)].length,4);
 assert.equal([...home.matchAll(/class="research-subtitle"/g)].length,4);
 assert.ok(home.includes(title),'The home page states its research focus.');
 assert.deepEqual([...home.matchAll(/data-feature="([^"]+)"/g)].map(m=>m[1]),themes);
 for(const figure of ['moliere-excerpt.png','vaccine-excerpt.png','league-index-card.jpg','halvest.jpg','science-moliere.png','nyt-qanon.png'])assert.ok(home.includes(figure),'Missing homepage figure: '+figure);
 assert.equal([...home.matchAll(/class="home-press-entry"/g)].length,2);
 assert.ok(!home.includes('sites.google.com/view/florian-cafiero'),'The home page does not depend on Google Sites.');

 assert.deepEqual([...h.matchAll(/class="l-page editorial-section research-detail" id="([^"]+)"/g)].map(m=>m[1]),themes);
 for(const id of themes)assert.ok(home.includes('/'+research+'/#'+id),'Home links to '+locale+'/'+id);
 for(const alias of ['culture','beliefs'])assert.ok(h.includes('id="'+alias+'"'));
 assert.equal([...h.matchAll(/class="research-figure"/g)].length,7);
 const pub=await fs.readFile(path.join(dist,locale,bibliography,'index.html'),'utf8');
 const select=pub.match(/<select id="pub-area">([\s\S]*?)<\/select>/)[1];
 assert.deepEqual([...select.matchAll(/<option value="([^"]+)"/g)].map(m=>m[1]),themes);
 for(const m of pub.matchAll(/data-areas="([^"]*)"/g))for(const id of m[1].split(' ').filter(Boolean))assert.ok(themes.includes(id),'Unknown theme: '+id);
}
console.log('Verified four research themes, legacy anchors, figure count and bibliography filters in all three languages.');
const mediaInventory=JSON.parse(await fs.readFile(new URL('../src/content/media-links.json',import.meta.url),'utf8')).flat();
for(const [locale,route] of [['en','public-engagement'],['fr','medias-et-expertise'],['it','divulgazione']]){
 const h=await fs.readFile(path.join(dist,locale,route,'index.html'),'utf8');
 for(const id of ['stylometry','investigations','society','writing','expertise'])assert.ok(h.includes('id="'+id+'"'));
 assert.equal([...h.matchAll(/class="media-clipping"/g)].length,4);
 assert.ok(!h.includes('sites.google.com/view/florian-cafiero'),'The migrated media page must not depend on Google Sites.');
 assert.equal([...h.matchAll(/<details class="media-more"/g)].length,5);
 for(const link of mediaInventory){
  if(link.href.includes('err=404'))continue;
  const escaped=link.href.replaceAll('&','&amp;').replaceAll('"','&quot;');
  assert.ok(h.includes(escaped),'Missing migrated article: '+locale+' '+link.label+' '+link.href);
 }
}
console.log('Verified migrated press links, five thematic sections, four local clippings, and no dependency on Google Sites.');

const communicationArchive=JSON.parse(await fs.readFile(new URL('../src/content/communications.json',import.meta.url),'utf8'));
assert.equal(communicationArchive.flatMap(g=>g.years.flatMap(y=>y.items)).length,101);
for(const [locale,publicationRoute,teachingRoute,supervisionRoute] of [
 ['en','publications','teaching','students'],['fr','publications','enseignement','encadrement'],['it','pubblicazioni','didattica','tesi-e-dottorandi']
]){
 const pub=await fs.readFile(path.join(dist,locale,publicationRoute,'index.html'),'utf8');
 assert.equal([...pub.matchAll(/data-publication(?:=|\s|>)/g)].length,31);
 for(const id of ['communications','visits','scientific-service','bibliography'])assert.ok(pub.includes('id="'+id+'"'));
 for(const group of communicationArchive)for(const y of group.years)for(const item of y.items){
  if(item.href)assert.ok(pub.includes(item.href.replaceAll('&','&amp;')),'Missing conference archive link '+item.href);
 }
 const teach=await fs.readFile(path.join(dist,locale,teachingRoute,'index.html'),'utf8');
 assert.ok(teach.includes('YOLOv8')&&teach.includes('Whisper')&&teach.includes('Gephi'));
 const supervision=await fs.readFile(path.join(dist,locale,supervisionRoute,'index.html'),'utf8');
 assert.ok(supervision.includes('Damien Conceição')&&supervision.includes('Reda Tamtam')&&supervision.includes('Czarnecki'));
 for(const h of [pub,teach,supervision])assert.ok(!h.includes('sites.google.com/view/florian-cafiero'));
}
console.log('Verified 101 archived communications, 31 publication records, teaching and supervision migration.');
