---
version: 6.1
name: NexoBite-Instrumento-design-system
description: NexoBite's design system "Instrumento" — a precision-engineered commercial and product UI aesthetic built on a dark carbon paper canvas (#0E1013), modular card surfaces (#16191D), hairline structural borders (#262B31), Signal Green operational action (#1C8A76) and copper focus accents (#D6924E). Documented from the real implementation (app/globals.css, components/ui, components/*) and verified against the running site at desktop (1024px) and mobile (375px) widths.

colors:
  paper: "#0E1013"
  card: "#16191D"
  secondary: "#1E2227"
  line: "#262B31"
  line-strong: "#383E46"
  ink: "#EDEFF2"
  ink-soft: "#B4BAC3"
  ink-mute: "#78808C"
  signal: "#1C8A76"
  signal-deep: "#146E5E"
  signal-soft: "#142824"
  copper: "#D6924E"
  copper-soft: "#2E2216"
  alert: "#B23A34"
  alert-soft: "#381A18"
  amber: "#C79A2E"
  amber-soft: "#382C14"

typography:
  display-xxl:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: 54px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.025em
    usage: "h1 del Hero (text-[54px]); escala en móvil"
  display-xl:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.11
    letterSpacing: -0.015em
    usage: "h2 de sección (text-4xl)"
  heading-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: -0.015em
    usage: "h3 de tarjetas (la base de h1–h6 es 600 / -0.015em)"
  body-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    color: ink-soft
  body-sm:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  price:
    fontFamily: "Plus Jakarta Sans (font-display), sans-serif"
    fontSize: 30px / 36px
    fontWeight: 800
    fontVariantNumeric: "tabular-nums"
    letterSpacing: tight
    usage: "Precios de los planes (text-3xl sm:text-4xl font-extrabold tnum)"
  mono-eyebrow:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: 11px
    fontWeight: 600
    letterSpacing: 0.06em
    color: signal
  mono-badge:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: 11px
    fontWeight: 500
  mono-micro:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: 10px
    fontWeight: 600
    usage: "Chips de plan, etiquetas CUELLO/FASE/PASO, timestamps"

spacing:
  container-max: 1280px
  container-gutter: "16px / 24px / 32px (base / sm / lg)"
  section-y: 112px
  card-padding: 24px
  header-height: 56px

rounded:
  sm: 4px
  md: 8px
  lg: 12px

shadows:
  card: "0 1px 2px rgb(0 0 0 / 0.4)"
  focus: "0 0 0 3px rgba(28, 138, 118, 0.25)"
---

# NexoBite Design System: "Instrumento" (v6.1)

> **Fuente de verdad:** este documento describe lo que existe en el código. Los tokens viven en `app/globals.css` (`:root` y `@theme inline`), los botones en `components/ui/button.tsx` y las tarjetas en `components/ui/card.tsx`. Si cambias un valor en el código, actualiza este archivo. La sección 7 registra las deudas resueltas y las pendientes.

## 1. Filosofía

NexoBite es una empresa de soluciones tecnológicas: software a la medida, páginas web, automatización e IA e integraciones, más un producto propio (la Plataforma NexoBite para WhatsApp). La identidad **"Instrumento"** parece el software que se vende: sobria, de bordes finos y legible, sin la estética de "hype de IA" (robots, neón, partículas, telemetría de servidores).

Principios:

- **Modo oscuro exclusivo.** Lienzo grafito sin tinte azul (`#0E1013`) y superficies modulares (`#16191D`). No hay tema claro.
- **Producto antes que decoración.** Se muestran simuladores, maquetas y el método de trabajo (chat de WhatsApp, panel de la plataforma, etapas del proyecto) en lugar de ilustraciones.
- **Verde Señal = acción y estado operativo.** CTAs, checks, "activo", texto destacado de los titulares.
- **Cobre = atención y dato.** Cuellos de botella, plazos, precios secundarios, chips de plan y los corchetes `.instrument`.
- **Líneas de 1px** (`border-line`) estructuran todo; casi no hay sombras.
- **Lenguaje sin tecnicismos.** La copy habla de retos y resultados ("atender, ordenar, vender, operar mejor"), no de infraestructura.

Narrativa del sitio: `Tu reto → Diagnóstico gratis → Solución a la medida → Acompañamiento`. En `/plataforma`: `Web que capta → Asistente de WhatsApp que atiende y califica → Pantalla donde el equipo opera → Cierre`.

---

## 2. Sistema de color

