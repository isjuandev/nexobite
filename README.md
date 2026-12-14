# NexoBite

Sitio comercial de **NexoBite**, empresa colombiana de soluciones tecnológicas: software a la medida, páginas web, automatización e IA e integraciones. También presenta su producto propio, la **Plataforma NexoBite** (NexoBite SaaS: panel, bot multi-agente y widget de chat) en `/plataforma`, monta el propio chat de NexoBite y lleva al visitante a un diagnóstico gratuito por WhatsApp. Construido con **Next.js 16**, **React 19** y **Tailwind CSS 4**, desplegado en Vercel (`www.nexobite.com`).

## Sobre el proyecto

El sitio está orientado a conversión: el visitante pasa de "ver qué hace la agencia" a "iniciar una conversación comercial" en el menor número de pasos. La oferta son **soluciones a la medida** (cotizadas tras un diagnóstico gratuito) y la **Plataforma NexoBite**, con planes publicados e implementación incluida (no es autoservicio).

Todo CTA termina en WhatsApp (`wa.me/+573009459026`, con mensaje precargado según el plan elegido). Como alternativa, el widget de chat del SaaS está montado en todas las páginas y los leads se envían firmados a n8n.

La copy está escrita en lenguaje sin tecnicismos, pensada para dueños de negocio, no para perfiles técnicos.

## Características

- **Home de soluciones** (`/`): Hero fotográfico, Soluciones, ¿Qué necesitas resolver?, Calculadora del trabajo manual, Cómo trabajamos, Casos (ocultos hasta tener casos reales con permiso), Producto propio, Equipo (oculto hasta tener fotos reales), FAQ y contacto.
- **Plataforma NexoBite** (`/plataforma`): Hero (simulador de WhatsApp), El problema, Cómo funciona, Demo, Planes, FAQ y CTA.
- **4 páginas de solución** optimizadas para SEO, generadas desde una plantilla (`/soluciones/[slug]`): `software-a-medida`, `paginas-web-para-empresas`, `automatizacion-e-ia` e `integracion-de-herramientas`. Cada una tiene Hero fotográfico, problema, qué incluye, proceso, cotización, FAQ, CTA y JSON-LD. Las URL antiguas `/servicios/*` redirigen de forma permanente.
- **Planes Start / Sales / Scale**, con implementación y mensualidad en COP y conexión oficial de WhatsApp a través de Meta. Se leen del SaaS (`GET /public/plans`, revalidado cada hora, en `lib/plans.server.ts`); si la API no responde se usa el respaldo de `lib/plans.ts`. Valores al 2026-12-13:

  | Plan | Para qué | Implementación | Mensualidad | Entrega |
  | --- | --- | --- | --- | --- |
  | Start | Que ningún cliente se quede sin respuesta | $790.000 | $149.000 | 5–7 días |
  | Sales (recomendado) | Que cada chat termine en una cita | $1.490.000 | $249.000 | 10–14 días |
  | Scale | Que tu equipo venda más con menos esfuerzo | $2.490.000 | $449.000 | 15–20 días |

  La página web ya no forma parte de Scale: es un adicional que se cotiza (`/soluciones/paginas-web-para-empresas`). La URL de la API se cambia con `NEXT_PUBLIC_SAAS_API_URL`.

- **Widget de chat NexoBite** (OmniChat) montado en el layout, con tenant `nexobite` y estilos propios inyectados en su Shadow DOM.
- **Captura de leads** vía `POST /api/leads` → webhook de n8n, con honeypot, límite por IP, timeout y **firma HMAC v2**.
- **Analítica de conversiones**: `ConversionTracker` registra los eventos `data-analytics-event` en Vercel Analytics y propaga los UTM a los mensajes de WhatsApp. Además se usa Vercel Speed Insights.
- **SEO técnico**: metadatos por ruta en `lib/metadata.ts`, `sitemap.xml`, `robots.txt`, JSON-LD (schema markup), Open Graph y Twitter, FAQ renderizado en servidor, cabeceras de seguridad y optimizaciones de LCP móvil.
- **Plantilla de propuestas comerciales** (`/propuesta-template`, no indexada) y páginas legales (privacidad y condiciones del servicio).
- **Identidad "Estudio"** (adaptada de la plantilla OperatorX): secciones que alternan negro y blanco, un solo acento naranja `#FF7400` (el del logo), botones píldora, titulares en Clash Grotesk mayúsculas, Inter y Geist Mono.

