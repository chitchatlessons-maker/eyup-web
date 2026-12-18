// Dades i textos de la web en els tres idiomes.
// Per canviar un text, busca'l aquí: totes les pàgines es generen a partir d'aquest fitxer.

export const SITE = 'https://www.eyup.es';
export const PHONE = '+34611002210';
export const PHONE_TXT = '611 002 210';
export const EMAIL = 'contact.eyup@gmail.com';
export const BRAND = 'Ey up! From Hello to Fluent';
export const LANGS = ['ca', 'es', 'en'];

export const ROUTES = {
  ca: { home: '/', babies: '/babies-toddlers.html', kids: '/infants.html', teens: '/adolescents.html', camps: '/casals-i-tallers.html', about: '/qui-soc.html', legal: '/avis-legal.html', privacy: '/privacitat.html' },
  es: { home: '/es/', babies: '/es/bebes.html', kids: '/es/ninos.html', teens: '/es/adolescentes.html', camps: '/es/casales-y-talleres.html', about: '/es/quien-soy.html', legal: '/es/aviso-legal.html', privacy: '/es/privacidad.html' },
  en: { home: '/en/', babies: '/en/babies-toddlers.html', kids: '/en/kids.html', teens: '/en/teens.html', camps: '/en/camps-and-workshops.html', about: '/en/about.html', legal: '/en/legal-notice.html', privacy: '/en/privacy.html' },
};

export const NOINDEX = ['legal', 'privacy'];

export const TOWNS = ['Sant Pere de Vilamajor', 'Sant Antoni de Vilamajor', 'Cardedeu', 'Llinars del Vallès', 'Santa Maria de Palautordera', 'Sant Esteve de Palautordera', 'Cànoves i Samalús'];

// Personatges: Spud nadons, Eggy infants, Minty adolescents, Berry casals; un per etapa, amb el color de la seva targeta.
export const CHARS = {
  spud: { img: '/img/spud.webp', w: 480, h: 357, color: 't', tag: 'Spud is big-hearted, a little clumsy and always ready for a laugh.' },
  eggy: { img: '/img/eggy.webp', w: 383, h: 480, color: 'r', tag: 'Eggy is tall, curious and always the first to put a hand up.' },
  minty: { img: '/img/minty.webp', w: 411, h: 480, color: 'v', tag: 'Minty is calm and cool, and always has a song ready.' },
  berry: { img: '/img/berry.webp', w: 480, h: 459, color: 'b', tag: 'Berry is small and quick, and never says no to a game.' },
};

export const IMG = {
  postbox: { src: '/img/bustia-contacte.webp' },
  music: { src: '/img/cancons-i-musica.webp' },
  talk: { src: '/img/dues-persones-conversant.webp' },
  listen: { src: '/img/escolta-audio.webp' },
  cards: { src: '/img/jocs-cartes.webp' },
  reading: { src: '/img/lectura-bus.webp' },
  notebook: { src: '/img/llibreta-homework.webp' },
  board: { src: '/img/un-joc-taula.webp' },
  halloween: { src: '/img/halloween-carbassa.webp' },
  easter: { src: '/img/easter-cistella-ous.webp' },
  origami: { src: '/img/manualitats-origami.webp' },
  crown: { src: '/img/manualitats-corona.webp' },
  kidsSing: { src: '/img/infants-cancons-lectura.webp' },
  babyBook: { src: '/img/nadons-llibre.webp' },
  babySing: { src: '/img/nadons-cancons-gestos.webp' },
  summer: { src: '/img/summer-camp-globus-aigua.webp' },
  tactile: { src: '/img/nadons-activitats-tactils.webp' },
  xmas: { src: '/img/nadal-postals.webp' },
  songs: { src: '/img/cancons-mans-amunt.webp' },
  flap: { src: '/img/nadons-conte-solapa.webp' },
};

// Fotos reals de l'aula ("finestreta"). Retallades a 720x720.
export const PHOTO_TITLE = {
  ca: { h: 'Una finestra a l\'aula', p: 'Així són les nostres classes: jocs, cartes i materials per aprendre anglès fent.' },
  es: { h: 'Una ventana a nuestra aula', p: 'Así son nuestras clases: juegos, cartas y materiales para aprender inglés haciendo.' },
  en: { h: 'A peek into our classroom', p: 'This is what our lessons look like: games, cards and hands-on materials to learn English by doing.' },
};
export const PHOTO_TITLE_CAMPS = {
  ca: { h: 'Així són els nostres casals', p: 'Jocs a la gespa, aigua, manualitats i molt d\'anglès.' },
  es: { h: 'Así son nuestros casales', p: 'Juegos en el césped, agua, manualidades y mucho inglés.' },
  en: { h: 'A peek at our camps', p: 'Games on the grass, water play, crafts and plenty of English.' },
};
const ph = (f, ca, es, en) => ({ src: `/img/fotos/${f}.webp`, alt: { ca, es, en } });
export const PHOTOS = {
  home: [
    ph('aula-puzzles-terra', 'Dos infants fent trencaclosques asseguts a terra', 'Dos niños haciendo puzles sentados en el suelo', 'Two children doing puzzles on the floor'),
    ph('aula-lletres', 'Mans formant paraules en anglès amb fitxes de lletres', 'Manos formando palabras en inglés con fichas de letras', 'Hands building English words with letter tiles'),
    ph('aula-qui-es-qui', 'Tauler del joc Who is it? preparat per jugar', 'Tablero del juego Who is it? listo para jugar', 'A Who is it? board ready to play'),
  ],
  babies: [
    ph('aula-roda-emocions', 'Roda de les emocions amb cares i paraules en anglès', 'Rueda de las emociones con caras y palabras en inglés', 'Feelings wheel with faces and English words'),
    ph('aula-pintura', 'Dits d\'un infant pintant amb pots de pintura de colors', 'Dedos de un niño pintando con botes de pintura de colores', 'A child\'s fingers dipping into pots of colourful paint'),
    ph('aula-puzzles-animals', 'Trencaclosques de fusta d\'animals amb el nom en anglès', 'Puzles de madera de animales con el nombre en inglés', 'Wooden animal puzzles with their English names'),
  ],
  kids: [
    ph('aula-fonetica', 'Targetes de fonètica per completar paraules curtes', 'Tarjetas de fonética para completar palabras cortas', 'Phonics cards to complete short words'),
    ph('aula-verbs-dibuixos', 'Targetes il·lustrades de verbs en anglès', 'Tarjetas ilustradas de verbos en inglés', 'Illustrated English verb cards'),
    ph('aula-joc-taula', 'Dos infants jugant a un joc de taula a classe', 'Dos niños jugando a un juego de mesa en clase', 'Two children playing a table game in class'),
  ],
  teens: [
    ph('aula-verbs-frases', 'Adolescents relacionant verbs amb frases en anglès sobre la taula', 'Adolescentes relacionando verbos con frases en inglés sobre la mesa', 'Teenagers matching verbs to English sentences on the table'),
    ph('aula-cluedo', 'Mans amb cartes d\'un joc de detectius en anglès', 'Manos con cartas de un juego de detectives en inglés', 'Hands holding cards from a detective game in English'),
    ph('aula-joc-estrategia', 'Joc d\'estratègia de taula a punt per jugar en anglès', 'Juego de estrategia de mesa listo para jugar en inglés', 'A strategy board game set up to play in English'),
  ],
  camps: [
    ph('casal-cartes-cos', 'Joc de cartes de les parts del cos sobre la gespa', 'Juego de cartas de las partes del cuerpo sobre el césped', 'Body parts card game on the grass'),
    ph('casal-piscina-peixos', 'Mans buscant peixos i gemmes de colors dins d\'una piscina petita', 'Manos buscando peces y gemas de colores en una piscina pequeña', 'Hands fishing for toy fish and coloured gems in a paddling pool'),
    ph('casal-plantilla-tortuga', 'Dibuix d\'una tortuga amb plantilla en un taller de manualitats', 'Dibujo de una tortuga con plantilla en un taller de manualidades', 'Drawing a turtle with a stencil at a craft workshop'),
    ph('casal-herbes-motlles', 'Mans posant romaní i flors en motlles de silicona', 'Manos poniendo romero y flores en moldes de silicona', 'Hands placing rosemary and flowers into silicone moulds'),
    ph('casal-gel-flors', 'Glaçons gegants amb flors i herbes que han fet els infants', 'Cubitos gigantes con flores y hierbas hechos por los niños', 'Giant ice blocks with flowers and herbs made by the children'),
    ph('casal-ovella-feltre', 'Mans d\'un infant i de la mestra decorant una ovella de feltre cosida', 'Manos de un niño y de la maestra decorando una oveja de fieltro cosida', 'A child\'s and the teacher\'s hands decorating a stitched felt sheep'),
  ],
};