Todos los tokens están definidos como variables CSS y expuestos a Tailwind v4 como `bg-*`, `text-*`, `border-*`.

### Superficie y tinta

| Token | Valor | Uso real |
| --- | --- | --- |
| `paper` | `#0E1013` | Fondo de `html`/`body` y de las secciones |
| `card` | `#16191D` | Tarjetas, paneles, simuladores, botón `outline` |
| `secondary` / `muted` | `#1E2227` | Fondos neutros de shadcn (botón `secondary`) |
| `line` | `#262B31` | Borde estándar de 1px (también `--border`, `--input`) |
| `line-strong` | `#383E46` | Bordes de botón `outline`, badges neutros y separadores |
| `ink` | `#EDEFF2` | Titulares, cifras y texto de alto contraste |
| `ink-soft` | `#B4BAC3` | Párrafos y descripciones |
| `ink-mute` | `#78808C` | Metadatos, etiquetas, timestamps, microcopy |

### Acentos

| Token | Valor | Uso real |
| --- | --- | --- |
| `signal` | `#1C8A76` | Botón `signal`, `eyebrow`, checks, palabra destacada del h1/h2, anillo de foco, launcher del chat |
| `signal-deep` | `#146E5E` | Hover del botón `signal` y de los botones `default`/`primary` |
| `signal-soft` | `#142824` | Relleno de burbujas del asistente, badges activos, chips |
| `copper` | `#D6924E` | Iconos de "cuello de botella", plazos, chips de plan, corchetes `.instrument`, palabra destacada del h2 de Problemas |
| `copper-soft` | `#2E2216` | Fondo de chips y badges de cobre |
| `alert` | `#B23A34` | Cruces de la columna "a mano", botón `destructive` |
| `alert-soft` | `#381A18` | Fondo de estados de error (token disponible) |
| `amber` / `amber-soft` | `#C79A2E` / `#382C14` | Advertencias; punto del badge `.b-delayed` |

Variables semánticas shadcn: `--primary = signal`, `--accent = copper`, `--destructive = alert`, `--ring = signal`, `--border = line`, `--muted-foreground = ink-mute`.

> **Tokens que ya no existen:** `paper-deep`, `card-hover`, `signal-hover` y `copper-deep` aparecían en versiones anteriores de este documento pero no están definidos en el código. El hover del verde es `signal-deep`.

---

## 3. Tipografía

Fuentes cargadas con `next/font/google` en `app/layout.tsx` (variable fonts, `display: swap`):

- **Plus Jakarta Sans** → `--font-sans` y `--font-display` (`font-sans`, `font-display`). Titulares y texto corrido.
- **JetBrains Mono** → `--font-mono` (`font-mono`). Eyebrows, badges, chips, etiquetas y texto "de instrumento".

Escala observada:

| Rol | Tamaño / peso | Notas |
| --- | --- | --- |
| h1 Hero | 54px · 700 · lh 1.1 · -0.025em | Una palabra o frase en `text-signal` |
| h2 sección | 36px · 600 · lh 1.11 · -0.015em | Frase final destacada en `signal` (o `copper` en Problemas) |
| h3 tarjeta | 16px · 600 | Base global de h1–h6: 600 con -0.015em |
| Párrafo | 16px · 400 · lh 1.5 · `ink-soft` | |
| Eyebrow | mono 11px · 600 · 0.06em · `signal` | Prefijo `—` de 14px×1px (`.eyebrow::before`) |
| Badge | mono 11px · 500 | `.badge` |
| Micro / label | mono 10px (`text-micro`) y 11px (`text-label`) | Chips de plan, `CUELLO 01`, `FASE 01`, `PASO 01`, timestamps. Tokens `--text-micro` y `--text-label` en `@theme` |

**Números:** usa `.tnum` (`tabular-nums`) en precios, plazos y porcentajes. Los precios de los planes se renderizan en **Plus Jakarta Sans extrabold** (`font-display font-extrabold tnum`); la mensualidad y los plazos que los acompañan van en `font-mono`. 

---

## 4. Layout y espaciado

