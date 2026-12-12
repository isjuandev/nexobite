# Prompts para generar las imágenes pendientes con `gpt-image-2.6`

Una petición lista para la API de OpenAI (`POST /v1/images/generations`) por cada espacio de [`IMAGENES-PENDIENTES.md`](IMAGENES-PENDIENTES.md). El tamaño va en dos lugares:

- **En el parámetro `size`.** Es lo que define los píxeles de la imagen generada.
- **En el texto del prompt.** Ahí se describen la orientación, la proporción y dónde va cada cosa, para que la composición encaje con ese tamaño.

Los prompts están en inglés porque el modelo responde mejor así; debajo de cada uno va en español qué busca la imagen.

## Reglas de la API que se tuvieron en cuenta

Según la [guía de prompting de gpt-image-2.6](https://developers.openai.com/api/docs/guides/image-prompting?model=gpt-image-2.6) y la [referencia de Create image](https://developers.openai.com/api/reference/resources/images/methods/generate/):

| Regla | Cómo se aplica aquí |
| --- | --- |
| Modelos: `gpt-image-2.6-flare` (rapidez) y `gpt-image-2.6-sunburst` (más detalle) | **`gpt-image-2.6-sunburst`**, porque son fotos realistas. Para probar ideas rápido, `-flare` |
| `size` personalizado: ancho y alto múltiplos de 16, proporción entre 1:3 y 3:1 | Todos los tamaños de abajo son múltiplos de 16 |
| Por encima de `2560x1440` es experimental (máximo `3840x2160`) | Ningún tamaño pasa de 2560 de ancho ni de 1440 de alto |
| No hay parámetro de prompt negativo | Las exclusiones van dentro del prompt ("No text, no logos…") |
| Para fotos, pedir explícitamente *photorealistic* / *real photograph* | Todos los prompts empiezan así |
| `output_format`: `webp` admite `output_compression` (0–100) | `webp` con compresión 82, listo para `public/images/` |
| `quality`: `auto`, `low`, `medium`, `high`, `xhigh`, `max` | `high` en fotos con personas y detalle; `medium` en fondos abstractos u oscurecidos |

## Tamaños finales

Estos tamaños reemplazan las medidas aproximadas que tenía la lista: son los más cercanos que cumplen las reglas de la API.

| # | Archivo | `size` | Proporción |
| --- | --- | --- | --- |
| 1 | `hero-home.webp` | `2160x1440` | 3:2 |
| 2 | `intro-fondo.webp` | `2464x1440` | ≈ 12:7 |
| 3 | `servicio-software.webp` | `1536x1152` | 4:3 |
| 4 | `servicio-web.webp` | `1536x1152` | 4:3 |
| 5 | `servicio-automatizacion.webp` | `1536x1152` | 4:3 |
| 6 | `servicio-integracion.webp` | `1536x1152` | 4:3 |
| 7 | `calculadora-fondo.webp` | `2160x1440` | 3:2 |
| 8 | `planes-fondo.webp` | `2160x1440` | 3:2 |
| 9 | `contacto-fondo.webp` | `2160x1440` | 3:2 |
| 10 | `footer-fondo.webp` | `2400x1200` | 2:1 |

## Cómo usar cada petición

Cada bloque JSON es el cuerpo de la petición. Con `curl`:

```bash
curl https://api.openai.com/v1/images/generations -H "Content-Type: application/json" -H "Authorization: Bearer $OPENAI_API_KEY" -d @peticion.json | jq -r '.data[0].b64_json' | base64 --decode > public/images/estudio/hero-home.webp
```

Guarda el JSON en `peticion.json`, cambia el nombre del archivo de salida y repite con cada imagen. La API devuelve la imagen en base64 (`data[0].b64_json`). Si quieres varias opciones para elegir, sube `n` (de 1 a 10).

## Antes de usar una imagen

- **Las personas generadas no son tu equipo ni tus clientes.** Úsalas como ambiente. No las presentes como "nuestro equipo" ni como un caso real (las reglas del sitio lo prohíben). Para la sección de equipo usa fotos reales.
- **Revisa manos, caras, reflejos y pantallas.** Los prompts piden pantallas desenfocadas y sin texto; si aparece texto o un logo, genera otra vez.

---

## 1. `heroHome` — Hero de la home

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "2160x1440",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, wide landscape image in 3:2 aspect ratio, 2160 by 1440 pixels. A small Colombian tech team working together in a bright, spacious loft office with large windows and concrete walls: two or three people around a long wooden table with laptops, one person standing and pointing at a laptop screen, relaxed and focused. Composition: the people and the action sit in the upper half of the frame; the lower half is calm and uncluttered (table surface and floor in soft shadow), because a large headline will be placed over it. Editorial documentary style, natural daylight, neutral and cool tones, muted desaturated colors, medium contrast, soft shadows, 35mm lens look, shallow depth of field. Laptop screens blurred and unreadable. No text, no letters, no logos, no brand names, no watermark, no orange tint, no robots, no neon, no 3D render, no illustration."
}
```

Personas trabajando en un espacio amplio. La mitad de abajo queda tranquila porque allí va el titular, sobre un velo negro.

## 2. `introFondo` — Fondo de "Soluciones"

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "2464x1440",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, wide panoramic landscape image in roughly 12:7 aspect ratio, 2464 by 1440 pixels. The green coffee-growing mountains of the Colombian Eje Cafetero at early morning, soft mist between the hills, a few small distant houses, overcast soft light. Composition: the left half of the frame is open sky and soft mist with no important details, because a white text card will cover it; the main hills sit on the right side. Editorial documentary style, muted desaturated greens and grays, medium contrast, calm and quiet. No people, no text, no logos, no watermark, no oversaturated colors, no 3D render, no illustration."
}
```

