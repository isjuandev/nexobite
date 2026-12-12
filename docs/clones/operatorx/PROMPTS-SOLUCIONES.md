# Prompts de las páginas de solución

Fotos propias para las 4 páginas de `/soluciones/[slug]`: **portada**, **El reto** y **cierre de contacto**, cada una en escritorio y en móvil (24 imágenes). Se usan igual que las de [`PROMPTS-IMAGENES.md`](PROMPTS-IMAGENES.md): cada bloque JSON es el cuerpo de `POST /v1/images/generations` y la respuesta llega en base64.

## Dónde guardarlas

1. Guarda cada archivo en `public/images/estudio/soluciones/` con el nombre del título.
2. En `lib/visual-assets.ts`, cambia el `src` (y `mobileSrc`) del espacio indicado y quita el comentario `// temporal`. Por ejemplo:

```ts
softwareHero: {
  src: "/images/estudio/soluciones/software-hero.webp",
  mobileSrc: "/images/estudio/soluciones/software-hero-movil.webp",
  mobileMedia: "(max-aspect-ratio: 4/5)",
  alt: "",
},
```

Mientras no existan, la portada usa la foto de la tarjeta del home, el cierre usa la foto de contacto del home y *El reto* se ve sin foto.

Las personas generadas son ambiente: no las presentes como el equipo ni como clientes. Revisa manos, caras y pantallas, y el recorte a 375 y 1440 px.

## Desarrollo a la medida (`/soluciones/software-a-medida`)

### Portada · `softwareHero`

La dueña o el jefe de un taller revisa en el computador el sistema hecho para su operación.

**Escritorio:** `software-hero.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "2160x1440",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, wide landscape image in 3:2 aspect ratio, 2160 by 1440 pixels. A workshop manager in a Colombian furniture factory reviews a custom web application on a laptop placed on a workbench, wood panels and tools softly out of focus behind, late morning light from high windows. Composition: faces and the main action sit in the upper right part of the frame; the lower half is calm, dark and uncluttered, because a large headline and buttons will be placed over it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

**Móvil:** `software-hero-movil.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1008x1792",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, tall vertical image in 9:16 aspect ratio, 1008 by 1792 pixels. A workshop manager in a Colombian furniture factory reviews a custom web application on a laptop placed on a workbench, wood panels and tools softly out of focus behind, late morning light from high windows. Composition: the whole subject fits in the top 40 percent of the frame; the bottom 60 percent is a calm, dark, uncluttered surface or shadow, because the headline, a paragraph and two buttons will cover it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

### El reto · `softwareReto`

El proceso repartido entre cuadernos, hojas impresas y notas.

**Escritorio:** `software-reto.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1536x1152",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, landscape image in 4:3 aspect ratio, 1536 by 1152 pixels. A cluttered desk seen from above with a worn notebook, loose printed order sheets, sticky notes, a calculator and a phone, one hand searching through the papers. Composition: centered subject with comfortable margins on every side so it can be cropped. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

**Móvil:** `software-reto-movil.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1024x1280",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, vertical image in 4:5 aspect ratio, 1024 by 1280 pixels. A cluttered desk seen from above with a worn notebook, loose printed order sheets, sticky notes, a calculator and a phone, one hand searching through the papers. Composition: centered subject framed for a vertical crop, with comfortable margins on every side. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

### Cierre de contacto · `softwareCierre`

Dos personas dibujan el proceso antes de construirlo.

**Escritorio:** `software-cierre.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "2160x1440",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, wide landscape image in 3:2 aspect ratio, 2160 by 1440 pixels. Two people sketching a process as empty boxes and arrows on large sheets of paper at a wooden table in a quiet office, natural window light. Composition: the people or objects sit in the far left and far right quarters of the frame; the central half is a soft blurred wall or window light with no important details, because a white contact card will cover it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

**Móvil:** `software-cierre-movil.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1008x1792",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, tall vertical image in 9:16 aspect ratio, 1008 by 1792 pixels. Two people sketching a process as empty boxes and arrows on large sheets of paper at a wooden table in a quiet office, natural window light. Composition: the motif appears only in the top 18 percent and the bottom 18 percent of the frame; the middle is a soft, even, blurred surface, because a tall white contact card will cover it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

## Páginas web que venden (`/soluciones/paginas-web-para-empresas`)

