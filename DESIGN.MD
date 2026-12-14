---
version: 8.0
name: NexoBite-Estudio-design-system
description: NexoBite's design system "Estudio" — a black-and-white editorial studio aesthetic adapted from the OperatorX reference (operatorx.framer.website). Sections alternate pure black (#000) and white (#FFF) via the .tone-light token scope; 4px radii, borderless #0D0D0D / #F5F5F5 cards, glass panels on dark imagery, pill buttons, uppercase Clash Grotesk headlines with a dimmed second line, Inter body, Geist Mono labels and one accent from the logo (#FF7400). Documented from app/globals.css, components/ui and components/*, verified at 1440px, 1920px and 375px.

colors:
  paper: "#000000"
  card: "#0D0D0D"
  secondary: "#1A1A1A"
  line: "#1F1F1F"
  line-strong: "#333333"
  ink: "#FFFFFF"
  ink-soft: "#A3A3A3"
  ink-mute: "#808080"
  signal: "#FF7400"
  signal-deep: "#E05F00"
  signal-soft: "#2A1708"
  on-signal: "#000000"
  copper: "#D4D4D4"
  copper-soft: "#1A1A1A"
  alert: "#E5484D"
  alert-soft: "#35181A"
  amber: "#F2B441"
  amber-soft: "#33270F"
  tone-light:
    paper: "#FFFFFF"
    card: "#F5F5F5"
    line: "#E5E5E5"
    line-strong: "#D4D4D4"
    ink: "#000000"
    ink-soft: "#525252"
    ink-mute: "#737373"
    signal-soft: "#FFF1E6"
    copper: "#404040"

typography:
  display-1:
    fontFamily: "Clash Grotesk, sans-serif"
    fontSize: "clamp(min(11.6vw, 2.75rem), 6.9vw, 6.5rem)"
    fontWeight: 600
    lineHeight: 0.95
    textTransform: uppercase
    usage: "h1 del hero de la home (.display-1)"
  display-hero:
    fontFamily: "Clash Grotesk, sans-serif"
    fontSize: "42px → 76px"
    fontWeight: 600
    lineHeight: 0.95
    textTransform: uppercase
    usage: "h1 de /plataforma, soluciones y páginas legales"
  display-2:
    fontFamily: "Clash Grotesk, sans-serif"
    fontSize: "clamp(2.25rem, 1.2rem + 3vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1
    textTransform: uppercase
    usage: "h2 de sección (.display-2); la frase final va en .accent-dim (tinta al 50 %)"
  heading-card:
    fontFamily: "Clash Grotesk, sans-serif"
    fontSize: 20px–28px
    fontWeight: 600
    textTransform: uppercase
    usage: "h3 de tarjetas (base global de h1–h6: Clash 600 mayúsculas, 0.01em)"
  body-md:
    fontFamily: "Inter, sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.01em
    color: ink-soft
  price:
    fontFamily: "Clash Grotesk (font-display), sans-serif"
    fontSize: 36px / 44px
    fontWeight: 700
    fontVariantNumeric: "tabular-nums"
  mono-eyebrow:
    fontFamily: "Geist Mono, monospace"
    fontSize: 12px
    textTransform: uppercase
    color: ink-mute
    usage: "Eyebrow '[01] SOLUCIONES' (sin cuadro de color)"
  mono-micro:
    fontFamily: "Geist Mono, monospace"
    fontSize: 10px / 12px
    usage: "Chips, etiquetas de datos, timestamps"

spacing:
  container-max: 1440px
  container-gutter: "20px / 32px / 60px (base / sm / lg)"
  section-y: "96px → 128px (py-24 sm:py-32)"
  card-padding: 24px–40px
  header-height: 72px

rounded:
  sm: 4px
  md: 4px
  lg: 4px
  pill: 9999px

shadows:
  glass: "sombra en capas de OperatorX (0.4px 2.8px → 10px 70.7px, negro al 24 % → 0 %)"
  focus: "0 0 0 3px rgb(255 116 0 / 0.35)"
---

# NexoBite Design System: "Estudio" (v8.0)

> **Fuente de verdad:** este documento describe lo que existe en el código. Los tokens viven en `app/globals.css` (`:root`, `.tone-light` y `@theme inline`), los botones en `components/ui/button.tsx` y las tarjetas en `components/ui/card.tsx`. Si cambias un valor en el código, actualiza este archivo. La sección 7 registra los cambios.

