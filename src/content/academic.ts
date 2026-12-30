import {tr, type Lang} from './site';
import communicationRecords from './communications.json';

export type ConferenceContribution={title:string;href:string};
export type CommunicationItem={title:string;href:string;contributions?:ConferenceContribution[]};
export const communications: {id:string;years:{year:number;items:CommunicationItem[]}[]} = communicationRecords;
export const academicUi={
 talks:tr('Conference papers and invited talks','Communications et conférences invitées','Comunicazioni e conferenze su invito'),
 conferences:tr('Conferences, workshops and tutorials','Colloques, ateliers et tutoriels','Convegni, workshop e tutorial'),
 talksIntro:tr(
  'In computer science, my research has been presented at EMNLP, CIKM, ESWC and LREC, and at ACL and EACL workshops; in digital humanities, at Digital Humanities (DH), CHR, EADH and DH Benelux; and in the social sciences, at IC2S2 (MIT), Sunbelt, the French Sociological Association congress and the Climate Change Social Science Network conference at Brown University. I have also given invited talks at Harvard, Oxford, Columbia, Johns Hopkins, University College London, UCLA, New York University, ETH Zürich and the University of Tokyo.',
  'En informatique, mes travaux ont notamment été présentés à EMNLP, CIKM, ESWC et LREC, ainsi que dans des ateliers d’ACL et d’EACL ; en humanités numériques, à Digital Humanities (DH), CHR, EADH et DH Benelux ; en sciences sociales, à IC2S2 (MIT), Sunbelt, au congrès de l’Association française de sociologie et à la conférence du Climate Change Social Science Network à Brown University. J’ai par ailleurs été invité à donner des conférences à Harvard, Oxford, Columbia, Johns Hopkins, University College London, UCLA, New York University, ETH Zürich et à l’université de Tokyo.',
  'In informatica, i miei lavori sono stati presentati in particolare a EMNLP, CIKM, ESWC e LREC, nonché a workshop di ACL ed EACL; nell’informatica umanistica, a Digital Humanities (DH), CHR, EADH e DH Benelux; nelle scienze sociali, a IC2S2 (MIT), Sunbelt, al congresso dell’Associazione francese di sociologia e alla conferenza del Climate Change Social Science Network alla Brown University. Ho inoltre tenuto conferenze su invito a Harvard, Oxford, Columbia, Johns Hopkins, University College London, UCLA, New York University, ETH Zürich e all’Università di Tokyo.'
 ),
 internshipOrigin:tr('Home institution','Établissement d’origine','Istituzione di provenienza'),
 internshipHost:tr('Host institution','Structure d’accueil','Istituzione ospitante'),
 invited:tr('Invited talks','Conférences invitées','Conferenze su invito'),
 scheduled:tr('Scheduled','À venir','In programma'),
 older:tr('Earlier years','Années antérieures','Anni precedenti'),
 service:tr('Academic service','Responsabilités scientifiques','Responsabilità scientifiche'),
 visits:tr('Research visits','Séjours de recherche','Soggiorni di ricerca'),
 review:tr('Editorial and reviewing activities','Activités éditoriales et d’évaluation','Attività editoriali e di revisione'),
 committees:tr('Programme committees','Comités de programme','Comitati di programma'),
 journals:tr('Journal reviewing','Évaluation pour les revues','Revisione per riviste'),
 courses:tr('Course content','Contenu des enseignements','Contenuti dei corsi'),
 otherCourses:tr('Other and previous courses','Autres enseignements et enseignements antérieurs','Altri corsi e corsi precedenti'),
 qualification:tr('Qualified by the Conseil national des universités in computer science (27) and sociology (19).','Qualifié par le Conseil national des universités en informatique (27) et en sociologie (19).','Abilitato dal Conseil national des universités in informatica (27) e sociologia (19).'),
 jury:tr('Juries and doctoral committees','Jurys et comités de suivi doctoral','Commissioni di dottorato'),
 masterJury:tr('Master’s thesis committees','Jurys de mémoires','Commissioni di tesi di master'),
 admissions:tr('Admissions committees','Jurys d’admission','Commissioni di ammissione'),
 internships:tr('Research internships','Stages de recherche','Tirocini di ricerca'),
 archive:tr('Earlier supervision and other programmes','Autres formations et encadrements antérieurs','Altri corsi di laurea e supervisioni precedenti'),
 chair:tr('Chair','Présidence du jury','Presidente della commissione'),
 member:tr('Committee member','Membre du jury','Membro della commissione'),
 waiting:tr('Defence forthcoming','Soutenance à venir','Discussione da svolgere')
};
export const visits=[
 {year:'2026',institution:'Geneva Graduate Institute · CDHM',role:tr('Visiting professor · autumn · invited by Grégoire Mallard','Professeur invité · automne · invitation de Grégoire Mallard','Professore invitato · autunno · su invito di Grégoire Mallard')},
 {year:'2025',institution:'Geneva Graduate Institute · CDHM',role:tr('Visiting fellow · autumn · invited by Grégoire Mallard','Chercheur invité · automne · invitation de Grégoire Mallard','Ricercatore invitato · autunno · su invito di Grégoire Mallard')},
 {year:'2024',institution:'Aalto University · Department of Computer Science',role:tr('Visiting scholar · spring · invited by Eero Hyvönen','Chercheur invité · printemps · invitation d’Eero Hyvönen','Ricercatore invitato · primavera · su invito di Eero Hyvönen')},
 {year:'2022',institution:'Columbia University · INCITE',role:tr('Visiting scholar · spring · invited by Peter Bearman','Chercheur invité · printemps · invitation de Peter Bearman','Ricercatore invitato · primavera · su invito di Peter Bearman')}
];
export const service=[
 {title:'Humanistica',href:'https://www.humanisti.ca/',text:tr('Vice-president of the French-speaking digital humanities association','Vice-président de l’association francophone des humanités numériques','Vicepresidente dell’associazione francofona di informatica umanistica')},
 {title:'From bills to bytes: Computational Analyses of Parliamentary and International Organizations Data',href:'https://floriancafiero.github.io/from-bills-to-bytes/',text:tr('Co-organiser · Université PSL, 2025','Co-organisation · Université PSL, 2025','Co-organizzazione · Université PSL, 2025')},
 {title:'Computational Humanities Research (CHR)',href:'https://2023.computational-humanities-research.org/',text:tr('Co-organiser and best paper award committee · EPITA, 2023','Co-organisation et jury du meilleur article · EPITA, 2023','Co-organizzazione e commissione per il miglior articolo · EPITA, 2023')},
 {title:'LLMs for the Analysis of Large Literary Corpora',href:'https://workshop-llms4cls.github.io/',text:tr('Co-organiser · ENS, 2023','Co-organisation · ENS, 2023','Co-organizzazione · ENS, 2023')},
 {title:'Digital Humanities / Artificial Intelligence (DHAI)',href:'https://dhai-seminar.github.io/',text:tr('Scientific committee · ENS, since 2023','Comité scientifique · ENS, depuis 2023','Comitato scientifico · ENS, dal 2023')},
 {title:'OpenMethods — DARIAH',href:'https://openmethods.dariah.eu/who-we-are/',text:tr('Editorial team · since 2019','Équipe éditoriale · depuis 2019','Redazione · dal 2019')},
 {title:'Biblissima+',href:'https://projet.biblissima.fr/fr',text:tr('Member of cluster 7 · ancient written cultures','Membre du cluster 7 · cultures écrites anciennes','Membro del cluster 7 · culture scritte antiche')}
];
export const programmeCommittees=[
 'EACL (2023, 2024)','CVPR (2026)','International Semantic Web Conference (2026)','CLiC-it (2023)','Digital Humanities (2018–2020, 2023–2026)','ACH (2019, 2021)','EADH (2021, 2026)','DH Benelux (2023–2026)','Computational Humanities Research (2023–2025)','Humanistica (2025, 2026)'
];
export const journals=['AI & Society','Computational Humanities Research','Digital Humanities Quarterly','Digital Scholarship in the Humanities','European Journal of Sociology','Frontiers in Political Science','Frontiers in Psychology','Frontiers in Psychiatry','Frontiers in Public Health','Human Vaccines & Immunotherapeutics','International Journal of Psychology','Journal of Computational Science','Journal of Medical Internet Research','JMIR Formative Research','JMIR Public Health and Surveillance','Journal of the Royal Statistical Society: Series A','Magazén','Media and Communication','PLOS ONE','PLOS Computational Biology','Politique Américaine','Research & Politics','Scientific Reports','Social Science & Medicine','Vaccine'];
export const courseDetails=[
 {title:tr('Quantitative methods for the humanities and social sciences','Méthodes quantitatives en SHS','Metodi quantitativi per le scienze umane e sociali'),institution:'M1 · Master Humanités numériques, PSL',body:tr('Quantitative approaches to research questions in the humanities and social sciences: correlation and regression, time series, agent-based models, AI and an introduction to cliometrics.','Comment mobiliser les méthodes quantitatives pour traiter des questions de recherche en SHS : corrélations et régressions, séries temporelles, modèles multi-agents, IA et introduction à la cliométrie.','Come applicare i metodi quantitativi a domande di ricerca nelle scienze umane e sociali: correlazioni e regressioni, serie temporali, modelli multiagente, IA e introduzione alla cliometria.')},
 {title:tr('Computational Literary Studies','Computational Literary Studies','Studi letterari computazionali'),institution:'M1 · ENS–PSL / Master Humanités numériques',body:tr('From lexical, syntactic and rhythmic analysis to literary themes, authorial style and narrative structures. The course combines theory and practice to assess what computational tools, including language models, can and cannot tell us about literature.','Du lexique, de la syntaxe et du rythme à l’étude des thèmes, du style d’un auteur et des structures narratives. Le cours articule théorie et pratique pour apprécier les apports et les limites des outils computationnels, notamment des modèles de langue, en littérature.','Dal lessico, dalla sintassi e dal ritmo allo studio dei temi, dello stile d’autore e delle strutture narrative. Il corso combina teoria e pratica per valutare contributi e limiti degli strumenti computazionali, inclusi i modelli linguistici, negli studi letterari.')},
 {title:tr('Computational Philology','Philologie computationnelle','Filologia computazionale'),institution:'M2 · ENC / ENS / EPHE · PSL',body:tr('Taught with Jean-Baptiste Camps since 2014. My part focuses on stylometry: linguistic features, corpus size and homogeneity, distances between styles, unsupervised learning and supervised attribution, with practical work in R.','Cours partagé avec Jean-Baptiste Camps depuis 2014. Mes interventions portent surtout sur la stylométrie : traits linguistiques, taille et homogénéité des corpus, distances entre styles, apprentissage non supervisé et attribution supervisée, avec des travaux pratiques en R.','Corso condiviso con Jean-Baptiste Camps dal 2014. La mia parte riguarda soprattutto la stilometria: tratti linguistici, dimensione e omogeneità dei corpora, distanze tra stili, apprendimento non supervisionato e attribuzione supervisionata, con esercitazioni in R.')},
 {title:tr('Artificial intelligence for cultural heritage','Intelligence artificielle pour le patrimoine','Intelligenza artificiale per il patrimonio culturale'),institution:'Master TNAH · École nationale des chartes – PSL',body:tr('Machine learning for digitisation and heritage data: computer vision (YOLOv8, HTR/OCR), audiovisual archives and speech-to-text (Whisper), large language models for annotation and retrieval-augmented generation.','Apprentissage automatique appliqué à la numérisation et aux données patrimoniales : vision par ordinateur (YOLOv8, HTR/OCR), archives audiovisuelles et transcription (Whisper), grands modèles de langue pour l’annotation et la génération augmentée par recherche documentaire (RAG).','Apprendimento automatico applicato alla digitalizzazione e ai dati del patrimonio: visione artificiale (YOLOv8, HTR/OCR), archivi audiovisivi e trascrizione (Whisper), modelli linguistici per l’annotazione e la generazione con recupero di informazioni (RAG).')},
 {title:tr('Digital methods and curation','Méthodes numériques et patrimoine','Metodi digitali e patrimonio'),institution:'École nationale des chartes – PSL · Archivistes paléographes',body:tr('Network science from discrete mathematics to modelling archival evidence with Gephi and R (statnet/ergm). Case studies address questions from heritage institutions; in 2023–2024, students worked with the Institutional Memory Section of the UN archives in Geneva.','Introduction aux réseaux, des mathématiques discrètes à la modélisation de données archivistiques avec Gephi et R (statnet/ergm). Les cas pratiques répondent à des questions d’institutions patrimoniales : en 2023–2024, les étudiants ont travaillé sur une question des archives des Nations Unies à Genève.','Introduzione alle reti, dalla matematica discreta alla modellazione di dati archivistici con Gephi e R (statnet/ergm). I casi pratici affrontano questioni di istituzioni del patrimonio: nel 2023–2024 gli studenti hanno lavorato su un problema degli archivi delle Nazioni Unite a Ginevra.')}
];
export const otherTeaching=[
 {institution:'CUSO · Université de Genève, Geneva Graduate Institute, Lausanne, Fribourg, Neuchâtel',title:tr('Statistics with R (since 2023)','Statistiques avec R (depuis 2023)','Statistica con R (dal 2023)'),body:tr('Doctoral training in R, data wrangling, statistics, mapping, text mining and network analysis.','Formation doctorale à R, à la préparation des données, aux statistiques, à la cartographie, à la fouille de textes et à l’analyse de réseaux.','Formazione dottorale in R, preparazione dei dati, statistica, cartografia, text mining e analisi di rete.')},
 {institution:'Università degli Studi di Napoli Federico II',title:tr('Computational analysis of style (2024)','Analyse computationnelle du style (2024)','Analisi computazionale dello stile (2024)'),body:tr('Recent advances in computational stylistics.','Avancées récentes en stylistique computationnelle.','Sviluppi recenti della stilistica computazionale.')},
 {institution:'Sorbonne Université',title:tr('Stylometry and authorship attribution (2023)','Stylométrie et attribution d’auteur (2023)','Stilometria e attribuzione d’autore (2023)'),body:tr('Introduction for graduate students in literature and history using R and Python.','Initiation pour des étudiants en littérature et en histoire, avec R et Python.','Introduzione per studenti di letteratura e storia, con R e Python.')},
 {institution:'CUSO · Universités romandes / Geneva Graduate Institute',title:tr('Computational studies of style (2023)','Étude computationnelle du style (2023)','Studi computazionali dello stile (2023)'),body:tr('Doctoral lectures on forensic linguistics, literature and history, and social science.','Formation doctorale : linguistique judiciaire, littérature et histoire, sciences sociales.','Formazione dottorale: linguistica forense, letteratura e storia, scienze sociali.')},
 {institution:'Université de Genève',title:tr('Data visualisation (2020–2021)','Visualisation de données (2020–2021)','Visualizzazione dei dati (2020–2021)'),body:tr('Dimensionality reduction (PCA, factor analysis, MDS, t-SNE) and hierarchical clustering.','Réduction dimensionnelle (ACP, analyse factorielle, MDS, t-SNE) et classification hiérarchique.','Riduzione dimensionale (PCA, analisi fattoriale, MDS, t-SNE) e clustering gerarchico.')},
 {institution:'Université Paris-Dauphine – PSL',title:tr('Computational Law (2024–2025)','Computational Law (2024–2025)','Diritto computazionale (2024–2025)'),body:tr('Graduate and faculty training.','Formation pour les étudiants de master et les enseignants.','Formazione per studenti di master e docenti.')},
 {institution:'CPES · Lycée Henri-IV / PSL',title:tr('Introduction to digital humanities','Introduction aux humanités numériques','Introduzione all’informatica umanistica'),body:tr('Interdisciplinary undergraduate programme.','Formation pluridisciplinaire de licence.','Corso interdisciplinare di laurea.')},
 {institution:'Université d’Orléans',title:tr('Quantitative methods for text analysis (2019)','Méthodes quantitatives pour l’analyse de textes (2019)','Metodi quantitativi per l’analisi testuale (2019)'),body:tr('Master’s students in literature.','Master de littérature.','Master in letteratura.')},
 {institution:'Sorbonne Université · Université Paris-Panthéon-Assas · École Centrale Paris · Lycée Montaigne',title:tr('Earlier teaching assistantships','Enseignements antérieurs','Precedenti attività didattiche'),body:tr('Economics, mathematics and analysis, and economic and historical analysis of contemporary societies (CPGE).','Économie, mathématiques et analyse, analyse économique et historique des sociétés contemporaines (CPGE).','Economia, matematica e analisi, analisi economica e storica delle società contemporanee (CPGE).')}
];
export const archivedStudents=[
 {year:2025,level:'M2 · TNAH',name:'J. Benguigui',title:'Graphes et intelligence artificielle : mener un projet de gestion des connaissances à l’agence spatiale européenne'},
 {year:2025,level:'M1 · HN',name:'Chloé Jollivet-Courtois',title:''},
 {year:2024,level:'M2 · TNAH',name:'S. Marcq',title:'Des usages archivistiques pour l’intelligence artificielle : le cas de l’automatisation de l’inventaire des archives à la Chambre des députés du Grand-Duché de Luxembourg'},
 {year:2024,level:'M1 · HN',name:'Alexandre Lionnet-Rollin',title:''},
 {year:2024,level:'M1 · HN',name:'Donghan Bian',title:''},
 {year:2024,level:'M1 · HN',name:'A. Salvador',title:''},
 {year:2023,level:'M1 · HN',name:'Yaelle Zribi',title:'Variations des choix de composition d’autrices d’essais vidéo critiques publiés sur YouTube'},
 {year:2023,level:'M1 · HN',name:'A. Escoda',title:'Le traitement du boulangisme par la presse française – Étude de cas à travers l’OCR du quotidien Le Matin au cours de l’année 1887'},
 {year:2023,level:'M1 · HN',name:'Romain Verny',title:'Communication et stratégie militante de l’extrême-droite française en ligne : l’exemple de la dissolution de Génération Identitaire'},
 {year:2020,level:'M1 · HN',name:'Tanguy Ruault',title:'La construction médiatique de l’espace public français – l’exemple de Twitter'}
];
export const masterJuries=[
 {year:2024,level:'M1 · ENS Paris-Saclay',name:'E. Caballé',title:'Étude des rapports entre journalistes et enquêteurs, juristes et chercheurs vis-à-vis des techniques d’OSINT pour lutter contre la désinformation sur les réseaux sociaux.',chair:false},
 {year:2023,level:'M2 · HN',name:'M. L. Lopez',title:'Décrire son travail, écrire sa condition – Femmes et hommes domestiques dans la presse d’annonces (Paris, Lyon, Bordeaux, 1750–1815)',chair:true},
 {year:2023,level:'M2 · Cogmaster',name:'J. Bollée',title:'Mind telling? Investigating variations in mind-mindedness across cultures using the medium of fictions',chair:false},
 {year:2023,level:'M2 · HN',name:'V. Sarbach',title:'',chair:true},
 {year:2023,level:'M2 · HN',name:'Z. Leveque',title:'Dynamique de la passion : le motif de l’amour dans les textes XVIIe et XIXe siècles',chair:true},
 {year:2023,level:'M2 · HN',name:'L.-F. Franchet d’Espérey',title:'Le pamphlet, un genre littéraire ? Étude textométrique du genre pamphlétaire',chair:true},
 {year:2023,level:'M2 · HN',name:'C. Perrault',title:'Détecter et quantifier l’agentivité dans la langue – Une perspective évolutionnaire',chair:true},
 {year:2020,level:'M2 · HN',name:'G. Elgarrista',title:'Approches de la correspondance de Claude Debussy à partir des outils numériques : analyse de réseaux et analyse lexicale',chair:true},
 {year:2020,level:'M1 · HN',name:'A. Jeanrenaud',title:'Les artistes contemporains et leurs œuvres sur les réseaux sociaux – Une nouvelle source pour l’Histoire de l’Art ?',chair:false}
];
export const internships=[
 {year:2024,name:'T. Czarnecki',origin:'ENSAE',host:'École nationale des chartes – PSL',title:''},
 {year:2024,name:'U. Sahu',origin:'Indian Institute of Technology Madras',host:'École nationale des chartes – PSL',title:''},
 {year:2024,name:'Z. Eberstadt',origin:'Johns Hopkins University',host:'École nationale des chartes – PSL',title:'Forensic linguistics and transcribed spoken text'},
 {year:2024,name:'E. Cabalé',origin:'ENS Paris-Saclay',host:'École nationale des chartes – PSL',title:'Vote virtuel, doute réel ?'},
 {year:2021,name:'L. Pérochaud',origin:'EPITECH',host:'MIVILUDES / GEMASS',title:'Les dérives sectaires en ligne'}
];
