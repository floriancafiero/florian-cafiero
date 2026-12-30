import { expertise, tr, type Lang } from './site';
import source from './media-links.json';

type Tri = Record<Lang,string>;
type MediaLink = {label:string, href:string};
export type Clipping = {file:string,width:number,height:number,credit:string,alt:Tri,href?:string};
type Topic = {title:Tri,text:Tri,links:MediaLink[],figure?:Clipping};
type MediaGroup = {id:string,title:Tri,topics:Topic[],figure?:Clipping};
const refs=(group:number,indices:number[]):MediaLink[]=>indices.map(i=>source[group][i]);
const range=(start:number,end:number)=>Array.from({length:end-start},(_,i)=>start+i);
const clipping=(file:string,width:number,height:number,credit:string,alt:Tri,href?:string):Clipping=>({file,width,height,credit,alt,href});
const topic=(title:Tri,text:Tri,links:MediaLink[],more:MediaLink[]=[],figure?:Clipping):Topic=>({title,text,links:[...links,...more],figure});

export const mediaGroups:MediaGroup[]=[
 {id:'stylometry',title:tr('Stylometry and the study of writing','Stylométrie et étude de l’écriture','Stilometria e studio della scrittura'),
 topics:[
  topic(tr('Did Molière write his own plays?','Molière a-t-il écrit ses pièces ?','Molière ha scritto le proprie opere?'),
  tr('Our study with Jean-Baptiste Camps on the authorship of Molière’s plays received extensive international coverage. I discussed the methods and findings in scientific publications, newspapers, radio and television, including Science, The Guardian, El País and Deutschlandfunk. The research was also reported in La Repubblica and featured in France 3’s Secrets d’Histoire and France 5’s C Jamy.',
  'Notre étude avec Jean-Baptiste Camps sur la paternité des comédies de Molière a suscité une importante couverture internationale. J’ai eu l’occasion d’en expliquer les méthodes et les résultats dans la presse scientifique et généraliste, à la radio et à la télévision, notamment dans Science, The Guardian, El País et sur Deutschlandfunk. Ces travaux ont aussi été relayés dans La Repubblica et présentés dans Secrets d’Histoire (France 3) et C Jamy (France 5).',
  'Il nostro studio con Jean-Baptiste Camps sulla paternità delle commedie di Molière ha ricevuto ampia attenzione internazionale. Ne ho illustrato i metodi e i risultati sulla stampa scientifica e generalista, alla radio e in televisione, tra cui Science, The Guardian, El País e Deutschlandfunk. La ricerca è stata ripresa anche da La Repubblica e presentata nei programmi Secrets d’Histoire (France 3) e C Jamy (France 5).'),
  refs(0,[0,1,2,4,9]),refs(0,[13,25,26,27,3,5,6,7,8,10,11,12,14,15,16,17,18,19,20,21,22,23,24,28,29,30,31,32,33]),
  clipping('science-moliere.png',482,223,'Science · 2019',tr('Science headline on the authorship of Molière’s plays','Titre de Science consacré à la paternité des pièces de Molière','Titolo di Science sulla paternità delle opere di Molière'),source[0][0].href)),
  topic(tr('Affaires de style','Affaires de style','Affaires de style'),
  tr('The publication of our book on stylometry, from literary attribution to forensic applications, prompted interviews on RFI and ARTE and in the print press. The book was also reviewed in Le Monde, on France Inter and elsewhere, including Science et Univers and La Voix du Nord.',
  'À l’occasion de la parution d’Affaires de style, notre ouvrage sur la stylométrie, de l’attribution littéraire aux applications judiciaires, j’ai présenté cette discipline sur RFI et ARTE ainsi que dans la presse. Le livre a également fait l’objet de recensions dans Le Monde, sur France Inter, dans Science et Univers et La Voix du Nord.',
  'In occasione dell’uscita di Affaires de style, il nostro libro sulla stilometria, dall’attribuzione letteraria alle applicazioni forensi, ho presentato la disciplina su RFI e ARTE e sulla stampa. Il libro è stato recensito anche su Le Monde, France Inter, Science et Univers e La Voix du Nord.'),
  refs(0,[34,35,36,37,38]),refs(0,[39,40,41,42]),
  clipping('france-inter-affaires-style.webp',680,252,'France Inter · 2022',tr('France Inter’s Les 80 secondes segment on Affaires de style','France Inter : Les 80 secondes consacrées à Affaires de style','France Inter: Les 80 secondes dedicati ad Affaires de style'),source[0][39].href)),
  topic(tr('Psycholinguistics','Psycholinguistique','Psicolinguistica'),
  tr('Sciences et Avenir reported on our exploratory study of linguistic features in autobiographical writing by people with ADHD, in an article also republished by Yahoo! News. The aim is to study language and cognition and investigate possible clinical support, not to establish a diagnosis from a text.',
  'Sciences et Avenir a consacré un article à nos travaux exploratoires sur les particularités linguistiques des récits autobiographiques de personnes présentant un TDAH. Cet article a également été repris par Yahoo! News. Il s’agit d’étudier les liens entre langage et cognition et d’explorer des pistes d’aide clinique, non d’établir un diagnostic à partir d’un texte.',
  'Sciences et Avenir ha dedicato un articolo alla nostra ricerca esplorativa sulle particolarità linguistiche dei racconti autobiografici di persone con ADHD, ripubblicato anche da Yahoo! News. L’obiettivo è studiare il rapporto tra linguaggio e cognizione ed esplorare possibili strumenti di supporto clinico, non formulare una diagnosi a partire da un testo.'),
  refs(0,[43]),[],
  clipping('sciences-avenir-tdah.webp',650,220,'Sciences et Avenir',tr('Sciences et Avenir headline about ADHD and writing','Titre de Sciences et Avenir consacré au TDAH et à l’écriture','Titolo di Sciences et Avenir sull’ADHD e la scrittura'),source[0][43].href))
 ]},
 {id:'investigations',title:tr('Journalistic investigations and forensic linguistics','Enquêtes journalistiques et linguistique judiciaire','Inchieste giornalistiche e linguistica forense'),
 topics:[
  topic(tr('Who was behind QAnon?','Qui se cachait derrière QAnon ?','Chi si celava dietro QAnon?'),
  tr('With Jean-Baptiste Camps, I worked on authorship attribution for the anonymous texts associated with QAnon, in connection with an investigation by David D. Kirkpatrick for The New York Times. We explained our work to Japanese, French and international media, including Asahi Shimbun, Libération, RFI and France Culture. The work was widely reported across the world and in France by Le Canard enchaîné.',
  'Avec Jean-Baptiste Camps, j’ai travaillé sur l’attribution des textes anonymes associés à QAnon, dans le cadre d’une enquête de David D. Kirkpatrick pour The New York Times. Nous avons présenté notre démarche à des médias japonais, français et internationaux, dont Asahi Shimbun, Libération, RFI et France Culture. L’étude a été largement relayée à l’étranger, notamment dans Die Zeit, La Repubblica, El País et The Times, ainsi que par Le Canard enchaîné en France.',
  'Con Jean-Baptiste Camps ho lavorato all’attribuzione dei testi anonimi associati a QAnon, nell’ambito di un’inchiesta di David D. Kirkpatrick per The New York Times. Abbiamo illustrato il nostro approccio a media giapponesi, francesi e internazionali, tra cui Asahi Shimbun, Libération, RFI e France Culture. Lo studio ha avuto ampia eco internazionale, tra cui Die Zeit, La Repubblica, El País e The Times, e in Francia su Le Canard enchaîné.'),
  refs(1,[4,5,6,7,8]),refs(1,[11,12,13,14,16,9,10,15,17,18,19,20,21,22]),
  clipping('nyt-qanon.png',900,458,'The New York Times · 2022',tr('New York Times headline on the analysis of QAnon texts','Titre du New York Times consacré à l’analyse des textes de QAnon','Titolo del New York Times sull’analisi dei testi di QAnon'),source[1][4].href)),
  topic(tr('The mystery of Satoshi Nakamoto','Le mystère Satoshi Nakamoto','Il mistero di Satoshi Nakamoto'),
  tr('I contributed to Benjamin Wallace’s investigation for The Mysterious Mr. Nakamoto and was later consulted by John Carreyrou for The New York Times on the identity of Bitcoin’s creator. The 2026 investigation attracted coverage from Bloomberg, The Guardian, The Times, Forbes and other international outlets; its identification hypothesis remains disputed.',
  'J’ai contribué aux recherches de Benjamin Wallace pour son livre The Mysterious Mr. Nakamoto, puis été consulté par John Carreyrou pour une enquête du New York Times sur l’identité du créateur de Bitcoin. Cette enquête de 2026 a été relayée par Bloomberg, The Guardian, The Times, Forbes et de nombreux autres médias à travers le monde ; son hypothèse d’identification reste contestée.',
  'Ho contribuito alle ricerche di Benjamin Wallace per il libro The Mysterious Mr. Nakamoto e sono stato poi consultato da John Carreyrou per un’inchiesta del New York Times sull’identità del creatore di Bitcoin. L’inchiesta del 2026 è stata ripresa da Bloomberg, The Guardian, The Times, Forbes e molte altre testate internazionali; l’ipotesi identificativa rimane controversa.'),
  refs(1,[23,24,25,33,35]),refs(1,[29,26,27,28,30,31,32,34]),
  clipping('nakamoto-cover.jpg',330,494,'Benjamin Wallace · 2025',tr('Cover of The Mysterious Mr. Nakamoto','Couverture de The Mysterious Mr. Nakamoto','Copertina di The Mysterious Mr. Nakamoto'),source[1][24].href)),
  topic(tr('The Grégory case and the use of stylometry in court','L’affaire Grégory et les usages judiciaires de la stylométrie','Il caso Grégory e l’uso della stilometria in ambito giudiziario'),
  tr('I have discussed the potential and limitations of stylometry in the Grégory case on TF1 (the evening news and Sept à Huit), Franceinfo, France Inter, AFP, Radio Classique and in the press. I also appeared in Christophe Dubois’s documentary Affaire Grégory : une enquête sans fin (TF1, 2021).',
  'J’ai expliqué les apports et les limites de la stylométrie dans l’affaire Grégory au JT de 20 heures de TF1, dans Sept à Huit, sur Franceinfo, France Inter, à l’AFP, sur Radio Classique et dans la presse. J’ai également été interrogé dans le documentaire de Christophe Dubois, Affaire Grégory : une enquête sans fin (TF1, 2021).',
  'Ho discusso le possibilità e i limiti della stilometria nel caso Grégory nel telegiornale delle 20 di TF1, a Sept à Huit, su Franceinfo, France Inter, AFP, Radio Classique e sulla stampa. Sono stato intervistato anche nel documentario di Christophe Dubois, Affaire Grégory : une enquête sans fin (TF1, 2021).'),
  refs(1,[0,1,2,3]),[],
  clipping('franceinfo-gregory.jpg',848,174,'franceinfo · 2021',tr('Franceinfo article on stylometry in the Grégory case','Article de franceinfo sur la stylométrie dans l’affaire Grégory','Articolo di franceinfo sulla stilometria nel caso Grégory'),source[1][1].href)),
  topic(tr('Other forensic investigations','Autres enquêtes judiciaires','Altre inchieste giudiziarie'),
  tr('Our work with Jean-Baptiste Camps on the Zodiac case was presented in an NBC/Peacock documentary and discussed by several American and French outlets. I have also explained scientific expertise in the Ghislaine Marchal/Omar Raddad case in a France 2 documentary, and the difference between handwriting analysis and linguistic analysis in Le Point.',
  'Nos travaux avec Jean-Baptiste Camps sur l’affaire du Zodiac ont été présentés dans un documentaire NBC/Peacock et relayés dans la presse américaine et française. J’ai également discuté de l’expertise scientifique dans l’affaire Ghislaine Marchal/Omar Raddad dans un documentaire de France 2, et de la distinction entre expertise en écriture et expertise linguistique dans Le Point.',
  'Il nostro lavoro con Jean-Baptiste Camps sul caso Zodiac è stato presentato in un documentario NBC/Peacock e ripreso dalla stampa americana e francese. Ho inoltre discusso la perizia scientifica nel caso Ghislaine Marchal/Omar Raddad in un documentario di France 2 e la distinzione tra analisi della grafia e analisi linguistica su Le Point.'),
  refs(1,[38,37,36,41,43]),refs(1,[44,39,40,42]),
  clipping('peacock-zodiac.jpg',380,562,'NBC / Peacock · 2023',tr('Poster of the documentary Myth of the Zodiac Killer','Affiche du documentaire Myth of the Zodiac Killer','Locandina del documentario Myth of the Zodiac Killer'),'https://www.imdb.com/title/tt28247401/'))
 ]},
 {id:'society',title:tr('Digital societies, public debate and disinformation','Sociétés numériques, débat public et désinformation','Società digitali, dibattito pubblico e disinformazione'),
 topics:[
  topic(tr('Vaccine hesitancy and public health','Hésitation vaccinale et santé publique','Esitazione vaccinale e salute pubblica'),
  tr('My research on vaccine criticism and mobilisation was discussed in the BBC, Franceinfo, Libération, The Japan Times and other international media. Our study of the impact of government announcements and leaks during the COVID-19 pandemic was covered in Marianne.',
  'Mes recherches sur la défiance vaccinale et les mobilisations critiques de la vaccination ont été présentées à la BBC, sur Franceinfo, dans Libération, The Japan Times et d’autres médias internationaux, notamment en Argentine et en Suède. Nos travaux sur les fuites et annonces gouvernementales en temps de pandémie de COVID-19 ont fait l’objet d’un article dans Marianne.',
  'Le mie ricerche sulla diffidenza vaccinale e sulle mobilitazioni critiche della vaccinazione sono state presentate dalla BBC, da Franceinfo, Libération, The Japan Times e altre testate internazionali, anche in Argentina e Svezia. Marianne ha discusso il nostro studio sulle fughe di notizie e gli annunci governativi durante la pandemia di COVID-19.'),
  refs(2,[0,2,3,4,7]),refs(2,[8,10,1,5,6]),
  clipping('bbc-vaccination.png',1280,152,'BBC News · 2021',tr('BBC News headline on the French vaccination campaign','Titre de BBC News sur la campagne de vaccination en France','Titolo di BBC News sulla campagna vaccinale in Francia'),source[2][0].href)),
  topic(tr('Digital platforms, artificial intelligence and online relationships','Plateformes numériques, intelligence artificielle et sociabilité','Piattaforme digitali, intelligenza artificiale e socialità'),
  tr('I discussed platform regulation in Le HuffPost, our CNCDH report on racism on YouTube in 20 Minutes, Yahoo! News and RTS (Forum), and emotional relationships with conversational AI in Euronews. The end of Skyblog prompted interviews about the transition from personal blogs to social networks in Ouest-France, BFMTV and Franceinfo.',
  'J’ai abordé la régulation des réseaux sociaux avec Le HuffPost, et notre rapport sur le racisme sur YouTube pour la CNCDH a été présenté dans 20 Minutes, Yahoo! News et l’émission Forum de la RTS. J’ai évoqué les relations parasociales avec les agents conversationnels dans Euronews. La fin de Skyblog a aussi été l’occasion de revenir sur la transition des blogs aux réseaux sociaux dans Ouest-France, sur BFMTV et Franceinfo.',
  'Ho discusso la regolamentazione delle piattaforme su Le HuffPost; il nostro rapporto sul razzismo su YouTube per la CNCDH è stato presentato da 20 Minutes, Yahoo! News e RTS (Forum). Ho parlato delle relazioni parasociali con gli agenti conversazionali su Euronews. La chiusura di Skyblog è stata l’occasione per ripercorrere il passaggio dai blog ai social network su Ouest-France, BFMTV e Franceinfo.'),
  refs(2,[16,13,9,11]),refs(2,[14,15]),
  clipping('franceinfo-skyblog.jpg',848,220,'franceinfo · 2023',tr('Franceinfo interview on the end of Skyblog','Entretien de franceinfo sur la fin de Skyblog','Intervista di franceinfo sulla fine di Skyblog'),source[2][16].href)),
  topic(tr('Disinformation and democratic resilience','Désinformation et résilience démocratique','Disinformazione e resilienza democratica'),
  tr('I analysed the resurgence of QAnon during the 2024 US presidential campaign on TF1/LCI and in Le Vif/L’Express. On LCI, I also discussed what the Baltic countries’ experience can teach us about responses to disinformation. I gave an interview to Diplomatie on deepfakes and their impact on democracies.',
  'J’ai analysé le retour de QAnon lors de la campagne présidentielle américaine de 2024 sur TF1/LCI et dans Le Vif/L’Express. J’ai aussi parlé sur LCI de l’expérience des pays baltes face à la désinformation. Dans Diplomatie, j’ai abordé les deepfakes et leurs implications pour les démocraties.',
  'Ho analizzato la ricomparsa di QAnon nella campagna presidenziale statunitense del 2024 su TF1/LCI e Le Vif/L’Express. Su LCI ho parlato dell’esperienza dei paesi baltici nel contrastare la disinformazione. Su Diplomatie ho discusso dei deepfake e delle loro implicazioni per le democrazie.'),
  refs(2,[17,18,19]),[],
  clipping('levif-disinformation.webp',962,503,'Le Vif / L’Express · 2024',tr('Illustration from the article on conspiracy theories and the US election','Illustration de l’article sur le complotisme et l’élection américaine','Illustrazione dell’articolo sul complottismo e le elezioni statunitensi'),source[2][18].href))
 ]},
 {id:'writing',title:tr('Articles and essays in the press','Articles et tribunes dans la presse','Articoli e contributi sulla stampa'),
 topics:[
  topic(tr('Making stylometry accessible','Faire connaître la stylométrie','Far conoscere la stilometria'),
  tr('With Jean-Baptiste Camps, I have written about the Molière study in Pour la Science (republished in Cerveau & Psycho) and about stylometry in La Recherche. In a joint article for Le Monde, we discussed the prospects and limits of stylometry as a forensic method.',
  'J’ai présenté nos résultats sur Molière dans Pour la Science (article repris dans Cerveau & Psycho), et nous avons cosigné avec Jean-Baptiste Camps un article de présentation de la stylométrie dans La Recherche. Dans une tribune commune au Monde, nous avons exposé les perspectives et les limites de la stylométrie en contexte judiciaire.',
  'Ho presentato i nostri risultati su Molière su Pour la Science (articolo ripubblicato su Cerveau & Psycho) e ho cofirmato con Jean-Baptiste Camps un contributo sulla stilometria su La Recherche. In un articolo a quattro mani su Le Monde abbiamo discusso le possibilità e i limiti della stilometria in ambito giudiziario.'),
  refs(3,[0,1,2]),
  [],clipping('lemonde-stylometrie.jpg',824,500,'Le Monde · 2020',tr('Headline of the joint article on stylometry in Le Monde','Titre de la tribune commune au Monde sur la stylométrie','Titolo del contributo a quattro mani su Le Monde sulla stilometria'),source[3][2].href)),
  topic(tr('Social movements, beliefs and digital disinformation','Mouvements sociaux, croyances et désinformation numérique','Movimenti sociali, credenze e disinformazione digitale'),
  tr('In La Libre Belgique, I co-authored an article on sexism and religiosity. We presented successive stages of our analysis of the Yellow Vests movement in Sud Ouest and Le Journal du dimanche. In AOC, I discussed QAnon in relation to electoral-fraud narratives in the US and France. In Diplomatie, I examined the uses of new AI technologies for propaganda and disinformation.',
  'J’ai cosigné un article sur le sexisme et la religiosité dans La Libre Belgique. Nous avons présenté les premiers résultats puis les conclusions de notre étude des Gilets jaunes dans Sud Ouest et Le Journal du dimanche. Dans AOC, j’ai étudié le lien entre QAnon et les théories de fraude électorale aux États-Unis puis en France. J’ai enfin abordé dans Diplomatie les usages des nouvelles technologies d’IA pour la propagande et la désinformation.',
  'Ho cofirmato un articolo sul sessismo e la religiosità su La Libre Belgique. Abbiamo presentato i primi risultati e poi le conclusioni del nostro studio dei Gilet gialli su Sud Ouest e Le Journal du dimanche. Su AOC ho discusso il legame tra QAnon e le teorie sui brogli elettorali negli Stati Uniti e in Francia. Su Diplomatie ho analizzato l’uso delle nuove tecnologie di IA per la propaganda e la disinformazione.'),
  refs(3,[3,4,5,6,7]),[],
  clipping('aoc-qanon.jpg',770,205,'AOC · 2022',tr('Title and byline of the AOC essay on QAnon','Titre et signature de la tribune dans AOC sur QAnon','Titolo e firma del contributo su AOC su QAnon'),source[3][6].href))
 ]}
];