## 1. Filosofía

NexoBite es una empresa de soluciones tecnológicas: software a la medida, páginas web, automatización e IA e integraciones, más un producto propio (la Plataforma NexoBite para WhatsApp). La identidad **"Estudio"** (desde 2026-12-11; reemplaza a "Operaciones") adapta el lenguaje visual de la referencia OperatorX: un estudio editorial en blanco y negro, titulares enormes en mayúsculas, fotografía a sangre y tarjetas limpias sin bordes. El contenido, los datos y los CTAs son los de NexoBite; de la referencia solo se tomó la forma.

Principios:

- **Blanco y negro alternados.** Las secciones alternan negro puro (`#000`) y blanco (`#FFF`). La clase `.tone-light` invierte los tokens dentro de su sección, así que los componentes usan siempre `bg-paper`, `bg-card`, `text-ink`… y se adaptan solos.
- **Titulares en dos tonos.** Clash Grotesk 600 en mayúsculas; la última frase del h2 va en `.accent-dim` (la tinta al 50 %), no en color.
- **Naranja = el único acento** (`#FF7400`, de la logomarca): CTAs de WhatsApp (`signal`), la palabra final del h1, checks, estado activo, foco. Sobre blanco el naranja solo decora (iconos, barras, anillos), nunca es texto: su contraste allí es 2,7:1.
- **Tarjetas sin borde**: superficies `card` con radio de 4px. Los bordes de 1px quedan para divisores de listas y tablas.
- **Vidrio sobre imagen** (`.glass`): paneles translúcidos con desenfoque sobre fondos fotográficos u oscuros (calculadora, planes, gráficos).
- **Fotografía a sangre** en hero, intro, soluciones, calculadora, contacto y footer, mediante `PhotoSlot` (`components/photo-slot.tsx` + `lib/visual-assets.ts`). Mientras no haya foto, cada espacio muestra un fondo neutro.
- **Producto antes que decoración.** Se mantienen los simuladores, maquetas y gráficos con datos reales.
- **Lenguaje sin tecnicismos.** La copy habla de retos y resultados.

Narrativa del sitio: `Tu reto → Diagnóstico gratis → Solución a la medida → Acompañamiento`. En `/plataforma`: `Web que capta → Asistente de WhatsApp que atiende y califica → Pantalla donde el equipo opera → Cierre`.

---

## 2. Sistema de color

Tokens como variables CSS expuestos a Tailwind v4 (`bg-*`, `text-*`, `border-*`). Dos ámbitos:

### Ámbito oscuro (`:root`, por defecto)

| Token | Valor | Uso |
| --- | --- | --- |
| `paper` | `#000000` | Lienzo y secciones oscuras |
| `card` | `#0D0D0D` | Tarjetas y paneles |
| `secondary` / `muted` | `#1A1A1A` | Fondos neutros de shadcn |
| `line` | `#1F1F1F` | Divisores de 1px |
| `line-strong` | `#333333` | Botón `outline`, pistas de controles |
| `ink` | `#FFFFFF` | Titulares y texto de alto contraste |
| `ink-soft` | `#A3A3A3` | Párrafos |
| `ink-mute` | `#808080` | Eyebrows, metadatos, 2.ª línea de titulares |

### Ámbito claro (`.tone-light`)

| Token | Valor |
| --- | --- |
| `paper` | `#FFFFFF` |
| `card` | `#F5F5F5` |
| `line` / `line-strong` | `#E5E5E5` / `#D4D4D4` |
| `ink` / `ink-soft` / `ink-mute` | `#000000` / `#525252` / `#737373` |
| `signal-soft` | `#FFF1E6` |
| `copper` / `copper-soft` | `#404040` / `#EBEBEB` |

`.tone-light` repite también los alias semánticos (`--background`, `--border`, `--muted-foreground`…) porque un alias se resuelve donde se declara, y fija `background-color` y `color` de la sección.

### Acentos (iguales en ambos ámbitos)

