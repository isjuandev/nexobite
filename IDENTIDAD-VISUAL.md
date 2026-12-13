# IDENTIDAD VISUAL — NexoBite (Sistema "Estudio" v8.0)

> Documento de marca. Describe lo que hoy se ve en el sitio (`www.nexobite.com`), verificado contra el código (`app/globals.css`, `components/`) y el sitio en ejecución. El detalle técnico está en [`DESIGN.MD`](DESIGN.MD). Desde el 2026-12-11 reemplaza a la identidad "Operaciones" (negro cálido y arena). El lenguaje visual se adaptó de la referencia OperatorX; todo el contenido es de NexoBite.

## Concepto visual

**NexoBite** es una empresa de soluciones tecnológicas: entiende el reto de cada empresa y construye la solución (software a la medida, páginas web, automatización e IA, integraciones). Su producto propio, la Plataforma NexoBite, atiende WhatsApp y ordena a los clientes. La marca proyecta un **estudio editorial**: blanco y negro, titulares enormes en mayúsculas, fotografía a sangre y un solo acento vivo.

Frase de marca: **"Entendemos tu reto. Construimos la solución."**

Reglas fundamentales:

- **Blanco y negro alternados** de una sección a otra: el negro presenta, el blanco explica.
- **Un solo acento: el naranja de la logomarca** (`#FF7400`), para lo que se puede hacer (CTA de WhatsApp) y la palabra clave del titular principal.
- **Titulares en dos tonos:** la frase final de cada h2 en la misma tinta al 50 %.
- **Píldoras y radios pequeños:** botones, chips y pestañas en píldora; tarjetas con 4px de radio y sin borde.
- **Fotografía real** (oficina, equipo, clientes trabajando), nunca arte de "IA". Mientras no haya fotos, fondos neutros.
- **Datos a la vista:** calculadora, simuladores y maquetas con datos del visitante o reales.
- **Lenguaje sin tecnicismos:** atender, ordenar, vender, operar mejor.
- **Vocabulario:** *solución*, *reto*, *diagnóstico gratis*, *a la medida*, *acompañamiento*, *empresa*. Evitamos *paquete*, *chatbot barato*, *revolucionario* y promesas de cifras que no podemos demostrar.

### Qué dejamos atrás
Robots, cerebros digitales, redes neuronales, neón, partículas y telemetría ficticia. De la referencia tampoco tomamos lo que NexoBite no puede respaldar: testimonios, contadores de impacto, logos de clientes ni premios.

`Tu reto → Diagnóstico gratis → Solución a la medida → Acompañamiento`

---

## Logotipo

- Monograma "N" con punto naranja (`#FF7400`) + palabra **NEXOBITE** en Clash Grotesk bold, mayúsculas (componente `BrandLogo`, archivo `public/logo-mark-dark.svg`). El monograma no cambió.
- Archivos en `public/`: `logo-mark-dark.svg`, `logo-mark-light.svg`, `nexobite-logo.png`.
- En el footer, la palabra "Nexobite" aparece gigante y casi transparente como firma decorativa.
- Imágenes Open Graph generadas en `app/_og/` (pendiente de pasar a la v8).
- No recolorear, deformar ni añadir efectos al monograma.

---

## Paleta de colores oficial

### Secciones oscuras

| Rol | Variable | Valor |
| --- | --- | --- |
| Lienzo | `--paper` | `#000000` |
| Tarjeta | `--card` | `#0D0D0D` |
| Divisor | `--line` | `#1F1F1F` |
| Tinta principal | `--ink` | `#FFFFFF` |
| Tinta secundaria | `--ink-soft` | `#A3A3A3` |
| Tinta atenuada / 2.ª línea | `--ink-mute` | `#808080` |

### Secciones claras (`.tone-light`)

| Rol | Variable | Valor |
| --- | --- | --- |
| Lienzo | `--paper` | `#FFFFFF` |
| Tarjeta | `--card` | `#F5F5F5` |
| Divisor | `--line` | `#E5E5E5` |
| Tinta principal | `--ink` | `#000000` |
| Tinta secundaria | `--ink-soft` | `#525252` |
| Tinta atenuada | `--ink-mute` | `#737373` |

