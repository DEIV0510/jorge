// Textos de la web. El español sale del brief del cliente (21-nov-2026); el inglés es su
// traducción. Lo que el brief pide verificar antes de publicar (formación, capacidad de la
// planta, fechas por empresa, Sewindua, Best CEO Awards) NO está aquí: ver docs/PENDIENTES.md.
import type { Txt } from '../lib/site.ts';

type L = Txt;

export const META: Record<string, { title: L; description: L }> = {
  inicio: {
    title: {
      es: 'Jorge Camilo Gnecco Espinosa | Empresario y Presidente Ejecutivo de Morano Gruppo',
      en: 'Jorge Camilo Gnecco Espinosa | Entrepreneur and Executive President of Morano Gruppo',
    },
    description: {
      es: 'Conoce la trayectoria de Jorge Camilo Gnecco Espinosa, empresario colombiano y Presidente Ejecutivo de Morano Gruppo, con visión agroindustrial e internacional.',
      en: 'The career of Jorge Camilo Gnecco Espinosa, Colombian entrepreneur and Executive President of Morano Gruppo, with an agro-industrial and international vision.',
    },
  },
  sobre: {
    title: { es: 'Sobre mí | Jorge Camilo Gnecco Espinosa', en: 'About | Jorge Camilo Gnecco Espinosa' },
    description: {
      es: 'Biografía de Jorge Camilo Gnecco Espinosa, empresario nacido en Santa Marta y Presidente Ejecutivo de Morano Gruppo: experiencia directiva y filosofía empresarial.',
      en: 'Biography of Jorge Camilo Gnecco Espinosa, entrepreneur born in Santa Marta and Executive President of Morano Gruppo: executive experience and business philosophy.',
    },
  },
  trayectoria: {
    title: { es: 'Trayectoria | Jorge Camilo Gnecco Espinosa', en: 'Career | Jorge Camilo Gnecco Espinosa' },
    description: {
      es: 'Línea de tiempo de la trayectoria de Jorge Camilo Gnecco Espinosa en Morano Gruppo: de la construcción a la agroindustria de la palma y la expansión a Europa y Estados Unidos.',
      en: 'Timeline of Jorge Camilo Gnecco Espinosa’s career at Morano Gruppo: from construction to the palm agro-industry and expansion into Europe and the United States.',
    },
  },
  empresas: {
    title: { es: 'Empresas e inversiones | Jorge Camilo Gnecco Espinosa', en: 'Companies and investments | Jorge Camilo Gnecco Espinosa' },
    description: {
      es: 'Ecosistema empresarial de Morano Gruppo: Morano Oleo, Bio Industria, C.I. Motrade, Morano Europe, Morano USA y la participación en C.I. Famar.',
      en: 'The Morano Gruppo business ecosystem: Morano Oleo, Bio Industria, C.I. Motrade, Morano Europe, Morano USA and the stake in C.I. Famar.',
    },
  },
  vision: {
    title: { es: 'Visión y pensamiento | Jorge Camilo Gnecco Espinosa', en: 'Vision and thinking | Jorge Camilo Gnecco Espinosa' },
    description: {
      es: 'Artículos y opiniones de Jorge Camilo Gnecco Espinosa sobre agroindustria, internacionalización, creación de valor y combustible sostenible de aviación (SAF).',
      en: 'Articles and views by Jorge Camilo Gnecco Espinosa on agribusiness, internationalization, value creation and sustainable aviation fuel (SAF).',
    },
  },
  prensa: {
    title: { es: 'Prensa y reconocimientos | Jorge Camilo Gnecco Espinosa', en: 'Press and recognitions | Jorge Camilo Gnecco Espinosa' },
    description: {
      es: 'Entrevistas, publicaciones y reconocimientos de Jorge Camilo Gnecco Espinosa en Portafolio, Semana, La República, El Universal, Valora Analitik, Caracol Radio y otros medios.',
      en: 'Interviews, articles and recognitions of Jorge Camilo Gnecco Espinosa in Portafolio, Semana, La República, El Universal, Valora Analitik, Caracol Radio and other media.',
    },
  },
  contacto: {
    title: { es: 'Contacto | Jorge Camilo Gnecco Espinosa', en: 'Contact | Jorge Camilo Gnecco Espinosa' },
    description: {
      es: 'Canal institucional para propuestas empresariales, alianzas estratégicas, entrevistas y participación en eventos con Jorge Camilo Gnecco Espinosa.',
      en: 'Institutional channel for business proposals, strategic partnerships, interviews and event participation with Jorge Camilo Gnecco Espinosa.',
    },
  },
  privacidad: {
    title: { es: 'Política de privacidad | Jorge Camilo Gnecco Espinosa', en: 'Privacy policy | Jorge Camilo Gnecco Espinosa' },
    description: {
      es: 'Cómo se tratan los datos enviados desde el formulario de contacto de jorgecamilognecco.com.',
      en: 'How the data sent through the contact form on jorgecamilognecco.com is handled.',
    },
  },
};

export const CONCEPTO: L[] = [
  { es: 'Construyendo empresas.', en: 'Building companies.' },
  { es: 'Conectando mercados.', en: 'Connecting markets.' },
  { es: 'Transformando oportunidades.', en: 'Transforming opportunities.' },
];

export const HERO = {
  titular: { es: 'Visión empresarial sin fronteras.', en: 'Business vision without borders.' },
  subtitulo: {
    es: ['Empresario colombiano', 'Presidente Ejecutivo de Morano Gruppo', 'Agroindustria, inversión y comercio internacional'],
    en: ['Colombian entrepreneur', 'Executive President of Morano Gruppo', 'Agribusiness, investment and international trade'],
  },
  texto: {
    es: 'Creo en la capacidad de transformar oportunidades en empresas, conectar la producción colombiana con mercados internacionales y desarrollar negocios que generen valor económico y social. Mi trayectoria reúne emprendimiento, diversificación, dirección empresarial e integración industrial, con una visión de crecimiento que conecta Colombia, Europa y Estados Unidos.',
    en: 'I believe in the ability to turn opportunities into companies, to connect Colombian production with international markets and to build businesses that create economic and social value. My career brings together entrepreneurship, diversification, corporate leadership and industrial integration, with a vision of growth that links Colombia, Europe and the United States.',
  },
  /** Versión corta para la portada (una línea). */
  lede: {
    es: 'Agroindustria, inversión y comercio internacional entre Colombia, Europa y Estados Unidos.',
    en: 'Agribusiness, investment and international trade across Colombia, Europe and the United States.',
  },
  ctaTrayectoria: { es: 'Conoce mi trayectoria', en: 'Explore my career' },
  ctaEmpresas: { es: 'Explora mis empresas', en: 'Discover my companies' },
  ctaPrensa: { es: 'Prensa y entrevistas', en: 'Press and interviews' },
};