| Token | Valor | Uso |
| --- | --- | --- |
| `signal` | `#FF7400` | **Único acento.** Botón `signal`, palabra final del h1, checks, estado activo, foco, `::selection`, launcher del chat |
| `signal-deep` | `#E05F00` | Hover del botón `signal` |
| `on-signal` | `#000000` | Texto sobre naranja en etiquetas, insignias y nodos (7,8:1) y en los CTAs de WhatsApp. Los íconos redondos con hover usan blanco |
| `signal-soft` | `#2A1708` | Fondos tenues naranjas (burbujas del asistente) |
| `copper` | `#D4D4D4` | Neutro claro para datos secundarios (ya no es arena) |
| `alert` / `alert-soft` | `#E5484D` / `#35181A` (en `.tone-light`: `#C62F35` / `#FDECEC`, 5,4:1 sobre blanco) | Operación manual en gráficos, errores |
| `amber` / `amber-soft` | `#F2B441` / `#33270F` | Advertencias |

Variables shadcn: `--primary = signal`, `--primary-foreground = on-signal`, `--accent = copper`, `--destructive = alert`, `--ring = signal`, `--border = line`.

---

## 3. Tipografía

Fuentes en `app/layout.tsx`:

- **Clash Grotesk** (Fontshare, licencia libre; `next/font/local`, `public/fonts/clash-grotesk/`, pesos 600 y 700) → `--font-display`. Titulares h1–h6, precios y cifras grandes.
- **Inter** (`next/font/google`, eje `opsz`) → `--font-sans`. Texto corrido, peso base 500 y tracking 0.01em (equivalente a Inter Display de la referencia).
- **Geist Mono** → `--font-mono`. Eyebrows, chips, etiquetas.

| Rol | Tamaño / peso | Notas |
| --- | --- | --- |
| h1 home | `.display-1`: 6.9vw hasta 104px, mínimo adaptable hasta 44px · 600 · mayúsculas | "tu empresa." en `signal` |
| h1 internos | 42→76px · 600 · lh 0.95 · mayúsculas | Frase final en `signal` (plataforma, soluciones) o `.accent-dim` (legales) |
| h2 sección | `.display-2`: clamp 36→60px · 600 · mayúsculas | Frase final en `.accent-dim` |
| h3 tarjeta | 20–28px · Clash 600 · mayúsculas | |
| Párrafo | Inter 16px · 500 · lh 1.5 · `ink-soft` | |
| Eyebrow | mono 12px · mayúsculas · `ink-mute` | `[01] SOLUCIONES`, sin cuadro de color |
| Micro / label | mono 10px (`text-micro`) y 12px (`text-label`) | |

**Números:** `.tnum` en precios, plazos y cifras. Precios de planes en `font-display font-bold tnum`.

---

## 4. Layout y espaciado

- **Contenedor:** `max-w-[1440px]` con gutter `px-5 sm:px-8 lg:px-[60px]` (`components/container.tsx`; tamaños `sm`, `md`, `lg`, `xl` = 1600px).
- **Secciones:** `py-24 sm:py-32`. Los heroes ocupan `min-h-[100svh]` (home, plataforma) o `90svh` (soluciones). Las anclas usan `scroll-padding-top: 100px` en el documento.
- **Rejilla editorial:** eyebrow y h2 alineados a la izquierda; párrafo introductorio en la columna derecha (`lg:col-start-8/9`) en una rejilla de 12.
- **Tarjetas:** `p-6` a `p-10`, `rounded-md` (4px), `bg-card`, sin borde; separación `gap-3`.
- **Header:** menú compacto por debajo de 900px, fijo, 72px, transparente sobre el hero y `bg-black/80` con desenfoque al hacer scroll.
- **Responsive:** sin scroll horizontal a 375px; los heroes apilan contenido y los botones pasan a ancho completo.

Radios: 4px en todo (`--radius-sm/md/lg`). Píldora (`rounded-full`) en botones, chips, pestañas, selectores e iconos circulares.

---

## 5. Componentes y patrones

### Header (`header.tsx`)
Logo (`BrandLogo`: monograma + palabra "NEXOBITE" en Clash bold mayúsculas), navegación sin numeración con subrayado naranja en la sección activa, `Iniciar sesión` y botón píldora blanco `Diagnóstico gratis`. Los textos usan `.roll` (las letras ruedan hacia arriba al pasar el cursor). Menú por página: home `Soluciones · Cómo trabajamos · Plataforma · Preguntas`; `/plataforma` `Soluciones · Cómo funciona · Demo · Planes`. En móvil, botón redondo y menú a pantalla completa con ítems grandes en Clash.

