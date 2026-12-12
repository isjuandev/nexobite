---
name: clone-website
description: Clona solo el aspecto visual de una web de referencia (un elemento, un componente, una sección, una página o el sitio entero) y lo aplica encima del sitio actual de NexoBite (Next.js 16 + React 19 + Tailwind 4), conservando intactos sus textos, datos, enlaces, CTAs, formularios, SEO y analítica. Úsala cuando el usuario pida clonar, copiar, replicar o "hacer que se vea como" una URL, un componente o un estilo de otra web, incluidos sitios de Framer y páginas animadas.
---

# Clonar el aspecto visual de una web sobre NexoBite

Toma el **lenguaje visual** de una web de referencia y lo aplica a lo que ya existe en este repo. El contenido es de NexoBite y no se toca; lo que se clona es la forma: layout, tipografía, color, espaciado, radios, sombras, iconografía, tratamiento de imágenes, decoración y movimiento.

Piensa en ello como un **re-skin**: la referencia aporta el "cómo se ve"; `lib/*`, los componentes y `lib/site-config.ts` siguen aportando el "qué dice" y el "qué hace".

Stack y convenciones: [CLAUDE.md](../../../CLAUDE.md). Sistema visual vigente: `DESIGN.MD`.

## Entradas

- `referencia`: URL(s) de la web de referencia. Si es un elemento concreto, también cómo encontrarlo (selector, sección, captura del usuario).
- `alcance`: uno de
  - **Elemento**: un botón, una tarjeta, un badge, un input, un estilo de titular.
  - **Componente**: header, footer, FAQ, pricing, formulario, menú móvil.
  - **Sección**: una sección concreta de una página (por ejemplo el hero de la home).
  - **Página**: todas las secciones de una ruta (`/`, `/plataforma`, `/soluciones/[slug]`…).
  - **Sitio**: el lenguaje visual completo (tokens, componentes base y todas las páginas públicas).
- `destino`: qué parte de NexoBite recibe el estilo (archivo, componente o ruta). Si el usuario no lo dice, propón el equivalente más cercano y confírmalo antes de construir.
- `slug`: kebab-case para la carpeta de trabajo (`docs/clones/<slug>/`), por ejemplo `stripe-pricing`.

## La regla de oro: contrato de contenido

Todo lo de esta lista **sale igual que entró**. Si para clonar algo tendrías que cambiarlo, para y pregunta.

| Se conserva | Dónde vive |
| :-- | :-- |
| Textos, titulares, listas, FAQ, precios, planes | Componentes y `lib/services.ts`, `lib/plans.ts`, `lib/faqs.ts`, `lib/cases.ts`, `lib/team.ts` |
| Datos de contacto, URLs, mensajes precargados de WhatsApp | `lib/site-config.ts` |
| Rutas, anclas (`id` de sección), enlaces y su destino | `app/`, header, footer |
| Formularios: campos, validación y envío a `/api/leads` | `components/lead-form.tsx`, `app/api/leads` |
| Comportamiento de producto: calculadora, simuladores, demo, tabs | `components/home/*`, `components/product-demo.tsx`, `chat-sequence.tsx`… |
| Analítica (`data-analytics-event`), `metadata`, JSON-LD, `sitemap`, `robots` | Componentes, `app/**/page.tsx`, `schema-markup.tsx` |
| Semántica y accesibilidad: jerarquía de encabezados, `aria`, `alt`, foco, orden de lectura | Marcado |
| Logo y nombre de NexoBite | `components/brand-logo.tsx` |
| Visibilidad condicional (`CasesSection`/`TeamSection` en `null` si no hay datos) | Componentes |

Lo que **cambia**: clases de Tailwind, tokens de `app/globals.css`, variantes de `components/ui/*`, estructura de layout (grid, columnas, orden visual, contenedores), decoración, iconos (equivalentes de `react-icons`/SVG propios), tratamiento de imágenes y animaciones.

**Nunca se trae de la referencia**: sus textos, logos, fotos, ilustraciones con marca, testimonios, logos de clientes, cifras, precios ni datos de contacto. Si el diseño de la referencia tiene un hueco que NexoBite no puede llenar con contenido real (muro de logos, testimonios, estadísticas, equipo), **no lo inventes**: omite ese bloque, adáptalo con contenido existente o déjalo anotado como pendiente y pregúntale al usuario.

