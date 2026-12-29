// Publicaciones en medios sobre Jorge Camilo Gnecco Espinosa. Salen de la sección de
// noticias de moranogruppo.com (enlaces del cliente, comprobados) y de la web anterior.
// El resumen es propio (no se copia el texto del medio) y la foto es del grupo, no del medio.
// Los enlaces de la web anterior que ya no existen no se publican (ver docs/PENDIENTES.md).
import type { Txt } from '../lib/site.ts';
import { PODCAST } from './videos.ts';

export type Tema = 'saf' | 'internacional' | 'agroindustria' | 'liderazgo' | 'reconocimientos';

export const TEMAS: Record<Tema, Txt> = {
  saf: { es: 'SAF y energía', en: 'SAF and energy' },
  internacional: { es: 'Internacionalización', en: 'Internationalization' },
  agroindustria: { es: 'Agroindustria', en: 'Agribusiness' },
  liderazgo: { es: 'Liderazgo y trayectoria', en: 'Leadership and career' },
  reconocimientos: { es: 'Reconocimientos', en: 'Recognitions' },
};

export type Publicacion = {
  id: string;
  medio: string;
  fecha: string | null; // AAAA-MM-DD; null = el medio no muestra fecha
  titulo: string; // título original del medio
  idioma: 'es' | 'en';
  resumen: Txt;
  temas: Tema[];
  url: string;
  foto: string;
  formato?: 'audio' | 'video' | 'podcast';
  plataforma?: string;
  duracion?: string;
  x?: string; // publicación del medio en X
};

