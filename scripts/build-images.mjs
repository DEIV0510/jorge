// Optimiza las fotografías de la web: las de Jorge Camilo Gnecco son las que envió en
// diciembre de 2026 (más la del premio de 2017, de la web anterior, que se conserva); las de
// plantas, cultivo y equipos son de Morano Gruppo.
// Todas en Desktop\MATERIAL-CLIENTES. Cambia formato y tamaño; si la foto trae un recorte
// [izquierda, arriba, ancho, alto] en fracciones, la encuadra. No retoca.
// Salida: public/img/<nombre>-<ancho>.{avif,webp,jpg} + src/data/images.json.
//
// Uso: npm run images              (todas)
//      ONLY=jorge-milan npm run images (solo esas; conserva el resto del manifiesto)
import sharp from 'sharp';
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const MATERIAL = process.argv[2] || join(homedir(), 'Desktop', 'MATERIAL-CLIENTES');
const OUT = join(root, 'public', 'img');
mkdirSync(OUT, { recursive: true });

// Versión corta del contenido: va como ?v= en las URL, así un celular que guardó
// una versión anterior con el mismo nombre (caché de 30 días) descarga la nueva.
const hash = (buf) => createHash('md5').update(buf).digest('hex').slice(0, 8);

const JCG = 'jorge-camilo-gnecco/web-actual/';
const N26 = 'jorge-camilo-gnecco/fotos-2026-12-22/';
const MG = 'morano-gruppo/web-actual/';
const PHOTOS = {
  // Jorge Camilo Gnecco, 22-dic-2026. Recorte: [izquierda, arriba, ancho, alto] en fracciones
  'jorge-milan': [N26 + 'milan.jpeg', 'retrato', [0.2, 0.3225, 0.513, 0.327]], // Making Cosmetics / in-Vitality, Milán
  'jorge-reunion': [N26 + 'reunion.jpeg', 'retrato', [0.278, 0.2375, 0.711, 0.5]],
  'podcast-visionariox': [N26 + 'podcast.jpeg', 'foto', [0, 0.07, 1, 0.4219]], // 16:9, portada del pódcast
  'orden-congreso': [N26 + 'medalla.jpeg', 'foto', [0, 0.055, 1, 0.915]], // casi entera: la cara y la medalla completas
  'tesoro-chef': [N26 + 'el-tesoro-chef.webp', 'foto'], // etiqueta actual de El Tesoro
  'jorge-fruto': [N26 + 'fruto.jpeg', 'retrato'],
  'jorge-planta': [N26 + 'planta.jpeg', 'retrato'],
  'jorge-cosecha': [N26 + 'cosecha.jpeg', 'retrato'],
  'feria-londres': [N26 + 'food-matters.jpeg', 'foto', [0.144, 0.167, 0.756, 0.7087]],
  'feria-expojabon': [N26 + 'expojabon.jpeg', 'foto', [0.027, 0, 0.924, 0.8663]],
  'feria-milan': [N26 + 'milan.jpeg', 'foto', [0.067, 0.325, 0.756, 0.5315]],
  'video-planta': [N26 + 'poster-planta.jpg', 'foto'],
  'video-expojabon': [N26 + 'poster-expojabon.jpg', 'foto'],
  // Web anterior: la foto del premio se queda (pedido del cliente)
  'premio-2017': [JCG + 'jorge-camilo-gnecco-fondo-web-inicio.jpg', 'foto'], // The Arch of Europe, Fráncfort 2017
  // Morano Gruppo
  'planta-tanques': [MG + '2026_10_Morano-Gruppo-scaled.jpeg', 'grande'],
  'planta-exterior': [MG + '2026_08_WhatsApp-Image-2026-07-17-at-22.31.28.jpeg', 'foto'],
  'cultivo-palma': [MG + '2025_03_WhatsApp-Image-2025-03-03-at-15.26.22-scaled-e1741034070721.jpeg', 'foto'],
  'cosecha-racimo': [MG + '2025_02_WhatsApp-Image-2025-02-26-at-13.06.41-1-scaled.jpeg', 'foto'],
  racimo: [MG + '2025_02_WhatsApp-Image-2025-02-26-at-13.05.59-3-scaled.jpeg', 'foto'],
  'oleo-planta': [MG + '2026_08_MORANO-OLEO.jpeg', 'foto'],
  'bio-envasado': [MG + '2026_08_WhatsApp-Image-2026-07-17-at-22.26.07-2.jpeg', 'foto'],
  'bio-fruto': [MG + '2025_12_92da8a_e405100a3cb44699bd90ce3f1e629e14mv2-scaled.avif', 'foto'],
  'motrade-planta': [MG + '2026_06_WhatsApp-Image-2026-06-25-at-20.32.05-scaled.jpeg', 'foto'],
  'usa-bodega': [MG + '2026_08_WhatsApp-Image-2026-08-06-at-22.58.26.jpeg', 'foto'],
  'europe-refineria': [MG + '2026_08_WhatsApp-Image-2026-07-17-at-22.26.06.jpeg', 'foto'],
  'famar-bodega': [MG + '2026_08_WhatsApp-Image-2026-07-17-at-22.26.06-1.jpeg', 'foto'],
  puerto: [MG + '2026_08_william-william-NndKt2kF1L4-unsplash-scaled.jpg', 'foto'], // Unsplash (licencia libre)
  equipo: [MG + '2025_06_WhatsApp-Image-2025-06-18-at-16.58.04-scaled.jpeg', 'foto'],
};
const WIDTHS = { retrato: [480, 800, 1200], grande: [640, 960, 1280, 1600], foto: [480, 800, 1280] };

const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
const MANIFEST = join(root, 'src', 'data', 'images.json');
const previous = ONLY && existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};
const manifest = {};
for (const [name, [file, kind, recorte]] of Object.entries(PHOTOS)) {
  if (ONLY && !ONLY.includes(name)) {
    if (previous[name]) manifest[name] = previous[name];
    continue;
  }
  const input = join(MATERIAL, file);
  if (!existsSync(input)) throw new Error(`Falta el original: ${file}`);
  let base = await sharp(input).rotate().flatten({ background: '#ffffff' }).png().toBuffer();
  if (recorte) {
    const m = await sharp(base).metadata();
    const [left, top, w, h] = [recorte[0] * m.width, recorte[1] * m.height, recorte[2] * m.width, recorte[3] * m.height].map(Math.floor);
    base = await sharp(base).extract({ left, top, width: w, height: h }).png().toBuffer();
  }
  const { width, height } = await sharp(base).metadata();
  const widths = [...new Set(WIDTHS[kind].map((w) => Math.min(w, width)))];
  for (const w of widths) {
    const pipe = sharp(base).resize({ width: w, withoutEnlargement: true });
    await pipe.clone().avif({ quality: 54, effort: 4 }).toFile(join(OUT, `${name}-${w}.avif`));
    await pipe.clone().webp({ quality: 76, effort: 5 }).toFile(join(OUT, `${name}-${w}.webp`));
    await pipe.clone().jpeg({ quality: 80, mozjpeg: true, progressive: true }).toFile(join(OUT, `${name}-${w}.jpg`));
  }
  manifest[name] = { width, height, widths, v: hash(readFileSync(input)) };
  console.log(name, `${width}×${height}`, widths.join('/'));
}

writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
console.log(`${Object.keys(manifest).length} fotos → src/data/images.json`);
