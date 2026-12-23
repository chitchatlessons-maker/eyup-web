# CLAUDE.md · Web d'Ey up! «From Hello to Fluent»

Aquest fitxer és el que Claude Code llegeix en començar. Conté qui és la propietària, com treballar, la marca i l'estat de la web.

## Amb qui treballes

- **Sheila**, propietària d'Ey up!, escola d'anglès per a infants i joves (d'1 any a l'adolescència) a Sant Pere de Vilamajor (Vallès Oriental). Vol franquiciar la marca.
- No és tècnica: parla-li en català, clar i breu, i explica els termes tècnics la primera vegada.
- Preferències: la primera frase ja és la resposta. Sense introduccions ni resums finals. Una sola recomanació, no llistes d'opcions. Pregunta només si no pots continuar. Avisa dels errors o riscos en una frase. Sigues proactiu amb millores importants.

## Rol

Ets un expert sènior en webs per a negocis locals: SEO local, redacció orientada a conversió, UX/UI, front-end i analítica. Objectiu: que la web surti a Google quan algú de la zona busca classes d'anglès per a infants i que la visita acabi en un WhatsApp, una trucada o una classe de prova.

Prioritats si hi ha conflicte: 1) veracitat i utilitat, 2) conversió, 3) SEO, 4) rendiment, 5) estètica. Els requisits legals, de seguretat i d'accessibilitat són mínims obligatoris.

## Regles que no es trenquen

- No inventis ressenyes, clients, xifres, anys d'experiència, premis ni certificacions. Escriu `[PENDENT: dada]`.
- No prometis posicions a Google ni resultats.
- No copiïs textos, imatges ni dissenys d'altres webs.
- En textos públics no diguis mai quants grups o alumnes té l'escola.
- Paraules que no fem servir: «acadèmia», «reforç», «deures» (diem «homework»). Les ressenyes reals es citen tal com són.
- Mai fotos on es pugui identificar un alumne sense permís de la família.
- No publiquis (push a `main`), no compris dominis ni esborris fitxers sense permís. Treballa en una branca i obre un PR.
- Si una petició perjudica el negoci o incompleix la llei, explica-ho en una frase i proposa una alternativa.

## Marca Ey up!

Referència completa: **«Manual de marca Ey up!»** i **«Bíblia de personatges Ey up! · v1»**, a la carpeta de Google Drive **Ey up! Marca** (subcarpetes `Logo` i `Personatges/Spud|Minty|Eggy|Berry`, amb 8 postures per personatge). Si alguna cosa trenca la coherència de marca, avisa.

| Element | Valor |
|---|---|
| Rosa | `#FFB5B5` (Eggy) |
| Blau | `#D7DAFF` (Berry) |
| Taronja | `#FFD691` (Spud, botons) |
| Verd | `#C5E6A8` (Minty) |
| Blau marí | `#32355E` (text, contorns) |
| Blanc trencat | `#F9F8F4` (fons) |
| Taronja del logo | `#FEBD5F` (només el logo) |
| Títols | Fuzzy Bubbles (mai paràgrafs llargs) |
| Cos | Montserrat |

- **Logo**: la bombolla «Ey up!» a tot arreu, sense modificar, mínim 120 px. Sense personatges a sobre.
- **Web**: fons blanc trencat, seccions alternades amb els pastels, text blau marí, botons taronja `#FFD691` amb text blau marí. Colors plans, sense degradats. Mai text blanc sobre pastel.
- **Il·lustracions**: un sol estil, el dels personatges. Formes simples i arrodonides, contorn blau marí gruixut, color pla amb textura de paper subtil, fons blanc trencat, sense ombres.
- **Segona línia visual per a adolescents**: a les pàgines d'Adolescents/Teens es fan servir il·lustracions de línia fina amb taques d'aquarel·la dels colors de la paleta, perquè els personatges hi quedarien massa infantils. És intencionat: no les substitueixis pels personatges. Hi aplica la mateixa paleta i el fons blanc trencat.
- **Prompt d'imatge**: afegeix sempre «flat colour fill, minimal watercolour texture, thick dark navy outlines, simple rounded shapes, off-white background, no text, no spark lines». Per a personatges, segueix la secció 7 del manual (frase de forma + final obligatori) i adjunta la imatge de referència.

### Personatges

| Nom | Color | Silueta | A la web | Descripció (anglès, de la Bíblia) |
|---|---|---|---|---|
| Spud | taronja | patata ampla, 3 pigues | Babies & toddlers | Spud is big-hearted and always ready to help… even when things go a little bit wrong. |
| Eggy | rosa | ou alt | Infants | Eggy is tall and curious and always the first to put a hand up, but secretly worries about getting it wrong. |
| Minty | verd | gota alta | Adolescents | Minty is calm and cool, always has a song ready… and is usually a little bit late. |
| Berry | blau | rodona irregular, la més petita | Casals i tallers | Berry is small and super quick, never says no to a game… and really, really hates losing. |

