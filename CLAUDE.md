# CLAUDE.md

Sitio comercial de **NexoBite**, empresa colombiana de soluciones tecnológicas (software a la medida, páginas web, automatización e IA, integraciones) con un producto propio: la Plataforma NexoBite para WhatsApp. Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui + Radix · pnpm. Despliegue en Vercel.

## Comandos

```bash
pnpm install       # dependencias
pnpm dev           # http://localhost:3000
pnpm lint          # ESLint
pnpm build         # build de producción (valida tipos)
pnpm analyze       # build con análisis del bundle
```

No hay pruebas automáticas: antes de dar un cambio por terminado, ejecuta `pnpm lint` y `pnpm build`, y revisa la página en el navegador (escritorio y 375px).

## Documentos de referencia (léelos antes de tocar UI)

- `DESIGN.MD`: sistema de diseño "Operaciones" (tokens, tipografía, componentes, prohibiciones). Es la fuente de verdad técnica.
- `IDENTIDAD-VISUAL.md`: guía de marca.
- `README.md`: visión general, entorno y estructura.
- `docs/REPORTE-VINCULACION-SAAS.md`: relación entre esta landing y NexoBite SaaS.
- `docs/PLAN-REPOSICIONAMIENTO-SOLUCIONES.md`: posicionamiento como empresa de soluciones (voz, contenido, marketing, pendientes).

**Regla de sincronización:** si cambias un token, un componente base o un patrón visual, actualiza `DESIGN.MD` (y `IDENTIDAD-VISUAL.md` si afecta la marca) en el mismo commit.

## Reglas de diseño (resumen)

- Sistema **"Estudio"** (adaptado de OperatorX): secciones que alternan negro (por defecto) y blanco (`.tone-light`, que invierte los tokens dentro de la sección). No hay selector de tema.
- Usa los tokens de `app/globals.css` (`bg-paper`, `bg-card`, `border-line`, `text-ink`, `text-ink-soft`, `text-ink-mute`, `signal`, `signal-deep`, `on-signal`, `alert`). No escribas hex sueltos en componentes.
- Un solo acento: el naranja de la logomarca (`signal`, `#FF7400`), con texto negro encima (`text-on-signal`) en etiquetas e insignias; los CTAs de WhatsApp (variante `signal`) y los íconos redondos con hover van en blanco. Nunca como texto sobre blanco. Fuentes: Clash Grotesk (titulares), Inter (cuerpo), Geist Mono (etiquetas).
- Botones píldora (`rounded-full`, base de `button.tsx`). Variante `signal` para CTAs de WhatsApp; `default` (blanco en oscuro, negro en claro) para el resto.
- Tarjetas `bg-card` con radio de 4px y sin borde; bordes de 1px solo en divisores. `.glass` para paneles sobre fondos oscuros o fotos.
- Titulares en Clash 600 mayúsculas con `.display-1` (h1 de la home) y `.display-2` (h2 de sección); la frase final del h2 en `.accent-dim`. Eyebrows `[0N] TEXTO`.
- Precios y cifras con `.tnum`; precios de planes en `font-display font-bold`; etiquetas en `font-mono` con `text-micro` (10px) o `text-label` (12px).
- Fotos con `PhotoSlot` y `lib/visual-assets.ts` (fondo neutro mientras `src` sea `null`; pendientes en `docs/clones/operatorx/IMAGENES-PENDIENTES.md`).
- Prohibido: robots/cerebros/circuitos, canvas de partículas, telemetría falsa (`p95`, `tenant_id`), precios tachados, gradientes estridentes o neón, testimonios o cifras inventadas.
- Se muestra producto real (simuladores, maquetas) en lugar de ilustraciones abstractas.

## Contenido y copy

