import { tr } from './site';

export const homeUi = {
  lead: tr(
    'I study what our ways of writing and speaking reveal beyond what is explicitly said: the imprint of an author, the boundaries of a group, or the disagreements that diplomatic conventions tend to conceal.',
    'J’étudie ce que les manières de dire révèlent au-delà du propos explicite : l’empreinte d’un auteur, les frontières d’un groupe, les désaccords que les conventions diplomatiques tendent à masquer.',
    'Studio ciò che i modi di scrivere e parlare rivelano al di là di quanto è detto esplicitamente: l’impronta di un autore, i confini di un gruppo, i disaccordi che le convenzioni diplomatiche tendono a celare.'
  ),
  approach: tr(
    'Drawing on artificial intelligence, digital humanities and sociology, I develop methods to identify and interpret these linguistic clues.',
    'À la croisée de l’intelligence artificielle, des humanités numériques et de la sociologie, je développe des méthodes pour repérer et interpréter ces indices linguistiques.',
    'All’incrocio tra intelligenza artificiale, informatica umanistica e sociologia, sviluppo metodi per individuare e interpretare questi indizi linguistici.'
  ),
  role: tr(
    'Associate Professor of AI for the Humanities and Social Sciences',
    'Maître de conférences en IA pour les sciences humaines et sociales',
    'Docente e ricercatore in IA per le scienze umane e sociali'
  ),
  associate: tr('Research associate','Chercheur associé','Ricercatore associato'),
  affiliate: tr('Research affiliate','Chercheur affilié','Ricercatore affiliato'),
  research: tr('Research','Recherches','Ricerche'),
  methods: tr(
    'These questions often call for new methods — from encoding interviews and making archival sources searchable to designing stylometric models and evaluating retrieval systems. I develop the tools as part of the research itself.',
    'Ces questions appellent souvent des méthodes nouvelles : encoder des entretiens, rendre des archives interrogeables, concevoir des modèles stylométriques ou évaluer des systèmes de recherche d’information. Je développe ces outils au fil des recherches.',
    'Queste domande richiedono spesso nuovi metodi: codificare interviste, rendere interrogabili gli archivi, sviluppare modelli stilometrici o valutare sistemi di recupero delle informazioni. Sviluppo questi strumenti nel corso stesso della ricerca.'
  ),
  methodCaption: tr('Comparing documents for authorship attribution','Comparer des documents pour l’attribution d’auteur','Confrontare documenti per l’attribuzione d’autore'),
  moreResearch: tr('All research','Toutes mes recherches','Tutte le ricerche'),
  allMedia: tr('Media and expertise','Médias et expertise','Media e consulenza'),
  press: tr('In the media','Dans les médias','Nei media'),
  bio: tr('Background and affiliations','Parcours','Percorso'),
  news: tr('News','Actualités','Notizie'),
  selected: tr('Recent publications','Publications récentes','Pubblicazioni recenti'),
} as const;

export const homeFeatures = [
 {
   id:'style', file:'moliere-excerpt.png',
   description:tr(
    'From the Molière controversy to QAnon, authorship attribution helps distinguish the individual imprint from the conventions of an era or genre.',
    'De Molière à QAnon, l’attribution d’auteur permet d’interroger ce qui, dans les manières d’écrire, relève de l’individu ou des conventions d’une époque et d’un genre.',
    'Da Molière a QAnon, l’attribuzione d’autore aiuta a distinguere ciò che, nei modi di scrivere, è proprio dell’individuo dalle convenzioni di un’epoca e di un genere.'
   ),
   caption:tr('Stylistic clustering of seventeenth-century plays (detail)','Classification stylistique de pièces du XVIIᵉ siècle (détail)','Classificazione stilistica di opere del Seicento (dettaglio)'),
   source:'Science Advances · 2019',
 },
 {
   id:'discourse', file:'vaccine-excerpt.png',
   description:tr(
    'Analysing language and networks in public controversies reveals patterns of proximity and opposition not apparent in their declared positions alone.',
    'En analysant les discours et les réseaux des controverses publiques, je cherche à faire apparaître des proximités et des oppositions que les prises de position affichées ne suffisent pas à saisir.',
    'Analizzando i discorsi e le reti delle controversie pubbliche, cerco di far emergere vicinanze e opposizioni che le sole posizioni dichiarate non consentono di cogliere.'
   ),
   caption:tr('Thematic clusters in vaccine criticism (detail)','Classes thématiques de la critique vaccinale (détail)','Classi tematiche della critica vaccinale (dettaglio)'),
   source:'Social Networks · 2021',
 },
 {
   id:'diplomacy', file:'league-index-card.jpg',
   description:tr(
    'From the League of Nations to contemporary negotiations, I study how institutional and linguistic conventions help express, soften or conceal disagreement.',
    'De la Société des Nations aux négociations contemporaines, j’étudie la façon dont les conventions institutionnelles et linguistiques permettent d’exprimer, d’atténuer ou de dissimuler les désaccords.',
    'Dalla Società delle Nazioni ai negoziati contemporanei, studio come le convenzioni istituzionali e linguistiche consentano di esprimere, attenuare o celare i disaccordi.'
   ),
   caption:tr('Annotated League of Nations archival index card','Fiche annotée des archives de la Société des Nations','Scheda annotata degli archivi della Società delle Nazioni'),
   source:'DCMI · 2026',
 },
] as const;
