# Imágenes pendientes — clon visual de OperatorX

El diseño "Estudio" usa fotografía a sangre en 10 lugares. Hoy cada espacio muestra un fondo neutro, así que el sitio funciona sin ellas, pero se ve como la referencia solo cuando las fotos están puestas.

**No uses las fotos de OperatorX** (son de terceros). Lo ideal son fotos propias: la oficina, el equipo trabajando, reuniones con clientes (con su permiso), pantallas con trabajo real de NexoBite. Si usas fotos de stock, que tengan licencia comercial (Unsplash, Pexels o un banco pagado) y que no muestren marcas ajenas.

Si prefieres generarlas con IA, en [`PROMPTS-IMAGENES.md`](PROMPTS-IMAGENES.md) está la petición para `gpt-image-2.6` de cada una, con el tamaño exacto. Las medidas de la tabla son esas: múltiplos de 16, como exige la API. Si usas fotos propias, sirve cualquier foto con la misma proporción y al menos ese tamaño.

## Estilo que deben seguir

- Fotografía real y editorial, nada de ilustraciones, renders 3D ni arte de "IA" (robots, cerebros, circuitos).
- Tonos neutros o fríos, contraste medio, sin colores saturados que compitan con el naranja `#FF7400`. Si una foto trae mucho color, conviene bajarle la saturación.
- Espacio libre (cielo, pared, escritorio vacío) donde va el texto, según lo que indica cada fila.
- Formato **WebP** (o JPG de calidad 80), menos de 400 KB por imagen salvo el hero (menos de 600 KB).

## Lista

Las marcadas con ✅ ya están en `public/images/` y activadas en `lib/visual-assets.ts` (10 de 10: todas listas).

Guárdalas en `public/images/` con el nombre indicado.

| # | Clave en `lib/visual-assets.ts` | Archivo | Medida | Dónde aparece | Qué debe mostrar |
| --- | --- | --- | --- | --- | --- |
| 1 | `heroHome` ✅ | `hero-home.webp` | 2160 × 1440 (3:2) | Hero de la home, a pantalla completa con el titular encima, en la parte de abajo | Persona o equipo trabajando en un espacio amplio y luminoso (oficina, taller, mesa con portátiles). **Mitad inferior sin detalles importantes**: allí va el titular sobre un velo negro. Es la imagen más importante |
| 2 | `introFondo` ✅ | `intro-fondo.webp` | 2464 × 1440 (≈ 12:7) | Fondo de la sección `[01] SOLUCIONES`, con una tarjeta blanca encima a la izquierda | Paisaje, ciudad o arquitectura tranquila (puede ser del Eje Cafetero). **Lado izquierdo despejado**, porque lo cubre la tarjeta |
| 3 | `servicioSoftware` ✅ | `servicio-software.webp` | 1536 × 1152 (4:3) | Tarjeta "Desarrollo a la medida" | Pantalla con una aplicación a la medida (cotizador, tablero) o persona usándola en un escritorio |
| 4 | `servicioWeb` ✅ | `servicio-web.webp` | 1536 × 1152 (4:3) | Tarjeta "Páginas web que venden" | Una página web en portátil y celular, o alguien navegando desde el celular |
| 5 | `servicioAutomatizacion` ✅ | `servicio-automatizacion.webp` | 1536 × 1152 (4:3) | Tarjeta "Automatización e IA" | Celular con una conversación de WhatsApp, o persona atendiendo clientes desde el celular |
| 6 | `servicioIntegracion` ✅ | `servicio-integracion.webp` | 1536 × 1152 (4:3) | Tarjeta "Integración de herramientas" | Escritorio con varias herramientas abiertas (hojas de cálculo, agenda, correo) o un equipo coordinándose |
| 7 | `calculadoraFondo` ✅ | `calculadora-fondo.webp` | 2160 × 1440 (3:2) | Fondo oscuro de `[03] COSTO DEL TRABAJO MANUAL`, con un panel de vidrio a la derecha | Trabajo manual repetitivo: papeles, una persona copiando datos, archivadores. Se oscurece al 60 %, así que puede ser una foto de tonos medios |
| 8 | `planesFondo` ✅ | `planes-fondo.webp` | 2160 × 1440 (3:2) | Fondo de `[04] PLANES` en `/plataforma`, con las tarjetas de vidrio encima | Imagen abstracta y tranquila (textura, arquitectura, luz sobre una pared). Mientras más uniforme, mejor se leen los precios |
| 9 | `contactoFondo` ✅ | `contacto-fondo.webp` | 2160 × 1440 (3:2) | Fondo de `[07] HABLEMOS`, con la tarjeta blanca de contacto encima a la izquierda | Reunión o conversación cercana: dos personas hablando, un apretón de manos, alguien al teléfono. **Lado derecho con el motivo principal** |
| 10 | `footerFondo` ✅ | `footer-fondo.webp` | 2400 × 1200 (2:1) | Fondo del footer, muy oscurecido | Cualquier foto de ambiente (la ciudad de noche, la oficina). Casi no se ve: aporta textura |

## Cómo activarlas

1. Copia el archivo en `public/images/` con el nombre de la tabla.
2. En `lib/visual-assets.ts`, cambia `src: null` por la ruta. Si la foto no es decorativa, escribe también un `alt` descriptivo:

   ```ts
   heroHome: { src: "/images/hero-home.webp", alt: "", position: "center 30%" },
   servicioWeb: { src: "/images/servicio-web.webp", alt: "Página web de un cliente vista en portátil y celular" },
   ```

3. Si el recorte no cae bien, ajusta `position` (por ejemplo `"center 20%"` o `"left center"`).
4. Ejecuta `pnpm dev` y revisa la página a 1440px y a 375px.

Las fotos de fondo (1, 2, 7, 8, 9 y 10) pueden quedarse con `alt: ""` porque son decorativas. Las de las tarjetas de soluciones (3 a 6) sí merecen `alt`.

## Opcional

- **Imágenes Open Graph:** hoy se generan en código con el estilo anterior. Para pasarlas a "Estudio" hace falta Clash Grotesk en **TTF** (Fontshare lo ofrece en el mismo paquete) en `app/_og/fonts/`.
- **Foto del equipo** (`lib/team.ts`) y **casos reales** (`lib/cases.ts`): esas secciones aparecerán solas cuando tengan datos, y en la referencia ocupan bloques importantes (equipo, proyectos, testimonios).
