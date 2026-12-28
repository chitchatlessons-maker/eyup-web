// Dades i textos de la web en els tres idiomes.
// Per canviar un text, busca'l aquí: totes les pàgines es generen a partir d'aquest fitxer.

export const SITE = 'https://www.eyup.es';
export const PHONE = '+34611002210';
export const PHONE_TXT = '611 002 210';
export const EMAIL = 'contact.eyup@gmail.com';
export const BRAND = 'Ey up! From Hello to Fluent';
export const LANGS = ['ca', 'es', 'en'];

export const ROUTES = {
  ca: { home: '/', babies: '/babies-toddlers.html', kids: '/infants.html', teens: '/adolescents.html', camps: '/casals-i-tallers.html', about: '/qui-soc.html', legal: '/avis-legal.html', privacy: '/privacitat.html', audio: '/audio.html' },
  es: { home: '/es/', babies: '/es/bebes.html', kids: '/es/ninos.html', teens: '/es/adolescentes.html', camps: '/es/casales-y-talleres.html', about: '/es/quien-soy.html', legal: '/es/aviso-legal.html', privacy: '/es/privacidad.html', audio: '/es/audio.html' },
  en: { home: '/en/', babies: '/en/babies-toddlers.html', kids: '/en/kids.html', teens: '/en/teens.html', camps: '/en/camps-and-workshops.html', about: '/en/about.html', legal: '/en/legal-notice.html', privacy: '/en/privacy.html', audio: '/en/audio.html' },
};

// L'adreça /audio és la del codi QR imprès a les fitxes de homework: no s'ha de canviar mai.
export const NOINDEX = ['legal', 'privacy', 'audio'];

// Històries per escoltar a casa, de la més nova a la més antiga.
// Les del mes més recent surten en gran; les altres, a «Històries d'altres mesos».
// Cada història nova va a dalt de tot, amb el fitxer a public/audios/ (com preparar-lo: CLAUDE.md, «Àudios»):
//   { month: '2027-01', title: 'Títol en anglès', file: '2027-01-titol.mp3' },
// Si algun mes hi ha més d'una història, s'hi pot afegir per a qui és: level: { ca: '…', es: '…', en: '…' }
// Sense cap història, la pàgina diu que arribarà aviat.
export const STORIES = [];

export const TOWNS = ['Sant Pere de Vilamajor', 'Sant Antoni de Vilamajor', 'Cardedeu', 'Llinars del Vallès', 'Santa Maria de Palautordera', 'Sant Esteve de Palautordera', 'Cànoves i Samalús'];

// Personatges: Spud nadons, Wobbly infants, Drizzle adolescents, Berry casals; un per etapa, amb el color de la seva targeta.
export const CHARS = {
  spud: { img: '/img/spud.webp', w: 480, h: 396, color: 't', tag: 'Spud is big-hearted and always ready to help… even when things go a little bit wrong.' },
  wobbly: { img: '/img/wobbly.webp', w: 386, h: 480, color: 'r', tag: 'Wobbly is tall and curious and always the first to put a hand up, but secretly worries about getting it wrong.' },
  drizzle: { img: '/img/drizzle.webp', w: 356, h: 480, color: 'v', tag: 'Drizzle is calm and cool, always has a song ready… and is usually a little bit late.' },
  berry: { img: '/img/berry.webp', w: 480, h: 421, color: 'b', tag: 'Berry is small, quick and cheeky, never says no to a game… and will try any trick to win!' },
};

export const IMG = {
  postbox: { src: '/img/bustia-contacte.webp' },
  music: { src: '/img/cancons-i-musica.webp' },
  talk: { src: '/img/dues-persones-conversant.webp' },
  listen: { src: '/img/escolta-audio-v2.webp' },
  cards: { src: '/img/jocs-cartes.webp' },
  kidsGames: { src: '/img/infants-jocs-taula.webp' },
  kidsHomework: { src: '/img/infants-homework.webp' },
  reading: { src: '/img/lectura-bus.webp' },
  notebook: { src: '/img/llibreta-homework.webp' },
  board: { src: '/img/un-joc-taula.webp' },
  halloween: { src: '/img/halloween-carbassa.webp' },
  easter: { src: '/img/easter-cistella-ous.webp' },
  origami: { src: '/img/manualitats-origami.webp' },
  crown: { src: '/img/manualitats-corona.webp' },
  kidsSing: { src: '/img/infants-cancons-lectura-r.webp' },
  babyBook: { src: '/img/nadons-llibre.webp' },
  babySing: { src: '/img/nadons-cancons-gestos.webp' },
  summer: { src: '/img/summer-camp-globus-aigua.webp' },
  tactile: { src: '/img/nadons-activitats-tactils.webp' },
  xmas: { src: '/img/nadal-postals.webp' },
  songs: { src: '/img/cancons-mans-amunt-blau-v2.webp' },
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
  { name: 'Mayte', lang: 'ca', text: 'La nostra filla desde que va amb la Sheila, ha tingut una progressio espectacular.' },
  { name: 'Janira', lang: 'ca', text: 'Estem molt contents amb les classes d’anglès! És una gran professional, propera, amable i amb molta paciència amb els nens. Sap motivar-los, fer que gaudeixin aprenent i que agafin confiança amb l’idioma. Les classes són dinàmiques, divertides i adaptades als seus ritmes. Es nota que li agrada la seva feina i que s’implica molt. La recomanem al 100%! 😊' },
];
const pick = (...names) => names.map((n) => REVIEWS.find((r) => r.name === n));
// Cada ressenya surt en una sola pàgina, i a les d'etapa ha d'encaixar amb l'edat.
// Babies & toddlers no en té cap fins que n'hi hagi una d'aquesta edat.
export const REVIEWS_AT = {
  home: pick('Janira', 'Mayte'),
  kids: pick('Shiba'),
  teens: pick('Judith', 'Luisa'),
  about: pick('Anna'),
};

const WA_MSG = {
  ca: "Hola Sheila! M'agradaria informació sobre les classes d'Ey up!",
  es: 'Hola Sheila! Me gustaría información sobre las clases de Ey up!',
  en: "Hi Sheila! I'd like some information about the classes at Ey up!",
};
export const wa = (lang) => `https://wa.me/34611002210?text=${encodeURIComponent(WA_MSG[lang])}`;

// Preu «des de»: la quota més baixa, la de Babies & toddlers. Cal actualitzar-la cada curs, abans de les matrícules.
const PRICE = 45;
const ENROL = 25; // matrícula de Babies & toddlers, per curs
const MATERIAL = 25; // material de Babies & toddlers, per curs
const COURSE = '2026-2027';

// Horari d'atenció (no el de classes). Ha de coincidir amb el del Perfil d'Empresa de Google i amb els textos `hours`.
export const OFFICE_HOURS = [
  { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '09:00', closes: '20:00' },
  { days: ['Friday'], opens: '09:00', closes: '15:30' },
];

