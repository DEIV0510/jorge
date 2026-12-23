// Dirección de un archivo de public/ con la huella de su contenido (?v=…):
// si el archivo cambia, nadie se queda con la copia vieja en caché.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

/** @param {string} ruta @returns {string} */
export const conHuella = (ruta) =>
  `${ruta}?v=${createHash('md5').update(readFileSync(`public${ruta}`)).digest('hex').slice(0, 8)}`;
