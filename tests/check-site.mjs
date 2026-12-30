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
assert.equal(pages.length,31,'3 languages × 9 pages + 3 legacy media redirects + language entry');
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
 if(p!==path.join(dist,'index.html')&&!h.includes('name="robots" content="noindex"')){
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
 const nav=home.match(/<nav class="site-nav home-site-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
 assert.ok(nav,'Homepage navigation exists');
 const expected=locale==='en'?['research','publications','academic-activity','teaching','students','media','expertise','code-and-data']:locale==='fr'?['recherche','publications','activite-scientifique','enseignement','encadrement','medias','expertise','code-et-donnees']:['ricerca','pubblicazioni','attivita-scientifica','didattica','tesi-e-dottorandi','media','consulenza','codice-e-dati'];
 const hrefs=[...nav.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(hrefs,expected.map(route=>prefix+'/'+locale+'/'+route+'/'),'Navigation order must end with code and data');
 assert.ok(h.includes('/'+expected[2]+'/#communications'),'Research links to the new communications page');
}
console.log('Verified four research themes, legacy anchors, figures and new navigation in all three languages.');
const mediaInventory=JSON.parse(await fs.readFile(new URL('../src/content/media-links.json',import.meta.url),'utf8')).flat();
for(const [locale,route,expertiseRoute,legacyRoute] of [['en','media','expertise','public-engagement'],['fr','medias','expertise','medias-et-expertise'],['it','media','consulenza','divulgazione']]){
 const h=await fs.readFile(path.join(dist,locale,route,'index.html'),'utf8');
 for(const id of ['stylometry','investigations','society','writing'])assert.ok(h.includes('id="'+id+'"'));
 assert.ok(!h.includes('id="expertise"'),'Media excludes institutional expertise');
 const expertise=await fs.readFile(path.join(dist,locale,expertiseRoute,'index.html'),'utf8');
 assert.ok(expertise.includes('id="expertise"')&&expertise.includes('CSEN')&&expertise.includes('CNCDH')&&expertise.includes('MIVILUDES'));
 assert.ok(!expertise.includes('id="stylometry"'),'Expertise excludes press topics');
 assert.equal([...expertise.matchAll(/class="media-clipping"/g)].length,3);
 const legacy=await fs.readFile(path.join(dist,locale,legacyRoute,'index.html'),'utf8');
 assert.ok(legacy.includes('name="robots" content="noindex"')&&legacy.includes("hash==='#expertise'")&&legacy.includes(prefix+'/'+locale+'/'+expertiseRoute+'/'),'Old media URL retains an expertise redirect');
 assert.equal([...h.matchAll(/class="media-clipping"/g)].length,12);
 assert.equal([...h.matchAll(/class="media-topic media-with-figure"/g)].length,12);
 for(const match of h.matchAll(/<img[^>]+src="[^"]*\/images\/media\/([^"]+)"/g)) await fs.access(path.join(dist,'images','media',match[1]));
 assert.ok(!h.includes('sites.google.com/view/florian-cafiero'),'The migrated media page must not depend on Google Sites.');
 assert.ok(!h.includes('<details class="media-more"'),'All press links are visible without disclosure widgets.');
 assert.ok(!/psyarxiv/i.test(h),'Do not include preprints in the press review.');
 assert.ok(h.includes('france-inter-affaires-style.webp')&&!h.includes('rfi-style.jpg'),'Keep the new France Inter clipping');
 const psych=h.match(/<article[^>]*class="media-topic media-with-figure"[^>]*>[\s\S]*?sciences-avenir-tdah\.webp[\s\S]*?<\/article>/)?.[0];
 assert.ok(psych && psych.includes('Yahoo! News') && psych.includes('sciencesetavenir.fr/sante/cerveau-et-psy/'),'Psycholinguistics includes the original press link, clipping and Yahoo! News mention.');
 for(const link of mediaInventory){
  if(link.href.includes('err=404'))continue;
  const escaped=link.href.replaceAll('&','&amp;').replaceAll('"','&quot;');
  assert.ok(h.includes(escaped),'Missing migrated article: '+locale+' '+link.label+' '+link.href);
 }
}
console.log('Verified separate media and expertise pages, all 15 illustrations and migrated press links.');

const communicationArchive=JSON.parse(await fs.readFile(new URL('../src/content/communications.json',import.meta.url),'utf8'));
assert.equal(communicationArchive.flatMap(g=>g.years.flatMap(y=>y.items)).length,101);
const contributionCount=communicationArchive.flatMap(g=>g.years.flatMap(y=>y.items.flatMap(i=>i.contributions??[]))).length;
assert.equal(contributionCount,37);
const recentConferences=communicationArchive.find(g=>g.id==='conferences').years.filter(y=>y.year>=2025).flatMap(y=>y.items);
assert.ok(recentConferences.every(i=>i.contributions?.length),'Every recent conference has at least one contribution link.');
const bibliographySource=(await fs.readFile(new URL('../src/content/site.ts',import.meta.url),'utf8')).split('export const publications = [')[1].split('export const projects')[0];
const publicationLinks=[...bibliographySource.matchAll(/href:'([^']+)'/g)].map(m=>m[1]);
assert.equal(publicationLinks.length,31);
for(const [locale,publicationRoute,activityRoute,teachingRoute,supervisionRoute] of [
 ['en','publications','academic-activity','teaching','students'],['fr','publications','activite-scientifique','enseignement','encadrement'],['it','pubblicazioni','attivita-scientifica','didattica','tesi-e-dottorandi']
]){
 const pub=await fs.readFile(path.join(dist,locale,publicationRoute,'index.html'),'utf8');
 assert.equal([...pub.matchAll(/data-publication(?:=|\s|>)/g)].length,31);
 assert.ok(!pub.includes('id="publication-filter"'),'The bibliography is compact and unfiltered');
 for(const id of ['bibliography','books','articles','conference-papers'])assert.ok(pub.includes('id="'+id+'"'));
 assert.equal([...pub.matchAll(/class="bibliography-entry featured-publication"/g)].length,9);
 for(const href of publicationLinks)assert.equal(pub.split('href="'+href.replaceAll('&','&amp;')+'"').length,2,'Every publication has exactly one link: '+href);
 const activity=await fs.readFile(path.join(dist,locale,activityRoute,'index.html'),'utf8');
 for(const id of ['forums','communications','visits','scientific-service']){
  assert.ok(activity.includes('id="'+id+'"'));
  assert.ok(!pub.includes('id="'+id+'"'),'Scientific archive has moved');
 }
 assert.ok(pub.includes("redirectArchive")&&pub.includes(prefix+'/'+locale+'/'+activityRoute+'/'),'Old archive links continue to work');
 const forumsSection=activity.match(/<section[^>]+id="forums">([\s\S]*?)<\/section>/)?.[1];
 assert.ok(forumsSection,'Dedicated major events section');
 assert.ok(activity.includes('href="#forums"'),'The activity navigation links to forums');
 assert.equal([...forumsSection.matchAll(/class="forum-entry"/g)].length,5);
 for(const name of ['AI for Good Global Summit','VivaTech','Paris Peace Forum','Rendez-vous de l’histoire'])
  assert.ok(forumsSection.includes(name),'Missing major event '+name);
 for(const url of ['https://www.graduateinstitute.ch/communications/news/ai-and-multilateralism-archives-good','https://fr.linkedin.com/posts/floriancafiero_lostma-culturelabpsl-lre-activity-7473339576816734209-bT8_','https://www.sciencespo.fr/psia/news/collaboration-in-action-paris-Hub-peace-forum-and-road-to-ai-summit-side-events/','https://www.unige.ch/cite/evenements/semaine-des-droits-humains/semaine-des-droits-humains-2022-1','https://rdv-histoire.com/programme/ce-que-le-numerique-fait-lecole-des-chartes'])
  assert.ok(forumsSection.includes('href="'+url+'"'),'Missing major event reference '+url);
 for(const name of ['Paris Peace Forum','Rendez-vous de l’histoire','Human Rights Week'])assert.ok(!activity.split('id="communications"')[1].includes(name),'Forums must not be duplicated in the conference archive');
 assert.ok(activity.includes('class="inner-article activity-article"')&&activity.includes('class="communication-entries"')&&activity.includes('class="forum-grid"'),'Multi-column activity layout hooks');
 assert.equal([...activity.matchAll(/class="activity-grid"/g)].length,2);
 assert.ok(activity.includes('Humanistica')&&activity.includes('Columbia University')&&activity.includes('Aalto University'));
 for(const group of communicationArchive)for(const y of group.years)for(const item of y.items){
  if(item.href)assert.ok(activity.includes(item.href.replaceAll('&','&amp;')),'Missing conference archive link '+item.href);
  for(const c of item.contributions??[]){
   assert.equal(new URL(c.href).protocol,'https:');
   assert.ok(c.title.trim().length>0);
   assert.ok(activity.includes('href="'+c.href.replaceAll('&','&amp;')+'"'),'Missing linked contribution '+c.href);
  }
 }
 const intro=activity.match(/<p class="communications-intro">([^<]+)<\/p>/)?.[1];
 assert.ok(intro,'Academic activity has a short overview of conference domains');
 for(const name of ['EMNLP','CIKM','DH Benelux','IC2S2','Harvard','Oxford','Columbia','Johns Hopkins'])assert.ok(intro.includes(name),'Missing overview venue '+name);
 const domains=locale==='fr'?['informatique','humanités numériques','sciences sociales']:locale==='it'?['informatica','informatica umanistica','scienze sociali']:['computer science','digital humanities','social sciences'];
 for(const domain of domains)assert.ok(intro.includes(domain),'Missing overview domain '+domain);
 const teach=await fs.readFile(path.join(dist,locale,teachingRoute,'index.html'),'utf8');
 assert.ok(teach.includes('YOLOv8')&&teach.includes('Whisper')&&teach.includes('Gephi'));
 const supervision=await fs.readFile(path.join(dist,locale,supervisionRoute,'index.html'),'utf8');
 assert.ok(supervision.includes('Damien Conceição')&&supervision.includes('Reda Tamtam')&&supervision.includes('Czarnecki'));
 const rows=[...supervision.matchAll(/<dl class="internship-institutions">([\s\S]*?)<\/dl>/g)].map(m=>m[1]);
 assert.equal(rows.length,5);
 const labels=locale==='fr'?['Établissement d’origine','Structure d’accueil']:locale==='it'?['Istituzione di provenienza','Istituzione ospitante']:['Home institution','Host institution'];
 const origins=['ENSAE','Indian Institute of Technology Madras','Johns Hopkins University','ENS Paris-Saclay','EPITECH'];
 for(const [i,row] of rows.entries()){
  assert.ok(row.includes('<dt>'+labels[0]+'</dt><dd>'+origins[i]+'</dd>'),'Missing distinct home institution '+origins[i]);
  const host=i===4?'MIVILUDES / GEMASS':'École nationale des chartes – PSL';
  assert.ok(row.includes('<dt>'+labels[1]+'</dt><dd>'+host+'</dd>'),'Missing distinct host institution '+host);
 }
 for(const h of [pub,activity,teach,supervision])assert.ok(!h.includes('sites.google.com/view/florian-cafiero'));
}
console.log('Verified 101 academic communications, 5 major events, 37 contribution links, 31 publication records and explicit internship affiliations.');
