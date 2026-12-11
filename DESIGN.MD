---
version: 7.0
name: NexoBite-Operaciones-design-system
description: NexoBite's design system "Operaciones" — a warm-black operations-studio aesthetic (#0C0A09 paper, #161310 cards, #29231F hairlines), one vivid accent taken from the logo (#FF7400), a warm sand for secondary data (#D9C4A6), very large Geist headlines with tight tracking and Geist Mono labels. Documented from app/globals.css, components/ui and components/*, verified at 1280px and 375px.

colors:
  paper: "#0C0A09"
  card: "#161310"
  secondary: "#1F1A16"
  line: "#29231F"
  line-strong: "#3B332D"
  ink: "#F5F0EA"
  ink-soft: "#B8AEA4"
  ink-mute: "#7D736A"
  signal: "#FF7400"
  signal-deep: "#E05F00"
  signal-soft: "#2A1708"
  copper: "#D9C4A6"
  copper-soft: "#221D17"
  alert: "#E5484D"
  alert-soft: "#35181A"
  amber: "#F2B441"
  amber-soft: "#33270F"

typography:
  display-1:
    fontFamily: "Geist, sans-serif"
    fontSize: "clamp(2.6rem, 1rem + 6.2vw, 6rem)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: -0.05em
    usage: "h1 del hero de la home (.display-1)"
  display-hero:
    fontFamily: "Geist, sans-serif"
    fontSize: "40px → 64px"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: -0.045em
    usage: "h1 de /plataforma y de las páginas de solución"
  display-2:
    fontFamily: "Geist, sans-serif"
    fontSize: "clamp(2.25rem, 1.4rem + 3.4vw, 4rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: -0.045em
    usage: "h2 de sección (.display-2)"
  heading-md:
    fontFamily: "Geist, sans-serif"
    fontSize: 16px–18px
    fontWeight: 500
    letterSpacing: -0.02em
    usage: "h3 de tarjetas (base de h1–h6: 500 / -0.035em)"
  body-md:
    fontFamily: "Geist, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    color: ink-soft
  price:
    fontFamily: "Geist (font-display), sans-serif"
    fontSize: 30px / 36px
    fontWeight: 800
    fontVariantNumeric: "tabular-nums"
    usage: "Precios de los planes (font-display font-extrabold tnum)"
  mono-eyebrow:
    fontFamily: "Geist Mono, monospace"
    fontSize: 11px
    fontWeight: 500
    letterSpacing: 0.08em
    textTransform: uppercase
    color: ink-soft
    usage: "Eyebrow '■ [01] SOLUCIONES' (cuadro naranja de 6px)"
  mono-micro:
    fontFamily: "Geist Mono, monospace"
    fontSize: 10px / 11px
    usage: "Chips, etiquetas de datos, timestamps"

spacing:
  container-max: 1280px
  container-gutter: "16px / 24px / 32px (base / sm / lg)"
  section-y: 112px
  card-padding: 20px–32px
  header-height: 56px

rounded:
  sm: 6px
  md: 10px
  lg: 16px

shadows:
  card: "0 1px 2px rgb(0 0 0 / 0.5)"
  focus: "0 0 0 3px rgb(255 116 0 / 0.3)"
---

# NexoBite Design System: "Operaciones" (v7.0)

> **Fuente de verdad:** este documento describe lo que existe en el código. Los tokens viven en `app/globals.css` (`:root` y `@theme inline`), los botones en `components/ui/button.tsx` y las tarjetas en `components/ui/card.tsx`. Si cambias un valor en el código, actualiza este archivo. La sección 7 registra las deudas resueltas y las pendientes.

## 1. Filosofía

NexoBite es una empresa de soluciones tecnológicas: software a la medida, páginas web, automatización e IA e integraciones, más un producto propio (la Plataforma NexoBite para WhatsApp). La identidad **"Operaciones"** (desde 2026-12-11; reemplaza a "Instrumento") es el taller donde se construyen sistemas que operan empresas: negro cálido, **un solo acento vivo** (el naranja de la logomarca), titulares muy grandes y datos que el visitante puede tocar (calculadora, simuladores), sin la estética de "hype de IA".