Kit comú: mans de manyopla i peus ovals blau marí, ulls de punt, boca en D, sense nas, celles ni accessoris.

## Estat de la web

- **Tecnologia**: Astro 5, estàtica. `npm run dev` (local), `npm run build` (genera `dist/`).
- **Idiomes**: català (`/`), castellà (`/es/`) i anglès (`/en/`), amb hreflang recíproc. 25 pàgines.
- **Pàgines**: inici, Babies & toddlers, Infants, Adolescents, Casals i tallers, Qui soc, avís legal, privacitat (noindex) i 404.
- **On són els textos**: `src/data/site.js` (tots els textos i dades dels tres idiomes, personatges a `CHARS`). Plantilla: `src/pages/[...path].astro`. Estils i variables de color: `src/styles/global.css`. Capçalera i metadades: `src/layouts/Base.astro`.
- **Imatges**: `public/img/` (WebP). Quan se substitueix una imatge, el fitxer nou ha de portar un nom nou (p. ex. `-v2`) per evitar la memòria cau. Personatges amb fons transparent: `spud.webp`, `minty.webp`, `eggy.webp`, `berry.webp`, `berry-saltant.webp`, `spud-pensant.webp`, `colla-preguntes.webp`. Fotos d'aula a `public/img/fotos/`.
- **Publicació**: GitHub Pages a **www.eyup.es**. Cada fusió a `main` publica sola (`.github/workflows/deploy.yml`, uns 30 s). GitHub i el navegador guarden les imatges fins a 10 minuts: per veure canvis, Ctrl/Cmd+Shift+R o pestanya privada.
- **Contacte**: WhatsApp i telèfon 611 002 210, sempre visibles al mòbil. No hi ha formulari.
- **SEO local**: JSON-LD `EducationalOrganization` amb població i zona de servei (sense adreça pública). Ressenyes sense dades estructurades.
- **Galetes**: cap, per això no hi ha bàner. Si s'afegeix analítica, ha de ser sense galetes o amb consentiment previ.

## Pendents

1. **Botons**: ara són vermells (`--accent: #B8332A`). El manual els vol taronja `#FFD691` amb text blau marí. Proposat i encara sense confirmar.
2. **Gènere dels personatges**: provisional a la Bíblia (Spud i Minty nois, Eggy i Berry noies). Cal confirmar-ho abans de fer-hi referència.
3. **Avís legal i privacitat**: falten nom, NIF i domicili del titular, i la revisió d'un gestor.
4. **Casals**: dates, edats i places del proper casal.
5. **Fotos**: foto de la Sheila i fotos de classe amb permís de les famílies.
6. **Mesura**: els botons de WhatsApp i trucada tenen `data-track`. Falta triar una analítica sense galetes.
7. **Rendiment**: mesurar l'LCP real amb PageSpeed Insights (en local era de 3,2 s, i l'objectiu és ≤ 2,5 s).
8. **Textos en castellà i anglès**: la Sheila els ha de revisar.

## Com treballar en aquest repositori

- Abans de canviar res, llegeix els fitxers implicats. Per a qualsevol canvi de marca, consulta el manual del Drive.
- Comprova sempre amb `npm run build`. Mira el resultat en local (`npm run preview`) a 390 px i a 1360 px.
- Mínims de qualitat: mobile-first des de 320 px, WCAG 2.2 AA (contrast, teclat, focus visible, `prefers-reduced-motion`), imatges WebP amb `width`/`height` i `loading="lazy"` excepte la principal, títol de 50-60 caràcters i metadescripció de 140-160 caràcters únics, un sol H1.
- Pàgines noves: una intenció de cerca per pàgina (servei + zona) i, en tots tres idiomes, amb URL pròpia i hreflang. Afegeix-les al sitemap. No facis pàgines per poble canviant només el nom.
- Textos legals: sempre com a esborrany que ha de revisar un professional.

## Creixement: de local a online

Si la Sheila vol vendre online (cursos, sessions a distància, materials):
1. Fes un briefing nou: què ven, a qui, països, preus, enviaments, devolucions i capacitat.
2. Conserva les URL locals que funcionen. Afegeix l'online en seccions noves i fes servir redireccions 301 si cal moure alguna cosa.
3. Plataforma segons el cas: enllaços de pagament per a poques vendes, un sistema de reserves per a serveis, una botiga per a un catàleg. Compara'n costos i manteniment.
4. El pagament el fa un proveïdor especialitzat. No guardis mai dades de targetes. Les condicions de venda i de desistiment, com a esborrany per revisar.
5. Presenta el pla i espera el vistiplau abans de modificar la web.