/** Cifras de la portada: salen del brief (no hay facturación ni datos reservados).
 *  El brief decía 2009 como inicio de su liderazgo; el cliente confirmó 2008 (23-dic-2026). */
export const CIFRAS: { valor: string; texto: L; corto: L }[] = [
  { valor: '1988', texto: { es: 'Origen de la historia empresarial de Morano Gruppo', en: 'Beginning of Morano Gruppo’s business history' }, corto: { es: 'Origen de Morano Gruppo', en: 'Origins of Morano Gruppo' } },
  { valor: '2008', texto: { es: 'Inicio de su liderazgo ejecutivo en el grupo', en: 'Start of his executive leadership in the group' }, corto: { es: 'Inicio de su liderazgo ejecutivo', en: 'Start of his executive leadership' } },
  { valor: '3', texto: { es: 'Países con presencia comercial: Colombia, España y Estados Unidos', en: 'Countries with a commercial presence: Colombia, Spain and the United States' }, corto: { es: 'Países con presencia comercial', en: 'Countries with a commercial presence' } },
  { valor: '5', texto: { es: 'Eslabones de la cadena de la palma: producción, extracción, refinación, envasado y comercialización', en: 'Links in the palm value chain: production, extraction, refining, packaging and marketing' }, corto: { es: 'Eslabones de la cadena de la palma', en: 'Links in the palm value chain' } },
];

export const BIO = {
  corta: {
    es: 'Jorge Camilo Gnecco Espinosa es un empresario colombiano y Presidente Ejecutivo de Morano Gruppo, organización empresarial de origen colombiano cuya historia se remonta a 1988. Su trayectoria incluye dirección empresarial, emprendimiento, diversificación de inversiones, desarrollo agroindustrial y comercio internacional. Desde su posición ejecutiva impulsa la integración de actividades productivas y comerciales relacionadas con la palma de aceite y sus derivados, con presencia comercial en Colombia, España y Estados Unidos.',
    en: 'Jorge Camilo Gnecco Espinosa is a Colombian entrepreneur and the Executive President of Morano Gruppo, a business organization of Colombian origin whose history dates back to 1988. His career spans corporate leadership, entrepreneurship, investment diversification, agro-industrial development and international trade. From his executive role he drives the integration of productive and commercial activities related to oil palm and its derivatives, with a commercial presence in Colombia, Spain and the United States.',
  },
  extendida: {
    es: [
      'Jorge Camilo Gnecco Espinosa es un empresario colombiano nacido en Santa Marta, Magdalena. Desde 2008 ha desarrollado funciones de liderazgo ejecutivo en Morano Gruppo, participando en la evolución y diversificación de sus actividades empresariales.',
      'Su experiencia abarca iniciativas vinculadas con construcción, materiales y desarrollo inmobiliario, así como la transformación hacia un modelo agroindustrial integrado. Actualmente, la estrategia del grupo comprende eslabones de producción, extracción, refinación, envasado y comercialización internacional de aceites, grasas y derivados de palma, a través de empresas y participaciones con funciones diferenciadas.',
      'La expansión comercial hacia España y Estados Unidos refleja una visión orientada a conectar capacidades productivas colombianas con mercados globales. Su actividad empresarial combina negociación internacional, desarrollo de alianzas, inversiones y dirección de operaciones.',
      'En su visión, Colombia debe ampliar su capacidad de transformar materias primas en productos con mayor valor agregado y aprovechar oportunidades asociadas con alimentos, ingredientes industriales, oleoquímica y transición energética. Su filosofía de gestión se apoya en disciplina, adaptación, competitividad y construcción de relaciones de largo plazo.',
    ],
    en: [
      'Jorge Camilo Gnecco Espinosa is a Colombian entrepreneur born in Santa Marta, Magdalena. Since 2008 he has held executive leadership roles at Morano Gruppo, taking part in the evolution and diversification of its business activities.',
      'His experience covers initiatives in construction, building materials and real estate development, as well as the transformation towards an integrated agro-industrial model. Today the group’s strategy spans the production, extraction, refining, packaging and international marketing of palm oils, fats and derivatives, through companies and holdings with distinct roles.',
      'The commercial expansion into Spain and the United States reflects a vision aimed at connecting Colombian productive capacity with global markets. His business activity combines international negotiation, partnership development, investment and operations management.',
      'In his view, Colombia must expand its capacity to turn raw materials into higher value-added products and seize opportunities in food, industrial ingredients, oleochemicals and the energy transition. His management philosophy rests on discipline, adaptability, competitiveness and long-term relationships.',
    ],
  },
  datos: [
    { k: { es: 'Origen', en: 'Born in' }, v: { es: 'Santa Marta, Magdalena (Colombia)', en: 'Santa Marta, Magdalena (Colombia)' } },
    { k: { es: 'Cargo', en: 'Position' }, v: { es: 'Presidente Ejecutivo de Morano Gruppo', en: 'Executive President of Morano Gruppo' } },
    { k: { es: 'Liderazgo ejecutivo', en: 'Executive leadership' }, v: { es: 'Desde 2008', en: 'Since 2008' } },
    { k: { es: 'Presencia comercial', en: 'Commercial presence' }, v: { es: 'Colombia, España y Estados Unidos', en: 'Colombia, Spain and the United States' } },
  ],
};

export const FILOSOFIA = {
  titulo: { es: 'El futuro no se espera. Se construye.', en: 'The future is not awaited. It is built.' },
  texto: {
    es: 'Siempre he entendido el emprendimiento como la capacidad de identificar oportunidades y convertirlas en proyectos viables. Construir empresas exige visión, disciplina, capacidad de adaptación y decisiones responsables. Creo en la integración empresarial: producir es importante, pero transformar, industrializar y llegar a mercados internacionales permite generar mayor valor. Mi propósito es continuar impulsando negocios competitivos, capaces de crecer y crear oportunidades más allá de las fronteras.',
    en: 'I have always understood entrepreneurship as the ability to identify opportunities and turn them into viable projects. Building companies requires vision, discipline, adaptability and responsible decisions. I believe in business integration: producing matters, but transforming, industrializing and reaching international markets is what creates greater value. My purpose is to keep driving competitive businesses that can grow and create opportunities beyond borders.',
  },
};

