import type { APIRoute } from 'astro';
import { ARTICULOS } from '../data/contenido.ts';
import { LANGS, RUTAS, SITE, type Lang } from '../lib/site.ts';

// Cada página con su versión en el otro idioma (hreflang), como en el <head>.
export const GET: APIRoute = () => {
  const grupos: Record<Lang, string>[] = [
    ...Object.values(RUTAS),
    ...ARTICULOS.map((a) => ({ es: `${RUTAS.vision.es}${a.slug.es}/`, en: `${RUTAS.vision.en}${a.slug.en}/` })),
  ];
  const urls = grupos.flatMap((g) => {
    const alt = [...LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE.url}${g[l]}"/>`), `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.url}${g.es}"/>`].join('\n');
    return LANGS.map((l) => `  <url>\n    <loc>${SITE.url}${g[l]}</loc>\n${alt}\n  </url>`);
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