export const PRENSA: Publicacion[] = [
  {
    // Forbes también da ventas y facturación: no se repiten aquí (lo pide el brief).
    id: 'forbes-colombia-que-exporta',
    medio: 'Forbes Colombia',
    fecha: '2026-12-25',
    titulo: 'La Colombia que exporta: 100 empresas concentran siete de cada diez dólares',
    idioma: 'es',
    resumen: {
      es: 'Forbes Colombia analiza quiénes sostienen las exportaciones del país y pone la transformación de Morano Gruppo entre los ejemplos de empresas que se abren espacio en el exterior, con la mirada en Europa, África, la India y el combustible sostenible de aviación.',
      en: 'Forbes Colombia looks at who drives the country’s exports and presents the transformation of Morano Gruppo as one example of companies making their way abroad, with an eye on Europe, Africa, India and sustainable aviation fuel.',
    },
    temas: ['internacional', 'agroindustria'],
    url: 'https://forbes.co/2026/12/25/negocios/la-colombia-que-exporta-100-empresas-concentran-siete-de-cada-diez-dolares/',
    foto: 'puerto',
  },
  {
    id: 'valora-sector-palmero-saf',
    medio: 'Valora Analitik',
    fecha: '2026-12-09',
    titulo: 'Sector palmero en Colombia crece a cifras récord; combustible SAF es la nueva oportunidad',
    idioma: 'es',
    resumen: {
      es: 'En entrevista con Valora Analitik, explica que Morano Gruppo proyecta crecer un 12 % en 2027 y duplicar su inversión, apoyado en su expansión hacia Estados Unidos, Europa y África.',
      en: 'In an interview with Valora Analitik, he explains that Morano Gruppo expects to grow 12% in 2027 and double its investment, backed by its expansion into the United States, Europe and Africa.',
    },
    temas: ['saf', 'internacional'],
    url: 'https://www.valoraanalitik.com/sector-palmero-en-colombia-crece-a-cifras-record-combustible-saf-es-la-nueva-oportunidad/',
    foto: 'planta-tanques',
    x: 'https://x.com/ValoraAnalitik/status/2130848540075118927',
  },
  {
    id: 'caracol-al-campo',
    medio: 'Caracol Radio',
    fecha: '2026-12-05',
    titulo: 'Al Campo: la palma de aceite y el combustible de aviación',
    idioma: 'es',
    resumen: {
      es: 'Al Campo, el programa agropecuario de Caracol Radio, dedica un espacio a la palma de aceite colombiana y a su nueva oportunidad como materia prima del combustible sostenible de aviación.',
      en: 'Al Campo, Caracol Radio’s farming programme, devotes a segment to Colombian oil palm and its new opportunity as a feedstock for sustainable aviation fuel.',
    },
    temas: ['saf'],
    url: 'https://open.spotify.com/episode/0anLeTnPozL7E8CgYsFY5X',
    foto: 'famar-bodega',
    formato: 'audio',
    plataforma: 'Spotify',
    duracion: '47 min',
  },
  {
    id: 'business-outstanders-perfil',
    medio: 'Business Outstanders',
    fecha: '2026-11-28',
    titulo: 'Jorge Camilo Gnecco Espinosa: From Colombian Roots to Global Palm Oil Leadership',
    idioma: 'en',
    resumen: {
      es: 'Perfil de su trayectoria al frente de Morano Gruppo: cómo una empresa familiar de Santa Marta se convirtió en un grupo de aceite de palma con clientes en Norteamérica, Europa y Asia.',
      en: 'A profile of his career at the head of Morano Gruppo: how a family business from Santa Marta became a palm oil group with clients in North America, Europe and Asia.',
    },
    temas: ['liderazgo', 'internacional'],
    url: 'https://businessoutstanders.com/leadership/jorge-gnecco-espinosa-morano-gruppo-palm-oil',
    foto: 'oleo-planta',
  },
  {
    id: 'la-republica-saf',
    medio: 'La República',
    fecha: '2026-11-27',
    titulo: 'Así funciona el combustible de aviación, SAF, que se podrá hacer con aceite de palma',
    idioma: 'es',
    resumen: {
      es: 'La República explica cómo funciona el combustible sostenible de aviación hecho con aceite de palma y el mercado que abre en Colombia; señala que el país puede ser un proveedor estratégico para descarbonizar la aviación.',
      en: 'La República explains how sustainable aviation fuel made from palm oil works and the market it opens in Colombia; he notes that the country can become a strategic supplier for decarbonizing aviation.',
    },
    temas: ['saf'],
    url: 'https://amp.larepublica.co/responsabilidad-social/asi-funciona-el-combustible-de-aviacion-saf-que-se-podra-hacer-con-aceite-de-palma-4534555',
    foto: 'bio-fruto',
    x: 'https://x.com/larepublica_co/status/2126296630009778624',
  },
  {
    id: 'agronegocios-apuestas-2027',
    medio: 'Agronegocios',
    fecha: '2026-11-26',
    titulo: 'Diversificación, tecnología y nuevos mercados: las apuestas del agro colombiano para 2027',
    idioma: 'es',
    resumen: {
      es: 'Agronegocios reúne las perspectivas del agro para 2027. Por Morano Gruppo, destaca que el combustible sostenible de aviación podría traer más de US$4.500 millones en inversión, al menos dos plantas de SAF y más de 150.000 empleos.',
      en: 'Agronegocios gathers the outlook for Colombian agriculture in 2027. Speaking for Morano Gruppo, he highlights that sustainable aviation fuel could bring over US$4.5 billion in investment, at least two SAF plants and more than 150,000 jobs.',
    },
    temas: ['saf', 'agroindustria'],
    url: 'https://www.agronegocios.co/agricultura/diversificacion-tecnologia-y-nuevos-mercados-las-apuestas-del-agro-colombiano-para-2027-4533373',
    foto: 'planta-exterior',
    x: 'https://x.com/agronegocios_co/status/2125942135069331679',
  },
  {
    id: 'tvagro-aviones',
    medio: 'TvAgro',
    fecha: '2026-11-26',
    titulo: '¡Aceite de palma colombiano impulsará aviones!',
    idioma: 'es',
    resumen: {
      es: 'TvAgro, de Juan Gonzalo Angel, dedica este video a la aprobación del aceite de palma colombiano como materia prima para el combustible sostenible de aviación y a lo que significa para el sector.',
      en: 'TvAgro, Juan Gonzalo Angel’s programme, devotes this video to the approval of Colombian palm oil as a feedstock for sustainable aviation fuel and what it means for the sector.',
    },
    temas: ['saf'],
    url: 'https://www.youtube.com/watch?v=37LS0WldLVM',
    foto: 'europe-refineria',
    formato: 'video',
    plataforma: 'YouTube',
  },
  {
    id: 'agronegocios-india-africa',
    medio: 'Agronegocios',
    fecha: '2026-11-25',
    titulo: 'Morano Gruppo empezará a exportar palma a la India y analiza la entrada a África',
    idioma: 'es',
    resumen: {
      es: 'Morano Gruppo prepara su llegada a la India, con envíos consolidados junto a otras plantas extractoras colombianas, y evalúa oportunidades en África. Hoy exporta a República Dominicana, Jamaica, Estados Unidos y España.',
      en: 'Morano Gruppo is preparing its entry into India, with consolidated shipments alongside other Colombian palm oil mills, and is assessing opportunities in Africa. It currently exports to the Dominican Republic, Jamaica, the United States and Spain.',
    },
    temas: ['internacional'],
    url: 'https://www.agronegocios.co/agricultura/morano-gruppo-empezara-a-exportar-palma-a-la-india-y-explora-entrada-en-el-mercado-africano-4531926',
    foto: 'jorge-milan',
  },
  {
    id: 'claudia-sin-censura-saf',
    medio: 'Claudia Sin Censura',
    fecha: '2026-11-20',
    titulo: 'Aviones volarían con aceite de palma colombiano: el nuevo negocio que podría crear 150.000 empleos',
    idioma: 'es',
    resumen: {
      es: 'En su blog, una periodista de Caracol Radio recoge su advertencia: tener la cosecha no significa tener la industria. El SAF podría mover más de US$4.500 millones y 150.000 empleos si Colombia desarrolla su propia industria.',
      en: 'On her blog, a Caracol Radio journalist reports his warning: having the harvest does not mean having the industry. SAF could mobilize over US$4.5 billion and 150,000 jobs if Colombia builds its own industry.',
    },
    temas: ['saf', 'agroindustria'],
    url: 'https://claussincensura.blogspot.com/2026/11/aviones-volarian-con-aceite-de-palma.html',
    foto: 'cosecha-racimo',
  },
  {
    id: 'portafolio-saf',
    medio: 'Portafolio',
    fecha: '2026-11-16',
    titulo: 'Morano Gruppo ya tiene la mira puesta en el negocio de producir combustible sostenible de aviación',
    idioma: 'es',
    resumen: {
      es: 'Portafolio recoge la apuesta de Morano Gruppo por el combustible sostenible de aviación (SAF). Señala que este nuevo mercado exigiría sembrar unas 160.000 hectáreas más de palma.',
      en: 'Portafolio covers Morano Gruppo’s bet on sustainable aviation fuel (SAF). He notes that this new market would require planting some 160,000 additional hectares of palm.',
    },
    temas: ['saf'],
    url: 'https://www.portafolio.co/negocios/empresas/morano-gruppo-ya-tiene-la-mira-puesta-en-el-negocio-de-producir-combustible-sostenible-de-aviacion-506298',
    foto: 'racimo',
  },
  {
    id: 'el-universal-proyecto-ley',
    medio: 'El Universal',
    fecha: '2026-11-16',
    titulo: 'El proyecto que busca convertir a Colombia en potencia en combustible sostenible para aviones',
    idioma: 'es',
    resumen: {
      es: 'Entrevista sobre el Proyecto de Ley 216 de 2026, que busca impulsar en Colombia la producción de combustibles sostenibles de aviación a partir de materias primas como el aceite de palma.',
      en: 'An interview on Bill 216 of 2026, which seeks to promote the production of sustainable aviation fuels in Colombia from feedstocks such as palm oil.',
    },
    temas: ['saf'],
    url: 'https://www.eluniversal.com.co/politica/2026/11/16/el-proyecto-que-busca-convertir-a-colombia-en-potencia-en-combustible-sostenible-para-aviones/',
    foto: 'motrade-planta',
  },
  {
    id: 'agronegocios-164000-hectareas',
    medio: 'Agronegocios',
    fecha: '2026-11-13',
    titulo: 'Producir aceite de palma para aviación requeriría de hasta 164.000 nuevas hectáreas en Colombia',
    idioma: 'es',
    resumen: {
      es: 'Agronegocios analiza lo que significa la aprobación del aceite de palma colombiano como materia prima para combustibles sostenibles de aviación, con sus declaraciones como presidente ejecutivo de Morano Gruppo.',
      en: 'Agronegocios analyses what the approval of Colombian palm oil as a feedstock for sustainable aviation fuels means, including his statements as executive president of Morano Gruppo.',
    },
    temas: ['saf', 'agroindustria'],
    url: 'https://www.agronegocios.co/agricultura/aceite-de-palma-para-aviacion-requeriria-de-hasta-164-000-nuevas-hectareas-en-colombia-4524582',
    foto: 'cultivo-palma',
    x: 'https://x.com/agronegocios_co/status/2121354254925402263',
  },
  {
    id: 'cb-herald-estados-unidos',
    medio: 'CB Herald',
    fecha: null,
    titulo: 'Beyond Raw Commodities: How Jorge Camilo Gnecco Espinosa Is Scaling Colombia’s Agribusiness in the US Market',
    idioma: 'en',
    resumen: {
      es: 'Perfil sobre la expansión de la agroindustria colombiana en el mercado de Estados Unidos bajo su liderazgo en Morano Gruppo.',
      en: 'A profile on the expansion of Colombian agribusiness into the U.S. market under his leadership at Morano Gruppo.',
    },
    temas: ['internacional', 'liderazgo'],
    url: 'https://cbherald.com/beyond-raw-commodities-how-jorge-camilo-gnecco-espinosa-is-scaling-colombias-agribusiness-in-the-us-market/',
    foto: 'usa-bodega',
  },
  {
    id: 'caracol-magdalena-india',
    medio: 'Caracol Radio',
    fecha: '2026-09-28',
    titulo: 'Sector palmero del Magdalena fortalece su apuesta internacional y anuncia llegada a la India',
    idioma: 'es',
    resumen: {
      es: 'Caracol Radio repasa el avance del sector palmero del Magdalena hacia nuevos mercados, entre ellos la India, y recoge sus declaraciones sobre la producción sostenible del aceite de palma colombiano.',
      en: 'Caracol Radio reviews the progress of the Magdalena palm sector into new markets, including India, and reports his statements on the sustainable production of Colombian palm oil.',
    },
    temas: ['internacional', 'agroindustria'],
    url: 'https://caracol.com.co/2026/09/28/sector-palmero-del-magdalena-fortalece-su-apuesta-internacional-y-anuncia-llegada-a-la-india/',
    foto: 'bio-envasado',
  },
  {
    id: 'semana-transformacion',
    medio: 'Semana',
    fecha: '2026-09-28',
    titulo: 'Grupo empresarial de la costa se transforma: ahora su foco será la agroindustria en el sector palmero',
    idioma: 'es',
    resumen: {
      es: 'En entrevista con Semana, explica la nueva etapa del grupo: dejar la construcción, el sector inmobiliario y el cerámico para concentrarse en la agroindustria de la palma.',
      en: 'In an interview with Semana, he explains the group’s new stage: leaving construction, real estate and ceramics to focus on the palm agro-industry.',
    },
    temas: ['agroindustria', 'liderazgo'],
    url: 'https://www.semana.com/economia/empresas/articulo/grupo-empresarial-de-la-costa-se-transforma-ahora-su-foco-sera-la-agroindustria-en-el-sector-palmero/202629/',
    foto: 'equipo',
  },
  {
    id: 'visionariox-podcast',
    medio: 'Visionariox Pódcast',
    fecha: '2026-09-02',
    titulo: 'Jorge Camilo Gnecco, Morano Gruppo: reestructuró su empresa familiar y de vender local hoy exporta',
    idioma: 'es',
    resumen: PODCAST.resumen,
    temas: ['liderazgo', 'internacional'],
    url: PODCAST.url,
    foto: 'podcast-visionariox',
    formato: 'podcast', // en la página de Prensa va con reproductor (Podcast.astro)
    plataforma: 'YouTube',
    duracion: PODCAST.duracion,
  },
  {
    id: 'opinion-caribe-orden-congreso',
    medio: 'Opinión Caribe',
    fecha: '2017-08-12',
    titulo: 'Senado condecoró al empresario samario Jorge Camilo Gnecco',
    idioma: 'es',
    resumen: {
      es: 'El Senado le otorga la Orden del Congreso de Colombia en el grado de Comendador, para resaltar su labor al frente de Morano Gruppo.',
      en: 'The Senate awards him the Order of the Congress of Colombia with the rank of Commander, in recognition of his work at the head of Morano Gruppo.',
    },
    temas: ['reconocimientos'],
    url: 'https://www.opinioncaribe.com/2017/08/12/senado-condecoro-al-empresario-samario-jorge-camilo-gnecco/',
    foto: 'orden-congreso',
  },
  {
    id: 'opinion-caribe-rompiendo-esquemas',
    medio: 'Opinión Caribe',
    fecha: '2017-06-28',
    titulo: 'Grupo Morano: ¡Rompiendo esquemas!',
    idioma: 'es',
    resumen: {
      es: 'Opinión Caribe perfila a Morano Gruppo y a su presidente ejecutivo, y su apuesta por la diversificación y la calidad.',
      en: 'Opinión Caribe profiles Morano Gruppo and its executive president, and their commitment to diversification and quality.',
    },
    temas: ['liderazgo'],
    url: 'https://www.opinioncaribe.com/2017/06/28/grupo-morano-rompiendo-esquemas/',
    foto: 'planta-exterior',
  },
];

/** Medios en los que ha aparecido (para la franja de la portada), sin repetir. */
const LOGOS: Record<string, string> = {
  'Valora Analitik': 'valora.webp',
  'Caracol Radio': 'caracol.svg',
  'Business Outstanders': 'business.webp',
  'La República': 'larepublica.webp',
  Agronegocios: 'agronegocios.svg',
  TvAgro: 'tvagro.webp',
  'Claudia Sin Censura': 'claudia.webp',
  Portafolio: 'portafolio.svg',
  'El Universal': 'eluniversal.svg',
  'CB Herald': 'cbherald.webp',
  Semana: 'semana.svg',
  'Visionariox Pódcast': 'visionariox.webp',
  'Opinión Caribe': 'opinion.webp',
  'Forbes Colombia': 'forbes.svg',
};
/** Logos hechos con `npm run medios`. Un medio nuevo sin logo se muestra con su nombre. */
export const MEDIOS = [...new Set(PRENSA.map((p) => p.medio))].map((nombre) => ({
  nombre,
  logo: LOGOS[nombre] ? `/brand/medios/${LOGOS[nombre]}` : null,
}));