- **Contenedor:** `max-w-7xl` (1280px) con gutter `px-4 sm:px-6 lg:px-8` (`components/container.tsx`; también `max-w-3xl`, `5xl`, `1400px`).
- **Secciones:** `py-28` (112px) arriba y abajo; el Hero usa 112px arriba y 64px abajo. Las secciones con `id` tienen `scroll-margin-top: 100px` y la página `scroll-behavior: smooth`.
- **Tarjetas:** `p-6` (24px) a `p-8`, `rounded-md` (8px), borde `line`, fondo `card`.
- **Header:** fijo, `px-4 pt-4`, barra flotante `max-w-7xl` de 56px de alto con `backdrop-blur-sm` y borde fino.
- **Responsive:** móvil a 375px sin scroll horizontal; el Hero apila texto y simulador, los botones pasan a ancho completo y la navegación se reduce a un botón de menú.

Radios (`--radius-sm/md/lg`): 4px, 8px, 12px. `--radius` base de shadcn: 4px.

---

## 5. Componentes y patrones

### Header (`header.tsx`)
Barra flotante con logo (`BrandLogo`, `logo-mark-dark.svg`), navegación, enlace `Iniciar sesión` (a `siteConfig.appLoginUrl`) y CTA `Diagnóstico gratis`. El menú depende de la página: en la home y el resto del sitio `Soluciones · Cómo trabajamos · Plataforma · Preguntas`; en `/plataforma` `Soluciones · Cómo funciona · Demo · Planes`; en propuestas, el suyo. Cada ítem apunta a una sección (`id`, con desplazamiento suave si estás en su página y `base#id` si no) o a una ruta (`href`). El enlace activo lleva subrayado de 2px en `signal`, que sigue la sección visible. En móvil, menú desplegable.

### Botones (`components/ui/button.tsx`)
Base: `rounded-sm`, `text-sm font-medium`, anillo de foco `ring-ring/50` de 3px. Tamaños: `default h-9`, `sm h-8`, `lg h-10`, `icon`.

| Variante | Estilo |
| --- | --- |
| `signal` | Fondo `signal`, texto `paper`, semibold; hover `signal-deep`. CTA comercial (WhatsApp, `FaArrowRight`) |
| `default` / `primary` | Fondo `ink`, texto `paper`; hover `signal-deep` con texto `ink` |
| `outline` | Fondo `card`, borde `line-strong`, texto `ink`; hover borde `ink` |
| `secondary` | Fondo `secondary`, borde `line` |
| `ghost` | Transparente, texto `ink-soft`; hover fondo `card` |
| `link` | Texto `ink`, subrayado `signal`; hover texto `signal` |
| `destructive` | `alert/80`; hover `alert` |

Prohibido el estilo píldora en botones. `rounded-full` solo se usa en puntos de estado, avatares e iconos circulares y en el botón flotante del chat.

### Tarjetas (`components/ui/card.tsx`)
`bg-card`, `rounded-md`, `border-line`, `shadow-xs`. La prop `instrument` añade los corchetes de cobre.

### Marco "Instrument" (`.instrument`)
Fondo `card`, borde `line`, `rounded-md` y **dos corchetes de cobre** (arriba-izquierda y abajo-derecha) de **12px de brazo y 2px de grosor**.

Uso real en el sitio:
- `ProjectTrack` en el Hero de la home.
- El simulador de chat del Hero de `/plataforma` (en la home, el mismo simulador va sin marco).
- La tarjeta del plan recomendado (`Plan Sales`).

También se aplica en `/propuesta-template` (`<Card instrument>` en los planes y opciones destacados) y en el contenedor de contacto de `/condiciones-del-servicio`. Reserva el marco para el elemento de mayor jerarquía de cada vista; no lo uses en tarjetas genéricas.

### Eyebrow (`.eyebrow`)
Mono 11px, `signal`, con línea de 14px antes del texto. Numerado: `01 · SOLUCIONES`, `03 · CÓMO TRABAJAMOS`, `04 · PLANES`, `06 · HABLEMOS`. En el Hero va precedido de un punto de estado.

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

