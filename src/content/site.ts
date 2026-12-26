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
 description:tr('Artificial intelligence, computational humanities and computational social science','Intelligence artificielle, humanités computationnelles et sciences sociales computationnelles','Intelligenza artificiale, informatica umanistica e scienze sociali computazionali'),
 intro:tr(
 'My research lies at the intersection of artificial intelligence, digital humanities and computational social science. A common thread is the study of style: formal, linguistic and expressive patterns can help us identify authors, characterise texts and discourses, and understand cultural, social and political phenomena.',
 'Mes recherches se situent à la croisée de l’intelligence artificielle, des humanités numériques et des sciences sociales computationnelles. Le style en constitue un fil conducteur : les régularités formelles, linguistiques et expressives permettent d’étudier les auteurs, de caractériser les textes et les discours et, plus largement, de comprendre des phénomènes culturels, sociaux et politiques.',
 'La mia ricerca si colloca all’incontro tra intelligenza artificiale, informatica umanistica e scienze sociali computazionali. Lo studio dello stile ne costituisce un filo conduttore: le regolarità formali, linguistiche ed espressive permettono di studiare gli autori, caratterizzare testi e discorsi e, più in generale, comprendere fenomeni culturali, sociali e politici.'),
 bridge:tr(
 'I develop and evaluate computational methods for these questions, from stylometry and natural language processing to information retrieval and network analysis. The same perspective informs my work on literature, forensic linguistics, beliefs and controversies, and diplomatic negotiations.',
 'Je développe et évalue des méthodes computationnelles pour répondre à ces questions, de la stylométrie et du traitement automatique des langues à la recherche d’information et à l’analyse de réseaux. Cette perspective traverse mes travaux sur la littérature, la linguistique forensique, les croyances et les controverses, ainsi que les négociations diplomatiques.',
 'Sviluppo e valuto metodi computazionali per affrontare questi problemi, dalla stilometria e dall’elaborazione del linguaggio naturale al reperimento dell’informazione e all’analisi delle reti. Questa prospettiva attraversa le mie ricerche sulla letteratura, la linguistica forense, le credenze e le controversie, nonché i negoziati diplomatici.'),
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
 {id:'style',title:tr('Stylometry and authorship attribution','Stylométrie et attribution d’auteur','Stilometria e attribuzione d’autore'),
 desc:tr('How can linguistic regularities reveal authorship and individual styles?','Comment les régularités linguistiques permettent-elles de caractériser le style et d’étudier l’identité des auteurs ?','Come possono le regolarità linguistiche rivelare l’identità degli autori e gli stili individuali?'),
 detail:tr('I study stylistic variation, authorship verification and attribution, with applications to literary scholarship, forensic linguistics and psycholinguistics. A central methodological problem is distinguishing the authorial signal from topic, genre, period and other sources of variation.','J’étudie la variation stylistique, la vérification et l’attribution d’auteur, avec des applications aux études littéraires, à la linguistique forensique et à la psycholinguistique. Un problème méthodologique central consiste à distinguer le signal propre à l’auteur du sujet, du genre, de l’époque et des autres sources de variation.','Studio la variazione stilistica, la verifica e l’attribuzione d’autore, con applicazioni alla letteratura, alla linguistica forense e alla psicolinguistica. Una questione metodologica centrale è distinguere il segnale autoriale dal tema, dal genere, dall’epoca e dalle altre fonti di variazione.')},
 {id:'culture',title:tr('Computational humanities','Humanités computationnelles','Scienze umane computazionali'),
 desc:tr('Modelling texts, cultural forms and the transmission of knowledge.','Modéliser les textes, les formes culturelles et la transmission des savoirs.','Modellare i testi, le forme culturali e la trasmissione dei saperi.'),
 detail:tr('My work ranges from computational philology and language change to the study of literary forms and the extraction of information from historical documents. I am interested in how computational methods can support interpretation rather than replace it.','Mes travaux vont de la philologie computationnelle et de l’évolution des langues à l’étude des formes littéraires et à l’extraction d’information dans les documents historiques. Je m’intéresse à la manière dont les méthodes computationnelles peuvent éclairer l’interprétation des corpus, et non s’y substituer.','Le mie ricerche spaziano dalla filologia computazionale e dal cambiamento linguistico allo studio delle forme letterarie e all’estrazione di informazioni dai documenti storici. Mi interessa come i metodi computazionali possano sostenere l’interpretazione dei corpora senza sostituirla.')},
 {id:'beliefs',title:tr('Sociology of beliefs','Sociologie des croyances','Sociologia delle credenze'),
 desc:tr('Understanding how beliefs form, circulate, persist and change.','Comprendre comment les croyances se forment, circulent, persistent et évoluent.','Comprendere come le credenze si formano, circolano, persistono e cambiano.'),
 detail:tr('Using surveys, digital traces, text analysis and social networks, I study controversies, conspiracy beliefs, disinformation and the dynamics of vaccine debates. I am particularly interested in the mechanisms linking social and individual belief structures.','À partir d’enquêtes, de traces numériques, d’analyses textuelles et de réseaux sociaux, j’étudie les controverses, les croyances complotistes, la désinformation et les débats sur la vaccination. Je m’intéresse notamment aux mécanismes qui relient les structures collectives et individuelles de croyances.','Attraverso indagini, tracce digitali, analisi testuale e reti sociali, studio controversie, credenze complottiste, disinformazione e dibattiti sulla vaccinazione. Mi interessano in particolare i meccanismi che collegano le strutture collettive e individuali delle credenze.')},
 {id:'diplomacy',title:tr('Computational diplomacy','Diplomatie computationnelle','Diplomazia computazionale'),
 desc:tr('Analysing multilateral negotiations and political discourse through historical and contemporary sources.','Analyser les négociations multilatérales et les discours politiques, à partir de sources historiques et contemporaines.','Analizzare i negoziati multilaterali e i discorsi politici attraverso fonti storiche e contemporanee.'),
 detail:tr('I investigate how computational methods can help study the dynamics of international negotiations, political language and the institutions of multilateralism. My work includes climate negotiations and the archival record of international organisations.','J’étudie comment les méthodes computationnelles peuvent éclairer les dynamiques des négociations internationales, le langage politique et les institutions du multilatéralisme. Mes recherches portent notamment sur les négociations climatiques et les archives des organisations internationales.','Studio come i metodi computazionali possano chiarire le dinamiche dei negoziati internazionali, il linguaggio politico e le istituzioni del multilateralismo. Le mie ricerche riguardano, tra l’altro, i negoziati climatici e gli archivi delle organizzazioni internazionali.')},
 {id:'methods',title:tr('AI, NLP and information retrieval','IA, TAL et recherche d’information','IA, elaborazione del linguaggio e reperimento dell’informazione'),
 desc:tr('Developing and evaluating methods for complex corpora, from representations of language to retrieval and agentic systems.','Développer et évaluer des méthodes pour les corpus complexes, des représentations linguistiques à la recherche d’information et aux systèmes agentiques.','Sviluppare e valutare metodi per corpora complessi, dalle rappresentazioni linguistiche al reperimento dell’informazione e ai sistemi agentici.'),
 detail:tr('Across these domains I develop and evaluate machine-learning methods for language, document analysis, retrieval and multimodal data, with attention to the validity of representations, robustness and traceability of evidence.','Transversalement, je développe et évalue des méthodes d’apprentissage pour le langage, l’analyse documentaire, la recherche d’information et les données multimodales, avec une attention particulière à la validité des représentations, à la robustesse et à la traçabilité des résultats.','Trasversalmente sviluppo e valuto metodi di apprendimento automatico per il linguaggio, l’analisi documentale, il reperimento dell’informazione e i dati multimodali, con attenzione alla validità delle rappresentazioni, alla robustezza e alla tracciabilità dei risultati.')}
];
export const publications = [
 {year:2026,title:'HALvest-Contrastive: Retrieval-like Authorship Attribution with Patch-level Late Interaction',authors:'Francis Kulumba, Wissam Antoun, Guillaume Vimont, Laurent Romary, Florian Cafiero',venue:'EMNLP 2026',areas:['style','methods'],href:'https://aclanthology.org/2026.emnlp-main.2660/',kind:'conference'},
 {year:2026,title:'TRACE: Accountable Agentic Retrieval for Source Discovery in Digital Archives',authors:'Donghan Bian, Marie Puren, Florian Cafiero',venue:'CIKM 2026 · arXiv',areas:['culture','methods'],href:'https://arxiv.org/abs/2609.19897',kind:'conference'},
 {year:2026,title:'Hybrid Metadata Extraction from League of Nations Index Cards: From Feasibility Study to Archival System Integration',authors:'Florian Cafiero, Grégoire Mallard',venue:'DCMI 2026',areas:['culture','diplomacy','methods'],href:'https://dcpapers.dublincore.org/article/952626519',kind:'conference'},
 {year:2024,title:'Harnessing Linguistic Analysis for ADHD Diagnosis Support: A Stylometric Approach to Self-Defining Memories',authors:'Florian Cafiero, Simon Gabay, Jaime Barrios Rudloff, Martin Debbané',venue:'RaPID 5 @ LREC-COLING 2024',areas:['style','methods'],href:'https://aclanthology.org/2026.emnlp-main.2660/',kind:'conference'},
 {year:2023,title:'Datafying diplomacy: How to enable the computational analysis and support of international negotiations',authors:'Florian Cafiero',venue:'Journal of Computational Science',areas:['diplomacy','methods'],href:'https://doi.org/10.1016/j.jocs.2023.102056',kind:'article'},
 {year:2023,title:'Who could be behind QAnon? Authorship attribution with supervised machine-learning',authors:'Florian Cafiero, Jean-Baptiste Camps',venue:'Digital Scholarship in the Humanities',areas:['style','beliefs'],href:'https://arxiv.org/abs/2303.02078',kind:'article'},
 {year:2022,title:'Affaires de style : du cas Molière à l’affaire Grégory, la stylométrie mène l’enquête',authors:'Florian Cafiero, Jean-Baptiste Camps',venue:'Le Robert',areas:['style','culture'],href:'https://psl.eu/agenda/affaires-de-style',kind:'book'},
 {year:2021,title:'“I’m not an antivaxxer, but…”: Spurious and authentic diversity among vaccine critical activists',authors:'Florian Cafiero, Paul Guille-Escuret, Jeremy K. Ward',venue:'Social Networks',areas:['beliefs'],href:'https://doi.org/10.1016/j.socnet.2020.11.004',kind:'article'},
 {year:2019,title:'Why Molière most likely did write his plays',authors:'Florian Cafiero, Jean-Baptiste Camps',venue:'Science Advances',areas:['style','culture'],href:'https://doi.org/10.1126/sciadv.aax5489',kind:'article'}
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