### Portada · `webHero`

La dueña de una tienda revisa su página en el celular dentro del local.

**Escritorio:** `web-hero.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "2160x1440",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, wide landscape image in 3:2 aspect ratio, 2160 by 1440 pixels. A young woman who owns a small clothing boutique in Colombia checks her business website on a smartphone while leaning on the counter, clothing racks and daylight from the storefront behind. Composition: faces and the main action sit in the upper right part of the frame; the lower half is calm, dark and uncluttered, because a large headline and buttons will be placed over it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

**Móvil:** `web-hero-movil.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1008x1792",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, tall vertical image in 9:16 aspect ratio, 1008 by 1792 pixels. A young woman who owns a small clothing boutique in Colombia checks her business website on a smartphone while leaning on the counter, clothing racks and daylight from the storefront behind. Composition: the whole subject fits in the top 40 percent of the frame; the bottom 60 percent is a calm, dark, uncluttered surface or shadow, because the headline, a paragraph and two buttons will cover it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

### El reto · `webReto`

Un visitante espera a que cargue una página lenta.

**Escritorio:** `web-reto.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1536x1152",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, landscape image in 4:3 aspect ratio, 1536 by 1152 pixels. Close view of a person's hands holding a smartphone on a city bus stop, the screen mostly blank as if a page is still loading, street softly blurred behind, overcast light. Composition: centered subject with comfortable margins on every side so it can be cropped. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

**Móvil:** `web-reto-movil.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1024x1280",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, vertical image in 4:5 aspect ratio, 1024 by 1280 pixels. Close view of a person's hands holding a smartphone on a city bus stop, the screen mostly blank as if a page is still loading, street softly blurred behind, overcast light. Composition: centered subject framed for a vertical crop, with comfortable margins on every side. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

### Cierre de contacto · `webCierre`

Revisión de la página entre dos personas en un café.

**Escritorio:** `web-cierre.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "2160x1440",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, wide landscape image in 3:2 aspect ratio, 2160 by 1440 pixels. Two people looking together at a laptop on a small café table, one pointing at the screen, a notebook and coffee cups nearby, bright window light. Composition: the people or objects sit in the far left and far right quarters of the frame; the central half is a soft blurred wall or window light with no important details, because a white contact card will cover it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

**Móvil:** `web-cierre-movil.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1008x1792",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, tall vertical image in 9:16 aspect ratio, 1008 by 1792 pixels. Two people looking together at a laptop on a small café table, one pointing at the screen, a notebook and coffee cups nearby, bright window light. Composition: the motif appears only in the top 18 percent and the bottom 18 percent of the frame; the middle is a soft, even, blurred surface, because a tall white contact card will cover it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

## Automatización e IA (`/soluciones/automatizacion-e-ia`)

### Portada · `automatizacionHero`

El negocio sigue atendiendo mientras la persona se ocupa del cliente presente.

**Escritorio:** `automatizacion-hero.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "2160x1440",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, wide landscape image in 3:2 aspect ratio, 2160 by 1440 pixels. A florist in a Colombian flower shop assembles a bouquet for a customer while a smartphone on the counter lights up with incoming message notifications, plants and soft daylight around. Composition: faces and the main action sit in the upper right part of the frame; the lower half is calm, dark and uncluttered, because a large headline and buttons will be placed over it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

**Móvil:** `automatizacion-hero-movil.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1008x1792",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, tall vertical image in 9:16 aspect ratio, 1008 by 1792 pixels. A florist in a Colombian flower shop assembles a bouquet for a customer while a smartphone on the counter lights up with incoming message notifications, plants and soft daylight around. Composition: the whole subject fits in the top 40 percent of the frame; the bottom 60 percent is a calm, dark, uncluttered surface or shadow, because the headline, a paragraph and two buttons will cover it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

### El reto · `automatizacionReto`

Muchos mensajes sin responder al final del día.

**Escritorio:** `automatizacion-reto.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1536x1152",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, landscape image in 4:3 aspect ratio, 1536 by 1152 pixels. A tired shop owner sitting at the counter after closing time, holding a smartphone with a long list of unread chats, a single warm-neutral desk lamp, dim shop interior. Composition: centered subject with comfortable margins on every side so it can be cropped. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

**Móvil:** `automatizacion-reto-movil.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1024x1280",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, vertical image in 4:5 aspect ratio, 1024 by 1280 pixels. A tired shop owner sitting at the counter after closing time, holding a smartphone with a long list of unread chats, a single warm-neutral desk lamp, dim shop interior. Composition: centered subject framed for a vertical crop, with comfortable margins on every side. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