Puedes reorganizar el JSX para lograr el layout (envolver, partir en columnas, mover un bloque de lugar visual), pero cada nodo de texto, enlace y dato sigue saliendo de su fuente actual. No dupliques contenido en el componente para "acomodarlo".

## Conflictos con `DESIGN.MD`

Clonar visualmente cambia el sistema de diseño, así que antes de construir compara la referencia con `DESIGN.MD` y lista cada choque: tema claro, un segundo acento, botones píldora, gradientes, sombras marcadas, otras fuentes, canvas o partículas, etc.

Presenta la lista al usuario y pide **una** decisión:

1. **Traducir al sistema**: se toma la estructura, las proporciones, la jerarquía y el movimiento de la referencia, pero con los tokens y reglas de `DESIGN.MD`. Recomendado para alcance Elemento, Componente o Sección.
2. **La referencia manda en el alcance**: se adoptan sus colores, tipografía, radios, etc., y `DESIGN.MD` (más `IDENTIDAD-VISUAL.md` si toca la marca) se reescribe en el mismo commit para describir el nuevo estado. Habitual para alcance Página o Sitio.

Aunque el usuario elija la opción 2, se mantiene salvo que lo pida expresamente: el naranja `signal` de la logomarca, el logo, el idioma (español de Colombia) y las prohibiciones de contenido (nada de telemetría falsa, precios tachados ni escasez ficticia). Si hay choques sin resolver, no empieces a construir.

## 1. Mapear

Lee `CLAUDE.md`, `DESIGN.MD` y los archivos del `destino`. Abre la referencia con el navegador integrado.

Arma en `docs/clones/<slug>/brief.md` la tabla de mapeo:

| Elemento de la referencia | Destino en NexoBite | Archivos que se tocan | Contenido que lo alimenta |
| :-- | :-- | :-- | :-- |

Reglas:
- Una pieza de la referencia corresponde a una pieza existente de NexoBite. Si la referencia tiene algo sin equivalente local, márcalo "sin destino" y no lo construyas salvo que el usuario lo pida (y entonces con contenido real que él aporte).
- Si el alcance toca algo compartido (un token, `button`, `card`, `Container`, `AnimatedSection`, `header`, `footer`), lista todas las páginas que lo usan: el cambio les llega a todas. Confírmalo si el alcance pedido era más pequeño; en ese caso usa una variante nueva o clases locales en lugar de cambiar la base.
- Para alcance Sitio, el orden es: tokens y fuentes → componentes base (`components/ui/*`, `Container`, `header`, `footer`) → secciones de la home → `/plataforma` → `/soluciones/[slug]` → páginas legales. Quedan fuera `app/propuestas/*` y `app/propuesta-template` salvo que el usuario las incluya.

## 2. Fotografiar el contenido antes de tocar nada

Con `pnpm dev` corriendo, guarda por cada ruta afectada en `docs/clones/<slug>/contenido-antes/`:
- El texto visible de la página (`get_page_text`).
- La lista de enlaces con su `href` y la de elementos con `data-analytics-event`.
- Una captura de escritorio (1440) y de móvil (375).

Es la línea base para demostrar al final que el contenido no cambió.

## 3. Observar la referencia

Inspecciona la referencia en escritorio (1440x900) y móvil (390x844). Recórrela entera para cargar medios diferidos y revelar escenas. Ejercita menús, tabs, acordeones, hover y foco. Distingue qué cambia por **scroll, clic, hover o tiempo**.

Lee valores, no los adivines desde capturas: estilos computados, variables CSS, keyframes, transiciones. Registra en el brief, solo para el alcance pedido:
- Tipografía: familia, pesos, tamaños, interlineado y tracking por nivel (display, h2, cuerpo, etiquetas).
- Color: fondo, superficies, texto principal/secundario, bordes, acento, estados.
- Layout: ancho máximo, márgenes laterales, rejillas, espaciado vertical entre secciones, breakpoints.
- Forma: radios, bordes, sombras, tratamiento de imágenes (recorte, máscara, marco).
- Inventario de animaciones e interacciones (una fila por cada una: disparador, propiedades, duración, curva, retardo, reversible o no). Lo inconcluso se marca "no verificado".

