# Jorge Camilo Gnecco Espinosa — web personal

Web de reputación ejecutiva de Jorge Camilo Gnecco Espinosa, Presidente Ejecutivo de
Morano Gruppo. Construida según el *Brief Maestro Web 2026*.

- **Astro 7, estática**, español en `/` e inglés en `/en/` (URL propias, hreflang y sitemap).
- Páginas: Inicio, Sobre mí, Trayectoria (línea de tiempo con fuentes), Empresas e
  inversiones, Visión y pensamiento (artículos), Prensa y reconocimientos, Contacto y
  Política de privacidad.
- Sin cookies, sin analítica y sin recursos de terceros. CSP estricta con huellas.
- Fuentes propias: Cormorant Garamond 300 y Jost 300 (licencia OFL).

## Contenido

Todo el texto está en `src/data/`:

- `contenido.ts`: textos de cada página (ES/EN), empresas, hitos, reconocimientos, artículos, contacto y privacidad.
- `prensa.ts`: publicaciones y apariciones en medios (con enlace a la fuente original).

Lo que el brief marca «a verificar» está en `docs/PENDIENTES.md` y **no** se publica hasta confirmarlo.

## Comandos

```
npm install
npm run images   # fotos → public/img (AVIF/WebP/JPG) y src/data/images.json
npm run dev      # http://localhost:4321
npm run check    # tipos
npm run build    # dist/
npm run wp       # compila y empaqueta el plugin de WordPress en dist-wp/
```

## Publicación en jorgecamilognecco.com (WordPress)

La web se publica dentro del WordPress actual como plugin, igual que las webs de Morano Gruppo:

1. `npm run wp` → `dist-wp/jorge-camilo-gnecco-web.zip` y `dist-wp/jorge-camilo-gnecco-imagenes-N.zip`.
2. WordPress → Plugins → Añadir nuevo → Subir plugin (para actualizar: «Reemplazar el actual con el subido»).
3. Ajustes → Web Jorge Camilo Gnecco → subir los paquetes de imágenes.
4. Revisar en vista previa (solo administradores) y marcar «Publicar».

El plugin incluye el formulario de contacto (`POST /wp-json/jcg/v1/contacto`): envía un
correo a la dirección configurada en los ajustes, no guarda datos y tiene campo trampa,
tiempo mínimo y límite de envíos por hora.

Las direcciones de la web anterior redirigen a su equivalente (`vercel.json` → `redirects.json`).