Principios:

- **Modo oscuro exclusivo.** Lienzo negro cálido (`#0C0A09`) y superficies `#161310`. No hay tema claro.
- **Producto antes que decoración.** Se muestran simuladores, maquetas y el método de trabajo (chat de WhatsApp, panel de la plataforma, etapas del proyecto) en lugar de ilustraciones.
- **Naranja = el único acento.** CTAs, palabra final de los titulares, checks, estado activo, cuadro del eyebrow, cruces de registro del marco `.instrument`. Es el `#FF7400` del logo.
- **Arena = dato secundario.** El token `copper` ahora es arena cálida (`#D9C4A6`): plazos, chips, iconos de "cuello de botella" y frases secundarias. Nunca compite con el naranja.
- **Titulares enormes** (`.display-1`, `.display-2`): Geist 500 con tracking muy cerrado.
- **Una sola luz:** el resplandor naranja `glow-top` detrás de los heroes. Sin otros degradados.
- **Líneas de 1px** (`border-line`) estructuran todo; casi no hay sombras.
- **Lenguaje sin tecnicismos.** La copy habla de retos y resultados ("atender, ordenar, vender, operar mejor"), no de infraestructura.

Narrativa del sitio: `Tu reto → Diagnóstico gratis → Solución a la medida → Acompañamiento`. En `/plataforma`: `Web que capta → Asistente de WhatsApp que atiende y califica → Pantalla donde el equipo opera → Cierre`.

---

## 2. Sistema de color

Todos los tokens están definidos como variables CSS y expuestos a Tailwind v4 como `bg-*`, `text-*`, `border-*`.

### Superficie y tinta

| Token | Valor | Uso real |
| --- | --- | --- |
| `paper` | `#0C0A09` | Fondo de `html`/`body` y de las secciones (negro cálido) |
| `card` | `#161310` | Tarjetas, paneles, simuladores, marco `.instrument` |
| `secondary` / `muted` | `#1F1A16` | Fondos neutros de shadcn (botón `secondary`) |
| `line` | `#29231F` | Borde estándar de 1px (también `--border`, `--input`) |
| `line-strong` | `#3B332D` | Botón `outline`, badges neutros, pista de los controles deslizantes |
| `ink` | `#F5F0EA` | Titulares, cifras y texto de alto contraste |
| `ink-soft` | `#B8AEA4` | Párrafos, descripciones y eyebrows |
| `ink-mute` | `#7D736A` | Metadatos, etiquetas, timestamps, microcopy |

### Acentos

| Token | Valor | Uso real |
| --- | --- | --- |
| `signal` | `#FF7400` | **Único acento.** Botón `signal`, palabra final de h1/h2, checks, cuadro del eyebrow, cruces de `.instrument`, anillo de foco, `::selection`, launcher del chat |
| `signal-deep` | `#E05F00` | Hover del botón `signal` |
| `signal-soft` | `#2A1708` | Burbujas del asistente, badges activos, iconos de etapa completada |
| `copper` (arena) | `#D9C4A6` | Dato secundario: plazos, chips de plan, frases secundarias (h2 de Retos y Problemas) |
| `copper-soft` | `#221D17` | Fondo de chips arena |
| `alert` | `#E5484D` | Cruces de la columna "a mano", botón `destructive` |
| `alert-soft` | `#35181A` | Fondo de estados de error |
| `amber` / `amber-soft` | `#F2B441` / `#33270F` | Advertencias |

Variables semánticas shadcn: `--primary = signal`, `--accent = copper`, `--destructive = alert`, `--ring = signal`, `--border = line`, `--muted-foreground = ink-mute`, `--primary-foreground = paper`.

> **Tokens que ya no existen:** `paper-deep`, `card-hover`, `signal-hover` y `copper-deep` aparecían en versiones anteriores de este documento pero no están definidos en el código. El hover del verde es `signal-deep`.

---

## 3. Tipografía

Fuentes cargadas con `next/font/google` en `app/layout.tsx` (variable fonts, `display: swap`):