// The institutional section uses the same visual scale as the press review.
const expertiseFigures:Clipping[]=[
 clipping('csen-critique.jpg',760,427,'CSEN',tr('Excerpt from the critical-thinking working group page','Extrait de la page du groupe de travail sur l’esprit critique','Estratto dalla pagina del gruppo di lavoro sul pensiero critico'),expertise[0].href),
 clipping('cncdh-report.jpg',1160,260,'CNCDH · 2023',tr('Title of the 2022 annual report on racism, antisemitism and xenophobia','Titre du rapport annuel 2022 sur le racisme, l’antisémitisme et la xénophobie','Titolo della relazione annuale 2022 su razzismo, antisemitismo e xenofobia'),expertise[1].href),
 clipping('miviludes-logo.jpg',281,158,'MIVILUDES',tr('MIVILUDES institutional logo','Logo institutionnel de la MIVILUDES','Logo istituzionale della MIVILUDES'))
];
export const illustratedExpertise=expertise.map((item,i)=>({...item,figure:expertiseFigures[i]}));

export const mediaUi={
 interviews:tr('Interviews, reporting and contributions','Entretiens, reportages et contributions','Interviste, servizi e contributi'),
 article:tr('Read the article','Lire l’article','Leggi l’articolo'),
 expertise:tr('Public expertise','Expertise publique','Consulenza scientifica per le istituzioni')
};
