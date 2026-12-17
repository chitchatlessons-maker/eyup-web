import { SITE, ROUTES, LANGS, NOINDEX } from '../data/site.js';

export function GET() {
  const keys = Object.keys(ROUTES.ca).filter((k) => !NOINDEX.includes(k));
  const urls = [];
  for (const lang of LANGS) {
    for (const k of keys) {
      const alts = LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${ROUTES[l][k]}"/>`).join('')
        + `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${ROUTES.ca[k]}"/>`;
      urls.push(`<url><loc>${SITE}${ROUTES[lang][k]}</loc>${alts}</url>`);
    }
  }
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