// Ressenyes reals aportades per la Sheila. No es marquen com a dades estructurades.
export const REVIEWS = [
  { name: 'Anna', lang: 'ca', text: "La meva filla va començar classes d'anglès a Ey Up! al setembre i he comprovat com evoluciona a nivell de vocabulari, pronunciació, comprensió i expressió oral. M'explica que a les classes juguen a diferents jocs mentre parlen anglès i que les classes són divertides. Com que són classes reduïdes, la mestra pot estar per l'alumnat. Cada setmana hi ha un parell de fitxes de deures i un llibre senzill que han de llegir, sempre programat per la Sheila i d'acord amb l'edat i el nivell. La veritat és que estem molt contents a casa amb la seva millora!" },
  { name: 'Judith', lang: 'es', text: 'Excelente profesora. Clases amenas y dinámicas. Mi hijo de 13 años va encantado a sus clases, se nota que tiene vocación. Prepara muy bien cada sesión. Totalmente recomendable.' },
  { name: 'Shiba', lang: 'ca', text: "La nostra experiència amb la Sheila és fantàstica: la meva filla hi va molt contenta i està aprenent molt. Penso que posa una quantitat de deures adequada, i el fet de fer-li llegir contes en anglès l'està ajudant molt! Nosaltres la recomanem!" },
  { name: 'Luisa', lang: 'es', text: 'Mi hijo no quería ir a academias, se aburría, se inventaba excusas para no asistir el día que tocaba; en cambio, con Sheila está contento, motivado y hace sus "homeworks" con interés. 100% recomiendo su academia.' },
];

const WA_MSG = {
  ca: "Hola Sheila! M'agradaria informació sobre les classes d'Ey up!",
  es: 'Hola Sheila! Me gustaría información sobre las clases de Ey up!',
  en: "Hi Sheila! I'd like some information about the classes at Ey up!",
};
export const wa = (lang) => `https://wa.me/34611002210?text=${encodeURIComponent(WA_MSG[lang])}`;

