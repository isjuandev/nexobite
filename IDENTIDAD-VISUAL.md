# IDENTIDAD VISUAL — NexoBite (Sistema "Instrumento" v6.1)

> Documento de marca. Describe lo que hoy se ve en el sitio (`www.nexobite.com`), verificado contra el código (`app/globals.css`, `components/`) y el sitio en ejecución. El detalle técnico de implementación está en [`DESIGN.MD`](DESIGN.MD).

## Concepto visual

**NexoBite** es una empresa de soluciones tecnológicas: entiende el reto de cada empresa y construye la solución (software a la medida, páginas web, automatización e IA, integraciones). Su producto propio, la Plataforma NexoBite, atiende WhatsApp y ordena a los clientes. La marca proyecta la estética de un **instrumento**: sobria, precisa y clara, pensada para dueños y gerentes que quieren vender y operar mejor sin complicarse.

Frase de marca: **"Entendemos tu reto. Construimos la solución."**

Reglas fundamentales:

- **Modo oscuro exclusivo**, con una paleta calibrada de alto contraste.
- **Bordes ultrafinos de 1px** para estructurar tarjetas, tablas y divisores.
- **Verde señal** como color de acción y estado operativo.
- **Cobre** como acento de atención y dato, y como firma de marca en los corchetes `.instrument`.
- **Producto a la vista:** simuladores y maquetas reales en lugar de ilustraciones abstractas.
- **Lenguaje sin tecnicismos:** se habla de retos y resultados: atender, ordenar, vender, operar mejor.
- **Vocabulario:** *solución*, *reto*, *diagnóstico gratis*, *a la medida*, *acompañamiento*, *empresa*. Evitamos *paquete*, *chatbot barato*, *revolucionario* y las promesas de cifras que no podemos demostrar.

### Qué dejamos atrás
La identidad descarta los clichés de "IA": robots, cerebros digitales, redes neuronales, neón difuso, campos de partículas y telemetría ficticia de servidores. La historia visual es el método de trabajo:

`Tu reto → Diagnóstico gratis → Solución a la medida → Acompañamiento`

En la página de la plataforma, el flujo comercial: `Web que capta → Asistente de WhatsApp que atiende y califica → Pantalla donde el equipo opera → Cierre de venta`.

---

## Logotipo

- Marca **Nexobite**: monograma "N" con un punto de cobre y el nombre en Plus Jakarta Sans.
- Archivos oficiales en `public/`: `logo-mark-dark.svg` (el que usa el sitio, componente `BrandLogo`), `logo-mark-light.svg`, y `nexobite-logo.png`.
- Imágenes para redes sociales (Open Graph y Twitter): se generan en código, no hay PNG estático. Plantilla en `app/_og/og-template.tsx` (fondo `paper`, logomarca, etiqueta mono en cobre, título con frase final en `signal`); `app/opengraph-image.tsx` (home), `app/plataforma/opengraph-image.tsx`, `app/soluciones/[slug]/opengraph-image.tsx` (una por solución, desde `lib/services.ts`) y una por cada página legal. Las fuentes TTF que usa están en `app/_og/fonts/`.
- No recolorear, deformar ni añadir efectos a los logotipos.

---

## Paleta de colores oficial (modo oscuro)

Cada token tiene un propósito operativo. Los valores son los definidos en `app/globals.css`.

### Superficie y tinta

| Rol | Variable CSS | Valor | Uso principal |
| --- | --- | --- | --- |
| **Papel / Canvas** | `--paper` | `#0E1013` | Fondo general del sitio — grafito casi negro |
| **Card / Superficie** | `--card` | `#16191D` | Tarjetas, paneles, simuladores y botón secundario |
| **Neutro** | `--secondary` / `--muted` | `#1E2227` | Fondos neutros de componentes |
| **Línea fina** | `--line` | `#262B31` | Borde estructural de 1px y divisores |
| **Línea fuerte** | `--line-strong` | `#383E46` | Bordes de botones outline, badges neutros y separadores |
| **Tinta principal** | `--ink` | `#EDEFF2` | Titulares y cifras — máxima legibilidad |
| **Tinta secundaria** | `--ink-soft` | `#B4BAC3` | Párrafos y descripciones |
| **Tinta atenuada** | `--ink-mute` | `#78808C` | Metadatos, etiquetas y microcopy |

