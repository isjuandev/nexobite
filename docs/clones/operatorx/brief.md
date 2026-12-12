# Brief — clon visual de OperatorX

- **Referencia:** https://operatorx.framer.website/ (plantilla Framer de agencia).
- **Alcance:** Sitio. Incluye la home, `/plataforma`, las 4 páginas de `/soluciones/*` y las 2 páginas legales. Quedan fuera `app/propuestas/*` y `/propuesta-template`.
- **Rama:** `feat/clon-visual-operatorx`.
- **Fecha:** 2026-12-11.

## Decisión sobre los conflictos con DESIGN.MD

Se eligió **"la referencia manda"**: se adopta el estilo completo de OperatorX y se reescriben `DESIGN.MD` (v8.0 "Estudio"), `IDENTIDAD-VISUAL.md` y el resumen de `CLAUDE.md` en el mismo commit.

| Conflicto | Decisión |
| --- | --- |
| Solo modo oscuro vs. secciones negras y blancas | Se alterna negro y blanco con `.tone-light` |
| Geist vs. tipografía de titulares de la referencia | Clash Grotesk (Fontshare, libre) para titulares, Inter para cuerpo y Geist Mono para etiquetas |
| Prohibición de píldoras | Botones píldora; los CTAs de WhatsApp siguen naranjas |
| Acento `#FC5102` de la referencia | Se mantiene el naranja del logo `#FF7400` |
| Bordes de 1px vs. tarjetas sin borde | Tarjetas sin borde, radio de 4px |
| Cruces de registro (`.instrument`) | Eliminadas; `.instrument` pasa a ser una tarjeta con brillo interior |
| Único degradado `glow-top` | Se añaden `bg-sheen` y `photo-veil` (neutros) |

Se mantienen sin cambios: logo, idioma, contenido, prohibiciones de contenido (nada de testimonios, cifras ni descuentos inventados).

## Valores medidos en la referencia

| Elemento | Valor |
| --- | --- |
| Fondos | `#000` / `#FFF` alternados |
| Padding de sección | 100px vertical, 60px lateral |
| Tarjetas | radio 4px; `#0D0D0D` en oscuro, `#F5F5F5` en claro |
| Vidrio | `rgba(255,255,255,.1)`, `blur(30px)`, sombra en capas |
| Botones | píldora (radio 1000px), blancos en oscuro, negros en claro |
| Titulares | Clash Grotesk 600 mayúsculas; h2 60px, display 80–100px; 2.ª línea al 50 % |
| Cuerpo | Inter Display 500, 16/24, +0.16px |
| Eyebrows | mono 12px, mayúsculas, 50 % |
| Menú | números mono en superíndice 01–04 |

Capturas: `referencia/01-1440.jpg` … `13-1440.jpg`.

## Tabla de mapeo