export const EXPERIENCIA: { titulo: L; texto: L }[] = [
  {
    titulo: { es: 'Dirección ejecutiva', en: 'Executive leadership' },
    texto: { es: 'Liderazgo ejecutivo en Morano Gruppo desde 2008; hoy, Presidente Ejecutivo.', en: 'Executive leadership at Morano Gruppo since 2008; currently Executive President.' },
  },
  {
    titulo: { es: 'Diversificación de inversiones', en: 'Investment diversification' },
    texto: {
      es: 'Iniciativas en construcción, materiales y desarrollo inmobiliario, y transición hacia la agroindustria.',
      en: 'Initiatives in construction, building materials and real estate development, followed by the shift to agribusiness.',
    },
  },
  {
    titulo: { es: 'Integración agroindustrial', en: 'Agro-industrial integration' },
    texto: {
      es: 'Producción, extracción, refinación, envasado y comercialización de aceites, grasas y derivados de palma.',
      en: 'Production, extraction, refining, packaging and marketing of palm oils, fats and derivatives.',
    },
  },
  {
    titulo: { es: 'Comercio internacional', en: 'International trade' },
    texto: {
      es: 'Plataformas comerciales en España y Estados Unidos para conectar la producción colombiana con mercados globales.',
      en: 'Commercial platforms in Spain and the United States connecting Colombian production with global markets.',
    },
  },
  {
    titulo: { es: 'Negociación y alianzas', en: 'Negotiation and partnerships' },
    texto: { es: 'Negociación internacional, desarrollo de alianzas e inversiones.', en: 'International negotiation, partnership development and investment.' },
  },
];

/* ───────────── Empresas e inversiones ───────────── */

export type Empresa = {
  id: string;
  nombre: string;
  logo: { src: string; w: number; h: number } | null;
  relacion: L;
  sector: L;
  geografia: L;
  descripcion: L;
  web: { texto: string; url: string } | null;
  foto: string;
};