### Botones (`components/ui/button.tsx`)
Base: `rounded-full`, `text-sm font-semibold`, anillo de foco naranja. Tamaños: `default h-10`, `sm h-9`, `lg h-12`, `icon`.

| Variante | Estilo |
| --- | --- |
| `signal` | Naranja con texto negro `on-signal` para WhatsApp. Hover `signal-deep` |
| `default` / `primary` | Fondo `ink`, texto `paper` (blanco en oscuro, negro en claro); hover `ink/85` |
| `outline` | Borde `line-strong`; hover invierte (fondo `ink`, texto `paper`) |
| `secondary` | Fondo `card` |
| `ghost` | Transparente; hover `card` |
| `link` | Subrayado `signal`, sin radio |
| `destructive` | `alert` |

### Tarjetas (`components/ui/card.tsx`)
`bg-card`, `rounded-md`, sin borde ni sombra. La prop `instrument` aplica `.instrument`.

### `.instrument`
Ya no lleva cruces de registro: es una tarjeta `card` con brillo interior de 1px (`inset`) para el elemento principal de cada vista (simuladores de chat y maquetas de solución).

### `.glass`
`rgb(255 255 255 / 0.08)`, `backdrop-filter: blur(30px)`, `--shadow-glass` (sombra difusa en capas), radio 4px. Uso: calculadora de costo manual, planes, gráficos y matriz de `/plataforma`, recuadros de *Cómo cotizamos* en soluciones, contenedor del chat en *Producto propio*.

### Eyebrow (`.eyebrow`)
Mono 12px en mayúsculas, `ink-mute`, numerado entre corchetes: `[01] SOLUCIONES`.

### Utilidades de identidad (`globals.css`)
- `.display-1` / `.display-2`, `.accent-dim` (tinta al 50 %).
- `.glow-top`: luz tenue desde arriba en los heroes sin foto.
- `.bg-sheen`: degradado neutro de fondo (respaldo de `PhotoSlot`).
- `.photo-veil`: velo negro inferior para leer texto sobre fotos.
- `.dot-grid`, `.range-signal` (pista fina, tirador redondo).

### Lista de ventajas (sin píldoras)
Tres ventajas cortas (máx. ~4 palabras) en una lista con divisor superior de 1px (`border-t`), check naranja de 12px y texto Inter `text-sm` en tono suave; en 3 columnas desde `sm` y apiladas en móvil. Sustituye a las antiguas píldoras naranjas con punto, que se leían genéricas. Se usa en el hero de `/plataforma` y en `[02] LO QUE RECIBES` de las soluciones. `.badge` queda solo para la plantilla de propuesta.

### Espacios de imagen (`PhotoSlot` + `lib/visual-assets.ts`)
Cada foto se registra en `visualAssets` con `photo(archivo, anchoBase, anchoHD)`. Con `src: null` se muestra el fondo de respaldo. El navegador elige el WebP en un `picture` con `srcSet`, según el recorte, el espacio que ocupa y la densidad de pantalla. Se usa `next/image` con `fill`, `object-cover` y `unoptimized` para evitar recomprimir los archivos.

Las 47 fotos y recortes tienen una variante en `hd/` de 1800, 2160 o 2880 px de ancho. Las 16 de 2880 px también tienen una de 3840 px en `uhd/`. Mantener las rutas relativas y declarar los anchos reales. Consultar el inventario en `docs/clones/operatorx/IMAGENES-PENDIENTES.md`.

El encuadre `mobile` se activa por debajo de 768 px salvo que se defina `mobileMedia`. Las portadas de inicio y soluciones usan una proporción de hasta 4:5. Calculadora, planes y pie cambian por debajo de 1024 px. El diagnóstico usa `useMobileCrop={false}` para conservar la foto horizontal. Ajustar `sizes` y `mobileSizes` al ancho que necesita la foto para cubrir también la altura. En planes, en la calculadora móvil y en el pie móvil, la foto tiene una altura máxima y se funde con el negro para evitar ampliaciones al crecer el contenido.

### Home de soluciones (orden en `app/page.tsx`)
Los eyebrows se numeran solo con las secciones visibles.