Guarda capturas etiquetadas (viewport, scroll, estado) en `docs/clones/<slug>/referencia/`.

Guías: [inspección](./references/inspection-guide.md) y, para Framer o páginas muy animadas, [Framer y movimiento](./references/framer-and-motion.md).

## 4. Construir encima

Trabaja en una rama: `git checkout -b feat/clon-visual-<slug>`.

Del nivel más general al más concreto:
1. **Tokens** (si el alcance lo pide): edita las variables de `app/globals.css` y su `@theme`. No escribas hex sueltos en componentes: si la referencia trae un color nuevo, se vuelve token.
2. **Fuentes**: con `next/font` en `app/layout.tsx`. Si la fuente de la referencia es de pago (Typekit, fuentes comerciales), usa la alternativa libre más cercana y anótalo.
3. **Componentes base**: variantes de `components/ui/button.tsx` y `card.tsx`, utilidades de identidad en `globals.css`. Prefiere añadir una variante a romper las existentes cuando el alcance es parcial.
4. **Componentes y secciones**: cambia clases y estructura de layout en el propio archivo. Mantén props, tipos y las importaciones de `lib/*`.

Convenciones (CLAUDE.md):
- Server Components por defecto; `"use client"` solo para estado, efectos o eventos.
- Tailwind y `cn()`; CSS nuevo en `globals.css` solo para tokens o utilidades reutilizables.
- `next/image` para imágenes. Si el diseño necesita imágenes que NexoBite no tiene, usa las existentes en `public/` o un bloque neutro y anótalo como pendiente: no descargues fotos de la referencia.
- Animaciones con CSS, `IntersectionObserver` o lo que ya hay en `package.json` (`tailwindcss-animate`, `tw-animate-css`, `embla-carousel-react`, Radix). No instales librerías sin autorización del usuario. Respeta `prefers-reduced-motion`.
- Todo control visible hace lo que hacía antes.

Ejecuta `pnpm lint` y `pnpm build` tras cada tramo.

## 5. Comparar y verificar

**Contra la referencia** (fidelidad visual): mismo viewport, scroll y estado en ambas, con el navegador integrado. Corrige primero lo más visible: geometría, tipografía y saltos de línea, color, luego espaciado y movimiento. Revisa también 1920 y 375. Ten en cuenta que los textos de NexoBite tienen otra longitud: la comparación es de sistema (proporciones, ritmo, estilo), no de píxel a píxel con otro contenido.

**Contra la línea base** (contrato de contenido): vuelve a sacar texto visible, enlaces y eventos de analítica de cada ruta y compáralos con `contenido-antes/`. Cualquier diferencia que no sea puramente de espacios en blanco es un error que se corrige o se reporta al usuario. Revisa también que `metadata` y JSON-LD no cambiaron (`git diff` sobre `app/**/page.tsx`, `schema-markup.tsx` y `lib/`).

Comprueba además: sin overflow horizontal a 375, foco visible y navegación con teclado, contraste suficiente con la nueva paleta, `prefers-reduced-motion`.

```bash
pnpm lint
pnpm build
```

## 6. Sincronizar la documentación

Regla del repo: si cambiaste un token, un componente base o un patrón visual, actualiza `DESIGN.MD` en el mismo commit (y `IDENTIDAD-VISUAL.md` si afecta la marca). Si se eligió "la referencia manda", reescribe las secciones afectadas para que describan el sistema nuevo, ajusta las reglas de diseño resumidas en `CLAUDE.md` si cambian y añade una fila al registro de sincronización de `DESIGN.MD`.

## Entrega

Sigue [la checklist](./references/full-clone-checklist.md) y preséntala marcada con evidencia. El reporte incluye: tabla de mapeo, decisión sobre los conflictos con `DESIGN.MD`, archivos tocados, resultado del diff de contenido, diferencias visuales conocidas, huecos sin contenido, salida de `pnpm lint` y `pnpm build`.

Commits en español con prefijo convencional (`feat:`, `docs:`). No hagas push, merge ni deploy (Vercel) sin confirmación del usuario. No llames "idéntico" o "pixel-perfect" a algo sin verificar.