### Acentos

| Rol | Variable CSS | Valor | Uso principal |
| --- | --- | --- | --- |
| **Verde señal** | `--signal` | `#1C8A76` | CTAs, estado activo, checks, palabra destacada de titulares, foco |
| **Verde señal profundo** | `--signal-deep` | `#146E5E` | Hover de botones verdes |
| **Verde señal suave** | `--signal-soft` | `#142824` | Burbujas del asistente, badges activos |
| **Cobre** | `--copper` | `#D6924E` | Cuellos de botella, plazos, chips de plan, corchetes `.instrument` |
| **Cobre suave** | `--copper-soft` | `#2E2216` | Fondo de chips y badges de cobre |
| **Alerta** | `--alert` | `#B23A34` | Cruces de la operación manual, acciones destructivas |
| **Alerta suave** | `--alert-soft` | `#381A18` | Fondo de estados de error |
| **Ámbar** | `--amber` / `--amber-soft` | `#C79A2E` / `#382C14` | Advertencias |

> Los tokens `paper-deep`, `card-hover`, `signal-hover` y `copper-deep` de versiones anteriores ya no forman parte del sistema.

### Proporción de uso
Predominan el carbón y las tintas neutras; el verde señal se reserva para lo accionable y confirmado; el cobre, para lo que merece atención. Ningún acento debe ocupar superficies grandes.

---

## Tipografía oficial

| Uso | Fuente | Clase | Detalle |
| --- | --- | --- | --- |
| **Titulares** | Plus Jakarta Sans | `font-sans` / `font-display` | h1 54px bold; h2 36px semibold; h3 16px semibold; tracking -0.015em a -0.025em |
| **Cuerpo** | Plus Jakarta Sans | `font-sans` | 16px, regular, interlineado 1.5, color `ink-soft` |
| **Precios** | Plus Jakarta Sans extrabold | `font-display font-extrabold tnum` | 30–36px, números tabulares |
| **Etiquetas técnicas** | JetBrains Mono | `font-mono` | Eyebrows, badges, chips, plazos, mensualidad, timestamps (10–11px) |

### Números
Usar `.tnum` (`font-variant-numeric: tabular-nums`) en precios (`$1.190.000`, `$1.890.000`, `$3.490.000`), mensualidades, plazos y porcentajes para que las cifras queden alineadas.

### Énfasis en titulares
Cada titular de sección cierra con una frase de color: **verde señal** en casi todo el sitio y **cobre** en la sección de problemas ("depende de responder a mano").

---

## Componentes y signos de identidad

### 1. Corchetes de calibración (`.instrument`)
Dos corchetes de cobre (esquina superior izquierda e inferior derecha) de **12px de brazo y 2px de grosor** sobre una tarjeta con borde fino.

Úsalos solo en el elemento de mayor jerarquía de cada vista:
1. La tarjeta del método de trabajo en el Hero de la home y el simulador de chat del Hero de `/plataforma`.
2. La tarjeta del plan recomendado (`Plan Sales`).
3. En páginas internas (propuesta comercial, contacto de condiciones del servicio), el plan u opción destacada.