1. **Hero** (`home-hero.tsx`, negro, `heroHome` + `photo-veil`) — ubicación y h1 fijo a la izquierda. A la derecha van el párrafo y los dos botones. En móvil se apilan sobre la foto. El hero da paso directo a Soluciones.
2. **`[01] SOLUCIONES`** (`#soluciones`) — tarjeta blanca (`tone-light`) sobre la foto `introFondo` con el h2; después, una tarjeta por solución que se **apila al hacer scroll** (desde 1024 × 700 px, `top` de 90px escalonado cada 22px): `.0N /`, nombre en Clash grande, resumen, flecha redonda y foto (`zoom-media`) con el icono como respaldo.
3. **`[02] ¿QUÉ NECESITAS RESOLVER?`** (`#retos`, blanco) — 5 retos en filas con divisores, iconos circulares y flechas. A la izquierda, el título y la invitación al diagnóstico sobre la foto `contactoFondo` con botón naranja hacia `#contacto`. En móvil, la invitación cierra la lista.
4. **`[03] COSTO DEL TRABAJO MANUAL`** (`#costo`, negro con `calculadoraFondo` bajo un velo `bg-black/60`) — texto a la izquierda; calculadora en `.glass` a la derecha con resultados en tarjetas negras y cifras Clash. Las cifras las pone el visitante.
5. **`[04] CÓMO TRABAJAMOS`** (`#como-trabajamos`, blanco) — línea de tiempo con 4 nodos numerados (`how-we-work-steps.tsx`): el nodo activo va en `signal` y el resto en negro; en móvil el activo es el paso que cruza el centro de la pantalla al hacer scroll y en escritorio rota cada 1,5 s mientras la sección está visible. Los tramos se dibujan en secuencia (horizontal en escritorio, vertical en móvil); bajo cada nodo, tarjeta `bg-card` con título, descripción y pie con lo que se recibe en ese paso. Debajo, franja negra *Pago en dos partes* dividida en anticipo y saldo.
6. **Casos** (`#casos`) — oculta mientras `lib/cases.ts` esté vacío.
7. **`[05] PRODUCTO PROPIO`** (`#plataforma`, `bg-sheen`) — checklist con divisores, CTA `signal`, `HeroChat` dentro de `.glass` con el mensaje del cliente visible desde el inicio.
8. **Equipo** — oculta mientras `lib/team.ts` esté vacío.
9. **`[06] PREGUNTAS`** (`#faq`, negro) — rejilla 5/7: título fijo a la izquierda, lista de preguntas con divisores y `+` redondo que gira.
10. **`[07] HABLEMOS`** (`#contacto`) — tarjeta blanca sobre `contactoFondo` con WhatsApp (botón `signal` a todo el ancho) y `LeadForm` plegado (campos `bg-paper` con borde `ink-mute/80` de ≥ 3:1, hover `ink-soft`, foco con borde `ink` y anillo `signal/50`; etiquetas `text-ink` en 12px; el select muestra su opción vacía en `ink-mute`; envío en píldora negra).
11. **Footer** (negro, `footerFondo` al 35 % de opacidad) — logo, párrafo grande y contacto; enlaces de soluciones grandes en Clash mayúsculas con `.roll`; redes en botones redondos; enlaces legales y la palabra "Nexobite" gigante (`aria-hidden`, blanco al 6 %).

