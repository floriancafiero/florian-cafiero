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
 former:'https://sites.google.com/view/florian-cafiero',
 culture:'https://www.culturelab.psl.eu/',
 epita:'https://www.epita.fr/expert/florian-cafiero/',
 contact:'mailto:florian.cafiero@chartes.psl.eu',
 publicWork:'https://sites.google.com/view/florian-cafiero/non-academic-responsibilities',
 media:'https://sites.google.com/view/florian-cafiero/media',
 software:'https://sites.google.com/view/florian-cafiero/programming',
 research:'https://sites.google.com/view/florian-cafiero/research'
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
 selection:tr('This is an initial selection of publications. See HAL for the full bibliography.','Cette première sélection est complétée par la bibliographie sur HAL.','Questa prima selezione è integrata dalla bibliografia su HAL.'),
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
 fullStudents:tr('Full list on the Digital Humanities master’s website','Liste détaillée sur le site du master Humanités numériques','Elenco dettagliato sul sito del master in Digital Humanities'),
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
 {year:2019,title:'Why Molière most likely did write his plays',authors:'Florian Cafiero, Jean-Baptiste Camps',venue:'Science Advances',areas:['style'],href:'https://doi.org/10.1126/sciadv.aax5489',kind:'article'}
];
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
 {year:2025,level:'M2',name:'Alexandre Lionnet-Rollin',title:'Quand la peur devient virale. Exploration d’un genre de littérature numérique virale : les creepypastas',co:'Jean-Baptiste Camps'}
];
export const ongoingStudents = [
 {level:'M2',name:'Maël Cocula'},{level:'M2',name:'Marisol du Cauzé de Nazelle'},{level:'M2',name:'Manon Remot'},
 {level:'M1',name:'Nicolas Bestauros Alvarez'},{level:'M1',name:'Romy Raccat'},{level:'M1',name:'Tom Wainstain'}
];
export const software = [
 {title:'fabula',meta:'Python',desc:tr('Emotion detection based on embeddings and rolling analysis.','Détection d’émotions à partir d’embeddings et analyse glissante.','Rilevamento delle emozioni basato su embedding e analisi a finestra mobile.'),href:links.github,credit:'Florian Cafiero, Alexandre Lionnet-Rollin'},
 {title:'functionwordsets',meta:'Python',desc:tr('Sets of function words for linguistic analysis.','Listes de mots grammaticaux pour l’analyse linguistique.','Liste di parole funzionali per l’analisi linguistica.'),href:'https://pypi.org/project/functionwordsets/',credit:'Florian Cafiero'},
 {title:'multilang-probe',meta:'Python',desc:tr('Detection of writing systems, languages and mathematical expressions.','Détection des systèmes d’écriture, des langues et des expressions mathématiques.','Riconoscimento dei sistemi di scrittura, delle lingue e delle espressioni matematiche.'),href:'https://pypi.org/project/multilang-probe/',credit:'Florian Cafiero'},
 {title:'SuperStyl',meta:'Python',desc:tr('Supervised stylometry and authorship studies.','Stylométrie supervisée et étude de l’attribution d’auteur.','Stilometria supervisionata e studi di attribuzione d’autore.'),href:links.github,credit:'Jean-Baptiste Camps, Théo Moins, Florian Cafiero'},
 {title:'stemmatology',meta:'R',desc:tr('Computer-assisted analysis of manuscript traditions and stemmata.','Analyse assistée par ordinateur des traditions manuscrites et des stemmas.','Analisi assistita delle tradizioni manoscritte e degli stemmi.'),href:'https://cran.r-project.org/package=stemmatology',credit:'Jean-Baptiste Camps, Florian Cafiero'}
];
export const engagement = [
 {title:tr('Journalistic investigations','Enquêtes journalistiques','Inchieste giornalistiche'),text:tr('Collaborations on authorship and forensic linguistics with journalists at The New York Times and NBC, including work on QAnon and other disputed identities.','Collaborations avec des journalistes du New York Times et de NBC autour de l’attribution d’auteur et de la linguistique forensique, notamment sur QAnon et d’autres identités controversées.','Collaborazioni con giornalisti del New York Times e di NBC sull’attribuzione d’autore e la linguistica forense, in particolare su QAnon e altre identità controverse.')},
 {title:tr('Media interviews and reporting','Interventions et couverture médiatique','Interviste e copertura mediatica'),text:tr('Research reported in French and international media, including BBC, The Guardian, Le Monde, El País, La Repubblica, Asahi Shimbun and other outlets.','Travaux présentés dans les médias français et internationaux, notamment la BBC, The Guardian, Le Monde, El País, La Repubblica, Asahi Shimbun et d’autres médias.','Ricerche presentate sui media francesi e internazionali, tra cui BBC, The Guardian, Le Monde, El País, La Repubblica, Asahi Shimbun e altre testate.')},
 {title:tr('A book on stylometry','Un ouvrage sur la stylométrie','Un libro sulla stilometria'),text:tr('Affaires de style, written with Jean-Baptiste Camps and published by Le Robert in 2022, presents the scientific study of style and its historical and forensic applications.','Affaires de style, écrit avec Jean-Baptiste Camps et publié au Robert en 2022, présente l’étude scientifique du style et ses applications historiques et judiciaires.','Affaires de style, scritto con Jean-Baptiste Camps e pubblicato da Le Robert nel 2022, presenta lo studio scientifico dello stile e le sue applicazioni storiche e forensi.')}
];
export const expertise = [
 {title:'Conseil scientifique de l’Éducation nationale (CSEN)',text:tr('Work on critical thinking, media literacy and educational inequalities since 2019.','Travaux sur l’esprit critique, l’éducation aux médias et les inégalités scolaires depuis 2019.','Lavori sul pensiero critico, l’educazione ai media e le disuguaglianze scolastiche dal 2019.')},
 {title:'MIVILUDES',text:tr('Research and public expertise on sectarian manipulation and the online presence of cultic groups.','Recherche et expertise publique sur les dérives sectaires et la présence en ligne des groupes sectaires.','Ricerca e consulenza istituzionale sulle derive settarie e la presenza online dei gruppi settari.')},
 {title:'CNCDH',text:tr('Co-rapporteur on the study of racism and antisemitism online.','Co-rapporteur sur l’étude du racisme et de l’antisémitisme en ligne.','Co-relatore dello studio sul razzismo e l’antisemitismo online.')}
];
export const news = [
 {date:tr('9 Dec 2026','9 déc. 2026','9 dic. 2026'),title:tr('“Le réel a-t-il raison des croyances ?”','« Le réel a-t-il raison des croyances ? »','« Le réel a-t-il raison des croyances ? »'),desc:tr('Opening lecture of the Sociology of Beliefs seminar, GEMASS, Sorbonne Université.','Séance inaugurale du séminaire Sociologie des croyances, GEMASS, Sorbonne Université.','Lezione inaugurale del seminario Sociologia delle credenze, GEMASS, Sorbonne Université.'),href:'https://hn.chartes.psl.eu/actualites/'},
 {date:tr('2026','2026','2026'),title:tr('EMNLP: HALvest-Contrastive','EMNLP : HALvest-Contrastive','EMNLP: HALvest-Contrastive'),desc:tr('A benchmark and retrieval-based approach to authorship attribution.','Un benchmark et une approche de l’attribution d’auteur fondée sur la recherche d’information.','Un benchmark e un approccio all’attribuzione d’autore basato sul reperimento dell’informazione.'),href:publications[0].href}
];