- **Geist** → `--font-sans` y `--font-display` (`font-sans`, `font-display`). Titulares y texto corrido.
- **Geist Mono** → `--font-mono` (`font-mono`). Eyebrows, badges, chips, etiquetas y datos.

Escala observada:

| Rol | Tamaño / peso | Notas |
| --- | --- | --- |
| h1 home | `.display-1`: clamp 42→96px · 500 · lh 0.98 · -0.05em | Última palabra en `signal` |
| h1 plataforma / soluciones | 40→64px · 500 · lh 1.02 · -0.045em | Frase final en `signal` |
| h2 sección | `.display-2`: clamp 36→64px · 500 · lh 1.02 · -0.045em | Frase final en `signal` (o arena en Retos/Problemas) |
| h3 tarjeta | 16–18px · 500 · -0.02em | Base global de h1–h6: 500 con -0.035em |
| Párrafo | 16px · 400 · lh 1.5 · `ink-soft` | |
| Eyebrow | mono 11px · mayúsculas · 0.08em · `ink-soft` | Cuadro naranja de 6px (`.eyebrow::before`) y número entre corchetes |
| Micro / label | mono 10px (`text-micro`) y 11px (`text-label`) | Chips, etiquetas de datos, timestamps |

**Números:** usa `.tnum` (`tabular-nums`) en precios, plazos y porcentajes. Los precios de los planes se renderizan en **Geist extrabold** (`font-display font-extrabold tnum`); la mensualidad y los plazos que los acompañan van en `font-mono`. 

---

## 4. Layout y espaciado

- **Contenedor:** `max-w-7xl` (1280px) con gutter `px-4 sm:px-6 lg:px-8` (`components/container.tsx`; también `max-w-3xl`, `5xl`, `1400px`).
- **Secciones:** `py-28` (112px) arriba y abajo; el Hero usa 112px arriba y 64px abajo. Las secciones con `id` tienen `scroll-margin-top: 100px` y la página `scroll-behavior: smooth`.
- **Tarjetas:** `p-6` (24px) a `p-8`, `rounded-md` (8px), borde `line`, fondo `card`.
- **Header:** fijo, `px-4 pt-4`, barra flotante `max-w-7xl` de 56px de alto con `backdrop-blur-sm` y borde fino.
- **Responsive:** móvil a 375px sin scroll horizontal; el Hero apila texto y simulador, los botones pasan a ancho completo y la navegación se reduce a un botón de menú.

Radios (`--radius-sm/md/lg`): 6px, 10px, 16px. `--radius` base de shadcn: 6px.

---

## 5. Componentes y patrones

### Header (`header.tsx`)
Barra flotante con logo (`BrandLogo`, `logo-mark-dark.svg`), navegación, enlace `Iniciar sesión` (a `siteConfig.appLoginUrl`) y CTA `Diagnóstico gratis`. El menú depende de la página: en la home y el resto del sitio `Soluciones · Cómo trabajamos · Plataforma · Preguntas`; en `/plataforma` `Soluciones · Cómo funciona · Demo · Planes`; en propuestas, el suyo. Cada ítem apunta a una sección (`id`, con desplazamiento suave si estás en su página y `base#id` si no) o a una ruta (`href`). El enlace activo lleva subrayado de 2px en `signal`, que sigue la sección visible. En móvil, menú desplegable.

### Botones (`components/ui/button.tsx`)
Base: `rounded-sm` (6px), `text-sm font-medium`, anillo de foco naranja de 3px. Tamaños: `default h-9`, `sm h-8`, `lg h-12` (15px), `icon`.

| Variante | Estilo |
| --- | --- |
| `signal` | Fondo naranja, texto `paper`, semibold; hover `signal-deep`. CTA comercial (con `FaArrowRight`) |
| `default` / `primary` | Fondo `ink`, texto `paper`; hover fondo naranja |
| `outline` | Transparente, borde `line-strong`, texto `ink`; hover borde `ink` y fondo `card` |
| `secondary` | Fondo `secondary`, borde `line` |
| `ghost` | Transparente, texto `ink-soft`; hover fondo `card` |
| `link` | Texto `ink`, subrayado `signal`; hover texto `signal` |
| `destructive` | `alert/80`; hover `alert` |