### Plataforma NexoBite (`app/plataforma`)
Simplificada el 2026-12-11: cinco bloques que alternan negro y blanco, con una idea cada uno.
1. **Hero** (`platform-hero.tsx`, foto a sangre `plataformaHero` con velos negros) — h1 *Asistente de WhatsApp* **para ventas** (en `signal`), párrafo corto, lista de 3 ventajas (ver *Lista de ventajas*), CTA `signal` a WhatsApp + píldora blanca *Ver planes y precios* (`#precios`) y simulador `HeroChat` (`.instrument`, burbujas sin borde y chips en píldora).
2. **`[01] QUÉ HACE POR TI`** (`platform-benefits.tsx`, `#como-funciona`, blanco) — 3 tarjetas: *Contesta al instante*, *Detecta quién quiere comprar*, *Ordena todo en una pantalla*. Cada una con icono negro redondo, una frase y el contraste *Antes* (`bg-paper`) / *Con NexoBite* (`bg-ink`). Debajo, franja con los canales (WhatsApp, web, Instagram).
3. **`[02] MÍRALO EN ACCIÓN`** (`product-demo.tsx`, `#demo`, negro, carga diferida) — pestañas en píldora y simulador con el registro final en *Tu pantalla de control*.
4. **`[03] CÓMO EMPEZAMOS`** (`platform-steps.tsx`, blanco) — 3 tarjetas con fotos 3:2 del diagnóstico, las pruebas y la activación. Plazo de 5 a 20 días hábiles.
5. **`[04] PLANES`** (`pricing-section.tsx`, `#precios`, negro con `planesFondo` bajo un velo `bg-black/70` (`bg-sheen` sin foto), carga diferida) — 3 planes en `.glass` (nombre corto, precio único en Clash 44px, mensualidad, plazo, lo que incluye y CTA; el recomendado con anillo `signal`). Debajo, *Adicionales* (3 tarjetas `.glass`: página web → `/soluciones/paginas-web-para-empresas`, más líneas o volumen y Reservas, las dos últimas con enlace a WhatsApp y sin precio), el panel `.glass` *Conexión oficial de WhatsApp* (informativo, aplica a cualquier plan: ventajas con check `signal` y puntos a tener en cuenta con ícono de información) y la comparación punto por punto plegada. Solo se ofrece la conexión oficial de Meta; no se menciona ninguna conexión no oficial.
6. **`[05] TUS DUDAS`** (`FaqSection tone="light"`) y **`[06] HABLEMOS`** (`CtaSection` sobre `plataformaCierre`).

Se quitaron la línea de tiempo de una venta (`platform-problem.tsx`), el diagrama de flujo (`platform-flow.tsx`) y los gráficos de planes (`plan-charts.tsx`): repetían lo que ya dicen los beneficios y los precios.

### Pricing
Los precios vienen del SaaS (`getPlans()` en `lib/plans.server.ts`, respaldo en `lib/plans.ts`). Al 2026-12-13: Start `$790.000` + `$149.000`/mes; Sales `$1.490.000` + `$249.000`/mes; Scale `$2.490.000` + `$449.000`/mes. La comparación punto por punto se arma con las capacidades y límites de cada plan (`buildFeatureComparison`). La página web es un adicional, no parte de Scale. Sin precios tachados, descuentos ni escasez ficticia.

### Widget de chat (`chatbot-widget.tsx`)
Botón flotante circular de 56px (`signal`). En móvil se oculta cuando coincide con un enlace, control o formulario. Si el chat está abierto conserva sus controles.

### Páginas de solución (`app/soluciones/[slug]`)
Plantilla `components/service-page.tsx` + contenido en `lib/services.ts` (cambia solo `lib/services.ts` para editar una solución). Sigue la composición del home y alterna negro y blanco:
1. **Hero** (foto propia a sangre + `photo-veil`, `100svh`) — categoría y h1 Clash con frase en `signal` abajo a la izquierda; a la derecha párrafo, CTA `signal` a WhatsApp, píldora blanca *Cómo cotizamos tu proyecto* (`#proceso`) y nota de diagnóstico.
2. **`[01] EL RETO`** (blanco) — rejilla 5/6: titular y foto propia a la izquierda, 3 problemas en filas con divisores e icono negro redondo a la derecha. En móvil la foto cierra la sección en 4:5. Mientras no exista, no se dibuja el bloque.
3. **`[02] LO QUE RECIBES`** (`#incluye`, negro) — lista de ventajas y maqueta `.instrument` (`service-mockups.tsx`, leyenda "Maqueta ilustrativa") fijas a la izquierda; lista con divisores y check naranja a la derecha.
4. **`[03] CÓMO TRABAJAMOS`** (`#proceso`, blanco) — 3 tarjetas con barra naranja y flechas, como en el home; debajo la franja negra *¿Cuánto cuesta?* (`#precios`: diagnóstico gratis, propuesta por escrito, pago en dos partes; sin precios inventados). En Automatización e IA y Páginas web, un recuadro hacia la plataforma con el precio del plan de entrada (`getPlans()`).
5. **`[04] TUS DUDAS`**, **`[05] HABLEMOS`** (foto de cierre propia) y **`[06] OTRAS SOLUCIONES`** (tarjetas con la foto de cada solución).