## Stack tecnológico

| Capa | Tecnología |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Estilos | Tailwind CSS 4, tailwindcss-animate / tw-animate-css, shadcn/ui + Radix UI |
| Componentes | Embla Carousel, React Icons, CVA + Tailwind Merge |
| API | Next.js Route Handlers (`app/api/leads`) |
| Integraciones | n8n (leads), NexoBite SaaS (widget y panel), WhatsApp |
| Analítica | Vercel Analytics y Speed Insights |
| Despliegue | Vercel |
| Package manager | pnpm |

`package.json` declara además dependencias disponibles para usos futuros (react-hook-form, zod, recharts, sonner, vaul, date-fns, etc.).

## Estructura del proyecto

```
app/
├── api/leads/route.ts                      # Captura de leads → n8n (firmada con HMAC)
├── soluciones/[slug]/page.tsx              # Plantilla de las 4 páginas de solución
├── plataforma/page.tsx                     # Página de la Plataforma NexoBite (planes y demo)
├── condiciones-del-servicio/               # Página legal
├── politica-de-privacidad/                 # Página legal
├── propuesta-template/                     # Plantilla de propuesta comercial
├── propuestas/la-guaca/                    # Propuesta a medida para un cliente (noindex)
├── layout.tsx                              # Layout raíz (SEO, fuentes, analytics, widget)
├── page.tsx                                # Home de soluciones
├── robots.ts / sitemap.ts                  # robots.txt y sitemap.xml
components/
├── ui/                                     # Botones y cards (shadcn/ui)
├── home/                                   # Secciones de la home (hero, soluciones, retos, método, casos, equipo, plataforma)
├── platform-hero / platform-benefits / platform-steps  # Secciones de /plataforma
├── hero-chat.tsx / chat-sequence.tsx       # Simulador de WhatsApp y secuencias de mensajes
├── product-demo.tsx                        # Demo interactiva (carga diferida)
├── pricing-section.tsx                     # Planes y conexión oficial de WhatsApp (carga diferida)
├── service-page.tsx / service-mockups.tsx  # Plantilla y maquetas de las páginas de solución
├── faq-section.tsx / cta-section.tsx
├── chatbot-widget.tsx                      # Widget OmniChat + overrides de Shadow DOM
├── conversion-tracker.tsx                  # Eventos de conversión y UTM
├── schema-markup.tsx                       # Datos estructurados JSON-LD
├── lead-form.tsx                           # Formulario alterno → /api/leads
├── animated-section / container / brand-logo
└── header.tsx / footer.tsx
lib/
├── site-config.ts                          # Datos oficiales de contacto y URLs (NAP)
├── faqs.ts                                 # Preguntas de la empresa (companyFaqs) y de la plataforma (faqs)
├── services.ts                             # Contenido de las 4 páginas de solución
├── cases.ts / team.ts                      # Casos y equipo reales (vacíos = sección oculta)
├── plans.ts                                # Planes y precios en COP (fuente única)
├── analytics.ts                            # Eventos y atribución UTM
├── hmac.ts                                 # Firma HMAC v2 de peticiones a n8n
└── utils.ts                                # cn() y utilidades
docs/REPORTE-VINCULACION-SAAS.md            # Análisis de vinculación landing ↔ SaaS
docs/PLAN-REPOSICIONAMIENTO-SOLUCIONES.md    # Plan de marca, contenido y marketing como empresa de soluciones
public/                                     # Logomarcas y fuentes (las imágenes OG se generan en app/_og)
.agents/skills/ · .claude/skills/           # Skills de diseño y UI para agentes (ver abajo)
```

## Configuración de entorno

Crea un `.env.local` (ignorado por git) con:

```bash
N8N_LEAD_WEBHOOK_URL=https://n8n.nexobite.com/webhook/landing/leads
# Mismo valor que N8N_INTERNAL_WEBHOOK_KEY del SaaS: firma cada lead (HMAC v2) para que n8n lo acepte
N8N_LEAD_WEBHOOK_SECRET=
```