Prohibido el estilo píldora en botones. `rounded-full` solo se usa en puntos de estado, avatares e iconos circulares y en el botón flotante del chat.

### Tarjetas (`components/ui/card.tsx`)
`bg-card`, `rounded-md`, `border-line`, `shadow-xs`. La prop `instrument` añade las cruces de registro.

### Marco "Instrument" (`.instrument`)
Fondo `card`, borde `line`, `rounded-md` y **cuatro cruces de registro naranjas** (11px × 1.5px, a 4px de cada esquina), dibujadas en `::before` por encima del contenido.

Uso real en el sitio:
- `ProjectTrack` en el Hero de la home.
- El simulador de chat del Hero de `/plataforma` (en la home, el mismo simulador va sin marco).
- La tarjeta del plan recomendado (`Plan Sales`).

También se aplica en `/propuesta-template` (`<Card instrument>` en los planes y opciones destacados) y en el contenedor de contacto de `/condiciones-del-servicio`. Reserva el marco para el elemento de mayor jerarquía de cada vista; no lo uses en tarjetas genéricas.

### Eyebrow (`.eyebrow`)
Mono 11px en mayúsculas, `ink-soft`, tracking 0.08em, con un **cuadro naranja de 6px** antes del texto. Numerado entre corchetes: `[01] SOLUCIONES`, `[03] COSTO DEL TRABAJO MANUAL`, `[04] PLANES`.

### Utilidades de identidad (`globals.css`)
- `.display-1` / `.display-2`: titulares h1/h2 (ver tipografía).
- `.glow-top`: resplandor naranja tenue desde arriba (heroes de home, `/plataforma` y soluciones). Es el único degradado del sitio.
- `.dot-grid`: retícula de puntos tenue para superficies de producto (disponible).
- `.range-signal`: control deslizante de la calculadora (pista de 3px con tramo lleno naranja vía `--fill`, tirador cuadrado).

### Badges (`.badge`)
Mono 11px (`--text-label`), `rounded-sm`, borde del color del estado, punto de 6px. Solo existen los estados usados: activo, completado y en espera.

| Clase | Aspecto | Ejemplo en la landing |
| --- | --- | --- |
| `.b-active` | `signal-soft`, borde `signal/40` | `Contesta de noche y fines de semana` |
| `.b-completed` | Igual que activo | `Detecta quién sí quiere comprar` |
| `.b-waiting` | `card`, borde `line-strong`, punto `ink-mute` | `Funciona con tu número actual` |

Los puntos no tienen animación de pulso.

### Home de soluciones (orden en `app/page.tsx`)
NexoBite se presenta como empresa de soluciones (software a la medida, web, automatización e IA, integraciones); la plataforma de WhatsApp es un producto propio con su página. Los eyebrows de la home se numeran en `app/page.tsx` solo con las secciones visibles, para que no salte la numeración cuando aparezcan casos o equipo.

