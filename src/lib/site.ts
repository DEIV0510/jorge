// Datos generales de jorgecamilognecco.com. Los textos salen del brief del cliente
// (21-nov-2026) y de la web anterior; no se inventan cifras, cargos, fechas ni contactos.
export type Lang = 'es' | 'en';
export type Txt = Record<Lang, string>;
export const LANGS: Lang[] = ['es', 'en'];

export const SITE = {
  url: 'https://jorgecamilognecco.com',
  nombre: 'Jorge Camilo Gnecco Espinosa',
  corto: 'Jorge Camilo Gnecco',
  cargo: { es: 'Presidente Ejecutivo de Morano Gruppo', en: 'Executive President of Morano Gruppo' } as Txt,
  // Redes que enlazaba la web anterior.
  linkedin: 'https://www.linkedin.com/in/jorgecamilognecco/',
  x: 'https://x.com/jorgegneccoce',
  gruppo: 'https://moranogruppo.com/',
  gruppoEmail: 'info@moranogruppo.com',
  og: '/img/og-jorge.jpg',
};

/** Páginas con su dirección en cada idioma (español en la raíz, inglés en /en/). */
export const RUTAS = {
  inicio: { es: '/', en: '/en/' },
  sobre: { es: '/sobre-mi/', en: '/en/about/' },
  trayectoria: { es: '/trayectoria/', en: '/en/career/' },
  empresas: { es: '/empresas/', en: '/en/companies/' },
  vision: { es: '/vision/', en: '/en/vision/' },
  prensa: { es: '/prensa/', en: '/en/press/' },
  contacto: { es: '/contacto/', en: '/en/contact/' },
  privacidad: { es: '/privacidad/', en: '/en/privacy/' },
} satisfies Record<string, Txt>;
export type Pagina = keyof typeof RUTAS;

export const ruta = (lang: Lang, p: Pagina = 'inicio') => RUTAS[p][lang];
export const otro = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');

export const NAV: Pagina[] = ['sobre', 'trayectoria', 'empresas', 'vision', 'prensa'];

export const ROTULO: Record<Pagina, Txt> = {
  inicio: { es: 'Inicio', en: 'Home' },
  sobre: { es: 'Sobre mí', en: 'About' },
  trayectoria: { es: 'Trayectoria', en: 'Career' },
  empresas: { es: 'Empresas', en: 'Companies' },
  vision: { es: 'Visión', en: 'Vision' },
  prensa: { es: 'Prensa', en: 'Press' },
  contacto: { es: 'Contacto', en: 'Contact' },
  privacidad: { es: 'Privacidad', en: 'Privacy' },
};

/** Rótulos de la interfaz. */
export const UI = {
  menu: { es: 'Menú', en: 'Menu' },
  cerrar: { es: 'Cerrar', en: 'Close' },
  saltar: { es: 'Saltar al contenido', en: 'Skip to content' },
  principal: { es: 'Principal', en: 'Main' },
  // Enlace al otro idioma: siempre escrito en el idioma de destino.
  cambiar: { es: 'English', en: 'Español' },
  cambiarCorto: { es: 'EN', en: 'ES' },
  conocerMas: { es: 'Conocer más', en: 'Learn more' },
  leer: { es: 'Leer', en: 'Read' },
  escuchar: { es: 'Escuchar', en: 'Listen' },
  ver: { es: 'Ver', en: 'Watch' },
  fuente: { es: 'Fuente', en: 'Source' },
  fuentes: { es: 'Fuentes', en: 'Sources' },
  webOficial: { es: 'Web oficial', en: 'Official website' },
  nuevaVentana: { es: '(se abre en otra pestaña)', en: '(opens in a new tab)' },
  derechos: { es: 'Todos los derechos reservados.', en: 'All rights reserved.' },
} satisfies Record<string, Txt>;

/** Fecha legible: «16 de noviembre de 2026» / «November 16, 2026». */
export const fecha = (iso: string, lang: Lang, corta = false) => {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  const opts: Intl.DateTimeFormatOptions = d
    ? { day: 'numeric', month: corta ? 'short' : 'long', year: 'numeric', timeZone: 'UTC' }
    : { month: 'long', year: 'numeric', timeZone: 'UTC' };
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-CO' : 'en-US', opts).format(dt).replace(/\.$/, '');
};

/** Títulos sin punto final (una sola frase). Si hay dos frases, se deja como está. */
export const sinPunto = (t: string) => (/^[^.]*\.$/.test(t) ? t.slice(0, -1) : t);

/** Logo «Jorge Camilo Gnecco — Organización Morano» en claro, para fondos azul noche. */
export const LOGO = { w: 916, h: 291, alt: 'Jorge Camilo Gnecco — Organización Morano' };