export const T = {
  ca: {
    langName: 'Català', skip: 'Salta al contingut', menu: 'Principal', langNav: 'Idioma',
    nav: { home: 'Inici', babies: 'Babies & toddlers', kids: 'Infants', teens: 'Adolescents', camps: 'Casals i tallers', about: 'Qui soc' },
    waBtn: 'Escriviu-nos per WhatsApp', waShort: 'Escriviu-nos', waAria: 'Escriviu-nos per WhatsApp', callAria: 'Truqueu al',
    footerLegal: 'Avís legal', footerPrivacy: 'Privacitat',
    otherStages: 'Altres etapes', reviewsTitle: 'Què en diuen les famílies', reviewsNote: 'Opinions reals de famílies d\'alumnes.',
    contactTitle: 'Parlem?', contactText: "Expliqueu-me l'edat i el nivell del vostre fill o filla i us dic quin grup hi pot encaixar. Els horaris i les quotes els parlem en privat.",
    where: 'Sant Pere de Vilamajor i rodalies',
    charAlt: (n) => `${n}, personatge d'Ey up!`,
    pages: {
      home: {
        title: "Classes d'anglès a Sant Pere de Vilamajor | Ey up!",
        desc: "Classes d'anglès en grups de 3 a 6 alumnes a Sant Pere de Vilamajor, des d'1 any fins a l'adolescència. Jocs, cançons, contes i un toc britànic. Escriviu-nos.",
        h1: "Classes d'anglès per a infants i joves a Sant Pere de Vilamajor",
        lead: "Un espai on l'anglès forma part del joc des d'1 any fins a l'adolescència, en grups petits i al ritme de cada alumne.",
        quote: 'Creiem que els nens, les nenes i els joves aprenen millor quan estan implicats, curiosos i gaudint del que fan, sense pressió.',
        stagesTitle: 'Qui ve a classe?',
        towns: 'Venen famílies de Sant Pere de Vilamajor, Sant Antoni de Vilamajor, Cardedeu, Llinars del Vallès, Santa Maria de Palautordera, Sant Esteve de Palautordera i Cànoves i Samalús.',
        whyTitle: 'Per què Ey up!',
        why: [
          "Vaig viure **8 anys a Anglaterra**, on van néixer els meus fills. L'anglès no el conec només dels llibres: l'he viscut a casa, a l'escola i al carrer.",
          "Porto a classe **les cançons, els contes i les tradicions** que vaig conèixer allà. Com a mare, sé com n'és d'important que un infant se senti a gust abans de llançar-se a parlar.",
          "Amb **grups petits** conec cada alumne: sé què li agrada i què li costa, i preparo activitats pensades per a la seva edat.",
        ],
        whyLink: 'Coneix la Sheila',
        howTitle: 'Com treballem',
        how: [
          { img: 'origami', alt: '', h: 'Jocs i manualitats', p: "Aprenem jugant, creant i experimentant per entendre l'anglès en situacions reals i properes." },
          { img: 'songs', alt: '', h: 'Cançons i lectura', p: 'La música i les històries ajuden a escoltar, recordar i expressar-se amb naturalitat.' },
          { img: 'notebook', alt: '', h: 'Homework segons edat', p: "Propostes i lectura a casa adaptades a cada etapa per mantenir el contacte amb l'idioma entre classe i classe." },
        ],
        stepsTitle: 'Com començar',
        steps: [
          { h: 'Escriviu-nos', p: "Per WhatsApp o correu, amb l'edat del vostre fill o filla." },
          { h: 'Trobem el grup', p: 'Mirem quin grup encaixa per edat, nivell i disponibilitat.' },
          { h: 'Primera classe', p: 'Comenceu quan hi hagi plaça i, a partir d’aquí, cada setmana el mateix dia i a la mateixa hora, de setembre a juny.' },
        ],
        gangTitle: 'Coneix la colla',
        gangText: "L'Spud, l'Eggy, la Minty i la Berry ens acompanyen a classe. Cadascun té la seva manera de ser, com els nostres alumnes.",
        campsTitle: 'Casals i tallers',
        campsText: "Nadal, Easter, summer camp i Halloween: durant l'any també compartim estones d'anglès, jocs i creativitat.",
        campsLink: 'Veure casals i tallers',
        faqTitle: 'Preguntes freqüents',
        faq: [
          ['Des de quina edat?', "Des d'1 any fins a l'adolescència. Els grups són de la mateixa edat i d'un nivell similar."],
          ['Quants alumnes hi ha per grup?', "De 3 a 6 alumnes a partir de 3 anys. A Babies & toddlers, de 3 a 4 nadons, cadascun acompanyat del seu adult."],
          ['Quant duren les sessions?', "Babies & toddlers: 45 minuts setmanals. Infants (des d'I3): 1 hora setmanal. Adolescents: generalment 1 hora i mitja."],
          ['Quan és el curs i com es paga?', 'De setembre a juny, segons el calendari escolar, amb horari fix setmanal. El pagament és mensual o trimestral per avançat.'],
          ['Com puc saber horaris, places i quotes?', `Escriviu-nos per WhatsApp al 611 002 210 o a ${'contact.eyup@gmail.com'}. Busquem junts l'horari que us va bé i us expliquem les quotes.`],
          ['I si algun dia no pot venir?', "Les sessions a les quals l'alumne no pugui assistir no són recuperables ni reemborsables."],
          ['Hi ha classe de prova?', 'De tant en tant fem sessions de prova. Escriviu-nos i us direm quan és la propera.'],
          ['Es pot començar a mig curs?', 'Sí. La matrícula és oberta tot l’any, així que podeu començar quan hi hagi plaça.'],
          ['On es fan les classes?', 'En una aula de Sant Pere de Vilamajor. L’adreça exacta us la donem quan contacteu.'],
          ['Per a qui no és Ey up!?', "Si busqueu un aprenentatge centrat a memoritzar regles i omplir fitxes, només aprovar exàmens o classes soltes sense continuïtat, probablement no som el que busqueu."],
        ],
      },
      babies: {
        title: "Anglès per a nadons d'1 a 2 anys a Vilamajor | Ey up!",
        desc: "Anglès per a nadons d'1 a 2 anys a Sant Pere de Vilamajor: cançons amb gestos, contes i activitats tàctils. 45 minuts amb el seu adult, grups de 3 a 4.",
        h1: "Anglès per a nadons d'1 a 2 anys, amb cançons i contes",
        lead: "Descobrir l'anglès jugant, amb melodies, imatges i el seu adult al costat.",
        cta: 'Consulteu disponibilitat', char: 'spud',
        cards: [
          { img: 'tactile', h: 'Activitats tàctils', p: 'Objectes de textures i formes diferents per descobrir paraules en anglès.' },
          { img: 'babySing', h: 'Cançons amb gestos', p: 'Ritmes i tornades senzilles per escoltar i moure’s junts.' },
          { img: 'flap', h: 'Contes curts', p: 'Històries breus amb dibuixos grans i interactius, com els «lift the flap».' },
        ],
        facts: ['45 minuts setmanals', 'De 3 a 4 nadons de la mateixa edat', 'L’adult hi participa', 'Horari fix de setembre a juny'],
        note: 'L’adult no només acompanya: participa amb el petit, i la seva implicació és el que més el motiva. A cada sessió hi ha cançons, contes i jocs manipulatius.',
      },
      kids: {
        title: "Classes d'anglès per a nens a Vilamajor (des de 3 anys) | Ey up!",
        desc: "Classes d'anglès per a infants des de 3 anys a Sant Pere de Vilamajor: manualitats, jocs, cançons i lectura en grups de 3 a 6 alumnes. Escriviu-nos.",
        h1: "Classes d'anglès per a infants: manualitats, jocs i cançons",
        lead: "A partir d'Infantil I3 (3 anys), perquè s'enamorin de l'anglès des de ben petits.",
        cta: 'Busquem el seu grup', char: 'eggy',
        cards: [
          { img: 'crown', h: 'Manualitats i jocs', p: 'Fer servir el vocabulari mentre retallem, enganxem i juguem.' },
          { img: 'kidsSing', h: 'Cançons i lectura', p: 'Escoltar, cantar i descobrir històries junts.' },
          { img: 'notebook', h: 'Homework segons edat', p: "Cada setmana, un parell de fitxes senzilles (mots encreuats, sopes de lletres, relacionar vocabulari…) i un llibre fàcil, segons l'edat i el nivell." },
        ],
        facts: ['1 hora setmanal', 'De 3 a 6 alumnes de la mateixa edat i nivell similar', 'Des d’Infantil I3 (3 anys)', 'Horari fix de setembre a juny'],
        note: 'Cada classe combina cançons, jocs i manualitats, segons el dia. Parlem en anglès i animo els alumnes a fer-lo servir a les activitats i per parlar amb mi. Quan no entenen alguna cosa, tradueixo la paraula clau perquè entenguin i assimilin el vocabulari nou.',
      },
      teens: {
        title: 'Anglès per a adolescents a Sant Pere de Vilamajor | Ey up!',
        desc: 'Anglès per a adolescents a Sant Pere de Vilamajor: conversa, jocs de taula, gramàtica, listening i writing en grups de 3 a 6. Parlem de grups i horaris.',
        h1: 'Anglès per a adolescents: conversa, jocs de taula i gramàtica',
        lead: 'Més conversa i pràctica real, amb un toc britànic i un ambient relaxat.',
        cta: 'Parlem de grups i horaris', char: 'minty',
        cards: [
          { img: 'talk', h: 'Conversa', p: 'Parlar en anglès amb naturalitat per guanyar soltesa i confiança.' },
          { img: 'board', h: 'Jocs de taula', p: 'Dinàmiques en grup per pensar i comunicar-se jugant.' },
          { img: 'listen', h: 'Gramàtica, listening i writing', p: "Consolidem l'estructura de l'idioma, amb lectura i homework segons el nivell." },
        ],
        facts: ['Des de 1r d’ESO', 'Generalment 1 hora i mitja setmanal', 'De 3 a 6 alumnes de la mateixa edat i nivell similar', 'Horari fix de setembre a juny'],
        note: 'Si hi ha prou demanda, també fem grups específics de preparació d’exàmens oficials.',
      },
      camps: {
        title: "Casals i tallers d'anglès a Sant Pere de Vilamajor | Ey up!",
        desc: "Casals i tallers d'anglès a Sant Pere de Vilamajor: Nadal, Easter, summer camp i Halloween, amb jocs, cançons i manualitats. Consulteu dates i places.",
        h1: "Casals i tallers d'anglès durant tot l'any",
        lead: "Una manera diferent de gaudir de l'anglès a les vacances, tant si ja veniu a classe com si encara no.",
        cta: 'Pregunteu dates i places', char: 'berry',
        items: [
          { id: 'nadal', img: 'xmas', h: 'Casal de Nadal', p: 'Cançons, jocs i manualitats nadalenques en anglès durant les festes, com fer i escriure postals de Nadal.' },
          { id: 'easter', img: 'easter', h: "Taller d'Easter (Setmana Santa)", p: "Celebrem l'Easter a l'anglesa, amb jocs, manualitats i, és clar, l’Easter egg hunt de tradició." },
          { id: 'estiu', img: 'summer', h: "Summer camp (casal d'estiu)", p: "Per jugar, crear i parlar anglès quan s'acaba el curs, amb jocs d'aigua per refrescar-nos." },
          { id: 'halloween', img: 'halloween', h: 'Taller de Halloween', p: 'Cada curs celebrem Halloween amb un taller ple d’activitats i vocabulari terrorífic.' },
        ],
        datesNote: 'Anirem anunciant les dates de cada casal a mesura que s\'acostin. Escriviu-nos i us avisarem quan s\'obrin les places.',
        info: 'Fem grups per edats en diferents dates, segons la demanda, normalment en format intensiu de matí. No cal saber anglès. Quan us inscriviu us avisem de tot el que cal portar: esmorzar, banyador per als water games, etc.',
      },
      about: {
        title: "Qui soc: Sheila, professora d'anglès a Vilamajor | Ey up!",
        desc: "Soc la Sheila, d'Ey up!: vaig viure 8 anys a Anglaterra i porto a classe les cançons, els contes i les tradicions que hi vam compartir amb els meus fills.",
        h1: 'Hola! Soc la Sheila',
        lead: "Faig classes d'anglès a Sant Pere de Vilamajor perquè infants i joves el visquin i en gaudeixin.",
        body: [
          "Durant **8 anys** vaig viure a Anglaterra, i allà van néixer els meus fills. Hi vaig aprendre l'anglès del dia a dia: el del pati de l'escola, el de les botigues i el de les cançons de bressol.",
          "M'apassiona la llengua, soc creativa i sempre he estat envoltada de jocs i infants. M'encanta veure com evolucionen, des del primer \"Hello!\" fins que s'atreveixen a parlar.",
          "Com a mare, sé que un infant només s'arrenca a parlar quan se sent segur. Per això treballo en **grups de 3 a 6 alumnes**, on puc seguir de prop el progrés de cadascú.",
          "A classe hi trobareu **les cançons, els contes i les festes** que vam celebrar a Anglaterra, i activitats i manualitats pensades per a l'edat i els interessos de cada grup.",
        ],
        notForTitle: 'Potser no som per a vosaltres si…',
        notFor: [
          'Busqueu un aprenentatge tradicional, centrat a memoritzar regles.',
          "Per a vosaltres, aprendre anglès és només aprovar exàmens.",
          'Busqueu classes aïllades, sense continuïtat durant el curs.',
          'Voleu que omplin fitxes, però no que es llancin a parlar.',
        ],
      },
      legal: {
        title: 'Avís legal | Ey up!', desc: "Avís legal del web d'Ey up! From Hello to Fluent.", h1: 'Avís legal',
        sections: [
          ['Titular del web', `Nom: Sheila Soria Caudet. NIF: 47818351V. Domicili: Carrer Catalunya 12, 08458 Sant Pere de Vilamajor (Barcelona). Correu: contact.eyup@gmail.com. Telèfon: 611 002 210.`],
          ['Activitat', "Classes d'anglès per a infants i joves a Sant Pere de Vilamajor i rodalies."],
          ['Condicions d’ús', 'Aquest web és informatiu. Qui el visita es compromet a fer-ne un ús correcte i d’acord amb la llei.'],
          ['Propietat intel·lectual', "Els textos, les il·lustracions, els personatges (Eggy, Minty, Spud i Berry) i el logotip són d'Ey up! From Hello to Fluent. No se'n permet la reproducció sense autorització."],
          ['Enllaços externs', 'Els botons de WhatsApp porten a un servei extern (WhatsApp), amb les seves pròpies condicions.'],
          ['Legislació', 'Aquest avís es regeix per la legislació espanyola (Llei 34/2002, LSSI).'],
        ],
      },
      privacy: {
        title: 'Política de privacitat | Ey up!', desc: "Política de privacitat del web d'Ey up! From Hello to Fluent.", h1: 'Política de privacitat',
        sections: [
          ['Responsable', 'Ey up! From Hello to Fluent. Titular: Sheila Soria Caudet (NIF 47818351V). Correu: contact.eyup@gmail.com.'],
          ['Quines dades tractem', 'Aquest web no té formularis ni recull dades. Si ens escriviu per WhatsApp, correu o telèfon, tractarem les dades que ens doneu (nom, telèfon, correu i edat de l’alumne) només per respondre-us i, si us inscriviu, per gestionar les classes.'],
          ['Base legal', 'El vostre consentiment en contactar-nos i, si us inscriviu, la relació de prestació del servei.'],
          ['Conservació', 'Mentre duri la relació i, després, el temps que exigeixi la llei.'],
          ['Destinataris', 'No cedim les dades a ningú, tret d’obligació legal. WhatsApp i Gmail són serveis externs amb les seves pròpies polítiques.'],
          ['Drets', "Podeu demanar l'accés, la rectificació, la supressió, la limitació, l'oposició i la portabilitat escrivint a contact.eyup@gmail.com. També podeu reclamar a l'Autoritat Catalana de Protecció de Dades o a l'Agència Espanyola de Protecció de Dades."],
          ['Galetes', 'Aquest web no fa servir galetes ni eines d’analítica, i les tipografies són al mateix servidor.'],
        ],
      },
    },
  },

  es: {
    langName: 'Castellano', skip: 'Saltar al contenido', menu: 'Principal', langNav: 'Idioma',
    nav: { home: 'Inicio', babies: 'Bebés', kids: 'Niños', teens: 'Adolescentes', camps: 'Casales y talleres', about: 'Quién soy' },
    waBtn: 'Escríbenos por WhatsApp', waShort: 'Escríbenos', waAria: 'Escríbenos por WhatsApp', callAria: 'Llama al',
    footerLegal: 'Aviso legal', footerPrivacy: 'Privacidad',
    otherStages: 'Otras etapas', reviewsTitle: 'Qué dicen las familias', reviewsNote: 'Opiniones reales de familias de alumnos.',
    contactTitle: '¿Hablamos?', contactText: 'Cuéntame la edad y el nivel de tu hijo o hija y te digo qué grupo puede encajar. Los horarios y las cuotas los hablamos en privado.',
    where: 'Sant Pere de Vilamajor y alrededores',
    charAlt: (n) => `${n}, personaje de Ey up!`,
    pages: {
      home: {
        title: 'Clases de inglés en Sant Pere de Vilamajor | Ey up!',
        desc: 'Clases de inglés en grupos de 3 a 6 alumnos en Sant Pere de Vilamajor, desde 1 año hasta la adolescencia. Juegos, canciones, cuentos y un toque británico.',
        h1: 'Clases de inglés para niños y jóvenes en Sant Pere de Vilamajor',
        lead: 'Un espacio donde el inglés forma parte del juego desde 1 año hasta la adolescencia, en grupos pequeños y al ritmo de cada alumno.',
        quote: 'Creemos que niños, niñas y jóvenes aprenden mejor cuando están implicados, curiosos y disfrutando de lo que hacen, sin presión.',
        stagesTitle: '¿Quién viene a clase?',
        towns: 'Vienen familias de Sant Pere de Vilamajor, Sant Antoni de Vilamajor, Cardedeu, Llinars del Vallès, Santa Maria de Palautordera, Sant Esteve de Palautordera y Cànoves i Samalús.',
        whyTitle: '¿Por qué Ey up!?',
        why: [
          'Viví **8 años en Inglaterra**, donde nacieron mis hijos. El inglés no lo conozco solo de los libros: lo he vivido en casa, en el colegio y en la calle.',
          'Llevo a clase **las canciones, los cuentos y las tradiciones** que conocí allí. Como madre, sé lo importante que es que un niño se sienta a gusto antes de lanzarse a hablar.',
          'Con **grupos pequeños** conozco a cada alumno: sé qué le gusta y qué le cuesta, y preparo actividades pensadas para su edad.',
        ],
        whyLink: 'Conoce a Sheila',
        howTitle: 'Cómo trabajamos',
        how: [
          { img: 'origami', h: 'Juegos y manualidades', p: 'Aprendemos jugando, creando y experimentando para entender el inglés en situaciones reales y cercanas.' },
          { img: 'songs', h: 'Canciones y lectura', p: 'La música y las historias ayudan a escuchar, recordar y expresarse con naturalidad.' },
          { img: 'notebook', h: 'Homework según la edad', p: 'Propuestas y lectura en casa adaptadas a cada etapa para mantener el contacto con el idioma entre clase y clase.' },
        ],
        stepsTitle: 'Cómo empezar',
        steps: [
          { h: 'Escríbenos', p: 'Por WhatsApp o correo, con la edad de tu hijo o hija.' },
          { h: 'Buscamos el grupo', p: 'Vemos qué grupo encaja por edad, nivel y disponibilidad.' },
          { h: 'Primera clase', p: 'Empezáis en cuanto haya plaza y, a partir de ahí, cada semana el mismo día y a la misma hora, de septiembre a junio.' },
        ],
        gangTitle: 'Conoce a la pandilla',
        gangText: 'Spud, Eggy, Minty y Berry nos acompañan en clase. Cada uno tiene su manera de ser, como nuestros alumnos.',
        campsTitle: 'Casales y talleres',
        campsText: 'Navidad, Easter, summer camp y Halloween: durante el año también compartimos ratos de inglés, juegos y creatividad.',
        campsLink: 'Ver casales y talleres',
        faqTitle: 'Preguntas frecuentes',
        faq: [
          ['¿Desde qué edad?', 'Desde 1 año hasta la adolescencia. Los grupos son de la misma edad y de un nivel similar.'],
          ['¿Cuántos alumnos hay por grupo?', 'De 3 a 6 alumnos a partir de 3 años. En Bebés, de 3 a 4, cada uno acompañado de su adulto.'],
          ['¿Cuánto duran las sesiones?', 'Bebés: 45 minutos semanales. Niños (desde I3): 1 hora semanal. Adolescentes: generalmente 1 hora y media.'],
          ['¿Cuándo es el curso y cómo se paga?', 'De septiembre a junio, según el calendario escolar, con horario fijo semanal. El pago es mensual o trimestral por adelantado.'],
          ['¿Cómo sé horarios, plazas y cuotas?', 'Escríbenos por WhatsApp al 611 002 210 o a contact.eyup@gmail.com. Buscamos juntos el horario que os va bien y os explicamos las cuotas.'],
          ['¿Y si algún día no puede venir?', 'Las sesiones a las que el alumno no pueda asistir no son recuperables ni reembolsables.'],
          ['¿Hay clase de prueba?', 'De vez en cuando hacemos sesiones de prueba. Escríbenos y te diremos cuándo es la próxima.'],
          ['¿Se puede empezar a mitad de curso?', 'Sí. La matrícula está abierta todo el año, así que podéis empezar en cuanto haya plaza.'],
          ['¿Dónde son las clases?', 'En un aula de Sant Pere de Vilamajor. La dirección exacta os la damos cuando contactáis.'],
          ['¿Para quién no es Ey up!?', 'Si buscáis un aprendizaje centrado en memorizar reglas y rellenar fichas, solo aprobar exámenes o clases sueltas sin continuidad, probablemente no somos lo que buscáis.'],
        ],
      },
      babies: {
        title: 'Inglés para bebés de 1 a 2 años en Vilamajor | Ey up!',
        desc: 'Inglés para bebés de 1 a 2 años en Sant Pere de Vilamajor: canciones con gestos, cuentos y actividades táctiles. 45 minutos con su adulto, grupos de 3 a 4.',
        h1: 'Inglés para bebés de 1 a 2 años, con canciones y cuentos',
        lead: 'Descubrir el inglés jugando, con melodías, imágenes y su adulto al lado.',
        cta: 'Consulta disponibilidad', char: 'spud',
        cards: [
          { img: 'tactile', h: 'Actividades táctiles', p: 'Objetos de texturas y formas diferentes para descubrir palabras en inglés.' },
          { img: 'babySing', h: 'Canciones con gestos', p: 'Ritmos y estribillos sencillos para escuchar y moverse juntos.' },
          { img: 'flap', h: 'Cuentos cortos', p: 'Historias breves con dibujos grandes e interactivos, como los «lift the flap».' },
        ],
        facts: ['45 minutos semanales', 'De 3 a 4 bebés de la misma edad', 'El adulto participa', 'Horario fijo de septiembre a junio'],
        note: 'El adulto no solo acompaña: participa con el pequeño, y su implicación es lo que más le motiva. En cada sesión hay canciones, cuentos y juegos manipulativos.',
      },
      kids: {
        title: 'Clases de inglés para niños en Vilamajor (desde 3 años) | Ey up!',
        desc: 'Clases de inglés para niños desde 3 años en Sant Pere de Vilamajor: manualidades, juegos, canciones y lectura en grupos de 3 a 6 alumnos. Escríbenos.',
        h1: 'Clases de inglés para niños: manualidades, juegos y canciones',
        lead: 'A partir de Infantil I3 (3 años), para que se enamoren del inglés desde bien pequeños.',
        cta: 'Buscamos su grupo', char: 'eggy',
        cards: [
          { img: 'crown', h: 'Manualidades y juegos', p: 'Usar el vocabulario mientras recortamos, pegamos y jugamos.' },
          { img: 'kidsSing', h: 'Canciones y lectura', p: 'Escuchar, cantar y descubrir historias juntos.' },
          { img: 'notebook', h: 'Homework según la edad', p: 'Cada semana, un par de fichas sencillas (crucigramas, sopas de letras, relacionar vocabulario…) y un libro fácil, según la edad y el nivel.' },
        ],
        facts: ['1 hora semanal', 'De 3 a 6 alumnos de la misma edad y nivel similar', 'Desde Infantil I3 (3 años)', 'Horario fijo de septiembre a junio'],
        note: 'Cada clase combina canciones, juegos y manualidades, según el día. Hablamos en inglés y animo a los alumnos a usarlo en las actividades y para hablar conmigo. Cuando no entienden algo, traduzco la palabra clave para que entiendan y asimilen el vocabulario nuevo.',
      },
      teens: {
        title: 'Inglés para adolescentes en Sant Pere de Vilamajor | Ey up!',
        desc: 'Inglés para adolescentes en Sant Pere de Vilamajor: conversación, juegos de mesa, gramática, listening y writing en grupos de 3 a 6. Hablemos de horarios.',
        h1: 'Inglés para adolescentes: conversación, juegos de mesa y gramática',
        lead: 'Más conversación y práctica real, con un toque británico y un ambiente relajado.',
        cta: 'Hablemos de grupos y horarios', char: 'minty',
        cards: [
          { img: 'talk', h: 'Conversación', p: 'Hablar en inglés con naturalidad para ganar soltura y confianza.' },
          { img: 'board', h: 'Juegos de mesa', p: 'Dinámicas en grupo para pensar y comunicarse jugando.' },
          { img: 'listen', h: 'Gramática, listening y writing', p: 'Consolidamos la estructura del idioma, con lectura y homework según el nivel.' },
        ],
        facts: ['Desde 1º de ESO', 'Generalmente 1 hora y media semanal', 'De 3 a 6 alumnos de la misma edad y nivel similar', 'Horario fijo de septiembre a junio'],
        note: 'Si hay suficiente demanda, también hacemos grupos específicos de preparación de exámenes oficiales.',
      },
      camps: {
        title: 'Casales y talleres de inglés en Sant Pere de Vilamajor | Ey up!',
        desc: 'Casales y talleres de inglés en Sant Pere de Vilamajor: Navidad, Easter, summer camp y Halloween, con juegos, canciones y manualidades. Pregunta fechas.',
        h1: 'Casales y talleres de inglés durante todo el año',
        lead: 'Una forma distinta de disfrutar del inglés en vacaciones, tanto si ya venís a clase como si todavía no.',
        cta: 'Pregunta fechas y plazas', char: 'berry',
        items: [
          { id: 'navidad', img: 'xmas', h: 'Casal de Navidad', p: 'Canciones, juegos y manualidades navideñas en inglés durante las fiestas, como hacer y escribir postales de Navidad.' },
          { id: 'easter', img: 'easter', h: 'Taller de Easter (Semana Santa)', p: 'Celebramos la Easter a la inglesa, con juegos, manualidades y, por supuesto, la tradicional Easter egg hunt.' },
          { id: 'verano', img: 'summer', h: 'Summer camp (casal de verano)', p: 'Para jugar, crear y hablar inglés cuando termina el curso, con juegos de agua para refrescarnos.' },
          { id: 'halloween', img: 'halloween', h: 'Taller de Halloween', p: 'Cada curso celebramos Halloween con un taller lleno de actividades y vocabulario terrorífico.' },
        ],
        datesNote: 'Iremos anunciando las fechas de cada casal a medida que se acerquen. Escríbenos y te avisaremos cuando se abran las plazas.',
        info: 'Hacemos grupos por edades en diferentes fechas, según la demanda, normalmente en formato intensivo de mañana. No hace falta saber inglés. Cuando os inscribís os avisamos de todo lo que hay que traer: almuerzo, bañador para los water games, etc.',
      },
      about: {
        title: 'Quién soy: Sheila, profesora de inglés en Vilamajor | Ey up!',
        desc: 'Soy Sheila, de Ey up!: viví 8 años en Inglaterra y llevo a clase las canciones, los cuentos y las tradiciones que compartí allí con mis hijos.',
        h1: '¡Hola! Soy Sheila',
        lead: 'Doy clases de inglés en Sant Pere de Vilamajor para que niños y jóvenes lo vivan y lo disfruten.',
        body: [
          'Durante **8 años** viví en Inglaterra, y allí nacieron mis hijos. Allí aprendí el inglés del día a día: el del patio del colegio, el de las tiendas y el de las nanas.',
          'Me apasiona la lengua, soy creativa y siempre he estado rodeada de juegos y niños. Me encanta ver cómo evolucionan, desde el primer "Hello!" hasta que se atreven a hablar.',
          'Como madre, sé que un niño solo se arranca a hablar cuando se siente seguro. Por eso trabajo en **grupos de 3 a 6 alumnos**, donde puedo seguir de cerca el progreso de cada uno.',
          'En clase encontraréis **las canciones, los cuentos y las fiestas** que celebramos en Inglaterra, y actividades y manualidades pensadas para la edad y los intereses de cada grupo.',
        ],
        notForTitle: 'Quizá no somos para vosotros si…',
        notFor: [
          'Buscáis un aprendizaje tradicional, centrado en memorizar reglas.',
          'Para vosotros, aprender inglés es solo aprobar exámenes.',
          'Buscáis clases sueltas, sin continuidad durante el curso.',
          'Queréis que rellenen fichas, pero no que se lancen a hablar.',
        ],
      },
      legal: {
        title: 'Aviso legal | Ey up!', desc: 'Aviso legal de la web de Ey up! From Hello to Fluent.', h1: 'Aviso legal',
        sections: [
          ['Titular de la web', 'Nombre: Sheila Soria Caudet. NIF: 47818351V. Domicilio: Carrer Catalunya 12, 08458 Sant Pere de Vilamajor (Barcelona). Correo: contact.eyup@gmail.com. Teléfono: 611 002 210.'],
          ['Actividad', 'Clases de inglés para niños y jóvenes en Sant Pere de Vilamajor y alrededores.'],
          ['Condiciones de uso', 'Esta web es informativa. Quien la visita se compromete a hacer un uso correcto y conforme a la ley.'],
          ['Propiedad intelectual', 'Los textos, las ilustraciones, los personajes (Eggy, Minty, Spud y Berry) y el logotipo son de Ey up! From Hello to Fluent. No se permite su reproducción sin autorización.'],
          ['Enlaces externos', 'Los botones de WhatsApp llevan a un servicio externo (WhatsApp), con sus propias condiciones.'],
          ['Legislación', 'Este aviso se rige por la legislación española (Ley 34/2002, LSSI).'],
        ],
      },
      privacy: {
        title: 'Política de privacidad | Ey up!', desc: 'Política de privacidad de la web de Ey up! From Hello to Fluent.', h1: 'Política de privacidad',
        sections: [
          ['Responsable', 'Ey up! From Hello to Fluent. Titular: Sheila Soria Caudet (NIF 47818351V). Correo: contact.eyup@gmail.com.'],
          ['Qué datos tratamos', 'Esta web no tiene formularios ni recoge datos. Si nos escribes por WhatsApp, correo o teléfono, trataremos los datos que nos des (nombre, teléfono, correo y edad del alumno) solo para responderte y, si te inscribes, para gestionar las clases.'],
          ['Base legal', 'Tu consentimiento al contactarnos y, si te inscribes, la relación de prestación del servicio.'],
          ['Conservación', 'Mientras dure la relación y, después, el tiempo que exija la ley.'],
          ['Destinatarios', 'No cedemos los datos a nadie, salvo obligación legal. WhatsApp y Gmail son servicios externos con sus propias políticas.'],
          ['Derechos', 'Puedes pedir el acceso, la rectificación, la supresión, la limitación, la oposición y la portabilidad escribiendo a contact.eyup@gmail.com. También puedes reclamar ante la Autoritat Catalana de Protecció de Dades o la Agencia Española de Protección de Datos.'],
          ['Cookies', 'Esta web no usa cookies ni herramientas de analítica, y las tipografías están en el mismo servidor.'],
        ],
      },
    },
  },

  en: {
    langName: 'English', skip: 'Skip to content', menu: 'Main', langNav: 'Language',
    nav: { home: 'Home', babies: 'Babies & toddlers', kids: 'Kids', teens: 'Teens', camps: 'Camps & workshops', about: 'About me' },
    waBtn: 'Message us on WhatsApp', waShort: 'Message us', waAria: 'Message us on WhatsApp', callAria: 'Call',
    footerLegal: 'Legal notice', footerPrivacy: 'Privacy',
    otherStages: 'Other ages', reviewsTitle: 'What families say', reviewsNote: 'Real reviews from our students’ families (originals in Catalan and Spanish).',
    contactTitle: 'Shall we talk?', contactText: "Tell me your child's age and level and I'll tell you which group could fit. We'll talk about times and fees privately.",
    where: 'Sant Pere de Vilamajor and nearby towns',
    charAlt: (n) => `${n}, an Ey up! character`,
    pages: {
      home: {
        title: 'English classes for kids in Sant Pere de Vilamajor | Ey up!',
        desc: 'English classes in groups of 3 to 6 in Sant Pere de Vilamajor, from age 1 to teens. Games, songs, stories and a British touch. Message us on WhatsApp.',
        h1: 'English classes for children and teens in Sant Pere de Vilamajor',
        lead: 'A place where English is part of the fun, from age 1 to the teenage years, in small groups and at each child’s own pace.',
        quote: 'We believe children and teenagers learn best when they are involved, curious and enjoying what they do, with no pressure.',
        stagesTitle: 'Who comes to class?',
        towns: 'Families come from Sant Pere de Vilamajor, Sant Antoni de Vilamajor, Cardedeu, Llinars del Vallès, Santa Maria de Palautordera, Sant Esteve de Palautordera and Cànoves i Samalús.',
        whyTitle: 'Why Ey up!?',
        why: [
          "I lived in **England for 8 years**, where my children were born. I don't just know English from books: I've lived it at home, at school and out and about.",
          'I bring **the songs, stories and traditions** I discovered there into class. As a mum, I know how important it is for a child to feel at ease before they dare to speak.',
          'In **small groups** I get to know every student: what they enjoy and what they find hard, and I plan activities for their age.',
        ],
        whyLink: 'Meet Sheila',
        howTitle: 'How we work',
        how: [
          { img: 'origami', h: 'Games and crafts', p: 'We learn by playing, making and trying things out, using English in real, familiar situations.' },
          { img: 'songs', h: 'Songs and reading', p: 'Music and stories help children listen, remember and express themselves naturally.' },
          { img: 'notebook', h: 'Age-appropriate homework', p: 'Activities and reading at home, suited to each stage, to keep in touch with English between lessons.' },
        ],
        stepsTitle: 'How to start',
        steps: [
          { h: 'Message us', p: "On WhatsApp or by email, with your child's age." },
          { h: 'We find the group', p: 'We look at which group fits by age, level and availability.' },
          { h: 'First class', p: 'Start as soon as there’s a place, then every week on the same day and time, from September to June.' },
        ],
        gangTitle: 'Meet the gang',
        gangText: 'Spud, Eggy, Minty and Berry join us in class. Each of them has their own personality, just like our students.',
        campsTitle: 'Camps and workshops',
        campsText: 'Christmas, Easter, summer camp and Halloween: throughout the year we also share English, games and creativity.',
        campsLink: 'See camps and workshops',
        faqTitle: 'Frequently asked questions',
        faq: [
          ['From what age?', 'From age 1 up to the teenage years. Groups are the same age and a similar level.'],
          ['How many students per group?', 'From 3 to 6 students from age 3. In Babies & toddlers, 3 to 4, each with their adult.'],
          ['How long are the sessions?', 'Babies & toddlers: 45 minutes a week. Kids (from age 3): 1 hour a week. Teens: usually 1 hour and a half.'],
          ['When is the course and how do I pay?', 'From September to June, following the school calendar, with a fixed weekly time. Payment is monthly or quarterly in advance.'],
          ['How can I find out times, places and fees?', 'Message us on WhatsApp on +34 611 002 210 or email contact.eyup@gmail.com. We find a time that suits you together and explain the fees.'],
          ['What if my child misses a class?', 'Missed sessions cannot be made up or refunded.'],
          ['Is there a trial lesson?', 'We run trial sessions from time to time. Message us and we’ll tell you when the next one is.'],
          ['Can we join mid-year?', 'Yes. Enrolment is open all year, so you can start whenever there’s a place.'],
          ['Where are the lessons?', 'In a classroom in Sant Pere de Vilamajor. We share the exact address when you get in touch.'],
          ['Who is Ey up! not for?', "If you're looking for learning based on memorising rules and filling in worksheets, just passing exams, or one-off classes with no continuity, we're probably not what you're looking for."],
        ],
      },
      babies: {
        title: 'English for babies aged 1-2 in Vilamajor | Ey up!',
        desc: 'English for babies aged 1 to 2 in Sant Pere de Vilamajor: songs with actions, stories and sensory play. 45 minutes with their adult, groups of 3 to 4.',
        h1: 'English for babies aged 1 to 2, with songs and stories',
        lead: 'Discovering English through play, tunes and pictures, with their adult by their side.',
        cta: 'Ask about availability', char: 'spud',
        cards: [
          { img: 'tactile', h: 'Sensory play', p: 'Objects with different textures and shapes to discover words in English.' },
          { img: 'babySing', h: 'Songs with actions', p: 'Simple rhythms and choruses to listen and move together.' },
          { img: 'flap', h: 'Short stories', p: 'Short stories with big, interactive pictures, like lift-the-flap books.' },
        ],
        facts: ['45 minutes a week', '3 to 4 babies of the same age', 'Their adult joins in', 'Fixed weekly time, September to June'],
        note: 'The adult doesn’t just come along: they join in with their little one, and that involvement is what motivates the child most. Each session has songs, stories and hands-on games.',
      },
      kids: {
        title: 'English classes for kids in Vilamajor (age 3+) | Ey up!',
        desc: 'English classes for kids from age 3 in Sant Pere de Vilamajor: crafts, games, songs and reading in groups of 3 to 6. Message us on WhatsApp.',
        h1: 'English classes for kids: crafts, games and songs',
        lead: 'From age 3 (I3), so they fall in love with English from an early age.',
        cta: 'Find a group for your child', char: 'eggy',
        cards: [
          { img: 'crown', h: 'Crafts and games', p: 'Using new words in fun, familiar situations.' },
          { img: 'kidsSing', h: 'Songs and reading', p: 'Listening, singing and discovering stories together.' },
          { img: 'notebook', h: 'Age-appropriate homework', p: 'Each week, a couple of simple worksheets (crosswords, wordsearches, vocabulary matching…) and an easy reader, matched to age and level.' },
        ],
        facts: ['1 hour a week', '3 to 6 students of the same age and similar level', 'From age 3 (I3)', 'Fixed weekly time, September to June'],
        note: 'Each lesson mixes songs, games and crafts, depending on the day. We speak English in class and I encourage students to use it in the activities and to talk to me. When they don’t understand something, I translate the key word so they can take in the new vocabulary.',
      },
      teens: {
        title: 'English for teenagers in Sant Pere de Vilamajor | Ey up!',
        desc: 'English for teens in Sant Pere de Vilamajor: conversation, board games, grammar, listening and writing in groups of 3 to 6. Ask about groups and times.',
        h1: 'English for teens: conversation, board games and grammar',
        lead: 'More conversation and real practice, with a British touch and a relaxed atmosphere.',
        cta: 'Ask about groups and times', char: 'minty',
        cards: [
          { img: 'talk', h: 'Conversation', p: 'Speaking English naturally to gain fluency and confidence.' },
          { img: 'board', h: 'Board games', p: 'Group activities to think and communicate through play.' },
          { img: 'listen', h: 'Grammar, listening and writing', p: 'We build a solid structure, with reading and homework matched to their level.' },
        ],
        facts: ['From Year 1 of ESO (age 12)', 'Usually 1 hour and a half a week', '3 to 6 students of the same age and similar level', 'Fixed weekly time, September to June'],
        note: 'If there is enough demand, we also run specific groups to prepare for official exams.',
      },
      camps: {
        title: 'English camps and workshops in Sant Pere de Vilamajor | Ey up!',
        desc: 'English camps and workshops in Sant Pere de Vilamajor: Christmas, Easter, summer camp and Halloween, with games, songs and crafts. Ask about dates.',
        h1: 'English camps and workshops all year round',
        lead: 'A different way to enjoy English in the holidays, whether you already come to class or not.',
        cta: 'Ask about dates and places', char: 'berry',
        items: [
          { id: 'christmas', img: 'xmas', h: 'Christmas camp', p: 'Christmas songs, games and crafts in English over the festive break, like making and writing Christmas cards.' },
          { id: 'easter', img: 'easter', h: 'Easter workshop', p: 'We celebrate Easter the British way, with games, crafts and, of course, an Easter egg hunt.' },
          { id: 'summer', img: 'summer', h: 'Summer camp', p: 'To play, make things and speak English when the school year ends, with water games to cool off.' },
          { id: 'halloween', img: 'halloween', h: 'Halloween workshop', p: 'Every year we celebrate Halloween with a workshop full of activities and spooky vocabulary.' },
        ],
        datesNote: "We'll announce the dates of each camp as they get closer. Message us and we'll let you know when places open.",
        info: 'We run groups by age on different dates, depending on demand, usually as intensive morning sessions. No English needed. When you sign up we tell you everything to bring: a snack, swimsuit for the water games, and so on.',
      },
      about: {
        title: 'About me: Sheila, English teacher in Vilamajor | Ey up!',
        desc: "I'm Sheila from Ey up!: I lived in England for 8 years and I bring the songs, stories and traditions I shared there with my children into class.",
        h1: "Hi! I'm Sheila",
        lead: 'I teach English in Sant Pere de Vilamajor so children and teenagers can live it and enjoy it.',
        body: [
          "I spent **8 years** living in England, where my children were born. That's where I learnt everyday English: the language of the school gate, the shops and the nursery rhymes.",
          "I love languages, I'm creative and I've always been surrounded by games and children. I love watching them grow, from their first \"Hello!\" until they dare to speak.",
          'As a mum, I know a child only starts to speak once they feel safe. That’s why I work in **groups of 3 to 6**, where I can follow each student’s progress closely.',
          'In class you’ll find **the songs, stories and celebrations** we enjoyed in England, plus activities and crafts for the age and interests of each group.',
        ],
        notForTitle: "We might not be for you if…",
        notFor: [
          'You want traditional learning based on memorising rules.',
          'For you, learning English is only about passing exams.',
          'You want one-off classes, with no continuity during the year.',
          'You want them to fill in worksheets rather than dare to speak.',
        ],
      },
      legal: {
        title: 'Legal notice | Ey up!', desc: 'Legal notice for the Ey up! From Hello to Fluent website.', h1: 'Legal notice',
        sections: [
          ['Website owner', 'Name: Sheila Soria Caudet. Tax ID (NIF): 47818351V. Address: Carrer Catalunya 12, 08458 Sant Pere de Vilamajor (Barcelona), Spain. Email: contact.eyup@gmail.com. Phone: +34 611 002 210.'],
          ['Activity', 'English classes for children and teenagers in Sant Pere de Vilamajor and nearby towns.'],
          ['Terms of use', 'This website is for information. Visitors agree to use it properly and lawfully.'],
          ['Intellectual property', 'The texts, illustrations, characters (Eggy, Minty, Spud and Berry) and logo belong to Ey up! From Hello to Fluent. They may not be reproduced without permission.'],
          ['External links', 'The WhatsApp buttons lead to an external service (WhatsApp), with its own terms.'],
          ['Applicable law', 'This notice is governed by Spanish law (Law 34/2002, LSSI).'],
        ],
      },
      privacy: {
        title: 'Privacy policy | Ey up!', desc: 'Privacy policy for the Ey up! From Hello to Fluent website.', h1: 'Privacy policy',
        sections: [
          ['Data controller', 'Ey up! From Hello to Fluent. Owner: Sheila Soria Caudet (NIF 47818351V). Email: contact.eyup@gmail.com.'],
          ['What data we process', "This website has no forms and collects no data. If you contact us by WhatsApp, email or phone, we use the data you give us (name, phone, email and the student's age) only to reply and, if you enrol, to manage the classes."],
          ['Legal basis', 'Your consent when contacting us and, if you enrol, the service relationship.'],
          ['Retention', 'For as long as the relationship lasts and then for the period required by law.'],
          ['Recipients', 'We do not share your data with anyone unless required by law. WhatsApp and Gmail are external services with their own policies.'],
          ['Your rights', 'You can request access, rectification, erasure, restriction, objection and portability by emailing contact.eyup@gmail.com. You can also complain to the Catalan Data Protection Authority or the Spanish Data Protection Agency.'],
          ['Cookies', 'This website uses no cookies or analytics tools, and the fonts are hosted on the same server.'],
        ],
      },
    },
  },
};