1. **Hero** (`components/home/home-hero.tsx`, fondo `glow-top`) — chip mono `● DIAGNÓSTICO GRATIS` + `Armenia, Colombia · Para todo el país`; h1 `.display-1` *Entendemos tu reto. Construimos la* **solución.** (en naranja) a todo el ancho; debajo, párrafo y chips con las 4 líneas a la izquierda y CTAs `signal` *Agenda tu diagnóstico gratis* + `outline` *Ver soluciones* a la derecha. Cierra con `ProjectTrack` (`.instrument`): franja horizontal de 4 etapas separadas por líneas de 1px; cada etapa se marca en secuencia (barra superior naranja, icono y check).
2. **`[01] SOLUCIONES`** (`#soluciones`) — lista grande numerada (`.01 /` en `copper`), una fila-enlace por línea de `lib/services.ts` con nombre, resumen y flecha; hover en `signal`.
3. **`[02] ¿QUÉ NECESITAS RESOLVER?`** (`#retos`) — 6 tarjetas-enlace con un reto entre comillas (icono en `copper-soft`, frase final del h2 en `copper`) que llevan a la solución que lo resuelve, a `/plataforma` o a `#contacto` (*Diagnóstico gratis*).
4. **`[03] COSTO DEL TRABAJO MANUAL`** (`#costo`, `manual-cost-calculator.tsx`) — calculadora en `.instrument`: 3 controles (personas, horas por semana, costo por hora en COP) y dos cifras grandes, *Horas al año* y *Costo al año* (en naranja), con 48 semanas laborales. El CTA abre WhatsApp con las cifras del visitante. Nota fija: "Cálculo orientativo… No es una promesa de ahorro". Las cifras siempre las pone el visitante.
5. **`[04] CÓMO TRABAJAMOS`** (`#como-trabajamos`) — 4 pasos (`PASO 01–04`) unidos por flechas (`.draw-x` en escritorio, flecha hacia abajo en móvil) y franja *Pago en dos partes*.
6. **Casos** (`#casos`, `lib/cases.ts`) — oculta mientras no haya casos reales con permiso del cliente. Tarjetas con *Reto / Solución / Resultado* (resultado en `signal-soft`).
7. **`[05] PRODUCTO PROPIO`** (`#plataforma`) — texto de la plataforma, 3 checks, CTA `signal` a `/plataforma` y enlace mono *Planes desde…* (de `lib/plans.ts`). A la derecha `HeroChat` **sin** `.instrument` (prop `instrument={false}`) con la leyenda "Ejemplo ilustrativo".
8. **Equipo** (`#equipo`, `lib/team.ts`) — oculta mientras no haya personas con foto real.
9. **`[06] PREGUNTAS`** (`#faq`) — `companyFaqs` de `lib/faqs.ts` (también en el JSON-LD de la home).
10. **`[07] HABLEMOS`** (`#contacto`) — botón de WhatsApp y `LeadForm` con el campo *¿Qué te interesa?* (opciones de `leadSolutionOptions`; se envía como `solution` a `/api/leads`) y *Cuéntanos tu reto*.
11. **Footer** — descripción de la empresa, contacto, redes, fila `SOLUCIONES` (4 líneas + Plataforma NexoBite) y enlaces legales.

### Plataforma NexoBite (`app/plataforma`)
Página de producto (la antigua landing). Orden:
1. **Hero** (`platform-hero.tsx`) — eyebrow `PLATAFORMA NEXOBITE · WHATSAPP`, h1 con frase en `signal`, párrafo, tres badges, CTA `signal` + `outline` y nota "Sin costo · En 15 minutos…". A la derecha, simulador de WhatsApp con `.instrument`: burbuja del cliente (`card`/`paper`), burbujas del asistente en `signal-soft`, opciones rápidas, pie `TODO CONECTADO / HECHO AUTOMÁTICAMENTE`. Los mensajes aparecen en secuencia (`HeroChat`) y al final se marcan los checks del pie.
2. **`[01] EL PROBLEMA`** (`platform-problem.tsx`, `#problemas`) — **línea de tiempo de una venta** (ejemplo: un cliente escribe a las `10:42 PM`): dos pistas proporcionales al tiempo, *Atendiendo a mano* (pista discontinua en `alert`, `10 h 33 min sin respuesta`) y *Con NexoBite* (tramo corto en `signal`, `Resuelto en 2 minutos`), con sus eventos y el resultado; eje con marcas en su posición real. Debajo, 2 tarjetas *antes / después*.
3. **`[02] CÓMO FUNCIONA`** (`platform-flow.tsx`, `#como-funciona`) — **diagrama de flujo**: `1 · LLEGA EL CLIENTE` → `2 · RESPONDE EL ASISTENTE` (`signal-soft`) → `3 · FILTRA` `¿Quiere comprar?` (borde `copper`) → `SÍ` / `AÚN NO`, con barra inferior *Todo queda en tu pantalla de control*. Horizontal en `lg`, vertical en móvil. Debajo, 3 pasos con el plazo real de `lib/plans.ts`.
4. **`[03] MÍRALO EN ACCIÓN`** (`#demo`, carga diferida) — pestañas (`Pedir un precio`, `Reservar una cita`, `Resolver dudas`), simulador `WhatsApp de tu negocio · Ejemplo ilustrativo` con mensajes en secuencia y franja *Tu pantalla de control*. Cambiar de pestaña reinicia la secuencia.
5. **`[04] PLANES`** (`#precios`, carga diferida) — selector de conexión (económica u oficial) y 3 planes: `[01] START`, `[02] SALES` (recomendado, `.instrument`), `[03] SCALE`, con implementación (`tnum`), mensualidad, plazo, `QUÉ INCLUYE` y CTA a WhatsApp. Debajo, `PlanCharts`: barras apiladas de *Costo del primer año* (`signal` + `copper`, tabla `sr-only` envuelta en un `div.sr-only` para no desbordar en móvil) y barras de *Tiempo para dejarlo listo* (eje 0–25 días hábiles). Los números salen de `setup`, `monthly` y `days` de `lib/plans.ts`. Matriz de comparación colapsable.
6. **`[05] TUS DUDAS`** (`#faq`) — `faqs` de `lib/faqs.ts`.
7. **`[06] HABLEMOS`** — botón de WhatsApp y formulario alterno plegado en `<details>`.