| Elemento de la referencia | Destino en NexoBite | Archivos | Contenido que lo alimenta |
| --- | --- | --- | --- |
| Tokens, fuentes, radios | Sistema global | `app/globals.css`, `app/layout.tsx`, `public/fonts/clash-grotesk/` | — |
| Botones píldora | `Button` | `components/ui/button.tsx` (+ se quitan `rounded-sm` sueltos) | — |
| Tarjetas sin borde | `Card` | `components/ui/card.tsx` | — |
| Contenedor 1440 / 60px | `Container` | `components/container.tsx` | — |
| Nav con números + roll | Header | `components/header.tsx`, `brand-logo.tsx` | Menús existentes del header |
| Hero fotográfico | Hero de la home | `components/home/home-hero.tsx`, `project-track.tsx` | Textos y CTAs actuales del hero |
| Intro: tarjeta blanca sobre paisaje | Encabezado de `[01] SOLUCIONES` | `components/home/solutions-list.tsx` | h2 y párrafo actuales |
| Servicios: tarjetas apiladas | Lista de soluciones | `solutions-list.tsx` | `lib/services.ts` |
| "Why choose us" (tarjetas claras) | `[02] ¿QUÉ NECESITAS RESOLVER?` | `challenges-section.tsx` | 6 retos actuales |
| Impact (fondo foto, cifras) | `[03] COSTO DEL TRABAJO MANUAL` | `manual-cost-calculator.tsx` | Calculadora (cifras del visitante) |
| Proceso / tarjetas claras | `[04] CÓMO TRABAJAMOS` | `how-we-work.tsx` | 4 pasos actuales |
| Pricing en vidrio | `[04] PLANES` de `/plataforma` | `pricing-section.tsx`, `plan-charts.tsx` | `lib/plans.ts` |
| FAQ en dos columnas | FAQ | `faq-section.tsx` | `lib/faqs.ts` |
| Contacto: tarjeta blanca sobre foto | `[07] HABLEMOS` | `cta-section.tsx`, `lead-form.tsx` | WhatsApp y formulario actuales |
| Footer con enlaces grandes y palabra gigante | Footer | `footer.tsx` | Enlaces y datos de `site-config` |
| Estilo general (titulares, tarjetas, vidrio) | `/plataforma` | `platform-hero.tsx`, `platform-problem.tsx`, `platform-flow.tsx`, `product-demo.tsx`, `hero-chat.tsx` | Contenido actual |
| Estilo general | Soluciones | `service-page.tsx`, `service-mockups.tsx` | `lib/services.ts` |
| Estilo general | Legales | `app/politica-de-privacidad/page.tsx`, `app/condiciones-del-servicio/page.tsx` | Texto legal actual |
| Work grid (proyectos) | **Sin destino** | — | `lib/cases.ts` vacío |
| Testimonios | **Sin destino** | — | No hay testimonios reales |
| Contadores de impacto | **Sin destino** | — | No hay cifras reales |
| Blog | **Sin destino** | — | No hay blog |
| Logos de clientes / premios | **Sin destino** | — | No hay datos |

## Inventario de animaciones

| Animación en la referencia | Disparador | Implementación en NexoBite | Estado |
| --- | --- | --- | --- |
| Letras que ruedan en enlaces | hover | `.roll` (text-shadow + translateY, 400ms) en header y footer | Hecha |
| Entrada del hero en cascada | carga | `.intro` + `rise-lg` (900ms, 120ms de retraso) | Hecha, salvo el h1 (LCP) |
| Tarjetas de servicios apiladas | scroll | `lg:sticky` con `top` escalonado | Hecha |
| Zoom de imagen en tarjetas | hover | `.zoom-media` (scale 1.04, 900ms) | Hecha |
| Aparición de secciones | scroll | `AnimatedSection` + `.stagger` existentes | Se mantiene |
| Contadores numéricos | scroll | — | Omitida: no hay cifras reales |
| Acordeón FAQ con `+` que gira | clic | `details` + rotación 45° | Hecha |
| Carrusel de testimonios | tiempo | — | Omitida (sin destino) |

Todas respetan `prefers-reduced-motion`.

## Huecos sin contenido

Los bloques de proyectos, testimonios, impacto, blog, logos de clientes y premios no se construyeron porque NexoBite no tiene ese contenido y está prohibido inventarlo. `CasesSection` y `TeamSection` ya tienen el estilo nuevo y aparecerán cuando `lib/cases.ts` y `lib/team.ts` tengan datos.

Las fotos que faltan están en [`IMAGENES-PENDIENTES.md`](IMAGENES-PENDIENTES.md).

## Verificación

- **Contenido:** `node docs/clones/operatorx/snapshot-contenido.mjs <dir>` sobre las 8 rutas. Texto visible, enlaces, eventos de analítica y SEO (título, metas, JSON-LD) son idénticos a `contenido-antes/` tras normalizar espacios.
- `pnpm lint`: sin errores. `pnpm build`: correcto (20 páginas).
- Navegador: home, `/plataforma`, soluciones y legales revisadas a 1440px; home a 1920px; las 8 rutas sin scroll horizontal a 375px.

## Diferencias visuales conocidas

- Sin fotos, los heroes y fondos muestran degradados neutros: la mayor distancia con la referencia hasta que lleguen las imágenes.
- Los textos de NexoBite son más largos que los de la plantilla, así que algunos titulares ocupan más líneas.
- La referencia no fija el header; aquí se mantiene fijo (con fondo al hacer scroll) porque la navegación por secciones ya existía.
- Las imágenes OG siguen con el estilo anterior.