Las 24 fotos de las cuatro soluciones (portada, reto y cierre en dos formatos) salen de `serviceImages` en `lib/visual-assets.ts`; los prompts de escritorio y móvil están en `docs/clones/operatorx/PROMPTS-SOLUCIONES.md`.

`pricing: "plans"` en `lib/services.ts` añade `PricingSection` después del paso 4. El encabezado de sección (`SectionHeading`) pone el h2 a la izquierda y el párrafo a la derecha. Cada página emite `Service`, `BreadcrumbList` y `FAQPage` en JSON-LD.

### Páginas legales
Hero negro con `glow-top`, h1 Clash con `.accent-dim`; contenido en sección blanca con tarjetas `card` e icono negro redondo; caja de contacto negra con botones píldora.

### Propuestas a medida (`app/propuestas/[cliente]`) — excepción al sistema
Presentaciones a pantalla completa, `noindex`, con **estilo propio** que no sigue "Estudio" (rejilla, partículas en canvas, grano, degradados, foco que sigue al puntero). Aplica solo a `/propuestas/*` y `/propuesta-template`, que quedaron fuera del clon de OperatorX.

- Colores de marca de la propuesta: fondo `#0E1013`, tarjeta `#16191D`, tinta `#EDEFF2`, verde `#1C8A76` (`#146E5E`, `#22A58C`, `#5CCEB4`), cobre `#D6924E`, alerta `#B23A34`.
- Estructura: `deck.html`, `guaca-deck.css` (bajo `.gdeck`, keyframes `gd-*`) y `guaca-deck.tsx`. El widget de chat no se carga aquí.

### Movimiento

Cuando el navegador tiene JavaScript desactivado, las secciones y listas se muestran sin esperar al observador de desplazamiento.
- **Entrada del hero** (`.intro`): los hijos suben 16px con opacidad (`rise-lg`, 500ms, `--ease-out`, 120ms entre uno y otro). El h1 no se anima porque es el elemento LCP.
- **Letras que ruedan** (`.roll`): al pasar el cursor por enlaces del header y del footer, el texto sube y entra su copia (`text-shadow`, 260ms, `--ease-roll`).
- **Tarjetas apiladas** de soluciones: `position: sticky` con `top` escalonado. `StackScrollEffects` (`components/home/stack-scroll-effects.tsx`) añade con el scroll, calculado sobre la posición natural de cada tarjeta para que el movimiento no se congele mientras está fija: parallax continuo de la foto (hasta 36px dentro de un marco con 48px de holgura) y, en escritorio, la tarjeta cubierta se encoge hasta un 6 % y se oscurece con un velo negro hasta un 70 %; la tarjeta entrante proyecta una sombra degradada hacia arriba. Durante el scroll se desactiva el hover de las tarjetas para que no disparen el zoom al pasar bajo el cursor. Sin JavaScript o con `prefers-reduced-motion` quedan estáticas. Al pasar el cursor, el botón redondo de la flecha pasa a fondo `signal` y la flecha se mantiene blanca (excepción decidida a la regla de texto negro sobre `signal`; igual en los íconos redondos de la lista de retos).
- **Zoom de imagen** (`.zoom-media`): la foto escala a 1.04 al pasar el cursor por su tarjeta (600ms).
- `AnimatedSection` (fade + 12px, 500ms), `.stagger` (cascada de 70ms), `.stagger-enter` (cambio de pestaña), `.draw-x` (barras y flechas), simuladores de chat con `.typing-dots`, FAQ con altura + opacidad y el `+` que gira 45°.
- Con `prefers-reduced-motion` las entradas pasan a solo opacidad o se muestran de inmediato, y se desactivan el desplazamiento suave, el escalado al pulsar, `.roll` y `.zoom-media`. Los dos últimos requieren un puntero preciso con hover.
- Rechazado a propósito: los contadores animados de la referencia (no hay cifras reales que mostrar).

---

## 6. Prohibiciones (anti-patrones)