export const EMPRESAS: Empresa[] = [
  {
    id: 'morano-gruppo',
    nombre: 'Morano Gruppo',
    logo: { src: '/brand/gruppo-v.png', w: 443, h: 260 },
    relacion: { es: 'Presidente Ejecutivo', en: 'Executive President' },
    sector: { es: 'Agroindustria de la palma de aceite', en: 'Oil palm agro-industry' },
    geografia: { es: 'Colombia · España · Estados Unidos', en: 'Colombia · Spain · United States' },
    descripcion: {
      es: 'Grupo empresarial de origen colombiano, con sede en Santa Marta y una historia que se remonta a 1988. Tras una etapa en construcción, materiales y desarrollo inmobiliario, concentra su actividad en la agroindustria de la palma de aceite. Su estrategia integra producción, extracción, refinación, envasado y comercialización internacional de aceites, grasas y derivados, a través de empresas y participaciones con funciones diferenciadas, con presencia comercial en Colombia, España y Estados Unidos.',
      en: 'A business group of Colombian origin, headquartered in Santa Marta, whose history dates back to 1988. After a period in construction, building materials and real estate development, it now focuses on the oil palm agro-industry. Its strategy integrates the production, extraction, refining, packaging and international marketing of palm oils, fats and derivatives, through companies and holdings with distinct roles, and it has a commercial presence in Colombia, Spain and the United States.',
    },
    web: { texto: 'moranogruppo.com', url: 'https://moranogruppo.com/' },
    foto: 'planta-tanques',
  },
  {
    id: 'morano-oleo',
    nombre: 'Morano Oleo S.A.S.',
    logo: { src: '/brand/logo-oleo.png', w: 720, h: 110 },
    relacion: { es: 'Empresa del grupo', en: 'Group company' },
    sector: { es: 'Extracción de aceite de palma', en: 'Palm oil extraction' },
    geografia: { es: 'Tucurinca, Magdalena (Colombia)', en: 'Tucurinca, Magdalena (Colombia)' },
    descripcion: {
      es: 'Planta de beneficio del grupo en Tucurinca, Magdalena. Procesa el fruto de la palma de aceite para extraer aceite crudo de palma, aceite crudo de palmiste y torta de palmiste, la materia prima de los demás eslabones de la cadena. Cuenta con la certificación ISCC (International Sustainability and Carbon Certification), estándar internacional de sostenibilidad y trazabilidad para cadenas de suministro de materias primas renovables, y con un sistema de gestión ambiental.',
      en: 'The group’s palm oil mill in Tucurinca, Magdalena. It processes fresh oil palm fruit to extract crude palm oil, crude palm kernel oil and palm kernel expeller, the raw material for the rest of the value chain. It holds ISCC certification (International Sustainability and Carbon Certification), an international sustainability and traceability standard for renewable raw material supply chains, and runs an environmental management system.',
    },
    web: { texto: 'moranooleo.com', url: 'https://moranooleo.com/' },
    foto: 'oleo-planta',
  },
  {
    id: 'bio-industria',
    nombre: 'Bio Industria S.A.S.',
    logo: { src: '/brand/logo-bio.png', w: 209, h: 165 },
    relacion: { es: 'Empresa del grupo', en: 'Group company' },
    sector: { es: 'Envasado y exportación', en: 'Packaging and export' },
    geografia: { es: 'Colombia, con exportaciones', en: 'Colombia, with exports' },
    descripcion: {
      es: 'Empresa del grupo dedicada al envasado, la comercialización y la exportación de aceites vegetales refinados de palma desde Colombia hacia mercados internacionales. Envasa en botellas y bidones, tanto para marcas propias como para marcas privadas, y ofrece soluciones de exportación a sus clientes. Es el eslabón que lleva el aceite refinado del grupo hasta un producto listo para la venta.',
      en: 'A group company dedicated to packaging, marketing and exporting refined palm-based vegetable oils from Colombia to international markets. It packs in bottles and jerry cans, for its own brands as well as private labels, and provides export solutions to its clients. It is the link that turns the group’s refined oil into a product ready for sale.',
    },
    web: { texto: 'bioindustria.org', url: 'https://www.bioindustria.org/' },
    foto: 'bio-envasado',
  },
  {
    id: 'el-tesoro',
    nombre: 'Aceite El Tesoro',
    logo: { src: '/brand/logo-tesoro.png', w: 668, h: 193 },
    relacion: { es: 'Marca del grupo', en: 'Group brand' },
    sector: { es: 'Marca de consumo', en: 'Consumer brand' },
    geografia: { es: 'Colombia', en: 'Colombia' },
    descripcion: {
      es: 'Marca colombiana de aceites, margarinas y grasas vegetales de Morano Gruppo, para el hogar, la gastronomía y la industria alimentaria. Su aceite vegetal extra fino, 100 % palma, lo envasa Bio Industria en botellas y en bidones de 20 litros. Es la marca con la que la producción del grupo llega a la cocina del consumidor.',
      en: 'Morano Gruppo’s Colombian brand of vegetable oils, margarines and fats for homes, food service and the food industry. Its extra-fine vegetable oil, 100% palm, is packed by Bio Industria in bottles and 20-liter jerry cans. It is the brand that takes the group’s production into consumers’ kitchens.',
    },
    web: { texto: 'aceiteeltesoro.com', url: 'https://aceiteeltesoro.com/' },
    foto: 'tesoro-chef',
  },
  {
    id: 'ci-motrade',
    nombre: 'C.I. Motrade S.A.S.',
    logo: { src: '/brand/logo-motrade.png', w: 613, h: 77 },
    relacion: { es: 'Empresa del grupo', en: 'Group company' },
    sector: { es: 'Comercialización internacional', en: 'International trading' },
    geografia: { es: 'Colombia, con destinos en América, Europa, África e India', en: 'Colombia, shipping to the Americas, Europe, Africa and India' },
    descripcion: {
      es: 'Comercializadora internacional de aceites, grasas y derivados de palma, y unidad de comercio exterior de Morano Gruppo. Gestiona la exportación e importación de materias primas y bienes procesados, y conecta productos del sector palmero colombiano con Estados Unidos, Centroamérica, el Caribe, Sudamérica, Europa, África e India, con atención al cumplimiento normativo, aduanero y logístico de cada operación.',
      en: 'An international trading company for palm oils, fats and derivatives, and Morano Gruppo’s foreign trade unit. It manages the export and import of raw materials and processed goods, and connects products of the Colombian palm sector with the United States, Central America, the Caribbean, South America, Europe, Africa and India, ensuring regulatory, customs and logistics compliance in every operation.',
    },
    web: { texto: 'cimotrade.com', url: 'https://cimotrade.com/' },
    foto: 'puerto',
  },
  {
    id: 'morano-europe',
    nombre: 'Morano Europe S.L.',
    logo: { src: '/brand/logo-europe.svg', w: 1296, h: 166 },
    relacion: { es: 'Empresa del grupo', en: 'Group company' },
    sector: { es: 'Plataforma comercial', en: 'Commercial platform' },
    geografia: { es: 'Madrid (España) y Unión Europea', en: 'Madrid (Spain) and the European Union' },
    descripcion: {
      es: 'Plataforma comercial del grupo en España, con oficina en Madrid, orientada a las relaciones con compradores europeos. Se ocupa del abastecimiento, la representación comercial y la distribución dentro de la Unión Europea y mercados asociados, y ofrece productos de la palma como el aceite crudo de palmiste y la torta de palmiste. Es la puerta de entrada de la producción colombiana del grupo al mercado europeo.',
      en: 'The group’s commercial platform in Spain, with an office in Madrid, focused on relationships with European buyers. It handles sourcing, commercial representation and distribution within the European Union and associated markets, and offers palm products such as crude palm kernel oil and palm kernel expeller. It is the gateway for the group’s Colombian production into the European market.',
    },
    web: { texto: 'moranoeurope.com', url: 'https://moranoeurope.com/' },
    foto: 'europe-refineria',
  },
  {
    id: 'morano-usa',
    nombre: 'Morano USA LLC',
    logo: { src: '/brand/logo-usa.png', w: 720, h: 116 },
    relacion: { es: 'Empresa del grupo', en: 'Group company' },
    sector: { es: 'Plataforma comercial', en: 'Commercial platform' },
    geografia: { es: 'Florida (Estados Unidos)', en: 'Florida (United States)' },
    descripcion: {
      es: 'Plataforma comercial del grupo en Florida para el mercado estadounidense de aceites, grasas e ingredientes. Se especializa en la importación, exportación y distribución mayorista de aceites de palma, grasas vegetales e ingredientes industriales, con cumplimiento de las normas de calidad internacionales y locales. Acerca la oferta agroindustrial colombiana del grupo a la demanda de Estados Unidos y del continente americano.',
      en: 'The group’s commercial platform in Florida for the U.S. market for oils, fats and ingredients. It specializes in the import, export and wholesale distribution of palm oils, vegetable fats and industrial ingredients, in compliance with international and local quality standards. It brings the group’s Colombian agro-industrial supply closer to demand in the United States and across the Americas.',
    },
    web: { texto: 'moranousa.com', url: 'https://moranousa.com/' },
    foto: 'usa-bodega',
  },
  {
    id: 'ci-famar',
    nombre: 'C.I. Famar S.A.',
    logo: { src: '/brand/logo-famar.png', w: 720, h: 127 },
    relacion: { es: 'Participación accionaria del grupo', en: 'Shareholding of the group' },
    sector: { es: 'Refinación', en: 'Refining' },
    geografia: { es: 'Magdalena (Colombia)', en: 'Magdalena (Colombia)' },
    descripcion: {
      es: 'Fábrica de Aceites y Margarinas del Magdalena, compañía de refinación en la que Morano Gruppo tiene una participación accionaria. Se orienta a la producción, el abastecimiento y la distribución especializada, con control riguroso de insumos y procesos. A través de esta participación, el grupo se vincula con el eslabón de refinación de la cadena de la palma, entre la extracción y el envasado.',
      en: 'Fábrica de Aceites y Margarinas del Magdalena, a refining company in which Morano Gruppo holds a shareholding. It focuses on production, supply and specialized distribution, with strict control of inputs and processes. Through this shareholding, the group is linked to the refining stage of the palm value chain, between extraction and packaging.',
    },
    web: { texto: 'cifamar.com', url: 'https://www.cifamar.com/' },
    foto: 'famar-bodega',
  },
  {
    id: 'construccion-e-inmobiliaria',
    nombre: 'Construcción e inmobiliaria',
    logo: null,
    relacion: { es: 'Antecedente empresarial', en: 'Business background' },
    sector: { es: 'Construcción, materiales e inmobiliaria', en: 'Construction, building materials and real estate' },
    geografia: { es: 'Santa Marta (Colombia)', en: 'Santa Marta (Colombia)' },
    descripcion: {
      es: 'Antes de su enfoque agroindustrial, el grupo desarrolló negocios de construcción, materiales y desarrollo inmobiliario con marcas como Morano Costruzione, Morano Gres, Morano Terra y Morano Immobiliare, que incluían productos para la construcción a base de cemento, arenas y arcilla. En 2026, en entrevista con Semana, Jorge Camilo Gnecco explicó la decisión de dejar la construcción, el sector inmobiliario y el cerámico para concentrarse en la agroindustria de la palma.',
      en: 'Before its agro-industrial focus, the group ran construction, building materials and real estate businesses under brands such as Morano Costruzione, Morano Gres, Morano Terra and Morano Immobiliare, including building products made from cement, sand and clay. In 2026, in an interview with Semana, Jorge Camilo Gnecco explained the decision to leave construction, real estate and ceramics to focus on the palm agro-industry.',
    },
    web: null,
    foto: 'cultivo-palma',
  },
];