### Cierre de contacto · `automatizacionCierre`

Un equipo pequeño coordina sin afán.

**Escritorio:** `automatizacion-cierre.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "2160x1440",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, wide landscape image in 3:2 aspect ratio, 2160 by 1440 pixels. Two colleagues in a small bakery talking calmly beside the counter, one holding a tablet, shelves and ovens softly out of focus, morning light. Composition: the people or objects sit in the far left and far right quarters of the frame; the central half is a soft blurred wall or window light with no important details, because a white contact card will cover it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

**Móvil:** `automatizacion-cierre-movil.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1008x1792",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, tall vertical image in 9:16 aspect ratio, 1008 by 1792 pixels. Two colleagues in a small bakery talking calmly beside the counter, one holding a tablet, shelves and ovens softly out of focus, morning light. Composition: the motif appears only in the top 18 percent and the bottom 18 percent of the frame; the middle is a soft, even, blurred surface, because a tall white contact card will cover it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

## Integración de herramientas (`/soluciones/integracion-de-herramientas`)

### Portada · `integracionHero`

Una bodega donde pedidos, inventario y avisos van juntos.

**Escritorio:** `integracion-hero.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "2160x1440",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, wide landscape image in 3:2 aspect ratio, 2160 by 1440 pixels. A logistics coordinator in a small distribution warehouse holding a tablet while a laptop on a standing desk shows a dashboard, cardboard boxes and shelving receding into soft focus, cool daylight from a loading door. Composition: faces and the main action sit in the upper right part of the frame; the lower half is calm, dark and uncluttered, because a large headline and buttons will be placed over it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

**Móvil:** `integracion-hero-movil.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1008x1792",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, tall vertical image in 9:16 aspect ratio, 1008 by 1792 pixels. A logistics coordinator in a small distribution warehouse holding a tablet while a laptop on a standing desk shows a dashboard, cardboard boxes and shelving receding into soft focus, cool daylight from a loading door. Composition: the whole subject fits in the top 40 percent of the frame; the bottom 60 percent is a calm, dark, uncluttered surface or shadow, because the headline, a paragraph and two buttons will cover it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

### El reto · `integracionReto`

Datos pasados a mano de un aparato a otro.

**Escritorio:** `integracion-reto.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1536x1152",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, landscape image in 4:3 aspect ratio, 1536 by 1152 pixels. Close view of hands typing data into a laptop spreadsheet while reading it from a smartphone held beside the keyboard, printed lists on the desk. Composition: centered subject with comfortable margins on every side so it can be cropped. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

**Móvil:** `integracion-reto-movil.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1024x1280",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, vertical image in 4:5 aspect ratio, 1024 by 1280 pixels. Close view of hands typing data into a laptop spreadsheet while reading it from a smartphone held beside the keyboard, printed lists on the desk. Composition: centered subject framed for a vertical crop, with comfortable margins on every side. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

### Cierre de contacto · `integracionCierre`

Dos personas revisan juntas cómo llega un pedido.

**Escritorio:** `integracion-cierre.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "2160x1440",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, wide landscape image in 3:2 aspect ratio, 2160 by 1440 pixels. Two warehouse team members reviewing a delivery together next to a packing table, one with a tablet, the other with a box, high windows and soft daylight. Composition: the people or objects sit in the far left and far right quarters of the frame; the central half is a soft blurred wall or window light with no important details, because a white contact card will cover it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

**Móvil:** `integracion-cierre-movil.webp`

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1008x1792",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, tall vertical image in 9:16 aspect ratio, 1008 by 1792 pixels. Two warehouse team members reviewing a delivery together next to a packing table, one with a tablet, the other with a box, high windows and soft daylight. Composition: the motif appears only in the top 18 percent and the bottom 18 percent of the frame; the middle is a soft, even, blurred surface, because a tall white contact card will cover it. Editorial documentary style, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, shallow depth of field. Screens and papers blurred and unreadable. No text, no letters, no numbers, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```