1. **Hero** (`components/home/home-hero.tsx`) — eyebrow con punto `SOLUCIONES TECNOLÓGICAS PARA EMPRESAS`, h1 `Entendemos tu reto.` + `Construimos la solución.` en `signal`, párrafo, chips mono con las 4 líneas, CTA `signal` *Agenda tu diagnóstico gratis* (WhatsApp) + `outline` *Ver soluciones* (`#soluciones`). A la derecha, `ProjectTrack` con `.instrument`: las 4 etapas del método (Diagnóstico → Propuesta → Construcción → Acompañamiento) que se marcan en secuencia con `useRevealSequence`, y la nota de pago en dos partes.
2. **`01 · SOLUCIONES`** (`#soluciones`) — lista grande numerada (`.01 /` en `copper`), una fila-enlace por línea de `lib/services.ts` con nombre, resumen y flecha; hover en `signal`.
3. **`02 · ¿QUÉ NECESITAS RESOLVER?`** (`#retos`) — 6 tarjetas-enlace con un reto entre comillas (icono en `copper-soft`, frase final del h2 en `copper`) que llevan a la solución que lo resuelve, a `/plataforma` o a `#contacto` (*Diagnóstico gratis*).
4. **`03 · CÓMO TRABAJAMOS`** (`#como-trabajamos`) — 4 pasos (`PASO 01–04`) unidos por flechas (`.draw-x` en escritorio, flecha hacia abajo en móvil) y franja *Pago en dos partes*.
5. **Casos** (`#casos`, `lib/cases.ts`) — oculta mientras no haya casos reales con permiso del cliente. Tarjetas con *Reto / Solución / Resultado* (resultado en `signal-soft`).
6. **`04 · PRODUCTO PROPIO`** (`#plataforma`) — texto de la plataforma, 3 checks, CTA `signal` a `/plataforma` y enlace mono *Planes desde…* (de `lib/plans.ts`). A la derecha `HeroChat` **sin** `.instrument` (prop `instrument={false}`) con la leyenda "Ejemplo ilustrativo".
7. **Equipo** (`#equipo`, `lib/team.ts`) — oculta mientras no haya personas con foto real.
8. **`05 · PREGUNTAS`** (`#faq`) — `companyFaqs` de `lib/faqs.ts` (también en el JSON-LD de la home).
9. **`06 · HABLEMOS`** (`#contacto`) — botón de WhatsApp y `LeadForm` con el campo *¿Qué te interesa?* (opciones de `leadSolutionOptions`; se envía como `solution` a `/api/leads`) y *Cuéntanos tu reto*.
10. **Footer** — descripción de la empresa, contacto, redes, fila `SOLUCIONES` (4 líneas + Plataforma NexoBite) y enlaces legales.

### Plataforma NexoBite (`app/plataforma`)
Página de producto (la antigua landing). Orden:
1. **Hero** (`platform-hero.tsx`) — eyebrow `PLATAFORMA NEXOBITE · WHATSAPP`, h1 con frase en `signal`, párrafo, tres badges, CTA `signal` + `outline` y nota "Sin costo · En 15 minutos…". A la derecha, simulador de WhatsApp con `.instrument`: burbuja del cliente (`card`/`paper`), burbujas del asistente en `signal-soft`, opciones rápidas, pie `TODO CONECTADO / HECHO AUTOMÁTICAMENTE`. Los mensajes aparecen en secuencia (`HeroChat`) y al final se marcan los checks del pie.
2. **`01 · EL PROBLEMA`** (`platform-problem.tsx`, `#problemas`) — **línea de tiempo de una venta** (ejemplo: un cliente escribe a las `10:42 PM`): dos pistas proporcionales al tiempo, *Atendiendo a mano* (pista discontinua en `alert`, `10 h 33 min sin respuesta`) y *Con NexoBite* (tramo corto en `signal`, `Resuelto en 2 minutos`), con sus eventos y el resultado; eje con marcas en su posición real. Debajo, 2 tarjetas *antes / después*.
3. **`02 · CÓMO FUNCIONA`** (`platform-flow.tsx`, `#como-funciona`) — **diagrama de flujo**: `1 · LLEGA EL CLIENTE` → `2 · RESPONDE EL ASISTENTE` (`signal-soft`) → `3 · FILTRA` `¿Quiere comprar?` (borde `copper`) → `SÍ` / `AÚN NO`, con barra inferior *Todo queda en tu pantalla de control*. Horizontal en `lg`, vertical en móvil. Debajo, 3 pasos con el plazo real de `lib/plans.ts`.
4. **`03 · MÍRALO EN ACCIÓN`** (`#demo`, carga diferida) — pestañas (`Pedir un precio`, `Reservar una cita`, `Resolver dudas`), simulador `WhatsApp de tu negocio · Ejemplo ilustrativo` con mensajes en secuencia y franja *Tu pantalla de control*. Cambiar de pestaña reinicia la secuencia.
5. **`04 · PLANES`** (`#precios`, carga diferida) — selector de conexión (económica u oficial) y 3 planes: `01 · START`, `02 · SALES` (recomendado, `.instrument`), `03 · SCALE`, con implementación (`tnum`), mensualidad, plazo, `QUÉ INCLUYE` y CTA a WhatsApp. Debajo, `PlanCharts`: barras apiladas de *Costo del primer año* (`signal` + `copper`, tabla `sr-only` envuelta en un `div.sr-only` para no desbordar en móvil) y barras de *Tiempo para dejarlo listo* (eje 0–25 días hábiles). Los números salen de `setup`, `monthly` y `days` de `lib/plans.ts`. Matriz de comparación colapsable.
6. **`05 · TUS DUDAS`** (`#faq`) — `faqs` de `lib/faqs.ts`.
7. **`06 · HABLEMOS`** — botón de WhatsApp y formulario alterno plegado en `<details>`.