/* ───────────── Trayectoria ───────────── */

export type Fuente = { medio: string; titulo: L; url: string };
export type Hito = {
  id: string;
  fecha: L;
  titulo: L;
  resumen: L;
  detalle: L[];
  fuentes: Fuente[];
  foto?: string;
  enlace: { pagina: 'empresas' | 'prensa' | 'vision' | 'sobre'; ancla?: string; texto: L };
};

const SEMANA: Fuente = {
  medio: 'Semana',
  titulo: { es: 'Grupo empresarial de la costa se transforma: ahora su foco será la agroindustria en el sector palmero', en: 'A Caribbean business group transforms: its focus will now be agribusiness in the palm sector' },
  url: 'https://www.semana.com/economia/empresas/articulo/grupo-empresarial-de-la-costa-se-transforma-ahora-su-foco-sera-la-agroindustria-en-el-sector-palmero/202629/',
};

export const HITOS: Hito[] = [
  {
    id: 'origen',
    fecha: { es: '1988', en: '1988' },
    titulo: { es: 'Origen de Morano Gruppo', en: 'Origins of Morano Gruppo' },
    resumen: {
      es: 'Comienza la historia empresarial de Morano Gruppo, organización de origen colombiano con sede en Santa Marta.',
      en: 'The business history of Morano Gruppo, an organization of Colombian origin based in Santa Marta, begins.',
    },
    detalle: [
      {
        es: 'Es el punto de partida del grupo que hoy preside, no el inicio de su carrera personal: una organización familiar del Caribe colombiano que con los años diversificaría sus actividades.',
        en: 'It marks the starting point of the group he now leads, not the beginning of his personal career: a family organization from the Colombian Caribbean that would diversify its activities over the years.',
      },
    ],
    fuentes: [{ medio: 'Morano Gruppo', titulo: { es: 'moranogruppo.com', en: 'moranogruppo.com' }, url: 'https://moranogruppo.com/' }],
    foto: 'cosecha-racimo',
    enlace: { pagina: 'empresas', ancla: 'morano-gruppo', texto: { es: 'Conocer Morano Gruppo', en: 'About Morano Gruppo' } },
  },
  {
    id: 'liderazgo',
    fecha: { es: '2008', en: '2008' },
    titulo: { es: 'Liderazgo ejecutivo', en: 'Executive leadership' },
    resumen: {
      es: 'Inicia su etapa de liderazgo ejecutivo en Morano Gruppo, organización de la que hoy es Presidente Ejecutivo.',
      en: 'He begins his executive leadership at Morano Gruppo, the organization of which he is now Executive President.',
    },
    detalle: [
      {
        es: 'Desde entonces participa en la evolución y diversificación de las actividades del grupo, con funciones de dirección empresarial, desarrollo de negocios e inversión.',
        en: 'Since then he has taken part in the evolution and diversification of the group’s activities, with responsibilities in corporate management, business development and investment.',
      },
    ],
    fuentes: [],
    enlace: { pagina: 'sobre', texto: { es: 'Leer la biografía', en: 'Read the biography' } },
  },
  {
    id: 'diversificacion',
    fecha: { es: '2010–2017', en: '2010–2017' },
    titulo: { es: 'Construcción, materiales y diversificación', en: 'Construction, building materials and diversification' },
    resumen: {
      es: 'El grupo desarrolla negocios de construcción, materiales cerámicos y de cemento y desarrollo inmobiliario en Santa Marta.',
      en: 'The group develops construction, ceramic and cement building materials and real estate businesses in Santa Marta.',
    },
    detalle: [
      {
        es: 'Las marcas Morano Costruzione, Morano Gres, Morano Terra y Morano Immobiliare forman parte de esta etapa de diversificación, en la que la prensa regional perfila a Morano Gruppo y a su presidente ejecutivo por su apuesta por la diversificación y la calidad.',
        en: 'The Morano Costruzione, Morano Gres, Morano Terra and Morano Immobiliare brands belong to this period of diversification, in which the regional press profiled Morano Gruppo and its executive president for their commitment to diversification and quality.',
      },
    ],
    fuentes: [
      {
        medio: 'Opinión Caribe',
        titulo: { es: 'Grupo Morano: ¡Rompiendo esquemas! (28 de junio de 2017)', en: 'Grupo Morano: ¡Rompiendo esquemas! (June 28, 2017)' },
        url: 'https://www.opinioncaribe.com/2017/06/28/grupo-morano-rompiendo-esquemas/',
      },
    ],
    enlace: { pagina: 'empresas', ancla: 'construccion-e-inmobiliaria', texto: { es: 'Ver antecedentes', en: 'See background' } },
  },
  {
    id: 'reconocimientos',
    fecha: { es: '2016–2017', en: '2016–2017' },
    titulo: { es: 'Reconocimientos', en: 'Recognitions' },
    resumen: {
      es: 'Recibe la Orden del Congreso de Colombia en el grado de Comendador, una exaltación del Concejo Distrital de Santa Marta y la distinción Empresario Revelación 2016.',
      en: 'He receives the Order of the Congress of Colombia with the rank of Commander, an honor from the Santa Marta District Council and the 2016 Breakthrough Entrepreneur distinction.',
    },
    detalle: [
      {
        es: 'En 2017 Morano Gruppo recibió además el premio The Arch of Europe en la categoría Oro, otorgado a la sociedad por la organización BID Group One en Fráncfort.',
        en: 'In 2017 Morano Gruppo also received The Arch of Europe award in the Gold category, granted to the company by the organization BID Group One in Frankfurt.',
      },
    ],
    fuentes: [
      {
        medio: 'Opinión Caribe',
        titulo: { es: 'Senado condecoró al empresario samario Jorge Camilo Gnecco (12 de agosto de 2017)', en: 'Senate decorates Santa Marta entrepreneur Jorge Camilo Gnecco (August 12, 2017)' },
        url: 'https://www.opinioncaribe.com/2017/08/12/senado-condecoro-al-empresario-samario-jorge-camilo-gnecco/',
      },
      {
        medio: 'Concejo Distrital de Santa Marta',
        titulo: { es: 'Acta 135 (PDF)', en: 'Minutes no. 135 (PDF, in Spanish)' },
        url: 'https://concejosantamarta.micolombiadigital.gov.co/sites/concejosantamarta/content/files/000186/9285_acta-135.pdf',
      },
    ],
    foto: 'premio-2017',
    enlace: { pagina: 'prensa', ancla: 'reconocimientos', texto: { es: 'Ver reconocimientos', en: 'See recognitions' } },
  },
  {
    id: 'agroindustria',
    fecha: { es: 'Etapa agroindustrial', en: 'Agro-industrial stage' },
    titulo: { es: 'Integración agroindustrial de la palma', en: 'Agro-industrial integration in palm' },
    resumen: {
      es: 'El grupo deja la construcción, el sector inmobiliario y el cerámico para concentrarse en la agroindustria de la palma de aceite.',
      en: 'The group leaves construction, real estate and ceramics to focus on the oil palm agro-industry.',
    },
    detalle: [
      {
        es: 'La estrategia se organiza por eslabones con empresas y participaciones de funciones diferenciadas: extracción en Morano Oleo (Tucurinca, Magdalena), participación en la refinación a través de C.I. Famar, envasado en Bio Industria y comercialización internacional con C.I. Motrade.',
        en: 'The strategy is organized by stages, through companies and holdings with distinct roles: extraction at Morano Oleo (Tucurinca, Magdalena), a stake in refining through C.I. Famar, packaging at Bio Industria and international trading with C.I. Motrade.',
      },
    ],
    fuentes: [SEMANA],
    foto: 'jorge-cosecha',
    enlace: { pagina: 'empresas', texto: { es: 'Ver las empresas', en: 'See the companies' } },
  },
  {
    id: 'internacional',
    fecha: { es: '2026', en: '2026' },
    titulo: { es: 'Europa, Estados Unidos y el debate sobre el SAF', en: 'Europe, the United States and the SAF debate' },
    resumen: {
      es: 'Proyección comercial en Europa y Estados Unidos, participación en el debate público sobre combustible sostenible de aviación (SAF) y presencia en medios.',
      en: 'Commercial expansion in Europe and the United States, participation in the public debate on sustainable aviation fuel (SAF) and a growing media presence.',
    },
    detalle: [
      {
        es: 'Morano Europe S.L., en Madrid, y Morano USA LLC, en Florida, acercan la producción del grupo a compradores europeos y estadounidenses; el grupo anuncia además su llegada a la India y evalúa oportunidades en África.',
        en: 'Morano Europe S.L. in Madrid and Morano USA LLC in Florida bring the group’s production closer to European and U.S. buyers; the group has also announced its entry into India and is assessing opportunities in Africa.',
      },
      {
        es: 'Medios como Portafolio, El Universal, La República, Semana, Valora Analitik, Agronegocios y Caracol Radio recogen su visión sobre el papel de la palma colombiana en el combustible sostenible de aviación.',
        en: 'Outlets such as Portafolio, El Universal, La República, Semana, Valora Analitik, Agronegocios and Caracol Radio have covered his views on the role of Colombian palm in sustainable aviation fuel.',
      },
    ],
    fuentes: [
      {
        medio: 'Portafolio',
        titulo: { es: 'Morano Gruppo ya tiene la mira puesta en el negocio de producir combustible sostenible de aviación', en: 'Morano Gruppo sets its sights on producing sustainable aviation fuel (in Spanish)' },
        url: 'https://www.portafolio.co/negocios/empresas/morano-gruppo-ya-tiene-la-mira-puesta-en-el-negocio-de-producir-combustible-sostenible-de-aviacion-506298',
      },
      {
        medio: 'Agronegocios',
        titulo: { es: 'Morano Gruppo empezará a exportar palma a la India y analiza la entrada a África', en: 'Morano Gruppo to start exporting palm to India and assesses entry into Africa (in Spanish)' },
        url: 'https://www.agronegocios.co/agricultura/morano-gruppo-empezara-a-exportar-palma-a-la-india-y-explora-entrada-en-el-mercado-africano-4531926',
      },
    ],
    foto: 'jorge-milan',
    enlace: { pagina: 'prensa', texto: { es: 'Ver prensa y entrevistas', en: 'See press and interviews' } },
  },
];

