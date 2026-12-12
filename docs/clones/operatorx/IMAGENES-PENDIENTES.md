# Fotografías de Estudio

La serie activa consta de diez imágenes originales y seis versiones verticales generadas con IA. Las personas, las interfaces y los paisajes son ilustrativos. No identifican al equipo, proyectos, clientes ni oficinas reales. Los archivos están en `public/images/estudio/` y las rutas, posiciones y descripciones accesibles en `lib/visual-assets.ts`.

## Estilo que deben seguir

- Fotografía real y editorial, nada de ilustraciones, renders 3D ni arte de "IA" (robots, cerebros, circuitos).
- Tonos neutros o fríos, contraste medio, sin colores saturados que compitan con el naranja `#FF7400`. Si una foto trae mucho color, conviene bajarle la saturación.
- Espacio libre (cielo, pared, escritorio vacío) donde va el texto, según lo que indica cada fila.
- Formato **WebP** (o JPG de calidad 80), menos de 400 KB por imagen salvo el hero (menos de 600 KB).

## Inventario

| Archivo WebP | Dimensiones en píxeles | Uso y encuadre |
| --- | --- | --- |
| hero-home | 1536 × 1024 | Portada. Perfil sobre la mesa oscura, rostro en el tercio superior. |
| intro-fondo | 1672 × 941 | Soluciones. Paisaje cafetero enmarcado por concreto y una palma. |
| servicio-software | 1448 × 1086 | Inventario de muebles en un monitor. |
| servicio-web | 1448 × 1086 | Tienda en línea en un celular. |
| servicio-automatizacion | 1448 × 1086 | Atención de pedidos en una tostadora de café. |
| servicio-integracion | 1448 × 1086 | Agenda y notificación en dos dispositivos. |
| calculadora-fondo | 1536 × 1024 | Calculadora de escritorio y recibos. |
| planes-fondo | 1536 × 1024 | Fachada metálica en sombra detrás de los planes. |
| contacto-fondo | 1536 × 1024 | Conversación a los lados de la tarjeta central. |
| footer-fondo | 1774 × 887 | Ciudad de montaña al anochecer. |

### Fondos para pantallas grandes

Las 16 variantes de `public/images/estudio/hd/` conservan la ruta relativa de su foto base. Son exportaciones ampliadas a 2880 px de ancho desde los PNG originales, salvo las dos de software que parten de los WebP disponibles. Si se cambia una foto de fondo, actualizar también su variante de alta resolución o retirar `wideSrc`. Revisar el recorte a 2560 × 1440 y comprobar que el navegador solicita un solo archivo por espacio.

### Variantes verticales

Los fondos de portada, introducción, calculadora, planes, contacto y pie tienen una versión `-movil.webp` de 941 × 1672 px. La portada deja la mesa libre para el titular. En contacto se ve la mesa de la reunión desde arriba. La tarjeta de diagnóstico mantiene la conversación horizontal. Las cuatro imágenes de servicios mantienen el encuadre original con tamaños adaptativos de Next.js.

Al sustituir una imagen, revisa su recorte a 375 y 1440 px. Las cuatro tarjetas de soluciones llevan texto alternativo descriptivo. Los fondos son decorativos y llevan `alt=""`.

## Páginas de solución

Las 24 fotos de las cuatro soluciones están activas en `public/images/estudio/soluciones/`. Cada página usa dos versiones de la portada, de *El reto* y del cierre de contacto. Los encuadres y las instrucciones para renovar la serie están en [PROMPTS-SOLUCIONES.md](PROMPTS-SOLUCIONES.md).

## Plataforma

Las siete fotos de `public/images/estudio/plataforma/` ilustran la atención por WhatsApp en un taller de cerámica ficticio. La portada y el cierre usan archivos de 2160 × 1440 px con variantes `-movil.webp` de 1008 × 1792 px por debajo de 768 px. Las tres tarjetas de implementación mantienen el encuadre 3:2 de 1080 × 720 px en todos los tamaños. Planes y pie conservan sus fondos.

## Opcional

- **Imágenes Open Graph:** hoy se generan en código con el estilo anterior. Para pasarlas a "Estudio" hace falta Clash Grotesk en **TTF** (Fontshare lo ofrece en el mismo paquete) en `app/_og/fonts/`.
- **Foto del equipo** (`lib/team.ts`) y **casos reales** (`lib/cases.ts`): esas secciones aparecerán solas cuando tengan datos, y en la referencia ocupan bloques importantes (equipo, proyectos, testimonios).