### Pricing
- Tres planes con implementación única y mensualidad separadas, siempre en COP: Start `$1.190.000` + `$140.000`/mes; Sales `$1.890.000` + `$220.000`/mes; Scale `$3.490.000` + `$290.000`/mes.
- Sin precios tachados, descuentos ni escasez ficticia.

### Widget de chat (`chatbot-widget.tsx`)
Botón flotante circular de 56px en la esquina inferior derecha (`signal`, icono blanco, offset 24px, pulso activado). El panel se carga desde `app.nexobite.com` dentro de un Shadow DOM; la landing inyecta overrides (altura 640px, sin marco doble, escala 0.88/0.8 en pantallas bajas). Los colores del panel se configuran en el canal webchat del SaaS.

### Páginas de solución (`app/soluciones/[slug]`)
Cuatro páginas generadas desde una sola plantilla (`components/service-page.tsx`) y un archivo de contenido (`lib/services.ts`), en este orden: `software-a-medida` (Desarrollo a la medida), `paginas-web-para-empresas` (Páginas web que venden), `automatizacion-e-ia` (Automatización e IA) e `integracion-de-herramientas` (Integración de herramientas). Están indexadas, en el sitemap y enlazadas desde la home y el footer. Las URL antiguas `/servicios/*` redirigen con 301 (`next.config.ts`; `automatizacion-whatsapp` → `automatizacion-e-ia`).

Estructura fija (mismos patrones que la landing):
1. **Hero** en dos columnas: eyebrow con la categoría, h1 con frase en `signal`, párrafo, tres badges, CTA `signal` a WhatsApp + `outline` a `#proceso`, y una **maqueta de producto** con `.instrument` (`components/service-mockups.tsx`, siempre con la leyenda "Maqueta ilustrativa").
2. **`[01] EL PROBLEMA`**: 3 tarjetas `CUELLO 0X` con icono en `copper-soft` y frase final del h2 en `copper`.
3. **`[02] LO QUE INCLUYE`**: 6 tarjetas con check en `signal`.
4. **`[03] COSTO DEL TRABAJO MANUAL`** (`#costo`, `manual-cost-calculator.tsx`) — calculadora en `.instrument`: 3 controles (personas, horas por semana, costo por hora en COP) y dos cifras grandes, *Horas al año* y *Costo al año* (en naranja), con 48 semanas laborales. El CTA abre WhatsApp con las cifras del visitante. Nota fija: "Cálculo orientativo… No es una promesa de ahorro". Las cifras siempre las pone el visitante.
5. **`[04] CÓMO TRABAJAMOS`** (`#proceso`): 3 pasos con chip en `copper` y bloque `ENTREGABLE`.
5. **`04`** Precios: `Quote` ("Cómo cotizamos": diagnóstico gratis, propuesta por escrito, pago en dos partes), con un recuadro hacia `/plataforma` en Automatización e IA y hacia el Plan Scale en Páginas web. `pricing: "plans"` sigue disponible para mostrar `PricingSection`. Nunca se inventan precios que no estén en `lib/plans.ts`.
6. **`[05] TUS DUDAS`**: `FaqSection` con las preguntas del servicio.
7. **`[06] HABLEMOS`**: `CtaSection` con mensaje de WhatsApp propio del servicio y formulario alterno.
8. **`[07] OTRAS SOLUCIONES`**: tarjetas hacia las otras tres soluciones.

