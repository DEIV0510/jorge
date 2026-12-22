// Logo «JORGE CAMILO GNECCO» (diciembre de 2026) en vector.
// El cliente lo entregó en JPEG (nuevologo.jpeg y nuevologo2.jpeg, sobre gris claro): aquí
// está redibujado con las medidas exactas del original y comparado píxel a píxel.
// Dos tonos, los del cliente: dorado claro para fondo oscuro y dorado oscuro para fondo claro.
//
// Uso: npm run logo → public/brand/jcg-logo{,-oscuro}.svg y src/data/logo.json (trazos)
//      npm run logo -- comprobar <nuevologo.jpeg>   (coincidencia con el original)
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const CLARO = '#d0ab63'; // sobre azul noche
export const OSCURO = '#8e6b28'; // sobre blanco cálido

// Centro de cada letra redonda: radio 109 al centro del trazo de 15.
const R = 109, COS = 81.3, SIN = 72.6;
const O = (x, y) => `M${x - R} ${y}a${R} ${R} 0 1 1 ${2 * R} 0a${R} ${R} 0 1 1 ${-2 * R} 0z`;
const C = (x, y) => `M${x + COS} ${y - SIN}A${R} ${R} 0 1 0 ${x + COS} ${y + SIN}`;
const G = (x, y) => `M${x + COS} ${y - SIN}A${R} ${R} 0 1 0 ${x + R} ${y}H${x + 7.4}`;
const E = (x, y) => [-R, 0, R].map((d) => `M${x} ${y + d}h130.5`).join('');
const [Y1, Y2, Y3] = [118.5, 487.5, 855.5];

const TRAZOS = [
  'M119.5 2V173A55 55 0 0 1 9.7 173', // J
  O(430.5, Y1),
  'M741.6 235.5V9.5H797A58.5 58.5 0 0 1 797 126.5H741.6', // R sin la pierna
  G(1158.5, Y1),
  E(1468, Y1),
  C(118.5, Y2),
  'M996 371V604', // I
  'M1154 371V596.3H1263.5', // L
  O(1481.9, Y2),
  G(118.5, Y3),
  E(619, Y3),
  C(948, Y3),
  C(1215, Y3),
  O(1481.9, Y3),
].join('');
const RELLENOS = [
  'M797.5 133L813 130L865 235.5H847z', // pierna de la R
  'M395.6 371H397.2L504.6 604H487L396.4 407.3L306.2 604H288.2z', // A
  'M616.9 370.5L731.4 530.5L845.7 370.5V604H830.3V416.5L731.4 556.5L632.2 416.5V604H616.9z', // M
  'M338 739L495.7 928.5V739H511V971.7L353.5 782.3V972H338z', // N
].join('');
const VB = '2 2 1597 970';

const svg = (color) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB}" role="img" aria-label="Jorge Camilo Gnecco"><path fill="none" stroke="${color}" stroke-width="15" d="${TRAZOS}"/><path fill="${color}" d="${RELLENOS}"/></svg>\n`;

if (process.argv[2] === 'comprobar') {
  const { data: a, info } = await sharp(process.argv[3]).extractChannel(2).raw().toBuffer({ resolveWithObject: true });
  const lienzo = `<svg xmlns="http://www.w3.org/2000/svg" width="${info.width}" height="${info.height}" viewBox="0 0 ${info.width} ${info.height}"><rect width="100%" height="100%" fill="#f7f7f7"/><path fill="none" stroke="${CLARO}" stroke-width="15" d="${TRAZOS}"/><path fill="${CLARO}" d="${RELLENOS}"/></svg>`;
  const b = await sharp(Buffer.from(lienzo)).removeAlpha().extractChannel(2).raw().toBuffer();
  let y = 0, o = 0, lejos = 0;
  for (let i = 0; i < a.length; i++) {
    const p = a[i] < 173, q = b[i] < 173;
    if (p && q) y++;
    if (p || q) o++;
    if (Math.abs(a[i] - b[i]) > 110) lejos++;
  }
  console.log(`Coincidencia ${((100 * y) / o).toFixed(2)} % · píxeles muy distintos: ${lejos}`);
} else {
  writeFileSync(join(root, 'public/brand/jcg-logo.svg'), svg(CLARO));
  writeFileSync(join(root, 'public/brand/jcg-logo-oscuro.svg'), svg(OSCURO));
  writeFileSync(join(root, 'src/data/logo.json'), JSON.stringify({ viewBox: VB, w: 1597, h: 970, trazos: TRAZOS, rellenos: RELLENOS }, null, 2) + '\n');
  console.log('Logo → public/brand/jcg-logo.svg, jcg-logo-oscuro.svg y src/data/logo.json');
}
