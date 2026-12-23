// Logos de los medios que lo han entrevistado o citado, para la franja de la portada.
// Originales: bajados de la web (o el canal) de cada medio, en
// Desktop\MATERIAL-CLIENTES\jorge-camilo-gnecco\logos-medios.
// Todos salen en un solo tono (azul noche) y sobre el mismo lienzo de 168 × 64, con un
// tamaño óptico parejo: así el CSS los trata igual y ninguno pesa más que otro.
//
// Uso: npm run medios   → public/brand/medios/*.svg | *.webp
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const SRC = join(homedir(), 'Desktop', 'MATERIAL-CLIENTES', 'jorge-camilo-gnecco', 'logos-medios');
const OUT = 'public/brand/medios';
const TINTA = '#0e1726';
const [R, G, B] = [14, 23, 38];
const LIENZO = { w: 168, h: 64 };
const MAX = { w: 156, h: 50 };
const AREA = 4000; // px² que ocupa cada logo antes de topar con MAX
const X = 3; // densidad de los que son imagen

mkdirSync(OUT, { recursive: true });

const caja = (ratio, extra = 1) => {
  let w = Math.sqrt(AREA * extra * ratio);
  let h = w / ratio;
  const k = Math.min(1, MAX.w / w, MAX.h / h);
  w *= k;
  h *= k;
  return { w, h, x: (LIENZO.w - w) / 2, y: (LIENZO.h - h) / 2 };
};
const n = (v) => +v.toFixed(2);

/* Vectores: se recorta al dibujo real y se pinta todo con la misma tinta. */
const VECTOR = { agronegocios: 1, caracol: 1.15, eluniversal: 1, portafolio: 0.9, semana: 0.9, forbes: 0.9 };
for (const [id, extra] of Object.entries(VECTOR)) {
  const svg = readFileSync(join(SRC, `${id}.svg`), 'utf8');
  const vb = svg.match(/viewBox="([^"]+)"/)[1].split(/[\s,]+/).map(Number);
  // Límites del dibujo, medidos sobre una copia grande
  const px = 1600;
  const { info } = await sharp(Buffer.from(svg.replace(/<svg([^>]*?)\s(width|height)="[^"]*"/g, '<svg$1').replace(/<svg([^>]*?)\s(width|height)="[^"]*"/g, '<svg$1').replace('<svg', `<svg width="${px}" height="${Math.round((px * vb[3]) / vb[2])}"`).replace(/currentColor/g, '#000')))
    .trim({ threshold: 1 })
    .toBuffer({ resolveWithObject: true });
  const e = vb[2] / px;
  const real = { x: vb[0] - info.trimOffsetLeft * e, y: vb[1] - info.trimOffsetTop * e, w: info.width * e, h: info.height * e };
  const dibujo = svg
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .replace(/<style[\s\S]*?<\/style>|<title[\s\S]*?<\/title>|<desc[\s\S]*?<\/desc>|<!--[\s\S]*?-->/g, '')
    .replace(/\s(class|style|id|data-name|fill|xmlns:xlink|clip-path|enable-background)="[^"]*"/g, '')
    .replace(/<defs>[\s\S]*?<\/defs>|<clipPath[\s\S]*?<\/clipPath>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const c = caja(real.w / real.h, extra);
  writeFileSync(
    join(OUT, `${id}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LIENZO.w} ${LIENZO.h}" width="${LIENZO.w}" height="${LIENZO.h}"><svg x="${n(c.x)}" y="${n(c.y)}" width="${n(c.w)}" height="${n(c.h)}" viewBox="${n(real.x)} ${n(real.y)} ${n(real.w)} ${n(real.h)}" fill="${TINTA}">${dibujo}</svg></svg>\n`,
  );
  console.log(id, `${n(c.w)} × ${n(c.h)}`);
}

/* Imágenes: la tinta sale de lo oscuro (o de lo claro, si el fondo es oscuro). */
const paso = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)));
const oscuro = (r, g, b) => 1 - paso(0.299 * r + 0.587 * g + 0.114 * b, 120, 225);
const claro = (r, g, b) => paso(Math.min(r, g, b), 175, 235); // letra blanca sobre fondo azul
const IMAGEN = {
  valora: ['valora.png', oscuro, null, 1],
  business: ['business.png', oscuro, null, 1.1],
  larepublica: ['larepublica.png', oscuro, null, 1],
  cbherald: ['cbherald.png', oscuro, null, 0.9],
  opinion: ['opinion.webp', oscuro, null, 1.1],
  // TvAgro: los verdes van llenos; el amarillo de adentro de las letras queda hueco
  tvagro: ['tvagro.webp', (r, g, b) => (r > 200 && g > 165 && b < 110 ? 0 : 1 - paso(Math.min(r, g, b), 150, 235)), null, 1],
  claudia: ['claudia.jpg', oscuro, [190, 58, 530, 82], 1.1],
  visionariox: ['visionariox.jpg', claro, [525, 104, 502, 136], 1],
};
for (const [id, [archivo, tinta, recorte, extra]] of Object.entries(IMAGEN)) {
  let s = sharp(join(SRC, archivo));
  if (recorte) s = s.extract({ left: recorte[0], top: recorte[1], width: recorte[2], height: recorte[3] });
  const { data, info } = await s.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let [x0, y0, x1, y1] = [info.width, info.height, 0, 0];
  for (let i = 0; i < data.length; i += 4) {
    const a = (data[i + 3] / 255) * tinta(data[i], data[i + 1], data[i + 2]);
    data[i] = R;
    data[i + 1] = G;
    data[i + 2] = B;
    data[i + 3] = Math.round(a * 255);
    if (a > 0.25) {
      const p = i / 4;
      const x = p % info.width;
      const y = (p / info.width) | 0;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  const real = { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
  const c = caja(real.width / real.height, extra);
  const logo = await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .extract(real)
    .resize(Math.round(c.w * X), Math.round(c.h * X), { fit: 'fill', kernel: 'lanczos3' })
    .png()
    .toBuffer();
  await sharp({ create: { width: LIENZO.w * X, height: LIENZO.h * X, channels: 4, background: { r: R, g: G, b: B, alpha: 0 } } })
    .composite([{ input: logo, left: Math.round(c.x * X), top: Math.round(c.y * X) }])
    .webp({ quality: 90, alphaQuality: 95 })
    .toFile(join(OUT, `${id}.webp`));
  console.log(id, `${n(c.w)} × ${n(c.h)}`, `original ${real.width} × ${real.height}`);
}
