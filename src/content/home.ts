import { tr, links, type Lang } from './site';

export const homeUi = {
  bio: tr(
    'I am an associate professor of AI for the humanities and social sciences at LRE (EPITA), a research associate at the Centre Jean-Mabillon (École nationale des chartes – PSL) and an affiliate of the Centre for Digital Humanities and Multilateralism (Geneva Graduate Institute).',
    'Maître de conférences en IA pour les sciences humaines et sociales au LRE (EPITA), je suis chercheur associé au Centre Jean-Mabillon (École nationale des chartes – PSL) et affilié au Centre for Digital Humanities and Multilateralism (Geneva Graduate Institute).',
    'Sono docente e ricercatore in IA per le scienze umane e sociali al LRE (EPITA), ricercatore associato al Centre Jean-Mabillon (École nationale des chartes – PSL) e affiliato al Centre for Digital Humanities and Multilateralism (Geneva Graduate Institute).'
  ),
  responsibilities: tr(
    'I co-lead CultureLab (PSL), dedicated to the computational study of culture. I lead the Computational Social Science track of PSL’s Master’s in Digital Humanities and serve as vice-president of Humanistica, the French-speaking digital humanities association.',
    'Je codirige CultureLab (PSL), consacré à l’étude computationnelle des cultures. Je suis responsable du parcours « sciences sociales computationnelles » du master Humanités numériques de PSL et vice-président d’Humanistica, l’association francophone des humanités numériques.',
    'Codirigo CultureLab (PSL), dedicato allo studio computazionale delle culture. Sono responsabile del percorso in scienze sociali computazionali del master in Digital Humanities dell’Università PSL e vicepresidente di Humanistica, l’associazione francofona di informatica umanistica.'
  ),
  research: tr(
    'My research lies at the intersection of AI, digital humanities and computational social science. Its common thread is the study of style: what our ways of writing and speaking reveal about authors, groups or disagreements masked by diplomatic conventions. I develop computational methods to investigate these questions.',
    'Mes recherches, à la croisée de l’IA, des humanités numériques et des sciences sociales computationnelles, ont pour fil directeur l’étude du style : ce que les manières d’écrire et de parler révèlent d’un auteur, d’un groupe ou de désaccords que le langage diplomatique tend à masquer. Je développe pour cela des méthodes computationnelles d’analyse des textes.',
    'Le mie ricerche, all’incrocio tra IA, informatica umanistica e scienze sociali computazionali, hanno come filo conduttore lo studio dello stile: ciò che i modi di scrivere e parlare rivelano di un autore, di un gruppo o dei disaccordi celati dalle convenzioni diplomatiche. A tal fine sviluppo metodi computazionali di analisi dei testi.'
  ),
  background: tr(
    'I hold a PhD in sociology from Sciences Po and am an alumnus of ENS Paris-Saclay and the École nationale des chartes. I have held visiting positions at Columbia University, Aalto University and the Geneva Graduate Institute.',
    'Docteur en sociologie de Sciences Po, je suis ancien élève de l’ENS Paris-Saclay et diplômé de l’École nationale des chartes. J’ai effectué des séjours de recherche à Columbia University, Aalto University et au Geneva Graduate Institute.',
    'Ho conseguito il dottorato in sociologia a Sciences Po e ho studiato all’ENS Paris-Saclay e all’École nationale des chartes. Ho svolto soggiorni di ricerca presso la Columbia University, l’Aalto University e il Geneva Graduate Institute.'
  ),
  profiles: tr('Academic and social profiles','Profils académiques et réseaux sociaux','Profili accademici e social'),
  news: tr('News','Actualités','Notizie'),
  upcoming: tr('Upcoming','À venir','Prossimi appuntamenti'),
  archive: tr('Recent','Récemment','Di recente'),
  moreNews: tr('Earlier news','Autres actualités','Altre notizie'),
} as const;