export const T = {
  ca: {
    langName: 'Català', skip: 'Salta al contingut', menu: 'Principal', langNav: 'Idioma',
    nav: { home: 'Inici', babies: 'Babies & toddlers', kids: 'Kids', teens: 'Teens', camps: 'Casals i tallers', about: 'Qui soc' },
    waBtn: 'Parlem', waShort: 'Envieu-nos un missatge', stepsBtn: 'Fem el primer pas', waAria: 'Escriviu-nos per WhatsApp', callAria: 'Truqueu al',
    footerLegal: 'Avís legal', footerPrivacy: 'Privacitat', footerAudio: "Àudios",
    otherStages: 'Altres etapes', reviewsTitle: 'Què en diuen les famílies', reviewsNote: 'Opinions reals de famílies d\'alumnes, totes de 5 estrelles a Google.', starsLabel: '5 de 5 estrelles a Google',
    contactTitle: 'Parlem?', contactText: "Cada infant és diferent. Expliqueu-me com és el vostre i buscarem junts on encaixa millor.",
    where: 'Sant Pere de Vilamajor i rodalies',
    hours: 'Us atenem de dilluns a dijous de 9 a 20 h i divendres de 9 a 15.30 h.',
    charAlt: (n) => `${n}, personatge d'Ey up!`,
    pages: {
      home: {
        title: "Classes d'anglès a Sant Pere de Vilamajor | Ey up!",
        desc: "Classes d'anglès en grups de 3 a 6 alumnes a Sant Pere de Vilamajor, des d'1 any fins a l'adolescència. Jocs, cançons, contes i un toc britànic. Escriviu-nos.",
        h1: "Classes d'anglès per a infants i joves a Sant Pere de Vilamajor",
        lead: "Un espai on l'anglès forma part del joc des d'1 any fins a l'adolescència, en grups petits i al ritme de cada alumne.",
        quote: 'Creiem que els nens, les nenes i els joves aprenen millor quan estan implicats, curiosos i gaudint del que fan, sense pressió.',
        stagesTitle: 'Qui ve a classe?',
        priceNote: `Babies & toddlers, des de ${PRICE} €/mes + matrícula i material`,
        timesNote: 'Classes de dilluns a dijous, de 15 a 20 h, en diferents grups',
        towns: 'Venen famílies de Sant Pere de Vilamajor, Sant Antoni de Vilamajor, Cardedeu, Llinars del Vallès, Santa Maria de Palautordera, Sant Esteve de Palautordera i Cànoves i Samalús.',
        whyTitle: 'Per què Ey up!',
        why: [
          "Vaig viure **8 anys a Anglaterra**, on van néixer els meus fills. L'anglès no el conec només dels llibres: l'he viscut a casa, a la feina i al carrer.",
          "Porto a classe **les cançons, els contes i les tradicions** que vaig conèixer allà. Com a mare, sé com n'és d'important que un infant se senti a gust abans de llançar-se a parlar.",
          "Amb **grups petits** conec cada alumne: sé què li agrada i què li costa, i preparo activitats pensades per a la seva edat.",
        ],
        whyLink: 'Coneix la Sheila',
        howTitle: 'Com treballem',
        how: [
          { img: 'origami', alt: '', h: 'Jocs i manualitats', p: "Aprenem jugant, creant i experimentant per entendre l'anglès en situacions reals i properes." },
          { img: 'songs', alt: '', h: 'Cançons i lectura', p: 'La música i les històries ajuden a escoltar, recordar i expressar-se amb naturalitat.' },
          { img: 'kidsHomework', alt: '', h: 'Homework segons edat', p: "Propostes i lectura a casa adaptades a cada etapa per mantenir el contacte amb l'idioma entre classe i classe." },
        ],
        stepsTitle: 'Com començar', stepsText: 'Us ve de gust provar-ho? Escriviu-me i us explico com funcionen els grups.',
        steps: [
          { h: 'Escriviu-nos', p: "Per WhatsApp o correu, amb l'edat del vostre fill o filla i la vostra disponibilitat horària. Us resoldrem tots els dubtes que tingueu." },
          { h: 'Trobem el grup', p: 'Mirem quin grup encaixa per edat, nivell i disponibilitat.' },
          { h: 'Primera classe', p: 'Us donem la benvinguda al grup!' },
        ],
        gangTitle: 'Coneix la colla',
        gangText: "L'Spud, la Wobbly, el Drizzle i la Berry ens acompanyen a classe. Cadascun té la seva manera de ser, com els nostres alumnes.",
        campsTitle: 'Casals i tallers',
        campsText: "Nadal, Easter, summer camp i Halloween: durant l'any també compartim estones d'anglès, jocs i creativitat.",
        campsLink: 'Veure casals i tallers',
        faqTitle: 'Preguntes freqüents',
        faq: [
          ['Des de quina edat?', "Des d'1 any fins a l'adolescència. Els grups són d'edats i nivells similars."],
          ['Quants alumnes hi ha per grup?', "De 3 a 6 alumnes a partir de 3 anys. A Babies & toddlers, de 3 a 4 peques, cadascun acompanyat del seu adult."],
          ['Quant duren les sessions?', "Babies & toddlers: 45 minuts setmanals. Kids (de 3 anys a 6è de primària): 1 hora setmanal. Teens (des de 1r d'ESO): 1 hora i mitja setmanal."],
          ['Quan és el curs i com es paga?', 'De setembre a juny, segons el calendari escolar, amb horari fix setmanal. El pagament és mensual o trimestral per avançat.'],
          ['Quant costen les classes?', `Des de ${PRICE} € al mes, que és la quota de Babies & toddlers (45 minuts setmanals). La matrícula i el material es paguen a part. Kids i Teens tenen una quota diferent: escriviu-nos i us direm la del vostre grup.`],
          ['Quins horaris hi ha i com sé si queden places?', `Les classes són de dilluns a dijous, de 15 a 20 h, en diferents grups. Escriviu-nos per WhatsApp al 611 002 210 o a ${'contact.eyup@gmail.com'}. Busquem junts l'horari que us va bé.`],
          ['I si algun dia no pot venir?', "Les sessions a les quals l'alumne no pugui assistir no són recuperables ni reemborsables."],
          ['Hi ha classe de prova?', 'Sí! Veniu a conèixer-nos un dia, sense cap cost: farem jocs i activitats perquè vegeu com són les classes. Escriviu-nos i quedem.'],
          ['Es pot començar a mig curs?', 'Sí. La matrícula és oberta tot l’any, així que podeu començar quan hi hagi plaça.'],
          ['On es fan les classes?', 'En una aula de Sant Pere de Vilamajor. L’adreça exacta us la donem quan contacteu.'],
          ['Per a qui no és Ey up!?', "Si busqueu un aprenentatge centrat a memoritzar regles i omplir fitxes, només aprovar exàmens o classes soltes sense continuïtat, probablement no som el que busqueu."],
        ],
      },
      babies: {
        contactBtn: 'Reserveu la vostra plaça', contactText: 'Us ve de gust compartir una estona en anglès amb el vostre petit?', cardsIntro: "Voleu descobrir l'anglès junts, cantant i jugant?",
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
        facts: ['45 minuts setmanals', 'De 3 a 4 peques d’edats similars', 'L’adult hi participa', 'Horari fix de setembre a juny', `${PRICE} € al mes (curs ${COURSE})`, `+ ${ENROL} € de matrícula i ${MATERIAL} € de material per curs`],
        noteImg: { src: '/img/nadons-sessio-familia.webp', alt: 'Il·lustració d’una sessió amb nadons: la mestra mostra un conte i els adults participen amb els petits' },
        note: 'L’adult no només acompanya: participa amb el petit, i la seva implicació és el que més el motiva. A cada sessió hi ha cançons, contes i jocs manipulatius.',
      },
      kids: {
        contactBtn: 'Pregunteu per les places',
        title: "Anglès per a infants de 3 anys a 6è a Vilamajor | Ey up!",
        desc: "Classes d'anglès per a infants de 3 anys a 6è de primària a Sant Pere de Vilamajor: jocs, cançons, contes i manualitats en grups de 3 a 6, 1 h setmanal.",
        h1: "Classes d'anglès per a infants, de 3 anys a 6è de primària",
        lead: "Que l'anglès sigui un joc abans que una assignatura.",
        cta: 'Busquem el seu grup', char: 'wobbly',
        cards: [
          { img: 'kidsSing', h: 'De 3 a 5 anys', list: ['Cançons amb moviment i personatges de feltre', 'Contes amb solapes per aixecar i textures per tocar', 'Jocs de vocabulari i expressions', 'Manualitats mentre parlen en anglès'] },
          { img: 'kidsGames', h: 'De 1r a 6è de primària', list: ['Jocs per fer servir vocabulari, gramàtica i expressions en context', 'Conversa sobre el que els agrada', "Cançons que escolten, canten, ballen, tradueixen i escriuen, segons l'edat", "Lectura d'històries a classe", 'Manualitats'] },
          { img: 'kidsHomework', h: 'Homework cada setmana', list: ['De 3 a 5 anys: un conte per compartir en família i una fitxa per pintar el vocabulari', 'De 1r a 6è: un conte o llibre i una petita activitat, com crosswords o wordsearches'] },
        ],
        facts: ['1 hora setmanal', 'De 3 a 6 alumnes d’edats i nivells similars', 'De 3 anys a 6è de primària', 'Horari fix de setembre a juny'],
        note: 'Treballem en grups petits i en un ambient proper, amb un tastet del Regne Unit a cada classe. Tothom té espai per parlar, provar i tornar-ho a provar. Volem que perdin la vergonya, que entenguin cada cop més i que tinguin ganes de parlar.',
      },
      teens: {
        contactBtn: 'Consulteu els grups',
        contactTitle: 'Parlem-ne!', contactText: "El vostre fill o filla vol llançar-se a parlar anglès o guanyar confiança?",
        title: 'Anglès per a adolescents a Sant Pere de Vilamajor | Ey up!',
        desc: "Anglès per a adolescents des de 1r d'ESO a Sant Pere de Vilamajor: conversa, jocs de taula, cançons i listening en grups de 3 a 6, 1 hora i mitja setmanal.",
        h1: 'Anglès per a adolescents: conversa, jocs de taula i cançons',
        lead: "Que l'anglès deixi de ser una assignatura i passi a ser una llengua que volen fer servir.",
        cta: 'Parlem de grups i horaris', char: 'drizzle',
        cards: [
          { img: 'board', h: 'Conversa i jocs de taula', p: 'Parlem de temes que els interessen i juguem a jocs de taula on negocien, discuteixen i riuen en anglès.' },
          { img: 'listen', h: 'Cançons i listening', p: 'Cançons que escolten i tradueixen, i listening amb àudios i preguntes.' },
          { img: 'notebook', h: 'Manualitats i homework', p: 'Manualitats segons els gustos del grup. De homework, cada setmana unes activitats i un llibre al seu ritme, que després expliquen a classe.' },
        ],
        facts: ['Des de 1r d’ESO', '1 hora i mitja setmanal', 'De 3 a 6 alumnes d’edats i nivells similars', 'Horari fix de setembre a juny'],
        note: "Grups petits i ambient relaxat, amb un tastet del Regne Unit a cada classe. L'objectiu és que guanyin confiança per parlar i entendre l'anglès.",
      },
      camps: {
        contactBtn: 'Apunteu-vos al proper casal',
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
        contactBtn: 'Coneguem-nos',
        title: "Qui soc: Sheila, professora d'anglès a Vilamajor | Ey up!",
        desc: "Soc la Sheila, d'Ey up!: vaig viure 8 anys a Anglaterra i porto a classe les cançons, els contes i les tradicions que hi vam compartir amb els meus fills.",
        h1: 'Hola! Soc la Sheila',
        lead: "Faig classes d'anglès a Sant Pere de Vilamajor i rodalies perquè infants i joves el visquin i en gaudeixin.",
        body: [
          "## Com va començar tot",
          "Sempre m'ha apassionat l'anglès, però després de molts anys d'estudiar-lo a l'escola i a acadèmies no aconseguia parlar-lo amb fluïdesa. Als 13 anys vaig fer el meu primer viatge a Londres i em vaig enamorar de tot: els autobusos, el Big Ben, les bústies vermelles, el metro, cada racó… i sobretot de la llengua. Durant aquell primer viatge vaig saber que algun dia hi tornaria per viure-hi.",
          "## 8 anys al Regne Unit",
          "I hi vaig tornar. Primer vam viure a Devon i després a Staffordshire, on van néixer els meus fills. Vam recórrer el país de punta a punta, des de Land's End, el punt més al sud d'Anglaterra, fins a John o' Groats, a l'extrem nord d'Escòcia. Durant aquells anys vaig aprendre l'anglès de veritat: el de les botigues, les converses amb els veïns, les visites al metge, les xerrades amb les mestres i les cançons de bressol.",
          "## Per què vaig crear Ey up!",
          "Quan vam tornar, volia que els meus fills continuessin en contacte amb l'anglès, i no només parlant-lo amb mi. Vaig apuntar el gran a l'extraescolar de l'escola, però ell, que s'estimava tant el seu anglès, va començar a rebutjar les classes: no tenien res a veure amb la llengua que havia viscut.",
          "Així va néixer Ey up!, de les ganes que els infants d'aquí puguin aprendre l'anglès una mica com el vam viure nosaltres: de manera natural, vivencial i amb estima. Volia crear un espai on nens i nenes poguessin experimentar en anglès i on la llengua tingués sentit.",
          "## D'on ve el nom Ey up!",
          "«Ey up, duck!» és una salutació càlida i informal, molt típica de Staffordshire, on vivíem. Vol dir alguna cosa com «Hola!», «Què tal?» o «Com va?». I «duck» no té res a veure amb l'ànec: és una paraula afectuosa, com «carinyo» o «maco» (en anglès, «mate», «love» o «dear»). És la salutació de la nostra ciutat anglesa, i per això dona nom a les classes.",
          "## A classe",
          "Els grups són reduïts, i això ens dona l'oportunitat de conèixer-nos molt bé: jo a ells i ells a mi. Els alumnes també es coneixen entre ells, es tenen confiança i es respecten. Per això la vergonya normalment es queda fora de l'aula. M'encanta veure com passen del primer «Hello!» a llançar-se a parlar.",
          "Cada vegada elaboro més materials jo mateixa. L'Spud, la Wobbly, el Drizzle i la Berry van néixer així: necessitava imatges per explicar cada verb irregular als meus alumnes adolescents. A poc a poc s'estan fent un lloc en jocs i activitats de totes les edats.",
          "## Amb les famílies",
          "Parlem sovint, i veieu en el dia a dia el que anem treballant. Si no coincidim gaire, us faig un petit informe o ens reunim sempre que ho necessiteu.",
        ],
        notForTitle: 'Les nostres classes no encaixaran amb vosaltres si…',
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
          ['Propietat intel·lectual', "Els textos, les il·lustracions, els personatges (Wobbly, Drizzle, Spud i Berry) i el logotip són d'Ey up! From Hello to Fluent. No se'n permet la reproducció sense autorització."],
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
          ['Drets', "Podeu demanar l'accés, la rectificació, la supressió, la limitació, l'oposició i la portabilitat escrivint a contact.eyup@gmail.com. També podeu reclamar a l'Agència Espanyola de Protecció de Dades."],
          ['Galetes', 'Aquest web no fa servir galetes ni eines d’analítica, i les tipografies són al mateix servidor.'],
        ],
      },
      audio: {
        title: "La història del mes | Ey up!", desc: "Escolteu a casa la història en anglès del mes, amb la veu de la Sheila. Només cal prémer el botó.", h1: "La història del mes",
        lead: "Premeu el botó i escolteu-la junts. Una estona cada setmana ja és molt!",
        play: "Escolta la història", pause: "Pausa", soon: "La primera història arribarà aviat.",
        olderTitle: "Històries d'altres mesos", error: "No s'ha pogut carregar l'àudio. Comproveu la connexió i torneu-ho a provar.",
      },
    },
  },

  es: {
    langName: 'Castellano', skip: 'Saltar al contenido', menu: 'Principal', langNav: 'Idioma',
    nav: { home: 'Inicio', babies: 'Babies & toddlers', kids: 'Kids', teens: 'Teens', camps: 'Casales y talleres', about: 'Quién soy' },
    waBtn: 'Hablemos', waShort: 'Enviadnos un mensaje', stepsBtn: 'Demos el primer paso', waAria: 'Escribidnos por WhatsApp', callAria: 'Llamad al',
    footerLegal: 'Aviso legal', footerPrivacy: 'Privacidad', footerAudio: "Audios",
    otherStages: 'Otras etapas', reviewsTitle: 'Qué dicen las familias', reviewsNote: 'Opiniones reales de familias de alumnos, todas de 5 estrellas en Google.', starsLabel: '5 de 5 estrellas en Google',
    contactTitle: '¿Hablamos?', contactText: 'Cada niño es diferente. Contadme cómo es el vuestro y buscaremos juntos dónde encaja mejor.',
    where: 'Sant Pere de Vilamajor y alrededores',
    hours: 'Os atendemos de lunes a jueves de 9 a 20 h y viernes de 9 a 15.30 h.',
    charAlt: (n) => `${n}, personaje de Ey up!`,
    pages: {
      home: {
        title: 'Clases de inglés en Sant Pere de Vilamajor | Ey up!',
        desc: 'Clases de inglés en grupos de 3 a 6 alumnos en Sant Pere de Vilamajor, desde 1 año hasta la adolescencia. Juegos, canciones, cuentos y un toque británico.',
        h1: 'Clases de inglés para niños y jóvenes en Sant Pere de Vilamajor',
        lead: 'Un espacio donde el inglés forma parte del juego desde 1 año hasta la adolescencia, en grupos pequeños y al ritmo de cada alumno.',
        quote: 'Creemos que niños, niñas y jóvenes aprenden mejor cuando se implican, sienten curiosidad y disfrutan de lo que hacen, sin presión.',
        stagesTitle: '¿Quién viene a clase?',
        priceNote: `Babies & toddlers, desde ${PRICE} €/mes + matrícula y material`,
        timesNote: 'Clases de lunes a jueves, de 15 a 20 h, en diferentes grupos',
        towns: 'Vienen familias de Sant Pere de Vilamajor, Sant Antoni de Vilamajor, Cardedeu, Llinars del Vallès, Santa Maria de Palautordera, Sant Esteve de Palautordera y Cànoves i Samalús.',
        whyTitle: '¿Por qué Ey up!?',
        why: [
          'Viví **8 años en Inglaterra**, donde nacieron mis hijos. El inglés no lo conozco solo de los libros: lo he vivido en casa, en el trabajo y en la calle.',
          'Llevo a clase **las canciones, los cuentos y las tradiciones** que conocí allí. Como madre, sé lo importante que es que un niño se sienta a gusto antes de lanzarse a hablar.',
          'Con **grupos pequeños** conozco a cada alumno: sé qué le gusta y qué le cuesta, y preparo actividades pensadas para su edad.',
        ],
        whyLink: 'Conoced a Sheila',
        howTitle: 'Cómo trabajamos',
        how: [
          { img: 'origami', h: 'Juegos y manualidades', p: 'Aprendemos jugando, creando y experimentando para entender el inglés en situaciones reales y cercanas.' },
          { img: 'songs', h: 'Canciones y lectura', p: 'La música y las historias ayudan a escuchar, recordar y expresarse con naturalidad.' },
          { img: 'kidsHomework', h: 'Homework según la edad', p: 'Propuestas y lectura en casa adaptadas a cada etapa para mantener el contacto con el idioma entre clase y clase.' },
        ],
        stepsTitle: 'Cómo empezar', stepsText: '¿Os apetece probarlo? Escribidme y os explico cómo funcionan los grupos.',
        steps: [
          { h: 'Escribidnos', p: 'Por WhatsApp o correo, con la edad de vuestro hijo o hija y vuestra disponibilidad horaria. Resolveremos todas vuestras dudas.' },
          { h: 'Buscamos el grupo', p: 'Vemos qué grupo encaja por edad, nivel y disponibilidad.' },
          { h: 'Primera clase', p: '¡Os damos la bienvenida al grupo!' },
        ],
        gangTitle: 'Conoced a la pandilla',
        gangText: 'Spud, Wobbly, Drizzle y Berry nos acompañan en clase. Cada uno tiene su manera de ser, como nuestros alumnos.',
        campsTitle: 'Casales y talleres',
        campsText: 'Navidad, Easter, summer camp y Halloween: durante el año también compartimos ratos de inglés, juegos y creatividad.',
        campsLink: 'Ver casales y talleres',
        faqTitle: 'Preguntas frecuentes',
        faq: [
          ['¿Desde qué edad?', 'Desde 1 año hasta la adolescencia. Los grupos son de edades y niveles similares.'],
          ['¿Cuántos alumnos hay por grupo?', 'De 3 a 6 alumnos a partir de 3 años. En Babies & toddlers, de 3 a 4, cada uno acompañado de su adulto.'],
          ['¿Cuánto duran las sesiones?', 'Babies & toddlers: 45 minutos semanales. Kids (de 3 años a 6º de primaria): 1 hora semanal. Teens (desde 1º de ESO): 1 hora y media semanal.'],
          ['¿Cuándo es el curso y cómo se paga?', 'De septiembre a junio, según el calendario escolar, con horario fijo semanal. El pago es mensual o trimestral por adelantado.'],
          ['¿Cuánto cuestan las clases?', `Desde ${PRICE} € al mes, que es la cuota de Babies & toddlers (45 minutos semanales). La matrícula y el material se pagan aparte. Kids y Teens tienen una cuota diferente: escribidnos y os diremos la de vuestro grupo.`],
          ['¿Qué horarios hay y cómo sé si quedan plazas?', 'Las clases son de lunes a jueves, de 15 a 20 h, en diferentes grupos. Escribidnos por WhatsApp al 611 002 210 o a contact.eyup@gmail.com. Buscamos juntos el horario que os va bien.'],
          ['¿Y si algún día no puede venir?', 'Las sesiones a las que el alumno no pueda asistir no son recuperables ni reembolsables.'],
          ['¿Hay clase de prueba?', '¡Sí! Venid un día a conocernos, sin coste: haremos juegos y actividades para que veáis cómo son las clases. Escribidnos y quedamos.'],
          ['¿Se puede empezar a mitad de curso?', 'Sí. La matrícula está abierta todo el año, así que podéis empezar en cuanto haya plaza.'],
          ['¿Dónde son las clases?', 'En un aula de Sant Pere de Vilamajor. La dirección exacta os la damos cuando contactáis.'],
          ['¿Para quién no es Ey up!?', 'Si buscáis memorizar reglas y rellenar fichas, solo aprobar exámenes o clases sueltas sin continuidad, probablemente no somos lo que buscáis.'],
        ],
      },
      babies: {
        contactBtn: 'Reservad vuestra plaza', contactText: '¿Os apetece compartir un rato en inglés con vuestro peque?', cardsIntro: '¿Queréis descubrir el inglés juntos, cantando y jugando?',
        title: 'Inglés para bebés de 1 a 2 años en Vilamajor | Ey up!',
        desc: 'Inglés para bebés de 1 a 2 años en Sant Pere de Vilamajor: canciones con gestos, cuentos y actividades táctiles. 45 minutos con su adulto, grupos de 3 a 4.',
        h1: 'Inglés para bebés de 1 a 2 años, con canciones y cuentos',
        lead: 'Descubrir el inglés jugando, con melodías, imágenes y su adulto al lado.',
        cta: 'Consultad disponibilidad', char: 'spud',
        cards: [
          { img: 'tactile', h: 'Actividades táctiles', p: 'Objetos de texturas y formas diferentes para descubrir palabras en inglés.' },
          { img: 'babySing', h: 'Canciones con gestos', p: 'Ritmos y estribillos sencillos para escuchar y moverse juntos.' },
          { img: 'flap', h: 'Cuentos cortos', p: 'Historias breves con dibujos grandes e interactivos, como los «lift the flap».' },
        ],
        facts: ['45 minutos semanales', 'De 3 a 4 peques de edades similares', 'El adulto participa', 'Horario fijo de septiembre a junio', `${PRICE} € al mes (curso ${COURSE})`, `+ ${ENROL} € de matrícula y ${MATERIAL} € de material por curso`],
        noteImg: { src: '/img/nadons-sessio-familia.webp', alt: 'Ilustración de una sesión con bebés: la maestra enseña un cuento y los adultos participan con los pequeños' },
        note: 'El adulto no solo acompaña: participa con el pequeño, y su implicación es lo que más le motiva. En cada sesión hay canciones, cuentos y juegos manipulativos.',
      },
      kids: {
        contactBtn: 'Preguntad por las plazas',
        title: 'Inglés para niños de 3 años a 6º en Vilamajor | Ey up!',
        desc: 'Clases de inglés para niños de 3 años a 6º de primaria en Sant Pere de Vilamajor: juegos, canciones, cuentos y manualidades en grupos de 3 a 6, 1 h semanal.',
        h1: 'Clases de inglés para niños, de 3 años a 6º de primaria',
        lead: 'Que el inglés sea un juego antes que una asignatura.',
        cta: 'Busquemos su grupo', char: 'wobbly',
        cards: [
          { img: 'kidsSing', h: 'De 3 a 5 años', list: ['Canciones con movimiento y personajes de fieltro', 'Cuentos con solapas para levantar y texturas para tocar', 'Juegos de vocabulario y expresiones', 'Manualidades mientras hablan en inglés'] },
          { img: 'kidsGames', h: 'De 1º a 6º de primaria', list: ['Juegos para usar vocabulario, gramática y expresiones en contexto', 'Conversación sobre lo que les gusta', 'Canciones que escuchan, cantan, bailan, traducen y escriben, según la edad', 'Lectura de historias en clase', 'Manualidades'] },
          { img: 'kidsHomework', h: 'Homework cada semana', list: ['De 3 a 5 años: un cuento para compartir en familia y una ficha para colorear el vocabulario', 'De 1º a 6º: un cuento o un libro y una pequeña actividad, como crosswords o wordsearches'] },
        ],
        facts: ['1 hora semanal', 'De 3 a 6 alumnos de edades y niveles similares', 'De 3 años a 6º de primaria', 'Horario fijo de septiembre a junio'],
        note: 'Trabajamos en grupos pequeños y en un ambiente cercano, con un pedacito del Reino Unido en cada clase. Todos tienen espacio para hablar, probar y volver a intentarlo. Queremos que pierdan la vergüenza, que entiendan cada vez más y que tengan ganas de hablar.',
      },
      teens: {
        contactBtn: 'Consultad los grupos',
        contactTitle: '¡Hablemos!', contactText: '¿Vuestro hijo o hija quiere lanzarse a hablar inglés o ganar confianza?',
        title: 'Inglés para adolescentes en Sant Pere de Vilamajor | Ey up!',
        desc: 'Inglés para adolescentes desde 1º de ESO en Sant Pere de Vilamajor: conversación, juegos de mesa, canciones y listening en grupos de 3 a 6, 1 h 30 semanal.',
        h1: 'Inglés para adolescentes: conversación, juegos de mesa y canciones',
        lead: 'Que el inglés deje de ser una asignatura y pase a ser una lengua que quieran usar.',
        cta: 'Hablemos de grupos y horarios', char: 'drizzle',
        cards: [
          { img: 'board', h: 'Conversación y juegos de mesa', p: 'Hablamos de temas que les interesan y jugamos a juegos de mesa en los que negocian, discuten y se ríen en inglés.' },
          { img: 'listen', h: 'Canciones y listening', p: 'Canciones que escuchan y traducen, y listening con audios y preguntas.' },
          { img: 'notebook', h: 'Manualidades y homework', p: 'Manualidades según los gustos del grupo. De homework, cada semana unas actividades y un libro a su ritmo, que luego cuentan en clase.' },
        ],
        facts: ['Desde 1º de ESO', '1 hora y media semanal', 'De 3 a 6 alumnos de edades y niveles similares', 'Horario fijo de septiembre a junio'],
        note: 'Grupos pequeños y ambiente relajado, con un pedacito del Reino Unido en cada clase. El objetivo es que ganen confianza para hablar y entender inglés.',
      },
      camps: {
        contactBtn: 'Apuntaos al próximo casal',
        title: 'Casales y talleres de inglés en Sant Pere de Vilamajor | Ey up!',
        desc: 'Casales y talleres de inglés en Sant Pere de Vilamajor: Navidad, Easter, summer camp y Halloween, con juegos, canciones y manualidades. Preguntad por las fechas.',
        h1: 'Casales y talleres de inglés durante todo el año',
        lead: 'Una forma distinta de disfrutar del inglés en vacaciones, tanto si ya venís a clase como si todavía no.',
        cta: 'Preguntad por fechas y plazas', char: 'berry',
        items: [
          { id: 'navidad', img: 'xmas', h: 'Casal de Navidad', p: 'Canciones, juegos y manualidades navideñas en inglés durante las fiestas, como hacer y escribir postales de Navidad.' },
          { id: 'easter', img: 'easter', h: 'Taller de Easter (Semana Santa)', p: 'Celebramos Easter a la inglesa, con juegos, manualidades y, por supuesto, la tradicional Easter egg hunt.' },
          { id: 'verano', img: 'summer', h: 'Summer camp (casal de verano)', p: 'Para jugar, crear y hablar inglés cuando termina el curso, con juegos de agua para refrescarnos.' },
          { id: 'halloween', img: 'halloween', h: 'Taller de Halloween', p: 'Cada curso celebramos Halloween con un taller lleno de actividades y vocabulario terrorífico.' },
        ],
        datesNote: 'Iremos anunciando las fechas de cada casal a medida que se acerquen. Escribidnos y os avisaremos cuando se abran las plazas.',
        info: 'Hacemos grupos por edades en diferentes fechas, según la demanda, normalmente en formato intensivo de mañana. No hace falta saber inglés. Cuando os inscribís os avisamos de todo lo que hay que traer: almuerzo, bañador para los water games, etc.',
      },
      about: {
        contactBtn: 'Conozcámonos',
        title: 'Quién soy: Sheila, profesora de inglés en Vilamajor | Ey up!',
        desc: 'Soy Sheila, de Ey up!: viví 8 años en Inglaterra y llevo a clase las canciones, los cuentos y las tradiciones que compartí allí con mis hijos.',
        h1: '¡Hola! Soy Sheila',
        lead: 'Doy clases de inglés en Sant Pere de Vilamajor y alrededores para que niños y jóvenes lo vivan y lo disfruten.',
        body: [
          "## Cómo empezó todo",
          "Siempre me ha apasionado el inglés, pero después de muchos años estudiándolo en el colegio y en academias no conseguía hablarlo con fluidez. A los 13 años hice mi primer viaje a Londres y me enamoré de todo: los autobuses, el Big Ben, los buzones rojos, el metro, cada rincón… y sobre todo de la lengua. Durante aquel primer viaje supe que algún día volvería para vivir allí.",
          "## 8 años en el Reino Unido",
          "Y volví. Primero vivimos en Devon y después en Staffordshire, donde nacieron mis hijos. Recorrimos el país de punta a punta, desde Land's End, el punto más al sur de Inglaterra, hasta John o' Groats, en el extremo norte de Escocia. Durante aquellos años aprendí el inglés de verdad: el de las tiendas, las conversaciones con los vecinos, las visitas al médico, las charlas con las maestras y las nanas.",
          "## Por qué creé Ey up!",
          "Cuando volvimos, quería que mis hijos siguieran en contacto con el inglés, y no solo hablándolo conmigo. Apunté al mayor a la extraescolar del colegio, pero él, que quería tanto su inglés, empezó a rechazar las clases: no tenían nada que ver con la lengua que había vivido.",
          "Así nació Ey up!, de las ganas de que los niños de aquí puedan aprender inglés un poco como lo vivimos nosotros: de forma natural, vivencial y con cariño. Quería crear un espacio donde niños y niñas pudieran experimentar en inglés y donde la lengua tuviera sentido.",
          "## De dónde viene el nombre Ey up!",
          "«Ey up, duck!» es un saludo cálido e informal, muy típico de Staffordshire, donde vivíamos. Significa algo así como «¡Hola!», «¿Qué tal?» o «¿Cómo va?». Y «duck» no tiene nada que ver con el pato: es una palabra cariñosa, como «cariño» o «guapo» (en inglés, «mate», «love» o «dear»). Es el saludo de nuestra ciudad inglesa, y por eso da nombre a las clases.",
          "## En clase",
          "Los grupos son reducidos, y eso nos da la oportunidad de conocernos muy bien: yo a ellos y ellos a mí. Los alumnos también se conocen entre ellos, se tienen confianza y se respetan. Por eso la vergüenza normalmente se queda fuera del aula. Me encanta ver cómo pasan del primer «Hello!» a lanzarse a hablar.",
          "Cada vez elaboro más materiales yo misma. Spud, Wobbly, Drizzle y Berry nacieron así: necesitaba imágenes para explicar cada verbo irregular a mis alumnos adolescentes. Poco a poco se están haciendo un hueco en juegos y actividades de todas las edades.",
          "## Con las familias",
          "Hablamos a menudo, y veis en el día a día lo que vamos trabajando. Si no coincidimos mucho, os hago un pequeño informe o nos reunimos siempre que lo necesitéis.",
        ],
        notForTitle: 'Nuestras clases no encajarán con vosotros si…',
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
          ['Propiedad intelectual', 'Los textos, las ilustraciones, los personajes (Wobbly, Drizzle, Spud y Berry) y el logotipo son de Ey up! From Hello to Fluent. No se permite su reproducción sin autorización.'],
          ['Enlaces externos', 'Los botones de WhatsApp llevan a un servicio externo (WhatsApp), con sus propias condiciones.'],
          ['Legislación', 'Este aviso se rige por la legislación española (Ley 34/2002, LSSI).'],
        ],
      },
      privacy: {
        title: 'Política de privacidad | Ey up!', desc: 'Política de privacidad de la web de Ey up! From Hello to Fluent.', h1: 'Política de privacidad',
        sections: [
          ['Responsable', 'Ey up! From Hello to Fluent. Titular: Sheila Soria Caudet (NIF 47818351V). Correo: contact.eyup@gmail.com.'],
          ['Qué datos tratamos', 'Esta web no tiene formularios ni recoge datos. Si nos escribís por WhatsApp, correo o teléfono, trataremos los datos que nos deis (nombre, teléfono, correo y edad del alumno) solo para responderos y, si os inscribís, para gestionar las clases.'],
          ['Base legal', 'Vuestro consentimiento al contactarnos y, si os inscribís, la relación de prestación del servicio.'],
          ['Conservación', 'Mientras dure la relación y, después, el tiempo que exija la ley.'],
          ['Destinatarios', 'No cedemos los datos a nadie, salvo obligación legal. WhatsApp y Gmail son servicios externos con sus propias políticas.'],
          ['Derechos', 'Podéis pedir el acceso, la rectificación, la supresión, la limitación, la oposición y la portabilidad escribiendo a contact.eyup@gmail.com. También podéis reclamar ante la Agencia Española de Protección de Datos.'],
          ['Cookies', 'Esta web no usa cookies ni herramientas de analítica, y las tipografías están en el mismo servidor.'],
        ],
      },
      audio: {
        title: "La historia del mes | Ey up!", desc: "Escuchad en casa la historia en inglés del mes, con la voz de Sheila. Solo hay que pulsar el botón.", h1: "La historia del mes",
        lead: "Pulsad el botón y escuchadla juntos. ¡Un ratito cada semana ya es mucho!",
        play: "Escucha la historia", pause: "Pausa", soon: "La primera historia llegará pronto.",
        olderTitle: "Historias de otros meses", error: "No se ha podido cargar el audio. Comprobad la conexión y volved a intentarlo.",
      },
    },
  },

  en: {
    langName: 'English', skip: 'Skip to content', menu: 'Main', langNav: 'Language',
    nav: { home: 'Home', babies: 'Babies & toddlers', kids: 'Kids', teens: 'Teens', camps: 'Camps & workshops', about: 'About me' },
    waBtn: "Let's talk", waShort: 'Send us a message', stepsBtn: 'Take the first step', waAria: 'Message us on WhatsApp', callAria: 'Call',
    footerLegal: 'Legal notice', footerPrivacy: 'Privacy', footerAudio: "Audio stories",
    otherStages: 'Other ages', reviewsTitle: 'What families say', reviewsNote: 'Real reviews from our students’ families, all 5 stars on Google (originals in Catalan and Spanish).', starsLabel: '5 out of 5 stars on Google',
    contactTitle: 'Shall we talk?', contactText: "Every child is different. Tell me about yours and together we'll find where they fit best.",
    where: 'Sant Pere de Vilamajor and nearby towns',
    hours: 'Get in touch Monday to Thursday, 9 am to 8 pm, or Friday, 9 am to 3.30 pm.',
    charAlt: (n) => `${n}, an Ey up! character`,
    pages: {
      home: {
        title: 'English classes for kids in Sant Pere de Vilamajor | Ey up!',
        desc: 'English classes in groups of 3 to 6 in Sant Pere de Vilamajor, from age 1 to teens. Games, songs, stories and a British touch. Message us on WhatsApp.',
        h1: 'English classes for children and teens in Sant Pere de Vilamajor',
        lead: 'A place where English is part of the fun, from age 1 to the teenage years, in small groups and at each child’s own pace.',
        quote: 'We believe children and teenagers learn best when they’re fully engaged, curious and enjoying what they do, with no pressure.',
        stagesTitle: 'Who comes to class?',
        priceNote: `Babies & toddlers, from €${PRICE}/month + enrolment fee and materials`,
        timesNote: 'Classes Monday to Thursday, 3 pm to 8 pm, in different groups',
        towns: 'Families come from Sant Pere de Vilamajor, Sant Antoni de Vilamajor, Cardedeu, Llinars del Vallès, Santa Maria de Palautordera, Sant Esteve de Palautordera and Cànoves i Samalús.',
        whyTitle: 'Why Ey up!?',
        why: [
          "I lived in **England for 8 years**, where my children were born. I don't just know English from books: I've lived it at home, at work and out and about.",
          'I bring **the songs, stories and traditions** I discovered there into class. As a mum, I know how important it is for a child to feel at ease before they dare to speak.',
          'In **small groups** I get to know every student: what they enjoy and what they find hard, and I plan activities for their age.',
        ],
        whyLink: 'Meet Sheila',
        howTitle: 'How we work',
        how: [
          { img: 'origami', h: 'Games and crafts', p: 'We learn by playing, making and trying things out, using English in real, familiar situations.' },
          { img: 'songs', h: 'Songs and reading', p: 'Music and stories help children listen, remember and express themselves naturally.' },
          { img: 'kidsHomework', h: 'Age-appropriate homework', p: 'Activities and reading at home, suited to each stage, to keep in touch with English between lessons.' },
        ],
        stepsTitle: 'How to start', stepsText: "Fancy giving it a try? Drop me a message and I'll explain how the groups work.",
        steps: [
          { h: 'Message us', p: "On WhatsApp or by email, with your child's age and the times that suit you. We'll answer any questions you have." },
          { h: 'We find the group', p: 'We look at which group fits by age, level and availability.' },
          { h: 'First class', p: 'Welcome to the group!' },
        ],
        gangTitle: 'Meet the gang',
        gangText: 'Spud, Wobbly, Drizzle and Berry join us in class. Each of them has their own personality, just like our students.',
        campsTitle: 'Camps and workshops',
        campsText: 'Christmas, Easter, summer camp and Halloween: throughout the year we also share English, games and creativity.',
        campsLink: 'See camps and workshops',
        faqTitle: 'Frequently asked questions',
        faq: [
          ['From what age?', 'From age 1 up to the teenage years. Groups are of similar ages and levels.'],
          ['How many students per group?', '3 to 6 students per group from age 3. In Babies & toddlers, 3 to 4, each with their adult.'],
          ['How long are the sessions?', 'Babies & toddlers: 45 minutes a week. Kids (ages 3 to 12): 1 hour a week. Teens (from Year 1 of ESO): 1 hour and a half a week.'],
          ['When is the course and how do I pay?', 'From September to June, following the school calendar, with a fixed weekly time. Payment is monthly or quarterly in advance.'],
          ['How much are the classes?', `From €${PRICE} a month, which is the Babies & toddlers fee (45 minutes a week). The enrolment fee and materials are paid separately. Kids and Teens have a different fee: message us and we’ll tell you the one for your group.`],
          ['What times are the classes, and how do I know if there are places?', 'Classes run from Monday to Thursday, between 3 pm and 8 pm, in different groups. Message us on WhatsApp on +34 611 002 210 or email contact.eyup@gmail.com. Together we’ll find a time that suits you.'],
          ['What if my child misses a class?', 'Missed sessions cannot be made up or refunded.'],
          ['Is there a trial lesson?', 'Yes! Come and meet us one day, free of charge: we’ll do games and activities so you can see what our classes are like. Drop us a line and we’ll find a day.'],
          ['Can we join mid-year?', 'Yes. Enrolment is open all year, so you can start whenever there’s a place.'],
          ['Where are the lessons?', 'In a classroom in Sant Pere de Vilamajor. We share the exact address when you get in touch.'],
          ['Who is Ey up! not for?', "If you're looking for learning based on memorising rules and filling in worksheets, just passing exams, or one-off classes with no continuity, we're probably not the right fit."],
        ],
      },
      babies: {
        contactBtn: 'Book your place', contactText: 'Fancy sharing some time in English with your little one?', cardsIntro: 'Want to discover English together, singing and playing?',
        title: 'English for babies aged 1-2 in Vilamajor | Ey up!',
        desc: 'English for babies aged 1 to 2 in Sant Pere de Vilamajor: songs with actions, stories and sensory play. 45 minutes with their adult, groups of 3 to 4.',
        h1: 'English for babies aged 1 to 2, with songs and stories',
        lead: 'Discovering English through play, tunes and pictures, with their adult by their side.',
        cta: 'Ask about availability', char: 'spud',
        cards: [
          { img: 'tactile', h: 'Sensory play', p: 'Objects with different textures and shapes to discover words in English.' },
          { img: 'babySing', h: 'Songs with actions', p: 'Simple rhythms and choruses to listen and move to together.' },
          { img: 'flap', h: 'Short stories', p: 'Little tales with big, interactive pictures, like lift-the-flap books.' },
        ],
        facts: ['45 minutes a week', '3 to 4 little ones of similar ages', 'Their adult joins in', 'Fixed weekly time, September to June', `€${PRICE} a month (${COURSE} school year)`, `+ €${ENROL} enrolment fee and €${MATERIAL} for materials per school year`],
        noteImg: { src: '/img/nadons-sessio-familia.webp', alt: 'Illustration of a baby session: the teacher shows a story book and the adults join in with their little ones' },
        note: 'The adult doesn’t just come along: they join in with the child, and that involvement is what motivates the child most. Each session has songs, stories and hands-on games.',
      },
      kids: {
        contactBtn: 'Ask about places',
        title: 'English classes for kids in Vilamajor (age 3+) | Ey up!',
        desc: 'English classes in Sant Pere de Vilamajor for kids aged 3 to 12: games, songs, stories and crafts in small groups of 3 to 6 students, one hour a week.',
        h1: 'English classes for kids aged 3 to 12',
        lead: 'Let English be a game before it becomes a school subject.',
        cta: 'Find a group for your child', char: 'wobbly',
        cards: [
          { img: 'kidsSing', h: 'Ages 3 to 5', list: ['Action songs and felt characters', 'Lift-the-flap and touch-and-feel stories', 'Games with words and everyday phrases', 'Crafts while we chat in English'] },
          { img: 'kidsGames', h: 'Ages 6 to 12', list: ['Games to use vocabulary, grammar and phrases in context', 'Chatting about the things they love', 'Songs they listen to, sing, dance to, translate and write, depending on their age', 'Reading stories together in class', 'Crafts'] },
          { img: 'kidsHomework', h: 'Homework every week', list: ['Ages 3 to 5: a story to share at home and a vocabulary colouring sheet', 'Ages 6 to 12: a story or book and a short activity, such as a crossword or wordsearch'] },
        ],
        facts: ['1 hour a week', '3 to 6 students of similar ages and levels', 'Ages 3 to 12', 'Fixed weekly time, September to June'],
        note: 'We work in small groups with a warm, friendly atmosphere and a little taste of the UK in every lesson. Everyone gets the space to speak, have a go and try again. We want them to lose their shyness, understand more and more, and be keen to speak.',
      },
      teens: {
        contactBtn: 'Check the groups',
        contactTitle: "Let's talk!", contactText: "Does your teenager want to start speaking English or gain confidence?",
        title: 'English for teenagers in Sant Pere de Vilamajor | Ey up!',
        desc: 'English for teens from Year 1 of ESO in Sant Pere de Vilamajor: conversation, board games, songs and listening in groups of 3 to 6, 90 minutes a week.',
        h1: 'English for teens: conversation, board games and songs',
        lead: 'Helping English stop being a school subject and become a language they want to use.',
        cta: 'Ask about groups and times', char: 'drizzle',
        cards: [
          { img: 'board', h: 'Conversation and board games', p: 'We talk about topics they care about and play board games where they negotiate, argue and laugh in English.' },
          { img: 'listen', h: 'Songs and listening', p: 'Songs they listen to and translate, plus listening practice with audio and questions.' },
          { img: 'notebook', h: 'Crafts and homework', p: 'Crafts chosen to suit the group. For homework, a few activities each week and a book at their own pace, which they then tell the class about.' },
        ],
        facts: ['From Year 1 of ESO (age 12)', '1 hour and a half a week', '3 to 6 students of similar ages and levels', 'Fixed weekly time, September to June'],
        note: 'Small groups and a relaxed atmosphere, with a little taste of the UK in every lesson. The aim is for them to gain the confidence to speak and understand English.',
      },
      camps: {
        contactBtn: 'Sign up for the next camp',
        title: 'English camps and workshops in Sant Pere de Vilamajor | Ey up!',
        desc: 'English camps and workshops in Sant Pere de Vilamajor: Christmas, Easter, summer camp and Halloween, with games, songs and crafts. Ask about dates.',
        h1: 'English camps and workshops all year round',
        lead: 'A different way to enjoy English in the holidays, whether you already come to class or not.',
        cta: 'Ask about dates and places', char: 'berry',
        items: [
          { id: 'christmas', img: 'xmas', h: 'Christmas camp', p: 'Festive songs, games and crafts in English over the holidays, such as making and writing Christmas cards.' },
          { id: 'easter', img: 'easter', h: 'Easter workshop', p: 'We celebrate Easter the British way, with games, crafts and, of course, an Easter egg hunt.' },
          { id: 'summer', img: 'summer', h: 'Summer camp', p: 'To play, make things and speak English when the school year ends, with water games to cool off.' },
          { id: 'halloween', img: 'halloween', h: 'Halloween workshop', p: 'Every year we mark Halloween with a workshop full of activities and spooky vocabulary.' },
        ],
        datesNote: "We'll announce the dates of each camp as they get closer. Get in touch and we'll let you know when places open.",
        info: 'We run groups by age on different dates, depending on demand, usually as intensive morning sessions. No English needed. When you sign up we tell you everything you need to bring: a snack, a swimsuit for the water games and so on.',
      },
      about: {
        contactBtn: "Let's meet",
        title: 'About me: Sheila, English teacher in Vilamajor | Ey up!',
        desc: "I'm Sheila from Ey up!: I lived in England for 8 years and I bring the songs, stories and traditions I shared there with my children into class.",
        h1: "Hi! I'm Sheila",
        lead: 'I teach English in Sant Pere de Vilamajor and nearby towns so children and teenagers can experience it and enjoy it.',
        body: [
          "## How it all began",
          "I've always loved English, but after many years of studying it at school and in language academies I still couldn't speak it fluently. At 13 I went on my first trip to London and fell in love with everything: the buses, Big Ben, the red postboxes, the Underground, every corner… and above all the language. On that first trip I knew that one day I'd go back to live there.",
          "## 8 years in the UK",
          "And I did. First we lived in Devon and then in Staffordshire, where my children were born. We travelled the country from end to end, from Land's End, the southernmost point of England, to John o' Groats at the far north of Scotland. During those years I learnt real English: the language of the shops, chats with the neighbours, visits to the doctor, conversations with the teachers and nursery rhymes.",
          "## Why I started Ey up!",
          "When we came back, I wanted my children to stay in touch with English, and not just by speaking it with me. I signed my eldest up for the after-school English class, but although he loved his English so much, he soon started to resist the lessons: they had nothing to do with the language he had lived.",
          "That's how Ey up! was born: from wanting children here to learn English a little like we lived it, naturally, hands-on and with love. My idea was to create a space where children could experiment in English and where the language made sense.",
          "## Where the name Ey up! comes from",
          "“Ey up, duck!” is a warm, informal greeting, very typical of Staffordshire, where we lived. It means something like “Hello!”, “Alright?” or “How's it going?”. And “duck” has nothing to do with the bird: it's a term of affection, closer to “love”, “mate” or “dear”. It's the greeting of our English home town, so it gave its name to the classes.",
          "## In class",
          "Groups are small, so we really get to know each other: I learn all about them and they learn about me. The students also bond, trust and respect one another. That's why shyness usually stays outside the classroom. I love watching them go from their first “Hello!” to really speaking.",
          "More and more, I make my own materials. Spud, Wobbly, Drizzle and Berry were born that way: I needed pictures to explain each irregular verb to my teenage students. Little by little they're finding their way into games and activities for all ages.",
          "## With families",
          "We talk often, and you can see day to day what we're working on. If we don't see each other much, I write a short report or we meet whenever you need.",
        ],
        notForTitle: "Our classes won't be the right fit for you if…",
        notFor: [
          'You’re after traditional learning based on memorising rules.',
          'For you, learning English is only about passing exams.',
          'You need one-off classes, with no continuity during the year.',
          'You’d rather they filled in worksheets than dared to speak.',
        ],
      },
      legal: {
        title: 'Legal notice | Ey up!', desc: 'Legal notice for the Ey up! From Hello to Fluent website.', h1: 'Legal notice',
        sections: [
          ['Website owner', 'Name: Sheila Soria Caudet. Tax ID (NIF): 47818351V. Address: Carrer Catalunya 12, 08458 Sant Pere de Vilamajor (Barcelona), Spain. Email: contact.eyup@gmail.com. Phone: +34 611 002 210.'],
          ['Activity', 'English classes for children and teenagers in Sant Pere de Vilamajor and nearby towns.'],
          ['Terms of use', 'This website is for information. Visitors agree to use it properly and lawfully.'],
          ['Intellectual property', 'The texts, illustrations, characters (Wobbly, Drizzle, Spud and Berry) and logo belong to Ey up! From Hello to Fluent. They may not be reproduced without permission.'],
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
          ['Your rights', 'You can request access, rectification, erasure, restriction, objection and portability by emailing contact.eyup@gmail.com. You can also complain to the Spanish Data Protection Agency.'],
          ['Cookies', 'This website uses no cookies or analytics tools, and the fonts are hosted on the same server.'],
        ],
      },
      audio: {
        title: "Story of the month | Ey up!", desc: "Listen to this month's English story at home, read by Sheila. Just press the button.", h1: "Story of the month",
        lead: "Press the button and listen together. A little every week goes a long way!",
        play: "Listen to the story", pause: "Pause", soon: "The first story is coming soon.",
        olderTitle: "Stories from other months", error: "The audio could not be loaded. Please check your connection and try again.",
      },
    },
  },
};