### 2. Interfaces de producto (mockups)
- **Tu proyecto con NexoBite** (Hero de la home): las 4 etapas del método se marcan en secuencia, una sola vez.
- **Simulador de WhatsApp** (Hero y Demo de `/plataforma`, y sección *Producto propio* de la home): cabecera de estado, timestamps, mensaje del cliente en superficie `card`, respuestas del asistente en `signal-soft`, opciones rápidas y pie `TODO CONECTADO / HECHO AUTOMÁTICAMENTE`. Los mensajes llegan en secuencia con puntos de *escribiendo…*, una sola vez.
- **Franja "Tu pantalla de control"** (Demo): al terminar la conversación aparece el registro que queda en el panel (cliente, cita o seguimiento).
- Toda maqueta lleva la leyenda "Ejemplo ilustrativo" o "Maqueta ilustrativa".

### 3. Gráficos explicativos
- **Línea de tiempo de una venta** (sección "El problema"): el mismo mensaje atendido a mano (pista discontinua en rojo alerta) y con NexoBite (tramo corto en verde señal), con un eje proporcional al tiempo.
- **Diagrama de flujo** (sección "Cómo funciona"): cajas con borde de 1px unidas por flechas finas; la etapa del asistente en `signal-soft` y la decisión con borde cobre.
- **Gráficos de planes**: barras finas con extremos de 4px, verde señal para el pago único y cobre para las mensualidades, cifras en mono y siempre con datos reales de `lib/plans.ts`.
- Se usan solo datos reales o ejemplos marcados como tales; nunca estadísticas inventadas.

### 4. Badges de estado (`.badge`)
Pequeñas etiquetas mono con punto de color:
- `b-active` / `b-completed`: verde señal (`Contesta de noche y fines de semana`, `Detecta quién sí quiere comprar`).
- `b-waiting`: neutro (`Funciona con tu número actual`).

### 5. Eyebrows (`.eyebrow`)
Prefijo de sección en mono, verde señal, con una línea de 14px y numeración: `01 · EL PROBLEMA`, `02 · CÓMO FUNCIONA`, `04 · PLANES`, `07 · HABLEMOS`.

### 6. Etiquetas de proceso
Pasos numerados en mono (`PASO 01–03`) en una franja de 3 columnas, con el plazo real de los planes.

### 7. Botones
- **Radio:** 4px (`rounded-sm`); nunca píldora.
- **`signal`:** fondo `#1C8A76`, texto `#0E1013` semibold, hover `#146E5E`; icono `FaWhatsapp` o `FaArrowRight`.
- **`outline`:** fondo `card`, borde `#383E46`, texto `#EDEFF2`; hover con borde `#EDEFF2`.
- **`default`:** fondo `#EDEFF2` con texto `#0E1013`; hover a verde profundo.

### 8. Header y chat
- Header flotante de barra fina con logo, navegación, `Iniciar sesión` y el CTA `Revisión Gratis`.
- Botón de chat circular de 56px en la esquina inferior derecha, en verde señal con icono blanco.

---

## Reglas de la marca

### Hacer
- Mantener el sitio en modo oscuro (`<html className="dark">`).
- Estructurar con líneas de 1px (`border-line`).
- Usar `.tnum` en precios, plazos y porcentajes.
- Mostrar precios netos en COP, separando implementación única y mensualidad, sin tachaduras.
- Reservar `.instrument` para el elemento principal de cada vista.
- Mostrar producto real (simuladores y maquetas) en lugar de arte decorativo.
- Conservar los logotipos SVG sin alteraciones.
- Escribir en lenguaje claro, sin tecnicismos.

### No hacer
- No implementar modo claro ni selector de tema.
- No usar gráficos de "hype de IA" (robots, cerebros, redes neuronales, circuitos).
- No usar campos de partículas ni animaciones decorativas continuas.
- No mostrar telemetría ficticia de backend (`p95`, `tenant_id`) como argumento comercial.
- No usar botones tipo píldora.
- No usar gradientes estridentes ni halos de neón.
- No inventar testimonios ni descuentos: los testimonios se publican solo con casos reales validados.

---

**Versión:** 6.1 (sincronizada con el código el 2026-10-15)
**Sistema:** Modo oscuro exclusivo · Next.js 16 + Tailwind CSS v4
**Autor:** NexoBite DIGITAL
