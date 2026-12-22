// Videos y pódcast de Jorge Camilo Gnecco (los envió el cliente el 22-dic-2026).
// Los datos del pódcast salen de su ficha en YouTube; los del congreso, de la web del
// Ayuntamiento de Sanlúcar de Barrameda y del Centro Español del Jabón.
import type { Txt } from '../lib/site.ts';

export const PODCAST = {
  yt: 'baBDYG4_Wno',
  url: 'https://www.youtube.com/watch?v=baBDYG4_Wno',
  medio: 'Visionariox Pódcast',
  fecha: '2026-09-02',
  duracion: '1 h 39 min',
  titulo: {
    es: 'De vender local a exportar: cómo reestructuró su empresa familiar',
    en: 'From local sales to exporting: how he restructured his family business',
  } satisfies Txt,
  resumen: {
    es: 'Conversación con Diego García sobre liderazgo, empresa familiar, agroindustria y exportación.',
    en: 'A conversation with Diego García on leadership, family business, agribusiness and exporting (in Spanish).',
  } satisfies Txt,
};

export type Clip = { id: 'planta' | 'expojabon'; foto: 'video-planta' | 'video-expojabon'; duracion: string; titulo: Txt; lugar: Txt };

export const CLIPS: Clip[] = [
  {
    id: 'planta',
    foto: 'video-planta',
    duracion: '0:37',
    titulo: { es: 'Llega la fruta, sale el aceite', en: 'Fruit comes in, oil goes out' },
    lugar: { es: 'En la planta extractora', en: 'At the palm oil mill' },
  },
  {
    id: 'expojabon',
    foto: 'video-expojabon',
    duracion: '0:17',
    titulo: { es: 'El aceite de palmiste en la jabonería', en: 'Palm kernel oil in soap making' },
    lugar: { es: 'Expojabón 2026, Sanlúcar de Barrameda', en: 'Expojabón 2026, Sanlúcar de Barrameda, Spain' },
  },
];

/** Ferias y congresos de 2026 con foto. */
export const FERIAS: { foto: 'feria-londres' | 'feria-expojabon' | 'feria-milan'; nombre: Txt; cuando: Txt }[] = [
  {
    foto: 'feria-londres',
    nombre: { es: 'Food Matters Live', en: 'Food Matters Live' },
    cuando: { es: 'Londres, junio', en: 'London, June' },
  },
  {
    foto: 'feria-expojabon',
    nombre: { es: 'Expojabón, I Congreso Nacional de Jabón Artesanal', en: 'Expojabón, Spain’s first National Artisan Soap Congress' },
    cuando: { es: 'Sanlúcar de Barrameda, octubre', en: 'Sanlúcar de Barrameda, October' },
  },
  {
    foto: 'feria-milan',
    nombre: { es: 'Making Cosmetics e in-Vitality', en: 'Making Cosmetics and in-Vitality' },
    cuando: { es: 'Milán, noviembre', en: 'Milan, November' },
  },
];