/* ───────────── Reconocimientos ───────────── */

export type Reconocimiento = { fecha: L; titulo: L; tipo: L; otorga: L; nota?: L; fuente?: Fuente };

export const RECONOCIMIENTOS: Reconocimiento[] = [
  {
    fecha: { es: 'Agosto de 2017', en: 'August 2017' },
    titulo: { es: 'Orden del Congreso de Colombia, grado Comendador', en: 'Order of the Congress of Colombia, rank of Commander' },
    tipo: { es: 'Condecoración personal', en: 'Personal decoration' },
    otorga: { es: 'Senado de la República de Colombia', en: 'Senate of the Republic of Colombia' },
    nota: { es: 'Por su labor al frente de Morano Gruppo.', en: 'For his work at the head of Morano Gruppo.' },
    fuente: {
      medio: 'Opinión Caribe',
      titulo: { es: 'Senado condecoró al empresario samario Jorge Camilo Gnecco', en: 'Senate decorates Santa Marta entrepreneur Jorge Camilo Gnecco (in Spanish)' },
      url: 'https://www.opinioncaribe.com/2017/08/12/senado-condecoro-al-empresario-samario-jorge-camilo-gnecco/',
    },
  },
  {
    fecha: { es: '22 de octubre de 2017', en: 'October 22, 2017' },
    titulo: { es: 'Exaltación del Concejo Distrital de Santa Marta', en: 'Honor from the Santa Marta District Council' },
    tipo: { es: 'Reconocimiento institucional', en: 'Institutional recognition' },
    otorga: { es: 'Concejo Distrital de Santa Marta', en: 'Santa Marta District Council' },
    nota: { es: 'Por su aporte al crecimiento social de la ciudad.', en: 'For his contribution to the city’s social development.' },
    fuente: {
      medio: 'Concejo Distrital de Santa Marta',
      titulo: { es: 'Acta 135 (PDF)', en: 'Minutes no. 135 (PDF, in Spanish)' },
      url: 'https://concejosantamarta.micolombiadigital.gov.co/sites/concejosantamarta/content/files/000186/9285_acta-135.pdf',
    },
  },
  {
    fecha: { es: '25 de noviembre de 2017', en: 'November 25, 2017' },
    titulo: { es: 'Personaje Caribe: Empresario Revelación 2016', en: 'Caribbean Personality: 2016 Breakthrough Entrepreneur' },
    tipo: { es: 'Distinción personal', en: 'Personal distinction' },
    otorga: { es: 'Organización de Periodistas Independientes de Colombia', en: 'Organization of Independent Journalists of Colombia' },
  },
  {
    fecha: { es: '2017', en: '2017' },
    titulo: { es: 'The Arch of Europe, categoría Oro', en: 'The Arch of Europe, Gold category' },
    tipo: { es: 'Premio otorgado a Morano Gruppo', en: 'Award granted to Morano Gruppo' },
    otorga: { es: 'BID Group One, Fráncfort (Alemania)', en: 'BID Group One, Frankfurt (Germany)' },
    nota: { es: 'Recibido por la sociedad, representada por su Presidente Ejecutivo.', en: 'Received by the company, represented by its Executive President.' },
  },
];