Cada página emite `Service`, `BreadcrumbList` (Inicio › Soluciones › página) y `FAQPage` en JSON-LD; la home emite el `FAQPage` de `companyFaqs` y `/plataforma` el de `faqs`. Para añadir una solución, agrega un objeto a `services` en `lib/services.ts`.

### Propuestas a medida (`app/propuestas/[cliente]`) — excepción al sistema
Son presentaciones a pantalla completa, `noindex`, con **estilo propio** que no sigue "Instrumento": rejilla y brillo de fondo, partículas en canvas, grano, degradados verdes, tarjetas con foco que sigue al puntero, transiciones con desenfoque y línea de barrido. Esta excepción aplica solo a `/propuestas/*`; el resto del sitio mantiene las prohibiciones de la sección 6.

- **Colores de marca obligatorios** (no se cambian): fondo `#0E1013`, tarjeta `#16191D`, tinta `#EDEFF2`, verde señal `#1C8A76` (con `#146E5E` y tintes `#22A58C`/`#5CCEB4` para acentos), cobre `#D6924E`, alerta `#B23A34`.
- Estructura: `deck.html` (marcado; para actualizar el contenido se edita este archivo), `guaca-deck.css` (estilos del diseño original, aislados bajo `.gdeck` y con keyframes `gd-*`) y `guaca-deck.tsx` (navegación por teclado, rueda y táctil, enlace `#n`, escritura en la búsqueda, conteo de precios, calculadora de retorno y partículas).
- El widget de chat no se carga en estas rutas. Los logos del cliente viven en `public/propuestas/`.

### Movimiento
- `AnimatedSection`: al entrar en viewport, fade-in con desplazamiento de 24px (`translate-y-6` → 0) en 500ms `ease-out`, con `delay` opcional; respeta `prefers-reduced-motion`.
- **Cascada de grupos** (`.stagger`): las tarjetas de una cuadrícula dentro de `AnimatedSection` entran con `rise` (opacidad + 10px, 400ms, `--ease-out`, 60ms entre una y otra). **Cambio de pestaña** (`.stagger-enter`): el contenido nuevo entra en 220ms (demo de producto y panel).
- **Feedback de pulsación**: los botones se hunden a `scale(0.97)` al presionar (150ms, `ease-out`).
- **Menú móvil**: entra con fade + 8px desde arriba en 200ms. **FAQ**: el panel abre con altura + opacidad en 250ms (`details::details-content`; en navegadores sin soporte abre sin animar).
- Con `prefers-reduced-motion` las cascadas pasan a solo opacidad. Rechazado a propósito: contadores animados en métricas, hover con elevación en tarjetas y movimiento en el header (datos que se leen o elementos de uso frecuente).
- **Simuladores de chat** (`components/chat-sequence.tsx`): al entrar en pantalla, los mensajes aparecen uno a uno (opacidad + 4px, 300ms, cada 850–1000ms) y antes de cada respuesta del asistente se ven 3 puntos de *escribiendo…* (`.typing-dots`, keyframe `typing`). Se reproduce **una sola vez**, sin bucle; cada mensaje ocupa su lugar desde el inicio para no mover el layout. Con `prefers-reduced-motion` todo se muestra de inmediato.
- **Gráficos y pistas** (`.draw-x`): las barras se dibujan de izquierda a derecha una vez (900ms, `--ease-out`) cuando su `AnimatedSection` se hace visible; sin transición con movimiento reducido. Lo mismo para las flechas del diagrama de *Cómo funciona*.
- Transiciones de color y borde en botones y tarjetas (`transition-colors`). Fuera de las propuestas a medida (`gd-*`), no hay animaciones decorativas continuas: los únicos keyframes propios son `rise`, `fade` y el transitorio `typing`.