Paisaje tranquilo del Eje Cafetero. El lado izquierdo queda despejado porque allí va la tarjeta blanca.

## 3. `servicioSoftware` — Tarjeta "Desarrollo a la medida"

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1536x1152",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, landscape image in 4:3 aspect ratio, 1536 by 1152 pixels. Close over-the-shoulder view of a person using a custom business web application on a large monitor at a tidy desk; the screen shows an abstract dashboard layout with soft blurred cards and tables, completely unreadable. A hand on a mouse, a notebook and a coffee cup on the desk. Centered composition with the screen as the subject, comfortable margins on every side so it can be cropped slightly. Soft window light, neutral and cool tones, muted desaturated colors, shallow depth of field. No readable text, no letters, no logos, no brand names, no watermark, no 3D render, no illustration."
}
```

Alguien usando un programa hecho a medida, como un cotizador o un tablero. La pantalla va desenfocada.

## 4. `servicioWeb` — Tarjeta "Páginas web que venden"

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1536x1152",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, landscape image in 4:3 aspect ratio, 1536 by 1152 pixels. A person sitting at a café table holding a smartphone and browsing a clean business website, with a laptop open beside them showing the same website layout; both screens blurred and unreadable. Focus on the hands and the phone, centered composition with comfortable margins on every side. Natural daylight from a window, neutral and cool tones, muted desaturated colors, shallow depth of field. No readable text, no letters, no logos, no brand names, no watermark, no 3D render, no illustration."
}
```

Una página web vista en celular y portátil. Los celulares importan porque ahí llega la mayoría de visitas.