/* ───────────── Visión y pensamiento ───────────── */

export type Articulo = {
  slug: L;
  fecha: string;
  tema: L;
  titulo: L;
  entrada: L;
  cuerpo: L[];
  foto: string;
  /** Temas de prensa relacionados (se listan al final del artículo). */
  relacionados: string[];
};

export const ARTICULOS: Articulo[] = [
  {
    slug: { es: 'de-las-materias-primas-a-la-creacion-de-valor', en: 'from-raw-materials-to-value-creation' },
    fecha: '2026-12-21',
    tema: { es: 'Agroindustria y SAF', en: 'Agribusiness and SAF' },
    titulo: { es: 'De las materias primas a la creación de valor.', en: 'From raw materials to value creation.' },
    entrada: {
      es: 'Colombia tiene una oportunidad para fortalecer su capacidad industrial, desarrollar productos transformados y participar en cadenas de valor globales.',
      en: 'Colombia has an opportunity to strengthen its industrial capacity, develop processed products and take part in global value chains.',
    },
    cuerpo: [
      {
        es: 'La palma de aceite puede aportar a mercados alimentarios, industriales y energéticos. El debate sobre combustibles sostenibles de aviación (SAF) plantea nuevas oportunidades y exigencias de sostenibilidad, trazabilidad, regulación y competitividad.',
        en: 'Oil palm can contribute to food, industrial and energy markets. The debate on sustainable aviation fuels (SAF) brings new opportunities as well as requirements for sustainability, traceability, regulation and competitiveness.',
      },
      {
        es: 'Considero esencial que el país convierta estas posibilidades en inversión, tecnología, empleo y mayor valor agregado.',
        en: 'I believe it is essential for the country to turn these possibilities into investment, technology, employment and greater added value.',
      },
    ],
    foto: 'planta-tanques',
    relacionados: ['saf'],
  },
  {
    slug: { es: 'el-futuro-no-se-espera-se-construye', en: 'the-future-is-not-awaited-it-is-built' },
    fecha: '2026-12-21',
    tema: { es: 'Filosofía empresarial', en: 'Business philosophy' },
    titulo: FILOSOFIA.titulo,
    entrada: {
      es: 'Siempre he entendido el emprendimiento como la capacidad de identificar oportunidades y convertirlas en proyectos viables.',
      en: 'I have always understood entrepreneurship as the ability to identify opportunities and turn them into viable projects.',
    },
    cuerpo: [
      {
        es: 'Construir empresas exige visión, disciplina, capacidad de adaptación y decisiones responsables. Creo en la integración empresarial: producir es importante, pero transformar, industrializar y llegar a mercados internacionales permite generar mayor valor.',
        en: 'Building companies requires vision, discipline, adaptability and responsible decisions. I believe in business integration: producing matters, but transforming, industrializing and reaching international markets is what creates greater value.',
      },
      {
        es: 'Mi propósito es continuar impulsando negocios competitivos, capaces de crecer y crear oportunidades más allá de las fronteras.',
        en: 'My purpose is to keep driving competitive businesses that can grow and create opportunities beyond borders.',
      },
    ],
    foto: 'cultivo-palma',
    relacionados: ['liderazgo', 'internacional'],
  },
];

export const TEMAS_VISION: { titulo: L; texto: L }[] = [
  { titulo: { es: 'Internacionalización', en: 'Internationalization' }, texto: { es: 'Conectar la producción colombiana con compradores de Europa, Estados Unidos y nuevos mercados.', en: 'Connecting Colombian production with buyers in Europe, the United States and new markets.' } },
  { titulo: { es: 'Integración vertical', en: 'Vertical integration' }, texto: { es: 'Producir, transformar, industrializar y comercializar dentro de una misma cadena.', en: 'Producing, processing, industrializing and marketing within a single chain.' } },
  { titulo: { es: 'Transformación productiva', en: 'Productive transformation' }, texto: { es: 'Pasar de materias primas a productos con mayor valor agregado.', en: 'Moving from raw materials to higher value-added products.' } },
  { titulo: { es: 'Energía y SAF', en: 'Energy and SAF' }, texto: { es: 'Las oportunidades y exigencias del combustible sostenible de aviación para la palma colombiana.', en: 'The opportunities and requirements of sustainable aviation fuel for Colombian palm.' } },
];

/* ───────────── Contacto y privacidad ───────────── */