---

## 6. Prohibiciones (anti-patrones)

0. **Un solo acento.** Ningún color vivo aparte del naranja `signal`; el arena (`copper`) es un neutro.
1. **Nada de estética "hype de IA":** robots, cerebros digitales, redes neuronales, circuitos, planetas o ciencia ficción.
2. **Sin canvas animado decorativo** en ninguna página (no hay `<canvas>` ni `ParticleField` en el proyecto).
3. **Sin telemetría falsa de servidores** (`p95`, `tenant_id`, monitores de cola); las métricas son de negocio.
4. **Sin descuentos artificiales** ni escasez ficticia.
5. **Sin botones tipo píldora** en CTAs.
6. **Sin tema claro** ni selector de tema.
7. **Sin gradientes estridentes ni halos de neón.** El único degradado permitido es `glow-top` (luz naranja tenue detrás del hero).

---

## 7. Registro de sincronización

Auditoría del 2026-10-15. Todas las diferencias entre la intención del sistema y el código se corrigieron en el mismo cambio:

| Hallazgo | Resolución |
| --- | --- |
| `ParticleField` (canvas con `requestAnimationFrame`) en las páginas legales y en `/propuesta-template` | Eliminado el componente y todos sus usos |
| Componentes huérfanos `mini-plans-section`, `packages-section`, `how-it-works-section` | Eliminados |
| Clase inexistente `hover:bg-signal-hover` en `/condiciones-del-servicio` | Cambiada a `hover:bg-signal-deep` |
| Utilidades sin uso (`.ruler`, `.hover-lift`, `.hover-glow`, `.link-underline`, `.brand-highlight`, `.brand-kicker`) y keyframes `pulse-glow`/`float` | Eliminados de `globals.css` |
| Badges heredados de BullMQ (`.b-failed`, `.b-delayed`) y comentario de "estados de cola" | Eliminados; quedan `.b-active`, `.b-completed` y `.b-waiting` |
| Variante de botón `gradient` sin gradiente | Eliminada |
| Tamaños `text-[10px]`/`text-[11px]` repetidos 45 veces | Reemplazados por los tokens `text-micro` y `text-label` |
| Clases `bg-paper-deep/*` y `bg-card-hover` en 7 componentes, sin token definido (no generaban estilos) | Eliminadas; el fondo efectivo no cambió |
| `--font-display` apunta a la fuente de titulares (hoy Geist) | Se mantiene a propósito: es un alias semántico para titulares y precios |

**2026-12-11 — Cambio de identidad a "Operaciones":** nueva paleta (negro cálido + naranja del logo + arena), Geist / Geist Mono en lugar de Plus Jakarta Sans / JetBrains Mono, radios 6/10/16, titulares `.display-1`/`.display-2`, eyebrow `■ [01]`, marco con cruces de registro, botón `lg` de 48px, `glow-top` en los heroes y calculadora de costo manual en la home. Los nombres de tokens (`signal`, `copper`) se mantienen para no tocar cada componente; su valor cambió.

**Pendiente:** las imágenes OG (`app/_og`) usan la paleta nueva, pero siguen con Plus Jakarta Sans / JetBrains Mono porque Satori necesita TTF locales de Geist (`app/_og/fonts/`). El tenant del SaaS trae colores verdes para el chat: `chatbot-widget.tsx` fuerza las variables `--ocw-launcher-*` en naranja dentro del Shadow DOM; el panel abierto sigue con los colores del canal webchat del SaaS hasta que se cambien allí.

---

**Versión:** 6.1 (sincronizada con el código el 2026-10-15) · **Stack:** Next.js 16 · React 19 · Tailwind CSS v4 · shadcn/ui + Radix
