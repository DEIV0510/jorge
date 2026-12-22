// @ts-check
import { defineConfig } from 'astro/config';

// Web estática: cualquier hosting (Vercel, Hostinger) la publica sin servidor.
export default defineConfig({
  site: 'https://jorgecamilognecco.com',
  output: 'static',
  trailingSlash: 'ignore',
  compressHTML: true,
  build: { inlineStylesheets: 'never' },
  prefetch: false,
  devToolbar: { enabled: false },
  vite: { build: { assetsInlineLimit: 0 } },
  // Política de seguridad de contenido (CSP): Astro la pone como <meta> en cada página,
  // con la huella de cada script en línea. Sirve igual en Vercel y en el plugin de WordPress.
  // Solo se permite lo propio (sin analítica ni cookies). Única excepción: el reproductor de
  // YouTube del pódcast, que se crea cuando la persona pulsa reproducir.
  security: {
    csp: {
      algorithm: 'SHA-256',
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "media-src 'self'",
        "connect-src 'self'",
        'frame-src https://www.youtube-nocookie.com',
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        'upgrade-insecure-requests',
      ],
      scriptDirective: { resources: ["'self'"] },
      styleDirective: { resources: ["'self'"] },
    },
  },
});
