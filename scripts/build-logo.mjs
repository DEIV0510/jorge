// Logo «Jorge Camilo Gnecco — Organización Morano» (de la web anterior) a fondo
// transparente, en color claro para las zonas azul noche de la web.
// El original es gris sobre blanco: la oscuridad de cada píxel pasa a ser su
// opacidad, así se conservan el suavizado de las letras y el brillo de las líneas.
//
// Uso: npm run logo → public/brand/jcg-logo-claro-{480,960}.{png,webp}
import sharp from 'sharp';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = 'C:/Users/Lenovo/Desktop/MATERIAL-CLIENTES/jorge-camilo-gnecco/web-actual/logo-jorge-camilo-gnecco.png';
const OUT = join(root, 'public', 'brand');
const COLOR = { r: 0xf4, g: 0xef, b: 0xe6 }; // blanco cálido de la web

const { data, info } = await sharp(SRC).flatten({ background: '#ffffff' }).greyscale().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
// Tinta del logo = mediana de los píxeles oscuros (el gris del texto): a partir de ahí, opacidad total.
const oscuros = [...data].filter((v) => v < 128).sort((a, b) => a - b);
const min = oscuros[oscuros.length >> 1];

// Opacidad: blanco → 0; el gris más oscuro del logo → 255.
const rgba = Buffer.alloc(W * H * 4);
let x0 = W, y0 = H, x1 = -1, y1 = -1;
for (let i = 0; i < W * H; i++) {
  const g = data[i];
  let a = g >= 250 ? 0 : Math.round(((255 - g) * 255) / (255 - min));
  a = Math.max(0, Math.min(255, a));
  rgba[i * 4] = COLOR.r;
  rgba[i * 4 + 1] = COLOR.g;
  rgba[i * 4 + 2] = COLOR.b;
  rgba[i * 4 + 3] = a;
  if (a > 10) {
    const x = i % W, y = (i / W) | 0;
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }
}
const recorte = { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
const base = sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).extract(recorte);
const buf = await base.png().toBuffer();

for (const w of [480, 960]) {
  const img = sharp(buf).resize({ width: Math.min(w, recorte.width) });
  await img.clone().png({ compressionLevel: 9, palette: false }).toFile(join(OUT, `jcg-logo-claro-${w}.png`));
  await img.clone().webp({ quality: 92, alphaQuality: 100 }).toFile(join(OUT, `jcg-logo-claro-${w}.webp`));
}
console.log(`Logo ${recorte.width}×${recorte.height} (tinta ${min}) → public/brand/jcg-logo-claro-*`);
