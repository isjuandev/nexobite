# Inspeccionar la referencia

El objetivo es capturar el **sistema visual** de la referencia, no su contenido. Registra lo que cambia la construcción: layout, tipografía, color, forma y estados.

## Estructura visual

Registra ancho máximo, márgenes laterales, proporciones de columnas, ritmo vertical entre secciones y capas fijas o sticky. Mide familia, peso, tamaño, interlineado y tracking de titulares, cuerpo y etiquetas. Iguala primero la fuente y después ajusta anchos: los saltos de línea dependen de ella.

Recorre el ancho de móvil a más allá del diseño de escritorio, afinando alrededor de cada cambio; los topes de ancho solo se ven en pantallas anchas. Anota apilamiento, cambios del menú, reflujo tipográfico y recortes de imagen distintos. Una captura de escritorio reducida no sirve de referencia móvil.

Haz las capturas de página completa después de visitar las secciones diferidas o con revelado: fuentes y animaciones de entrada vuelven engañosas las capturas tempranas.

Para cada valor medido, piensa en qué token o clase de NexoBite se convierte (`--paper`, `--card`, `--line`, `rounded-sm`, `.display-2`…) o si hace falta uno nuevo.

## Elementos visuales (no activos)

Registra cómo se tratan, no qué muestran:
- Imágenes: proporción, `object-fit`, posición de recorte, marcos, máscaras, superposiciones.
- Fondos y capas: colores, texturas, líneas, rejillas, cómo se apilan.
- SVG decorativos: forma y comportamiento; recréalos como SVG propios si hacen falta, sin copiar ilustraciones con marca.
- Iconos: grosor de trazo, tamaño, estilo (lineal o relleno). Busca el equivalente en `react-icons`.
- Video: si es decorativo, anota proporción y comportamiento (autoplay, loop); NexoBite usa su propio material o ninguno.

No descargues fotos, logos ni ilustraciones de la referencia a `public/`. Las fuentes se cargan con `next/font` si son libres (Google Fonts); si son de pago, busca la alternativa libre más cercana en métricas.

## Estados

Registra disparador → resultado visible. Haz scroll antes de hacer clic, para no confundir escenas fijas con tabs. Inspecciona contenido alterno, selección, layout y transición.

Mide los estilos importantes antes y después con evaluación del DOM en el navegador. Para un selector observado: `getBoundingClientRect()` y los valores computados de `font`, `letterSpacing`, `color`, `background`, `gap`, `padding`, `borderRadius`, `boxShadow`, `position`, `transform` y `transition`.

Los scripts globales (smooth scroll, snapping, cursores, transiciones de página) cambian todas las interacciones. Identifícalos por clases en la raíz, globales y scripts cargados, y anota sus opciones. Antes de reproducirlos, pregunta si el usuario los quiere: suelen exigir librerías nuevas.

Los entornos de evaluación difieren: una lectura del DOM puede no exponer APIs como `document.fonts`. Usa los metadatos de activos o la inspección del navegador en vez de inferir valores desde una API ausente.

## Comparación

Guarda capturas etiquetadas por ruta y viewport. Compara referencia y NexoBite con el mismo viewport, scroll y estado; como el contenido es distinto, juzga sistema (proporciones, ritmo, jerarquía, color, forma, movimiento), no coincidencia de píxeles. Revisa por separado el overflow móvil y el contrato de contenido.