Si falta alguna de las dos variables, `/api/leads` responde `500` con un mensaje claro. Cada envío incluye las cabeceras `x-timestamp` y `x-signature` (`v2=` + HMAC-SHA256 hex de `${timestamp}.${json canónico}`), idénticas a las del SaaS. El workflow de n8n (`wf-v2-landing-leads`) verifica la firma y registra el lead en el SaaS (`POST /internal/leads`).

Payload que recibe el webhook (`source` es `nexobite_chatbot_widget` o `nexobite_landing_form`):

```json
{
  "source": "nexobite_chatbot_widget",
  "createdAt": "2026-08-16T12:00:00.000Z",
  "lead": { "name": "...", "phone": "...", "email": "...", "message": "...", "business": "...", "solution": "software-a-medida" },
  "metadata": { "pageUrl": "...", "userAgent": "...", "ip": "..." }
}
```

`solution` es opcional: la línea elegida en el formulario de la home (un slug de `lib/services.ts`, `plataforma` o `no-lo-se`; cualquier otro valor llega como `null`).

Los datos de contacto, la URL del sitio y el enlace de inicio de sesión del panel (`appLoginUrl`) viven en `lib/site-config.ts`. Deben coincidir con el Perfil de Google Business para mantener la coherencia NAP del SEO local.

## Cómo empezar

Requisitos: Node.js 20+ y pnpm.

```bash
pnpm install
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Scripts disponibles

| Script | Descripción |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Build de producción |
| `pnpm start` | Servidor de producción |
| `pnpm lint` | ESLint |
| `pnpm analyze` | Build con análisis del bundle (`ANALYZE=true`) |

## Widget de chat

`components/chatbot-widget.tsx` carga `https://app.nexobite.com/widget.js` con el tenant `nexobite` y está montado en `app/layout.tsx`. Los colores del botón flotante se configuran en este componente; los del panel del chat, en el canal webchat del SaaS. Para evitar doble marco y recortes, el componente inyecta estilos dentro del Shadow DOM del widget (`#omnichat-widget-root`) y escala el panel en pantallas de poca altura.

## Plantilla de propuesta comercial

`/propuesta-template` genera propuestas por cliente. Edita los objetos `CLIENT_CONFIG`, `proposals` y `paymentOptions` al inicio de `app/propuesta-template/page.tsx` (datos del cliente, planes, precios y opciones de pago); el resto no requiere cambios. La página está excluida del sitemap.

## Skills para agentes

El repo incluye skills de diseño instalados con `npx skills` en `.agents/skills/`, enlazados desde `.claude/skills/` (el estado queda en `skills-lock.json`): `ui-ux-pro-max`, `frontend-design` y la colección de `emilkowalski/skills` (animación, `emil-design-eng`, `break-ui`, `mobile-native`, entre otros). Para actualizarlos: `npx skills@latest update`.

## Documentación de diseño

- [`IDENTIDAD-VISUAL.md`](IDENTIDAD-VISUAL.md): identidad de marca "Estudio" (v8.0), sincronizada con el código.
- [`DESIGN.MD`](DESIGN.MD): sistema de diseño y arquitectura comercial.
- [`docs/REPORTE-VINCULACION-SAAS.md`](docs/REPORTE-VINCULACION-SAAS.md): cómo se relacionan la landing y NexoBite SaaS.

## Portfolio

> **NexoBite** — Sitio comercial de una empresa colombiana de soluciones tecnológicas (software a la medida, web, automatización e integraciones) y de su plataforma SaaS de WhatsApp. Next.js 16 y Tailwind CSS 4 con home de soluciones, páginas de solución, página de producto con planes en COP y SEO completo (sitemap, JSON-LD, Open Graph, FAQ SSR). Integra el widget de chat propio montado en Shadow DOM, captura de leads firmados con HMAC hacia n8n, CTAs a WhatsApp con atribución UTM y analítica de conversiones. Identidad "Estudio": secciones en blanco y negro, un solo acento naranja, titulares en Clash Grotesk mayúsculas, botones píldora y una calculadora del costo del trabajo manual.

La [guía de SEO y medición](docs/SEO-Y-MEDICION.md) reúne las búsquedas objetivo y las comprobaciones posteriores a la publicación.