const institutionLinks = [
  {name:tr('LRE (EPITA)','LRE (EPITA)','LRE (EPITA)'),href:'https://www.lre.epita.fr/'},
  {name:tr('Centre Jean-Mabillon','Centre Jean-Mabillon','Centre Jean-Mabillon'),href:'https://www.chartes.psl.eu/recherche/le-centre-jean-mabillon'},
  {name:tr('École nationale des chartes','École nationale des chartes','École nationale des chartes'),href:'https://www.chartes.psl.eu/'},
  {name:tr('Centre for Digital Humanities and Multilateralism','Centre for Digital Humanities and Multilateralism','Centre for Digital Humanities and Multilateralism'),href:'https://www.graduateinstitute.ch/cdhm'},
  {name:tr('Geneva Graduate Institute','Geneva Graduate Institute','Geneva Graduate Institute'),href:'https://www.graduateinstitute.ch/'},
  {name:tr('CultureLab (PSL)','CultureLab (PSL)','CultureLab (PSL)'),href:links.culture},
  {name:tr('PSL’s Master’s in Digital Humanities','master Humanités numériques de PSL','master in Digital Humanities dell’Università PSL'),href:'https://hn.chartes.psl.eu/master/'},
  {name:tr('Humanistica','Humanistica','Humanistica'),href:'https://www.humanisti.ca/'},
  {name:tr('Sciences Po','Sciences Po','Sciences Po'),href:'https://www.sciencespo.fr/'},
  {name:tr('ENS Paris-Saclay','ENS Paris-Saclay','ENS Paris-Saclay'),href:'https://ens-paris-saclay.fr/'},
  {name:tr('Columbia University','Columbia University','Columbia University'),href:'https://www.columbia.edu/'},
  {name:tr('Aalto University','Aalto University','Aalto University'),href:'https://www.aalto.fi/en'},
] as const;

// Keep localized prose as plain text and hyperlinks as structured data.
export function linkedBio(text:string, lang:Lang):{text:string,href?:string}[] {
  const segments:{text:string,href?:string}[]=[];
  let rest=text;
  while(rest.length){
    const matches=institutionLinks.map(item=>({label:item.name[lang],href:item.href,index:rest.indexOf(item.name[lang])})).filter(item=>item.index>=0).sort((a,b)=>a.index-b.index||b.label.length-a.label.length);
    const match=matches[0];
    if(!match){segments.push({text:rest});break;}
    if(match.index>0)segments.push({text:rest.slice(0,match.index)});
    segments.push({text:match.label,href:match.href});
    rest=rest.slice(match.index+match.label.length);
  }
  return segments;
}

export const profiles = [
  {label:'HAL', href:links.hal, icon:'hal', color:'#343a72'},
  {label:'ORCID', href:links.orcid, icon:'orcid', color:'#77a718'},
  {label:'Google Scholar', href:links.scholar, icon:'googlescholar', color:'#3568b8'},
  {label:'GitHub', href:links.github, icon:'github', color:'#24292f'},
  {label:'LinkedIn', href:links.linkedin, icon:'linkedin', color:'#0a66c2'},
  {label:'Bluesky', href:links.bluesky, icon:'bluesky', color:'#087bf0'},
  {label:'ResearchGate', href:links.researchgate, icon:'researchgate', color:'#178e7c'},
  {label:'Academia', href:links.academia, icon:'academia', color:'#242624'},
  {label:'X / Twitter', href:links.twitter, icon:'x', color:'#242624'},
] as const;