### Acento

| Rol | Variable | Valor | Uso |
| --- | --- | --- | --- |
| Naranja | `--signal` | `#FF7400` | CTAs de WhatsApp, palabra final del h1, checks, estado activo, foco |
| Naranja profundo | `--signal-deep` | `#E05F00` | Hover |
| Texto sobre naranja | `--on-signal` | `#000000` | Negro en etiquetas e insignias; los CTAs de WhatsApp van con texto blanco |
| Alerta | `--alert` | `#E5484D` | Operación manual en gráficos, errores |

### Proporción de uso
Blanco y negro ocupan casi todo. El naranja aparece poco: CTA, palabra clave y cifra principal. Sobre fondo blanco el naranja solo decora (iconos, barras, anillos); el texto va en negro.

---

## Tipografía oficial

| Uso | Fuente | Detalle |
| --- | --- | --- |
| **Titulares** | Clash Grotesk 600 | Mayúsculas, interlineado ~0.95. h1 hasta 104px, h2 hasta 60px |
| **Precios y cifras** | Clash Grotesk 700 | `tnum` |
| **Cuerpo** | Inter 500 | 16px, interlineado 1.5, tracking 0.01em |
| **Etiquetas y datos** | Geist Mono | 10–12px, mayúsculas: eyebrows `[01] SOLUCIONES`, chips, números del menú |

Clash Grotesk es de Fontshare (licencia libre de uso comercial) y vive en `public/fonts/clash-grotesk/`.

### Énfasis en titulares
- h1: la frase final en **naranja** ("tu empresa." en la portada).
- h2: la frase final en la misma tinta al **50 %** (`.accent-dim`).

---

## Componentes y signos de identidad

1. **Hero fotográfico** a pantalla completa con el titular abajo a la izquierda y las acciones a la derecha. En móvil van en una sola columna.
2. **Tarjeta blanca sobre foto** (intro de soluciones y contacto).
3. **Tarjetas apiladas** de soluciones que se superponen al hacer scroll, con número `.0N /`, nombre grande y foto.
4. **Vidrio** (`.glass`): paneles translúcidos con desenfoque sobre fondos oscuros (calculadora, planes).
5. **Menú numerado** `01–04` en superíndice y letras que ruedan al pasar el cursor.
6. **Iconos en círculo** negro sobre tarjetas claras (naranja al pasar el cursor).
7. **Simuladores y maquetas** con leyenda "Ejemplo ilustrativo" / "Maqueta ilustrativa".
8. **Antes / Con NexoBite**: el contraste entre la operación a mano y con la plataforma, en tarjetas claras y negras (página de la plataforma).
9. **Footer editorial**: enlaces grandes en mayúsculas y la palabra "Nexobite" gigante.
10. **Botones píldora**: naranja con texto blanco (WhatsApp), blanco o negro (acciones generales), contorno que se invierte.

---

## Reglas de la marca

### Hacer
- Alternar secciones negras y blancas usando `.tone-light`.
- Usar el naranja solo en CTA, palabra clave y cifra principal.
- Escribir titulares en mayúsculas con la frase final atenuada.
- Usar `.tnum` en precios, plazos y cifras.
- Mostrar precios netos en COP, separando implementación y mensualidad.
- Usar fotografía real del equipo, la oficina o clientes (con permiso).
- Escribir en lenguaje claro.

### No hacer
- No poner texto naranja sobre blanco.
- No añadir un segundo color vivo.
- No usar gráficos de "hype de IA" ni partículas.
- No inventar testimonios, cifras de impacto, logos de clientes, premios ni descuentos.
- No copiar textos, fotos o logos de la referencia.
- No usar gradientes estridentes ni neón.

---

**Versión:** 8.0 "Estudio" (sincronizada con el código el 2026-12-11)
**Sistema:** Negro y blanco alternados · Next.js 16 + Tailwind CSS v4
**Autor:** NexoBite DIGITAL
