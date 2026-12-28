export const locales = ['en','fr','it'] as const;
export type Lang = typeof locales[number];
export const sections = ['research','publications','teaching','supervision','resources','media'] as const;
export type Section = typeof sections[number];
export type Page = 'home' | Section;
type Tri = Record<Lang,string>;
export const tr = (en:string,fr:string,it:string):Tri => ({en,fr,it});
export const routes = {
  en: {home:'',research:'research',publications:'publications',teaching:'teaching',supervision:'students',resources:'code-and-data',media:'public-engagement'},
  fr: {home:'',research:'recherche',publications:'publications',teaching:'enseignement',supervision:'encadrement',resources:'code-et-donnees',media:'medias-et-expertise'},
  it: {home:'',research:'ricerca',publications:'pubblicazioni',teaching:'didattica',supervision:'tesi-e-dottorandi',resources:'codice-e-dati',media:'divulgazione'},
} satisfies Record<Lang,Record<Page,string>>;
export const labels: Record<Page,Tri> = {
 home:tr('Home','Accueil','Home'), research:tr('Research','Recherche','Ricerca'),
 publications:tr('Publications','Publications','Pubblicazioni'),
 teaching:tr('Teaching','Enseignement','Didattica'), supervision:tr('Students','Encadrement','Tesi e dottorandi'),
 resources:tr('Code & Data','Code et données','Codice e dati'),
 media:tr('Public engagement','Médias et expertise','Media e società')
};
export const languages = {en:'English',fr:'Français',it:'Italiano'};
export const links = {
 hal:'https://cv.hal.science/florian-cafiero',
 orcid:'https://orcid.org/0000-0002-1951-6942',
 scholar:'https://scholar.google.com/citations?user=LmUCuI8AAAAJ',
 github:'https://github.com/floriancafiero',
 master:'https://hn.chartes.psl.eu/equipe/florian-cafiero/',
 culture:'https://www.culturelab.psl.eu/',
 epita:'https://www.epita.fr/expert/florian-cafiero/',
 contact:'mailto:florian.cafiero@chartes.psl.eu',
 twitter:'https://twitter.com/F_Cafiero',
 academia:'https://cnrs.academia.edu/FlorianCAFIERO',
 researchgate:'https://www.researchgate.net/profile/Florian_Cafiero',
};
export const ui = {
 skip:tr('Skip to content','Aller au contenu','Vai al contenuto'),
 nav:tr('Main navigation','Navigation principale','Navigazione principale'),
 lang:tr('Language','Langue','Lingua'),
 contact:tr('Contact','Contact','Contatti'),
 role:tr('Associate professor · LRE, EPITA','Maître de conférences · LRE, EPITA','Docente-ricercatore · LRE, EPITA'),
 affiliate:tr('Research associate, Centre Jean-Mabillon (ENC–PSL) · Research affiliate, CDHM, Geneva Graduate Institute','Chercheur associé au Centre Jean-Mabillon (ENC–PSL) · Chercheur affilié au CDHM, Geneva Graduate Institute','Ricercatore associato al Centre Jean-Mabillon (ENC–PSL) · Ricercatore affiliato al CDHM, Geneva Graduate Institute'),
 description:tr('Language as evidence: artificial intelligence, digital humanities and sociology','Le langage comme indice : intelligence artificielle, humanités numériques et sociologie','Il linguaggio come indizio: intelligenza artificiale, informatica umanistica e sociologia'),
 researchTitle:tr('What texts reveal','Ce que les textes nous révèlent','Ciò che i testi ci rivelano'),
 intro:tr(
 'My research explores what the ways in which we write and speak can teach us beyond what texts explicitly say. The stylistic properties of a work can tell us about its author and the conventions of its time; public discourse about the organisation of social groups; diplomatic formulations about disagreements that are not openly expressed.',
 "Mes recherches portent sur ce que les manières d'écrire et de parler peuvent nous apprendre au-delà de ce que les textes disent explicitement. Les propriétés stylistiques d'une œuvre peuvent renseigner sur son auteur et les conventions de son époque ; les discours publics sur l'organisation des groupes sociaux ; les formulations diplomatiques sur des désaccords qui ne s'expriment pas ouvertement.",
 'Le mie ricerche riguardano ciò che i modi di scrivere e di parlare possono insegnarci al di là di quanto i testi dicono esplicitamente. Le proprietà stilistiche di un’opera possono fornire indizi sul suo autore e sulle convenzioni della sua epoca; i discorsi pubblici sull’organizzazione dei gruppi sociali; le formulazioni diplomatiche sui disaccordi che non vengono espressi apertamente.'),
 bridge:tr(
 'At the intersection of artificial intelligence, digital humanities and sociology, I develop computational methods to identify, characterise and interpret these linguistic clues.',
 "À la croisée de l'intelligence artificielle, des humanités numériques et de la sociologie, je développe des méthodes computationnelles pour identifier, caractériser et interpréter ces indices linguistiques.",
 'All’incrocio tra intelligenza artificiale, informatica umanistica e sociologia, sviluppo metodi computazionali per individuare, caratterizzare e interpretare questi indizi linguistici.'),
 current:tr('I am co-PI of CultureLab (PSL), a research initiative on computational approaches to culture. I have held visiting positions at Columbia, Aalto and the Geneva Graduate Institute.', 'Je suis co-responsable scientifique de CultureLab (PSL), programme consacré à l’étude computationnelle des cultures. J’ai effectué des séjours de recherche à Columbia, à Aalto et au Geneva Graduate Institute.', 'Sono co-responsabile scientifico di CultureLab (PSL), programma dedicato allo studio computazionale delle culture. Ho svolto soggiorni di ricerca presso Columbia, Aalto e il Geneva Graduate Institute.'),
 background:tr('I received my PhD in sociology from Sciences Po and studied at ENS Paris-Saclay and the École nationale des chartes.', 'Docteur en sociologie de Sciences Po, je suis ancien élève de l’ENS Paris-Saclay et diplômé de l’École nationale des chartes.', 'Ho conseguito il dottorato in sociologia a Sciences Po e ho studiato all’ENS Paris-Saclay e all’École nationale des chartes.'),
 researchAreas:tr('Research areas','Axes de recherche','Ambiti di ricerca'),
 method:tr('Methods across disciplines','Méthodes transversales','Metodi trasversali'),
 selected:tr('Selected publications','Publications sélectionnées','Pubblicazioni selezionate'),
 recent:tr('Recent work','Travaux récents','Lavori recenti'),
 allPubs:tr('View publications','Voir les publications','Vedi le pubblicazioni'),
 allResearch:tr('Explore my research','Découvrir mes recherches','Esplora la ricerca'),
 book:tr('Book','Ouvrage','Libro'),
 find:tr('Search by title or author','Rechercher un titre ou un auteur','Cerca per titolo o autore'),
 year:tr('All years','Toutes les années','Tutti gli anni'),
 allThemes:tr('All areas','Tous les axes','Tutti gli ambiti'),
 none:tr('No publications match these filters.','Aucune publication ne correspond aux filtres.','Nessuna pubblicazione corrisponde ai filtri.'),
 selection:tr('Publications and conference papers, with direct links to the texts.','Publications et articles de conférence, avec des liens directs vers les textes.','Pubblicazioni e contributi a convegni, con link diretti ai testi.'),
 homeNews:tr('Recent highlights','Actualités récentes','Notizie recenti'),
 projects:tr('Projects and collaborations','Projets et collaborations','Progetti e collaborazioni'),
 academic:tr('Academic background','Parcours académique','Percorso accademico'),
 currentTeaching:tr('2026–2027','2026–2027','2026–2027'),
 visiting:tr('Visiting and previous teaching','Enseignements invités et antérieurs','Didattica su invito e precedente'),
 doctoral:tr('Doctoral co-supervision','Coencadrements doctoraux','Co-supervisione di dottorati'),
 masters:tr('Selected master’s theses','Sélection de mémoires','Selezione di tesi di master'),
 ongoing:tr('Ongoing master’s supervision','Mémoires en cours','Tesi di master in corso'),
 resources:tr('Research tools and open resources','Outils de recherche et ressources ouvertes','Strumenti di ricerca e risorse aperte'),
 press:tr('Press and public communication','Presse et vulgarisation','Stampa e divulgazione'),
 expertise:tr('Public expertise','Expertise publique','Consulenza scientifica per le istituzioni'),
 more:tr('More information','En savoir plus','Approfondisci'),
 fullStudents:tr('Institutional profile · Digital Humanities master’s programme','Profil institutionnel · Master Humanités numériques','Profilo istituzionale · Master in Digital Humanities'),
 css:tr('Design based on the open-source Distill template.','Design adapté du template libre Distill.','Design adattato dal template open source Distill.'),
 portrait:tr('Portrait: Digital Humanities at Chartes.','Portrait : Humanités numériques aux Chartes.','Ritratto: Digital Humanities alle Chartes.'),
}
export const areas = [
 {id:'style',title:tr('Signatures of Writing','Les signatures de l’écriture','Le impronte della scrittura'),
 subtitle:tr('Stylometry, authorship attribution and the evolution of styles','Stylométrie, attribution d’auteur et évolution des styles','Stilometria, attribuzione d’autore ed evoluzione degli stili'),
 desc:tr('How can we distinguish the imprint of an individual from that of a period, genre or literary tradition?','Comment distinguer l’empreinte d’un individu de celle d’une époque, d’un genre ou d’une tradition littéraire ?','Come distinguere l’impronta di un individuo da quella di un’epoca, di un genere o di una tradizione letteraria?')},
 {id:'discourse',title:tr('Fault Lines of Public Debate','Les lignes de fracture du débat public','Le fratture del dibattito pubblico'),
 subtitle:tr('Discourse analysis, controversies and social networks','Analyse des discours, controverses et réseaux sociaux','Analisi dei discorsi, controversie e reti sociali'),
 desc:tr('What does discourse analysis reveal about the actual structure of groups and their divisions, beyond their stated positions?','Que révèle l’analyse des discours de la structuration réelle des groupes et de leurs oppositions, au-delà des positions affichées ?','Che cosa rivela l’analisi dei discorsi sulla struttura effettiva dei gruppi e delle loro contrapposizioni, al di là delle posizioni dichiarate?')},
 {id:'diplomacy',title:tr('The Unspoken in Diplomacy','Les non-dits de la diplomatie','Il non detto della diplomazia'),
 subtitle:tr('Analysis of diplomatic language and international negotiations','Analyse du langage diplomatique et des négociations internationales','Analisi del linguaggio diplomatico e dei negoziati internazionali'),
 desc:tr('How can we uncover disagreements in a setting where linguistic conventions tend precisely to obscure them?','Comment mettre au jour des désaccords dans un univers où les conventions du langage tendent précisément à les estomper ?','Come portare alla luce i disaccordi in un contesto in cui le convenzioni linguistiche tendono proprio ad attenuarli?')},
 {id:'methods',title:tr('New Ways of Reading','De nouvelles façons de lire','Nuovi modi di leggere'),
 subtitle:tr('Artificial intelligence, computational text analysis and research tools','Intelligence artificielle, traitement automatique des textes et instrumentation de la recherche','Intelligenza artificiale, trattamento automatico dei testi e strumenti di ricerca'),
 desc:tr('How can we design tools to examine texts differently, at scale, without losing sight of the conditions of their production?','Comment concevoir des outils permettant d’interroger les textes autrement, à grande échelle, sans perdre de vue les conditions de leur production ?','Come progettare strumenti che consentano di interrogare i testi in modo diverso, su larga scala, senza perdere di vista le condizioni della loro produzione?')}
];
export const publications = [
 {year:2026,title:'HALvest-Contrastive: Retrieval-like Authorship Attribution with Patch-level Late Interaction',authors:'Francis Kulumba, Wissam Antoun, Guillaume Vimont, Laurent Romary, Florian Cafiero',venue:'EMNLP 2026',areas:['style','methods'],href:'https://aclanthology.org/2026.emnlp-main.2660/',kind:'conference'},
 {year:2026,title:'TRACE: Accountable Agentic Retrieval for Source Discovery in Digital Archives',authors:'Donghan Bian, Marie Puren, Florian Cafiero',venue:'CIKM 2026 · arXiv',areas:['methods'],href:'https://arxiv.org/abs/2609.19897',kind:'conference'},
 {year:2026,title:'Hybrid Metadata Extraction from League of Nations Index Cards: From Feasibility Study to Archival System Integration',authors:'Florian Cafiero, Grégoire Mallard',venue:'DCMI 2026',areas:['diplomacy','methods'],href:'https://dcpapers.dublincore.org/article/952626519',kind:'conference'},
 {year:2026,title:'A Gueuloir of One’s Own: Computing the Acoustic Signature of Flaubert',authors:'Simon Gabay, Florian Cafiero, Jean-Luc Falcone',venue:'Anthology of Computers and the Humanities',areas:['style'],href:'https://doi.org/10.63744/txBiSXmISDgd',kind:'conference'},
 {year:2026,title:'Neutral Drift and Cumulative Memory: A Wright–Fisher Model of Thematic Evolution in Online Horror Fiction',authors:'Alexandre Lionnet, Florian Cafiero',venue:'Anthology of Computers and the Humanities',areas:[],href:'https://doi.org/10.63744/wzo4hWhIBgIv',kind:'conference'},
 {year:2024,title:'InTEIrviews: An ODD for Qualitative Interviews in the Humanities',authors:'Marie Puren, Florian Cafiero',venue:'Journal of the Text Encoding Initiative',areas:['methods'],href:'https://doi.org/10.4000/jtei.5007',kind:'article'},
 {year:2024,title:'Public sector corruption is fertile ground for conspiracy beliefs: A comparison between 26 Western and non-Western countries',authors:'Laurent Cordonier, Florian Cafiero',venue:'Social Science Quarterly',areas:[],href:'https://doi.org/10.1111/ssqu.13374',kind:'article'},
 {year:2024,title:'Harnessing Linguistic Analysis for ADHD Diagnosis Support: A Stylometric Approach to Self-Defining Memories',authors:'Florian Cafiero, Juan Barrios, Simon Gabay, Martin Debbané',venue:'RaPID 5 @ LREC-COLING 2024',areas:['style','methods'],href:'https://aclanthology.org/2024.rapid-1.10/',kind:'conference'},
 {year:2023,title:'Datafying diplomacy: How to enable the computational analysis and support of international negotiations',authors:'Florian Cafiero',venue:'Journal of Computational Science',areas:['diplomacy','methods'],href:'https://doi.org/10.1016/j.jocs.2023.102056',kind:'article'},
 {year:2023,title:'Who could be behind QAnon? Authorship attribution with supervised machine-learning',authors:'Florian Cafiero, Jean-Baptiste Camps',venue:'Digital Scholarship in the Humanities',areas:['style'],href:'https://doi.org/10.1093/llc/fqad061',kind:'article'},
 {year:2022,title:'Affaires de style : du cas Molière à l’affaire Grégory, la stylométrie mène l’enquête',authors:'Florian Cafiero, Jean-Baptiste Camps',venue:'Le Robert',areas:['style'],href:'https://psl.eu/agenda/affaires-de-style',kind:'book'},
 {year:2021,title:'“I’m not an antivaxxer, but…”: Spurious and authentic diversity among vaccine critical activists',authors:'Florian Cafiero, Paul Guille-Escuret, Jeremy K. Ward',venue:'Social Networks',areas:['discourse'],href:'https://doi.org/10.1016/j.socnet.2020.11.004',kind:'article'},
 {year:2020,title:'Asymmetric participation of defenders and critics of vaccines to debates on French-speaking Twitter',authors:'Floriana Gargiulo, Florian Cafiero, Paul Guille-Escuret, Valérie Seror, Jeremy K. Ward',venue:'Scientific Reports',areas:['discourse'],href:'https://doi.org/10.1038/s41598-020-62880-5',kind:'article'},
 {year:2019,title:'France’s citizen consultation on vaccination and the challenges of participatory democracy in health',authors:'Jeremy K. Ward, Florian Cafiero, Raphael Fretigny, James Colgrove, Valérie Seror',venue:'Social Science & Medicine',areas:['discourse'],href:'https://doi.org/10.1016/j.socscimed.2018.10.032',kind:'article'},
 {year:2019,title:'Why Molière most likely did write his plays',authors:'Florian Cafiero, Jean-Baptiste Camps',venue:'Science Advances',areas:['style'],href:'https://doi.org/10.1126/sciadv.aax5489',kind:'article'} ,
 {year:2024,title:'Pourquoi les Français craignent-ils tant les vaccins ?',authors:'Florian Cafiero',venue:'The Tocqueville Review / La Revue Tocqueville',areas:['discourse'],href:'https://doi.org/10.3138/ttr.45.2.55',kind:'article'},
 {year:2024,title:'The Authorship of the Works of Chrétien de Troyes: a Stylometric Examination',authors:'Jean-Baptiste Camps, B. Salvati, G. Freijedo, D. Bian, G. Drouet, E. Gaglione et al., Florian Cafiero',venue:'DH Benelux 2024',areas:['style'],href:'https://enc.hal.science/hal-04606835/document',kind:'conference'},
 {year:2024,title:'The times are a-changin’: présent vs passé simple in French novels (1811–2024)',authors:'Simon Gabay, Jean Barré, Florian Cafiero',venue:'DH Benelux 2024',areas:['style'],href:'https://github.com/floriancafiero/history_of_tenses',kind:'conference'},
 {year:2023,title:'Effect of Gender on French High School Students’ Dream Jobs and Professional Ambition',authors:'Laurent Cordonier, Florian Cafiero, Nicolas Walser, Gérald Bronner',venue:'Socius',areas:[],href:'https://doi.org/10.1177/23780231231181898',kind:'article'},
 {year:2023,title:'The link between interest in alternative medicines and vaccination coverage',authors:'Laurent Cordonier, Florian Cafiero',venue:'Revue européenne des sciences sociales',areas:['discourse'],href:'https://journals.openedition.org/ress/9889',kind:'article'},
 {year:2023,title:'Detecting Psychological Disorders with Stylometry',authors:'Juan Barrios Rudloff, Simon Gabay, Florian Cafiero, Martin Debbané',venue:'Computational Humanities Research',areas:['style','methods'],href:'https://hal.science/hal-04246051',kind:'conference'},
 {year:2021,title:'Governing by press release?',authors:'Jeremy K. Ward, Florian Cafiero, Patrick Peretti-Watel',venue:'Infectious Diseases Now',areas:['discourse'],href:'https://doi.org/10.1016/j.idnow.2020.12.009',kind:'article'},
 {year:2021,title:'Psychosocial determinants and consequences of the adherence to a social movement in a representative sample of the population',authors:'Pascal Wagner-Egger, Jaïs Adam-Troian, Laurent Cordonier, Florian Cafiero, Gérald Bronner',venue:'International Review of Social Psychology',areas:[],href:'https://doi.org/10.5334/irsp.556',kind:'article'},
 {year:2021,title:'Why are conspiracy theories more successful in some countries than in others? An exploratory study from 22 western and non-western countries',authors:'Laurent Cordonier, Florian Cafiero, Gérald Bronner',venue:'Social Science Information',areas:[],href:'https://journals.sagepub.com/eprint/TWAXEN3S7PG6UJQMZ4CB/full',kind:'article'},
 {year:2021,title:'Psyché as a Rosetta Stone? Assessing Collaborative Authorship in the French 17th Century Theatre',authors:'Florian Cafiero, Jean-Baptiste Camps',venue:'Computational Humanities Research · CEUR Workshop Proceedings',areas:['style','methods'],href:'https://ceur-ws.org/Vol-2989/long_paper51.pdf',kind:'conference'},
 {year:2021,title:'Corpus and Models for Lemmatisation and POS-tagging of Classical French Theatre',authors:'Jean-Baptiste Camps, Simon Gabay, Paul Fièvre, Thibault Clérice, Florian Cafiero',venue:'Journal of Data Mining & Digital Humanities',areas:['methods'],href:'https://arxiv.org/abs/2005.07505',kind:'article'},
 {year:2020,title:'Modéliser le continuum latino-roman : de la sociolinguistique à l’intelligence artificielle',authors:'Florian Cafiero, Rémy Verdo',venue:'Acta Antiqua Academiae Scientiarum Hungaricae',areas:['style'],href:'https://hal.science/hal-02994983',kind:'article'},
 {year:2020,title:'Trendy plots: A Google Trends-based inquiry on the social determinants of conspiracy theories',authors:'Laurent Cordonier, Florian Cafiero, Gérald Bronner',venue:'IC2S2 · conference contribution',areas:[],href:'https://hal.science/hal-03970172/',kind:'conference'},
 {year:2018,title:'Stemmatology: an R package for the computer-assisted analysis of textual traditions',authors:'Jean-Baptiste Camps, Florian Cafiero',venue:'CRH-2 · Austrian Academy of Sciences',areas:['methods'],href:'https://hal.science/hal-01695903',kind:'conference'},
 {year:2014,title:'Genealogical variant locations and simplified stemma: a test case',authors:'Jean-Baptiste Camps, Florian Cafiero',venue:'Lectio · Brepols, pp. 69–93',areas:['methods'],href:'https://hal.sorbonne-universite.fr/EA4349/halshs-01435633v1',kind:'article'},
 {year:2013,title:'Setting bounds in a homogeneous corpus: a methodological study applied to medieval literature',authors:'Jean-Baptiste Camps, Florian Cafiero',venue:'Revue des nouvelles technologies de l’information, pp. 55–84',areas:['style','methods'],href:'https://hal.science/halshs-00765651',kind:'article'}
].sort((a,b)=>b.year-a.year);
export const projects = [
 {title:'CultureLab',role:tr('Co-PI · Université PSL','Co-PI · Université PSL','Co-PI · Université PSL'),detail:tr('Interdisciplinary research on cultural dynamics and computational analysis of culture.','Programme interdisciplinaire sur les dynamiques culturelles et l’analyse computationnelle des cultures.','Programma interdisciplinare sulle dinamiche culturali e sull’analisi computazionale della cultura.'),href:links.culture},
 {title:'Center for Digital Humanities and Multilateralism (CDHM)',role:tr('Research affiliate · Geneva','Chercheur affilié · Genève','Ricercatore affiliato · Ginevra'),detail:tr('Computational approaches to international organisations, their archives and multilateral negotiations.','Approches computationnelles des organisations internationales, de leurs archives et des négociations multilatérales.','Approcci computazionali alle organizzazioni internazionali, ai loro archivi e ai negoziati multilaterali.'),href:'https://repository.graduateinstitute.ch/record/322008'},
 {title:'TRACE / DECIDON',role:tr('Research collaboration','Collaboration scientifique','Collaborazione scientifica'),detail:tr('Accountable source discovery across historical newspaper and parliamentary collections.','Recherche de sources traçable dans les collections historiques de presse et de débats parlementaires.','Ricerca documentale tracciabile nelle raccolte storiche di stampa e dibattiti parlamentari.'),href:'https://arxiv.org/abs/2609.19897'}
];
export const teaching = [
 {institution:'EPITA',courses:[
 tr('Introduction to Natural Language Processing','Introduction au traitement automatique des langues','Introduzione all’elaborazione del linguaggio naturale'),
 tr('Advanced Natural Language Processing','Traitement automatique des langues avancé','Elaborazione avanzata del linguaggio naturale'),
 tr('Agentic AI','IA agentique','IA agentica'),
 tr('Introduction to Machine Learning','Introduction au machine learning','Introduzione all’apprendimento automatico'),
 tr('Digital Culture','Culture numérique','Cultura digitale')]},
 {institution:'ENC–PSL / ENS–PSL · Master Humanités numériques',courses:[
 tr('Quantitative methods for the humanities and social sciences (M1)','Méthodes quantitatives en SHS (M1)','Metodi quantitativi per le scienze umane e sociali (M1)'),
 tr('LLM & Computational Literary Studies (M1)','LLM & Computational Literary Studies (M1)','LLM e studi letterari computazionali (M1)'),
 tr('Computational Philology (M2)','Philologie computationnelle (M2)','Filologia computazionale (M2)')]}
];
export const visitingCourses = [
 {institution:'Geneva / CUSO',name:tr('Statistics with R, computational studies of style, data visualisation','Statistiques avec R, étude computationnelle du style, visualisation de données','Statistica con R, studi computazionali dello stile, visualizzazione dei dati')},
 {institution:'Università degli Studi di Napoli Federico II',name:tr('Computational analysis of style (2024)','Analyse computationnelle du style (2024)','Analisi computazionale dello stile (2024)')},
 {institution:'Sorbonne Université',name:tr('Stylometry and authorship attribution (2023)','Stylométrie et attribution d’auteur (2023)','Stilometria e attribuzione d’autore (2023)')},
 {institution:'Université Paris-Dauphine – PSL',name:tr('Computational law (2024–2025)','Computational law (2024–2025)','Diritto computazionale (2024–2025)')}
];
export const doctoral = [
 {name:'Francis Kulumba',affiliation:'INRIA',since:'2025'},
 {name:'Alexandre Lionnet-Rollin',affiliation:'EPHE–PSL',since:'2025'},
 {name:'Violette Saïag',affiliation:'ENS–PSL',since:'2024'}
];
export const theses = [
 {year:2026,level:'M2',name:'Chloé Jollivet-Courtois',title:'The Persuasive Power of Media Framing on Television: Modeling the Impact of Immigration Framing on Public Opinion (2013–2017)',co:'Arthur Lezer (INA)'},
 {year:2026,level:'M2',name:'Yaelle Zribi',title:'Joke Maths : Proposition d’une méthode de modélisation et d’analyse de 91 stand-up comedy specials diffusés par Netflix. Temps, corps, rires et sujets dans le stand-up américain contemporain',co:'Chahan Vidal-Gorène, Vincent Lépinay'},
 {year:2026,level:'M1',name:'Manon Remot',title:'« Flood the zone » : caractérisation d’une stratégie de campagne',co:'Maÿlis Mangin, Alexandre Lionnet-Rollin'},
 {year:2026,level:'M1',name:'Marisol du Cauzé de Nazelle',title:'Polluants éternels, autorités divergentes. La mobilisation de l’incertitude scientifique sur les PFAS dans les débats parlementaires français et américains',co:''},
 {year:2026,level:'M1',name:'Garance Raynaud',title:'Le Caesar Act et ses effets sur l’économie syrienne : sanctions, effondrement formel et essor du trafic de captagon',co:''},
 {year:2025,level:'M2',name:'Francesco Savatteri',title:'Automatic Detection of Viral Disinformation Narratives',co:'Chahan Vidal-Gorène'},
 {year:2025,level:'M2',name:'Donghan Bian',title:'Le multilatéralisme entre 1929 et 1939 : une perspective du Parlement français',co:'Marie Puren'},
 {year:2025,level:'M2',name:'Francesca Hemery',title:'Expertise et émotion dans les discours de désinformation sur le climat en français sur YouTube (2020–2025) : détection automatique et analyse linguistique',co:'Thierry Poibeau'},
 {year:2025,level:'M2',name:'Alexandre Lionnet-Rollin',title:'Quand la peur devient virale. Exploration d’un genre de littérature numérique virale : les creepypastas',co:'Jean-Baptiste Camps'} ,
 {year:2024,level:'M1',name:'Francesco Paolo Savatteri',title:'Evaluating the relationship between far-right and Incel communities on Telegram: a network analysis approach',co:'Samuel Bouron'},
 {year:2024,level:'M1',name:'Francesca Hemery',title:'Courbes émotionnelles des discours conspirationnistes en ligne et détection automatique des intensités émotionnelles avec VADER',co:'Thierry Poibeau'},
 {year:2023,level:'M2',name:'Violette Saïag',title:'Déjouer les silences : représentations et (re)configurations de la féminité dans la littérature lesbienne du Paris fin-de-siècle',co:'Marie Puren, Régis Schlagdenhauffen'},
 {year:2023,level:'M1',name:'Reda Tamtam',title:'Twitter : ID et idées',co:'Mehdi Arfaoui'},
 {year:2022,level:'M1',name:'Violette Saïag',title:'Représentations de la féminité dans la littérature lesbienne du Paris fin de siècle',co:'Marie Puren, Régis Schlagdenhauffen'},
 {year:2022,level:'M2',name:'Romain Verny',title:'Dynamiques et diffusion de discours de haine dans la sphère réactionnaire française sur YouTube au moment de l’élection présidentielle de 2022 : approches par l’analyse de réseau et l’apprentissage profond',co:'Marie Puren, Samuel Bouron'},
 {year:2021,level:'M2',name:'Tanguy Ruault',title:'La mise en visibilité du problème climatique dans les médias en ligne : le cas de la mort de George Floyd',co:'David Chavalarias'}
];
export const ongoingStudents = [
 {level:'M2',name:'Maël Cocula'},{level:'M2',name:'Marisol du Cauzé de Nazelle'},{level:'M2',name:'Manon Remot'},
 {level:'M1',name:'Nicolas Bestauros Alvarez'},{level:'M1',name:'Romy Raccat'},{level:'M1',name:'Tom Wainstain'}
];
export const software = [
 {title:'fabula',meta:'Python',desc:tr('Emotion detection based on embeddings and rolling analysis.','Détection d’émotions à partir d’embeddings et analyse glissante.','Rilevamento delle emozioni basato su embedding e analisi a finestra mobile.'),href:'https://github.com/floriancafiero/fabula',credit:'Florian Cafiero, Alexandre Lionnet-Rollin'},
 {title:'functionwordsets',meta:'Python',desc:tr('Sets of function words for linguistic analysis.','Listes de mots grammaticaux pour l’analyse linguistique.','Liste di parole funzionali per l’analisi linguistica.'),href:'https://pypi.org/project/functionwordsets/',credit:'Florian Cafiero'},
 {title:'multilang-probe',meta:'Python',desc:tr('Detection of writing systems, languages and mathematical expressions.','Détection des systèmes d’écriture, des langues et des expressions mathématiques.','Riconoscimento dei sistemi di scrittura, delle lingue e delle espressioni matematiche.'),href:'https://pypi.org/project/multilang-probe/',credit:'Florian Cafiero'},
 {title:'SuperStyl',meta:'Python',desc:tr('Supervised stylometry and authorship studies.','Stylométrie supervisée et étude de l’attribution d’auteur.','Stilometria supervisionata e studi di attribuzione d’autore.'),href:'https://github.com/SupervisedStylometry/SuperStyl',credit:'Jean-Baptiste Camps, Théo Moins, Florian Cafiero'},
 {title:'stemmatology',meta:'R',desc:tr('Computer-assisted analysis of manuscript traditions and stemmata.','Analyse assistée par ordinateur des traditions manuscrites et des stemmas.','Analisi assistita delle tradizioni manoscritte e degli stemmi.'),href:'https://cran.r-project.org/package=stemmatology',credit:'Jean-Baptiste Camps, Florian Cafiero'}
];
export const expertise = [
 {title:'Conseil scientifique de l’Éducation nationale (CSEN)',text:tr('Since 2019, I have contributed to the working group on critical thinking, which considers how to develop critical-thinking skills across school subjects. I also worked with the group on educational inequalities on high-school students’ career aspirations, particularly gender differences.','Depuis 2019, je participe au groupe de travail sur l’éducation à l’esprit critique, qui réfléchit à la manière de développer ces compétences dans les différentes disciplines scolaires. J’ai également collaboré avec le groupe consacré aux inégalités scolaires à une étude des aspirations professionnelles des lycéens, en particulier des différences entre filles et garçons.','Dal 2019 contribuisco al gruppo di lavoro sull’educazione al pensiero critico, che studia come sviluppare queste competenze nelle varie discipline scolastiche. Ho collaborato anche con il gruppo sulle disuguaglianze scolastiche a uno studio sulle aspirazioni professionali dei liceali, in particolare sulle differenze di genere.'),href:'https://www.csen.education.gouv.fr/les-groupes-de-travail/',link:tr('CSEN working groups','Groupes de travail du CSEN','Gruppi di lavoro del CSEN')},
 {title:'Commission nationale consultative des droits de l’homme (CNCDH)',text:tr('As part of a research team associated with the Sciences Po médialab, I contributed to a study of racism, antisemitism and other forms of hate speech in YouTube comments for the CNCDH’s 2022 annual report, published in 2023.','Au sein d’une équipe de chercheurs associée au médialab de Sciences Po, j’ai contribué à une étude du racisme, de l’antisémitisme et d’autres formes de discours de haine dans les commentaires YouTube, pour le rapport annuel 2022 de la CNCDH, publié en 2023.','Nell’ambito di un gruppo di ricerca associato al médialab di Sciences Po ho contribuito a uno studio sul razzismo, l’antisemitismo e altre forme di discorso d’odio nei commenti di YouTube per il rapporto annuale 2022 della CNCDH, pubblicato nel 2023.'),href:'https://www.cncdh.fr/publications/rapport-2022-sur-la-lutte-contre-le-racisme-lantisemitisme-et-la-xenophobie',link:tr('2022 annual report','Rapport annuel 2022','Rapporto annuale 2022')},
 {title:'Mission interministérielle de vigilance et de lutte contre les dérives sectaires (MIVILUDES)',text:tr('With Laurent Cordonier, I co-led a research project on sectarian manipulation online for MIVILUDES. The report was submitted in autumn 2022. I also participated in the first national conference on combating sectarian abuse in 2023.','Avec Laurent Cordonier, j’ai codirigé un projet de recherche sur les dérives sectaires en ligne pour la MIVILUDES. Le rapport a été remis à l’automne 2022. J’ai également participé aux premières Assises nationales contre les dérives sectaires en 2023.','Con Laurent Cordonier ho codiretto un progetto di ricerca sulle derive settarie online per la MIVILUDES. Il rapporto è stato consegnato nell’autunno 2022. Ho inoltre partecipato nel 2023 alle prime Assises nationales contre les dérives sectaires.'),href:'',link:tr('','','')}
];
export const news = [
 {date:tr('9 Dec 2026','9 déc. 2026','9 dic. 2026'),title:tr('“Le réel a-t-il raison des croyances ?”','« Le réel a-t-il raison des croyances ? »','« Le réel a-t-il raison des croyances ? »'),desc:tr('Opening lecture of the Sociology of Beliefs seminar, GEMASS, Sorbonne Université.','Séance inaugurale du séminaire Sociologie des croyances, GEMASS, Sorbonne Université.','Lezione inaugurale del seminario Sociologia delle credenze, GEMASS, Sorbonne Université.'),href:'https://hn.chartes.psl.eu/actualites/'},
 {date:tr('2026','2026','2026'),title:tr('EMNLP: HALvest-Contrastive','EMNLP : HALvest-Contrastive','EMNLP: HALvest-Contrastive'),desc:tr('A benchmark and retrieval-based approach to authorship attribution.','Un benchmark et une approche de l’attribution d’auteur fondée sur la recherche d’information.','Un benchmark e un approccio all’attribuzione d’autore basato sul reperimento dell’informazione.'),href:publications[0].href}
];