export const CONTACTO = {
  titulo: { es: 'Conectemos oportunidades.', en: 'Let’s connect opportunities.' },
  texto: {
    es: 'Para propuestas empresariales, alianzas estratégicas, entrevistas y participaciones en eventos, utiliza este canal institucional.',
    en: 'For business proposals, strategic partnerships, interviews and event participation, please use this institutional channel.',
  },
  campos: {
    nombre: { es: 'Nombre y apellido', en: 'Full name' },
    organizacion: { es: 'Organización', en: 'Organization' },
    correo: { es: 'Correo electrónico', en: 'Email' },
    pais: { es: 'País', en: 'Country' },
    motivo: { es: 'Motivo', en: 'Subject' },
    mensaje: { es: 'Mensaje', en: 'Message' },
    opcional: { es: 'opcional', en: 'optional' },
  },
  motivos: [
    { v: 'negocios', t: { es: 'Negocios y alianzas', en: 'Business and partnerships' } },
    { v: 'prensa', t: { es: 'Prensa y entrevistas', en: 'Press and interviews' } },
    { v: 'eventos', t: { es: 'Eventos y conferencias', en: 'Events and conferences' } },
    { v: 'otro', t: { es: 'Otro', en: 'Other' } },
  ],
  elegir: { es: 'Elige una opción', en: 'Choose an option' },
  consentimiento: {
    es: 'He leído la política de privacidad y autorizo el uso de mis datos para responder a esta consulta.',
    en: 'I have read the privacy policy and agree to my data being used to reply to this enquiry.',
  },
  privacidad: { es: 'política de privacidad', en: 'privacy policy' },
  enviar: { es: 'Enviar mensaje', en: 'Send message' },
  enviando: { es: 'Enviando…', en: 'Sending…' },
  ok: {
    es: 'Mensaje recibido. Gracias por escribir; la respuesta llegará al correo que indicaste.',
    en: 'Message received. Thank you for writing; the reply will be sent to the email address you provided.',
  },
  error: {
    es: 'No se pudo enviar el mensaje. Revisa la conexión e inténtalo de nuevo en unos minutos.',
    en: 'The message could not be sent. Please check your connection and try again in a few minutes.',
  },
  revisar: { es: 'Revisa los campos marcados.', en: 'Please check the highlighted fields.' },
  muchos: {
    es: 'Se han enviado varios mensajes seguidos desde esta conexión. Inténtalo de nuevo más tarde.',
    en: 'Several messages have been sent from this connection. Please try again later.',
  },
  vistaPrevia: {
    es: 'Vista previa: el formulario envía solo desde jorgecamilognecco.com.',
    en: 'Preview: the form only sends from jorgecamilognecco.com.',
  },
  otrosTitulo: { es: 'Otros canales', en: 'Other channels' },
  gruppo: {
    es: 'Asuntos comerciales de las empresas del grupo',
    en: 'Commercial matters of the group companies',
  },
  redes: { es: 'Redes', en: 'Social media' },
  aviso: {
    es: 'Este canal no publica teléfonos personales. Los mensajes llegan al buzón institucional y se responden por correo.',
    en: 'No personal phone numbers are published on this channel. Messages reach the institutional mailbox and are answered by email.',
  },
};

export const PRIVACIDAD: { titulo: L; texto: L[] }[] = [
  {
    titulo: { es: 'Responsable', en: 'Data controller' },
    texto: [
      {
        es: 'El responsable del tratamiento de los datos enviados desde este sitio es Jorge Camilo Gnecco Espinosa, titular de jorgecamilognecco.com. Las consultas sobre privacidad se atienden a través del formulario de contacto, eligiendo el motivo «Otro».',
        en: 'The controller of the data sent through this site is Jorge Camilo Gnecco Espinosa, owner of jorgecamilognecco.com. Privacy enquiries are handled through the contact form, choosing the subject “Other”.',
      },
    ],
  },
  {
    titulo: { es: 'Qué datos se tratan y para qué', en: 'What data is processed and why' },
    texto: [
      {
        es: 'Solo los que usted escribe en el formulario de contacto: nombre, organización, correo electrónico, país, motivo y mensaje. Se usan únicamente para leer y responder su consulta, y para derivarla internamente a la persona que deba atenderla.',
        en: 'Only what you enter in the contact form: name, organization, email address, country, subject and message. It is used solely to read and reply to your enquiry and to route it internally to the person who should handle it.',
      },
      {
        es: 'La base del tratamiento es su autorización, que usted otorga al marcar la casilla de consentimiento antes de enviar el mensaje.',
        en: 'The legal basis is your consent, which you give by ticking the consent box before sending the message.',
      },
    ],
  },
  {
    titulo: { es: 'Conservación y destinatarios', en: 'Retention and recipients' },
    texto: [
      {
        es: 'El sitio no guarda los mensajes en una base de datos: se envían por correo electrónico al buzón institucional y se conservan el tiempo necesario para atender la consulta y la correspondencia que derive de ella. No se venden ni se ceden a terceros.',
        en: 'The site does not store messages in a database: they are sent by email to the institutional mailbox and kept for as long as needed to handle the enquiry and any resulting correspondence. They are not sold or disclosed to third parties.',
      },
    ],
  },
  {
    titulo: { es: 'Sus derechos', en: 'Your rights' },
    texto: [
      {
        es: 'Puede conocer, actualizar, rectificar o suprimir sus datos y revocar la autorización en cualquier momento, conforme a la Ley 1581 de 2012 de Colombia y, si reside en la Unión Europea, al Reglamento General de Protección de Datos. Si considera que sus derechos no han sido atendidos, puede acudir a la Superintendencia de Industria y Comercio o a la autoridad de protección de datos de su país.',
        en: 'You may access, update, correct or delete your data and withdraw your consent at any time, under Colombian Law 1581 of 2012 and, if you reside in the European Union, the General Data Protection Regulation. If you believe your rights have not been respected, you may contact Colombia’s Superintendence of Industry and Commerce or the data protection authority in your country.',
      },
    ],
  },
  {
    titulo: { es: 'Cookies', en: 'Cookies' },
    texto: [
      {
        es: 'Este sitio no usa cookies ni herramientas de analítica o publicidad. El pódcast se reproduce con el reproductor de YouTube en modo de privacidad mejorada: su navegador solo se conecta con YouTube (Google) si pulsa reproducir, y desde ese momento se aplica la política de privacidad de Google. Los enlaces a medios y redes sociales llevan a sitios con sus propias políticas.',
        en: 'This site does not use cookies or analytics or advertising tools. The podcast plays through YouTube’s privacy-enhanced player: your browser only connects to YouTube (Google) if you press play, and Google’s privacy policy applies from then on. Links to media outlets and social networks lead to sites with their own policies.',
      },
    ],
  },
];