export const homeNews = [
 {
   start:'2027-01-07', date:tr('7 Jan 2027','7 janv. 2027','7 gen. 2027'),
   title:tr('CHR 2027 — Manchester','CHR 2027 — Manchester','CHR 2027 — Manchester'),
   brief:tr('Presentation: “Making Lesbian Desire Legible”.','Communication « Making Lesbian Desire Legible ».','Presentazione: « Making Lesbian Desire Legible ».'),
   desc:tr('Presentation of “Making Lesbian Desire Legible” at the Conference on Computational Humanities Research, with Marie Puren, Violette Saïag, Aurélien Pellet and Nicolas Baumard.','Communication « Making Lesbian Desire Legible » à la Conference on Computational Humanities Research, avec Marie Puren, Violette Saïag, Aurélien Pellet et Nicolas Baumard.','Presentazione di « Making Lesbian Desire Legible » alla Conference on Computational Humanities Research, con Marie Puren, Violette Saïag, Aurélien Pellet e Nicolas Baumard.'),
   href:'https://hn.chartes.psl.eu/actualites/chr-2027/',
 },
 {
   start:'2027-02-05',date:tr('5 Feb 2027','5 févr. 2027','5 feb. 2027'),
   title:tr('Archives in the Age of AI — Geneva','Archives in the Age of AI — Genève','Archives in the Age of AI — Ginevra'),
   brief:tr('Workshop on AI and archives with the UN.','Atelier sur l’IA et les archives avec l’ONU.','Workshop su IA e archivi con l’ONU.'),
   desc:tr('Co-organising a workshop on AI and archives with the Geneva Graduate Institute and the UN Geneva Institutional Memory Section.','Co-organisation d’un atelier sur l’IA et les archives avec le Geneva Graduate Institute et la Section de la mémoire institutionnelle de l’ONU à Genève.','Co-organizzazione di un workshop su IA e archivi con il Geneva Graduate Institute e la Sezione della memoria istituzionale dell’ONU a Ginevra.'),
   href:'https://hn.chartes.psl.eu/actualites/archives-age-ai-geneve-2027/',
 },
 {
   start:'2026-12-09',date:tr('9 Dec 2026','9 déc. 2026','9 dic. 2026'),
   title:tr('“Le réel a-t-il raison des croyances ?”','« Le réel a-t-il raison des croyances ? »','« Le réel a-t-il raison des croyances ? »'),
   brief:tr('Sociology of Beliefs seminar, GEMASS.','Séminaire Sociologie des croyances, GEMASS.','Seminario Sociologia delle credenze, GEMASS.'),
   desc:tr('Opening lecture of the Sociology of Beliefs seminar at GEMASS, Sorbonne Université.','Séance inaugurale du séminaire Sociologie des croyances du GEMASS, à Sorbonne Université.','Lezione inaugurale del seminario Sociologia delle credenze del GEMASS, presso Sorbonne Université.'),
   href:'https://www.gemass.fr/4-novembre-2026-premiere-seance-du-seminaire-sociologie-des-croyances-organise-par-erell-guegan-francesca-hemery-et-salome-hoarau/',
 },
 {
   start:'2026-11-23',date:tr('23 Nov 2026','23 nov. 2026','23 nov. 2026'),
   title:tr('In Conversation with the CDHM','Entretien au Geneva Graduate Institute','Intervista al Geneva Graduate Institute'),
   brief:tr('Conversation with Jean-Philippe Cointet.','Avec Jean-Philippe Cointet.','Con Jean-Philippe Cointet.'),
   desc:tr('A conversation with Jean-Philippe Cointet about digital humanities and our research stays at the Institute.','Entretien avec Jean-Philippe Cointet sur les humanités numériques et nos séjours de recherche à l’Institut.','Conversazione con Jean-Philippe Cointet sull’informatica umanistica e sui nostri soggiorni di ricerca presso l’Istituto.'),
   href:'https://www.graduateinstitute.ch/communications/news/conversation-florian-cafiero-and-jean-philippe-cointet',
 },
 {
   start:'2026-10-25',date:tr('25–29 Oct 2026','25–29 oct. 2026','25–29 ott. 2026'),
   title:tr('EMNLP 2026 — Budapest','EMNLP 2026 — Budapest','EMNLP 2026 — Budapest'),
   brief:tr('Two contributions on authorship attribution.','Deux contributions sur l’attribution d’auteur.','Due contributi sull’attribuzione d’autore.'),
   desc:tr('Two contributions on authorship: HALvest-Contrastive at the main conference and a paper on authorship signals at BlackboxNLP.','Deux contributions sur l’attribution d’auteur : HALvest-Contrastive à la conférence principale et un article sur le signal d’auteur à BlackboxNLP.','Due contributi sull’attribuzione d’autore: HALvest-Contrastive alla conferenza principale e un articolo sui segnali autoriali a BlackboxNLP.'),
   href:'https://aclanthology.org/2026.emnlp-main.2660/',
 },
 {
   start:'2026-09-03',date:tr('3 Sep 2026','3 sept. 2026','3 set. 2026'),
   title:tr('MEDUSA at ICDAR 2026','MEDUSA à ICDAR 2026','MEDUSA a ICDAR 2026'),
   brief:tr('First for Occitan, second for Czech and multilingual.','1ʳᵉ place en occitan, 2ᵉ en tchèque et en multilingue.','Primi per l’occitano, secondi per il ceco e multilingue.'),
   desc:tr('Our team ranked first for Occitan and second for both Czech and multilingual medieval handwritten-text recognition.','Notre équipe est arrivée première en occitan et deuxième en tchèque et en multilingue à la compétition de reconnaissance automatique des manuscrits médiévaux.','Il nostro gruppo si è classificato primo per l’occitano e secondo per il ceco e per il riconoscimento multilingue di manoscritti medievali.'),
   href:'https://cmmhwr26.inria.fr/',
 },
] as const;