## 5. `servicioAutomatizacion` — Tarjeta "Automatización e IA"

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1536x1152",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, landscape image in 4:3 aspect ratio, 1536 by 1152 pixels. A small business owner behind a shop counter replying to customer messages on a smartphone; a generic chat conversation is visible on the screen but blurred and unreadable. Shelves with products softly out of focus in the background. Centered composition with comfortable margins on every side. Muted natural light, neutral tones, desaturated colors, shallow depth of field. No readable text, no letters, no app logos, no WhatsApp logo, no brand names, no watermark, no 3D render, no illustration."
}
```

Atención a clientes desde el celular. Es un chat genérico, sin el logo de WhatsApp, porque es una marca ajena.

## 6. `servicioIntegracion` — Tarjeta "Integración de herramientas"

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1536x1152",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, landscape image in 4:3 aspect ratio, 1536 by 1152 pixels, top-down view. A clean work desk with a laptop showing a blurred spreadsheet, a tablet showing a blurred calendar, a smartphone, and a printed sheet with a simple hand-drawn flow diagram of empty boxes connected by arrows; the hands of two people point at the diagram. Balanced composition with comfortable margins on every side. Soft daylight, neutral and cool tones, muted desaturated colors. No readable text, no letters or words inside the diagram boxes, no logos, no brand names, no watermark, no 3D render, no illustration."
}
```

Varias herramientas (hojas de cálculo, agenda, celular) y un equipo pensando en cómo conectarlas.

## 7. `calculadoraFondo` — Fondo de la calculadora

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "2160x1440",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, wide landscape image in 3:2 aspect ratio, 2160 by 1440 pixels. An office desk at the end of the day piled with paper folders, printed invoices and sticky notes; a person's hands type numbers from a paper into a laptop; a desk lamp creates soft pools of light. Composition: the subject sits on the left half; the right half is darker and less busy, because a translucent panel will be placed over it. Moody low-key lighting, neutral and cool tones, muted desaturated colors, medium contrast. Laptop screen and papers blurred and unreadable. No readable text, no letters, no logos, no watermark, no orange tint, no 3D render, no illustration."
}
```

Trabajo manual y repetitivo: papeles y datos copiados a mano. Se oscurece al 60 % y el panel de vidrio va a la derecha.

## 8. `planesFondo` — Fondo de los planes (`/plataforma`)

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "2160x1440",
  "quality": "medium",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, wide landscape image in 3:2 aspect ratio, 2160 by 1440 pixels. Minimal abstract architecture: soft daylight and shadows falling across a smooth concrete wall, large calm gradients from light gray to deep charcoal, subtle surface texture. Very uniform composition across the whole frame, with no focal point, because price cards will be placed over it. Neutral cool tones, desaturated, low contrast, fine-art editorial style. No objects, no people, no text, no logos, no watermark, no orange tint, no 3D render, no illustration."
}
```

Fondo abstracto y uniforme para que se lean bien los precios encima.

## 9. `contactoFondo` — Fondo de "Hablemos"

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "2160x1440",
  "quality": "high",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, wide landscape image in 3:2 aspect ratio, 2160 by 1440 pixels. Two people having a relaxed, friendly conversation at a small round table in a bright meeting room: one listens attentively and takes notes in a notebook, the other explains with an open hand gesture; a closed laptop on the table. Composition: both people sit in the right third of the frame; the left half is a soft blurred wall and window light with no important details, because a white contact card will cover it. Natural daylight, neutral and cool tones, muted desaturated colors, shallow depth of field. No text, no logos, no watermark, no posed handshake, no stock-photo smiles, no 3D render, no illustration."
}
```

Una conversación cercana, como un diagnóstico. Las personas van a la derecha porque la tarjeta blanca cubre la izquierda.

## 10. `footerFondo` — Fondo del footer

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "2400x1200",
  "quality": "medium",
  "output_format": "webp",
  "output_compression": 82,
  "n": 1,
  "prompt": "Photorealistic real photograph, very wide landscape image in 2:1 aspect ratio, 2400 by 1200 pixels. Atmospheric night view of a Colombian city skyline seen from a hillside, scattered city lights softly out of focus, deep dark sky. Mostly dark tones across the whole frame with subtle texture, calm and minimal, because it will be darkened further behind the footer text. Desaturated, very low-key, editorial style. No people, no text, no logos, no watermark, no neon, no 3D render, no illustration."
}
```

Ambiente nocturno de ciudad. Casi no se ve porque va muy oscurecido; solo aporta textura.