- Todo el texto del sitio va en **español de Colombia**, en lenguaje claro y sin tecnicismos (retos y resultados: atender, ordenar, vender). La empresa vende **soluciones**; la plataforma es un producto más, no el centro de la home.
- Los CTAs terminan en WhatsApp (`siteConfig.contact.whatsappUrl`) con mensaje precargado; el CTA general es el **diagnóstico gratis**. Los datos de contacto y URLs viven en `lib/site-config.ts`; no los repitas en componentes.
- Planes y precios (COP) de la plataforma viven en el SaaS: `getPlans()` (`lib/plans.server.ts`) lee `GET /public/plans` cada hora y, si falla, usa `fallbackPlans` de `lib/plans.ts`. Los muestra `components/pricing-section.tsx` en `/plataforma`, y las FAQ salen de `buildPlatformFaqs(plans)`. Al 2026-12-13: Start $790.000 + $149.000/mes, Sales $1.490.000 + $249.000/mes, Scale $2.490.000 + $449.000/mes; la página web es un adicional. Si cambian en el SaaS, actualiza el respaldo de `lib/plans.ts`, README y `DESIGN.MD`. Las soluciones a la medida no tienen precio publicado: se cotizan tras el diagnóstico.
- Las FAQ viven en `lib/faqs.ts` (`companyFaqs` para la home, `faqs` para la plataforma) y alimentan tanto la UI como el JSON-LD.
- No inventes testimonios, casos, clientes, equipo, cifras ni descuentos. `CasesSection` y `TeamSection` devuelven `null` mientras `lib/cases.ts` y `lib/team.ts` estén vacíos.

## Estructura clave

- `app/page.tsx`: home de soluciones (secciones en `components/home/`); numera los eyebrows según las secciones visibles.
- `app/plataforma`: página de la Plataforma NexoBite (hero, problema, flujo, demo, planes). `ProductDemo` y `PricingSection` se cargan con `dynamic`.
- `app/soluciones/[slug]`: las 4 páginas de solución salen de `lib/services.ts` + `components/service-page.tsx`. Para añadir o editar una solución, cambia solo `lib/services.ts` (y la maqueta en `service-mockups.tsx` si hace falta). Están indexadas y en el sitemap; `/servicios/*` redirige con 301 desde `next.config.ts`.
- `app/propuesta-template`: plantilla de propuesta; no indexada.
- `app/propuestas/[cliente]`: propuestas a medida (hoy `la-guaca`), `noindex` y excluidas en `robots.ts`. **Tienen estilo propio, exento de las reglas de diseño de arriba** (ver `DESIGN.MD`), pero con los colores de marca. El contenido está en `deck.html`; los activos del cliente, en `public/propuestas/`.
- `app/api/leads/route.ts`: recibe leads → webhook de n8n firmado con HMAC v2 (`lib/hmac.ts`). Requiere `N8N_LEAD_WEBHOOK_URL` y `N8N_LEAD_WEBHOOK_SECRET` en `.env.local` (nunca los subas al repo).
- `components/chatbot-widget.tsx`: widget de chat del SaaS; inyecta estilos en su Shadow DOM.  No se carga en rutas `/propuesta*`.
- `components/animated-section.tsx`: fade-in al hacer scroll (respeta `prefers-reduced-motion`).
- `components/ui/`: solo `button` y `card` (shadcn adaptados). Añade componentes nuevos con los tokens del sistema.

## Convenciones de código

- Alias `@/` para imports. Server Components por defecto; `"use client"` solo cuando haga falta (estado, efectos, eventos).
- Estilos con Tailwind y `cn()` (`lib/utils.ts`); evita CSS nuevo en `globals.css` salvo tokens o utilidades de identidad reutilizables.
- Eventos de analítica con el atributo `data-analytics-event` (los recoge `ConversionTracker`).
- Una sección nueva sigue el patrón existente: `section` con `id` si se enlaza desde el header, `Container`, eyebrow numerado, h2 con frase final de color y contenido dentro de `AnimatedSection`.
- Commits en español con prefijo convencional (`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`).

## Skills del repo

Instalados con `npx skills` en `.agents/skills/` (enlazados desde `.claude/skills/`): `ui-ux-pro-max`, `frontend-design` y la colección de `emilkowalski/skills` (animación, `emil-design-eng`, `break-ui`, `mobile-native`, etc.). Úsalos para diseñar secciones y animaciones, respetando siempre las reglas de `DESIGN.MD`: si un skill sugiere algo que las contradice (tema claro, gradientes, partículas), gana `DESIGN.MD`.

Skill propia: `clone-website` (`.agents/skills/clone-website/`) clona **solo el aspecto visual** de una web de referencia (elemento, componente, sección, página o sitio entero) y lo aplica sobre el sitio actual, sin tocar textos, datos, enlaces, CTAs, formularios, SEO ni analítica. Antes de construir lista los conflictos con `DESIGN.MD` y pide decidir entre traducir la referencia al sistema o adoptarla y actualizar `DESIGN.MD` en el mismo commit. Brief y línea base de contenido en `docs/clones/<slug>/`.
