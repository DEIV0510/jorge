# Pendientes antes de publicar

Lo que el brief marca «a verificar» **no está publicado**. Cuando se confirme
(con documento o fuente), se agrega en `src/data/contenido.ts`.

## Datos por confirmar (no publicados)

- [ ] **Formación**: TAFE WA (Australia) y Disney Institute. Falta el nombre exacto del programa, el año y, si existe, el certificado.
- [ ] **Capacidad de Morano Oleo (30 t/h)**: confirmar la cifra y la fuente antes de mencionarla.
- [ ] **Fechas exactas de cada empresa** (constitución o inicio de operación): Morano Oleo, Bio Industria, C.I. Motrade, Morano Europe, Morano USA. Hoy la línea de tiempo usa etapas («Etapa agroindustrial») en lugar de años sin fuente.
- [ ] **Sewindua 1 y 2**: qué son, relación con el grupo y si se pueden nombrar.
- [ ] **Best CEO Awards 2026 (finalista)**: falta el enlace oficial o la comunicación de la organización.
- [ ] **Participación en C.I. FAMAR**: la web dice «participación accionaria del grupo», sin porcentaje y sin llamarla filial controlada (regla del brief). Confirmar que esa redacción es correcta.

- [x] **Año en que asumió el liderazgo**: **2008**, confirmado por el cliente el 23-dic-2026 (el brief decía 2009). Conviene corregirlo también en el brief, LinkedIn y notas de prensa futuras.
- [x] **Subtítulos de los dos videos** (`public/video/*.vtt`): rehechos el 23-dic-2026 palabra por palabra y con los tiempos exactos. En el de Expojabón, las primeras dos palabras del audio llegan cortadas y por eso empieza con «…».

- [ ] **El Tesoro**: la ficha usa los textos de aceiteeltesoro.com y la foto del bidón Chef de 20 litros. Confirmar que la geografía («Colombia») es la que quieren mostrar.

## Material que falta

- [x] **Retrato ejecutivo reciente**: recibido el 22-dic-2026 (Milán, planta, reunión, cosecha y ferias).
- [ ] **Correo para el formulario**: en WordPress → Ajustes → Web Jorge Camilo Gnecco → «Correo que recibe el formulario». Si se deja vacío, llega al correo de administración de WordPress.
- [ ] **Facebook**: la web anterior enlazaba facebook.com/jorgecamilogneccoespinosa. No se incluyó porque no se pudo comprobar que la cuenta siga activa y sea oficial.
- [ ] **Analítica (GA4) y Search Console**: la web anterior no tenía analítica. Si se activa GA4, hace falta aviso de cookies y actualizar la política de privacidad y la CSP.

## Prensa de la web anterior que ya no existe (no se publicó)

Enlaces que hoy responden 404 o no responden:

- pasionporsantamarta (404)
- issuu, Revista Gerente (404)
- HOY Diario del Magdalena (404)
- personajesdeinteres (no responde)

Si aparece una copia (PDF, recorte o captura), se puede subir como archivo propio.

## Seguridad de la web anterior (WordPress)

Revisión desde fuera (sin entrar al administrador):

- La página `/home/` tiene texto de demostración del tema Betheme («My name is John…», lorem ipsum, testdomen.com) y `/mockups/` está pública. Con el plugin publicado, las dos dejan de verse (`/home/` → portada; `/mockups/` → 404 nuevo). Conviene **pasarlas a borrador** en WordPress.
- `/wp-json/wp/v2/users` ya está bloqueado (403). Bien.
- Dentro del administrador, revisar: usuarios administradores que no se reconozcan, plugins y tema sin actualizar (Betheme, Contact Form 7), y que haya un plugin de seguridad con contraseñas fuertes y doble factor.

## bioindustria.org

Desde aquí no respondió (tiempo agotado) durante la revisión del 21-dic-2026. El enlace se mantiene; comprobar que la web esté en línea.