### Pricing
- Tres planes con implementación única y mensualidad separadas, siempre en COP: Start `$1.190.000` + `$140.000`/mes; Sales `$1.890.000` + `$220.000`/mes; Scale `$3.490.000` + `$290.000`/mes.
- Sin precios tachados, descuentos ni escasez ficticia.

### Widget de chat (`chatbot-widget.tsx`)
Botón flotante circular de 56px en la esquina inferior derecha (`signal`, icono blanco, offset 24px, pulso activado). El panel se carga desde `app.nexobite.com` dentro de un Shadow DOM; la landing inyecta overrides (altura 640px, sin marco doble, escala 0.88/0.8 en pantallas bajas). Los colores del panel se configuran en el canal webchat del SaaS.

### Páginas de solución (`app/soluciones/[slug]`)
Cuatro páginas generadas desde una sola plantilla (`components/service-page.tsx`) y un archivo de contenido (`lib/services.ts`), en este orden: `software-a-medida` (Desarrollo a la medida), `paginas-web-para-empresas` (Páginas web que venden), `automatizacion-e-ia` (Automatización e IA) e `integracion-de-herramientas` (Integración de herramientas). Están indexadas, en el sitemap y enlazadas desde la home y el footer. Las URL antiguas `/servicios/*` redirigen con 301 (`next.config.ts`; `automatizacion-whatsapp` → `automatizacion-e-ia`).

Estructura fija (mismos patrones que la landing):
1. **Hero** en dos columnas: eyebrow con la categoría, h1 con frase en `signal`, párrafo, tres badges, CTA `signal` a WhatsApp + `outline` a `#proceso`, y una **maqueta de producto** con `.instrument` (`components/service-mockups.tsx`, siempre con la leyenda "Maqueta ilustrativa").
2. **`01 · EL PROBLEMA`**: 3 tarjetas `CUELLO 0X` con icono en `copper-soft` y frase final del h2 en `copper`.
3. **`02 · LO QUE INCLUYE`**: 6 tarjetas con check en `signal`.
4. **`03 · CÓMO TRABAJAMOS`** (`#proceso`): 3 pasos con chip en `copper` y bloque `ENTREGABLE`.
5. **`04`** Precios: `Quote` ("Cómo cotizamos": diagnóstico gratis, propuesta por escrito, pago en dos partes), con un recuadro hacia `/plataforma` en Automatización e IA y hacia el Plan Scale en Páginas web. `pricing: "plans"` sigue disponible para mostrar `PricingSection`. Nunca se inventan precios que no estén en `lib/plans.ts`.
6. **`05 · TUS DUDAS`**: `FaqSection` con las preguntas del servicio.
7. **`06 · HABLEMOS`**: `CtaSection` con mensaje de WhatsApp propio del servicio y formulario alterno.
8. **`07 · OTRAS SOLUCIONES`**: tarjetas hacia las otras tres soluciones.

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

1. **Nada de estética "hype de IA":** robots, cerebros digitales, redes neuronales, circuitos, planetas o ciencia ficción.
2. **Sin canvas animado decorativo** en ninguna página (no hay `<canvas>` ni `ParticleField` en el proyecto).
3. **Sin telemetría falsa de servidores** (`p95`, `tenant_id`, monitores de cola); las métricas son de negocio.
4. **Sin descuentos artificiales** ni escasez ficticia.
5. **Sin botones tipo píldora** en CTAs.
6. **Sin tema claro** ni selector de tema.
7. **Sin gradientes estridentes ni halos de neón.**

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
| `--font-display` apunta a Plus Jakarta Sans | Se mantiene a propósito: es un alias semántico para titulares y precios |

**Pendiente:** ninguno conocido.

---

**Versión:** 6.1 (sincronizada con el código el 2026-10-15) · **Stack:** Next.js 16 · React 19 · Tailwind CSS v4 · shadcn/ui + Radix
