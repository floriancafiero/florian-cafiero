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
 assert.ok(home.includes('class="home-bio"'),'Home has a short biography');
 const homeBio=home.match(/<div class="home-bio">([\s\S]*?)<\/div>/)?.[1];
 assert.ok(homeBio,'Home biography exists');
 for(const url of ['https://www.lre.epita.fr/','https://www.chartes.psl.eu/recherche/le-centre-jean-mabillon','https://www.graduateinstitute.ch/cdhm','https://www.culturelab.psl.eu/','https://hn.chartes.psl.eu/master/','https://www.humanisti.ca/','https://www.sciencespo.fr/','https://ens-paris-saclay.fr/','https://www.columbia.edu/','https://www.aalto.fi/en','https://www.chartes.psl.eu/','https://www.graduateinstitute.ch/'])assert.ok(homeBio.includes('href="'+url+'"'),'Missing institution link: '+locale+' '+url);
 const roleText=locale==='fr'?['responsable du parcours « sciences sociales computationnelles »','vice-président d’']:locale==='it'?['responsabile del percorso in scienze sociali computazionali','vicepresidente di ']:['I lead the Computational Social Science track','vice-president of '];
 for(const role of roleText)assert.ok(homeBio.includes(role),'Missing updated role: '+locale+' '+role);

 assert.ok(home.includes('class="home-personal-portrait"'));
 assert.equal([...home.matchAll(/class="home-news-row"/g)].length,6);
 assert.equal([...home.split('<details class="home-news-more"')[0].matchAll(/class="home-news-row"/g)].length,4);
 assert.ok(home.includes('class="l-page home-overview"')&&home.includes('class="home-news"'));
 assert.equal([...home.matchAll(/<h1 id="home-name">Florian Cafiero<\/h1>/g)].length,1);
 assert.ok(!home.includes('class="brand"'),'Home should not repeat the name in the masthead');
 assert.equal([...home.matchAll(/class="profile-icon"/g)].length,9);
 for(const icon of ['hal','orcid','googlescholar','github','linkedin','bluesky','researchgate','academia','x']) {
  assert.ok(home.includes('/vendor/profile-icons/'+icon+'.svg'),'Missing local profile logo: '+icon);
  await fs.access(path.join(dist,'vendor/profile-icons',icon+'.svg'));
 }
 for(const profile of ['orcid.org/0000-0002-1951-6942','linkedin.com/in/floriancafiero/','bsky.app/profile/floriancafiero.bsky.social','scholar.google.com/citations','github.com/floriancafiero','cv.hal.science/florian-cafiero'])assert.ok(home.includes(profile),'Missing homepage profile: '+profile);
 assert.ok(!home.includes('mailto:')&&!home.includes('postal-address')&&!home.includes('href="#contact"'),'No contact details on the home page');
 assert.ok(!home.includes('data-feature=')&&!home.includes('home-press-entry'),'Keep the detailed research and media off the home page');
 assert.ok(home.includes('/'+research+'/'),'Home links to the research page');
 assert.ok(!home.includes('sites.google.com/view/florian-cafiero'),'The home page does not depend on Google Sites.');
 assert.deepEqual([...h.matchAll(/class="l-page editorial-section research-detail" id="([^"]+)"/g)].map(m=>m[1]),themes);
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
 assert.equal([...h.matchAll(/class="media-clipping"/g)].length,15);
 assert.equal([...h.matchAll(/class="media-topic media-with-figure"/g)].length,15);
 for(const match of h.matchAll(/<img[^>]+src="[^"]*\/images\/media\/([^"]+)"/g)) await fs.access(path.join(dist,'images','media',match[1]));
 assert.ok(!h.includes('sites.google.com/view/florian-cafiero'),'The migrated media page must not depend on Google Sites.');
 assert.ok(!h.includes('<details class="media-more"'),'All press links are visible without disclosure widgets.');
 assert.ok(!/psyarxiv/i.test(h),'Do not include preprints in the press review.');
 const psych=h.match(/<article[^>]*class="media-topic media-with-figure"[^>]*>[\s\S]*?sciences-avenir-tdah\.webp[\s\S]*?<\/article>/)?.[0];
 assert.ok(psych && psych.includes('Yahoo! News') && psych.includes('sciencesetavenir.fr/sante/cerveau-et-psy/'),'Psycholinguistics includes the original press link, clipping and Yahoo! News mention.');
 for(const link of mediaInventory){
  if(link.href.includes('err=404'))continue;
  const escaped=link.href.replaceAll('&','&amp;').replaceAll('"','&quot;');
  assert.ok(h.includes(escaped),'Missing migrated article: '+locale+' '+link.label+' '+link.href);
 }
}
console.log('Verified migrated press links, five thematic sections, fifteen local illustrations, and no dependency on Google Sites.');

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