0. **Un solo acento.** Ningún color vivo aparte del naranja `signal`.
1. **Nada de estética "hype de IA":** robots, cerebros, redes neuronales, circuitos.
2. **Sin canvas animado decorativo** fuera de las propuestas a medida.
3. **Sin telemetría falsa** (`p95`, `tenant_id`).
4. **Sin descuentos artificiales** ni escasez ficticia.
5. **Sin texto naranja sobre blanco** (contraste insuficiente); en secciones `.tone-light` el naranja solo decora.
6. **Sin gradientes estridentes ni neón.** Se permiten `glow-top`, `bg-sheen` y `photo-veil` (neutros).
7. **Sin contenido de la referencia:** ni textos, ni fotos, ni logos, ni testimonios, cifras de impacto, logos de clientes o premios inventados. Los bloques de OperatorX sin contenido real (testimonios, impacto, proyectos, blog) no existen en NexoBite.
8. **Sin hex sueltos en componentes:** colores nuevos se vuelven token.

---

## 7. Registro de sincronización

| Fecha | Cambio |
| --- | --- |
| 2026-10-15 | Auditoría v6.1: eliminados `ParticleField`, componentes huérfanos, utilidades y badges sin uso; tamaños mono a `text-micro`/`text-label`. |
| 2026-12-12 | Fotos adaptativas en todo el sitio comercial, con fondos de hasta 3840 px y altura limitada en secciones largas. |
| 2026-12-11 | v7.0 "Operaciones": negro cálido, naranja del logo, arena, Geist / Geist Mono, radios 6/10/16, cruces de registro. |
| 2026-12-11 | Páginas de solución simplificadas: *Cómo trabajamos* y *Cómo cotizamos* se unen en una sola sección; *Lo que incluye* pasa a lista en dos columnas; sin la etiqueta "CUELLO"; numeración `[01]`–`[06]`. |
| 2026-12-11 | Fotos de portada, implementación y cierre en `/plataforma`. Portada y cierre con variantes verticales. |
| 2026-12-11 | `/plataforma` simplificada: 5 bloques (beneficios con antes/después, demo, pasos, planes, dudas); se eliminan `platform-problem`, `platform-flow` y `plan-charts`; `FaqSection` acepta `tone="light"`. |
| 2026-12-11 | Seis variantes verticales WebP para los fondos de Estudio y selección nativa en PhotoSlot. |
| 2026-12-11 | Retos en dos columnas con diagnóstico destacado sobre foto. |
| 2026-12-11 | Ajuste de portada, método único, tarjetas adaptables, navegación móvil, chat y movimiento reducido. |
| 2026-12-11 | **v8.0 "Estudio"** (clon visual de operatorx.framer.website, rama `feat/clon-visual-operatorx`): secciones negro/blanco con `.tone-light`; Clash Grotesk + Inter + Geist Mono; radio único de 4px; botones píldora; tarjetas sin borde; `.glass`; titulares en dos tonos (`.accent-dim`); `.instrument` sin cruces; header de 72px con números y `.roll`; tarjetas apiladas en soluciones; footer con palabra gigante; espacios de foto (`PhotoSlot`). Se eliminan las reglas "solo modo oscuro" y "sin píldoras". Contenido, enlaces, eventos de analítica y SEO verificados idénticos contra `docs/clones/operatorx/contenido-antes/`. |

**Pendiente:** las imágenes OG (`app/_og`) siguen con la paleta y tipografía anteriores (Satori necesita TTF; Clash Grotesk se descargó solo en woff2). El panel abierto del chat sigue con los colores del canal webchat del SaaS.

---

**Versión:** 8.0 "Estudio" (sincronizada con el código el 2026-12-12) · **Stack:** Next.js 16 · React 19 · Tailwind CSS v4 · shadcn/ui + Radix

### Navegación, lectura y movimiento · 14 de diciembre de 2026

- En soluciones, el menú apunta a `#proceso` y `#faq`. El pie enlaza las preguntas de la página si existen. La numeración se reserva para las secciones. La página 404 usa fondo oscuro, marca, título de sección y dos enlaces a inicio y soluciones.
- Las etiquetas de las maquetas se apilan por debajo de `sm` y admiten varias líneas. En móvil el chat se oculta si tapa títulos, párrafos, elementos de lista o controles. El panel abierto permanece accesible.
- Con movimiento reducido se detiene la rotación de los pasos, los cuatro nodos tienen el mismo peso y el icono de preguntas cambia sin girar. Los importes de propuestas se muestran desde el primer instante con su valor final.
