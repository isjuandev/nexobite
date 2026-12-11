# IDENTIDAD VISUAL — NexoBite (Sistema "Operaciones" v7.0)

> Documento de marca. Describe lo que hoy se ve en el sitio (`www.nexobite.com`), verificado contra el código (`app/globals.css`, `components/`) y el sitio en ejecución. El detalle técnico de implementación está en [`DESIGN.MD`](DESIGN.MD). Desde el 2026-12-11 reemplaza a la identidad "Instrumento" (verde señal y cobre).

## Concepto visual

**NexoBite** es una empresa de soluciones tecnológicas: entiende el reto de cada empresa y construye la solución (software a la medida, páginas web, automatización e IA, integraciones). Su producto propio, la Plataforma NexoBite, atiende WhatsApp y ordena a los clientes. La marca proyecta un **taller de operaciones**: el lugar donde se construyen los sistemas que hacen funcionar una empresa. Negro cálido, un solo acento vivo, titulares muy grandes y datos que el visitante puede tocar.

Frase de marca: **"Entendemos tu reto. Construimos la solución."**

Reglas fundamentales:

- **Modo oscuro exclusivo**, sobre un negro cálido (no azulado).
- **Un solo acento: el naranja de la logomarca** (`#FF7400`). Todo lo demás es neutro.
- **Titulares enormes** con tracking muy cerrado: la frase es la imagen.
- **Bordes de 1px** para estructurar tarjetas, tablas y divisores.
- **Datos a la vista:** calculadoras, simuladores y maquetas reales en lugar de ilustraciones. Las cifras las pone el visitante o salen de datos reales.
- **Lenguaje sin tecnicismos:** se habla de retos y resultados: atender, ordenar, vender, operar mejor.
- **Vocabulario:** *solución*, *reto*, *diagnóstico gratis*, *a la medida*, *acompañamiento*, *empresa*. Evitamos *paquete*, *chatbot barato*, *revolucionario* y las promesas de cifras que no podemos demostrar.

### Qué dejamos atrás
La identidad descarta los clichés de "IA": robots, cerebros digitales, redes neuronales, neón difuso, campos de partículas y telemetría ficticia de servidores. La historia visual es el método de trabajo:

`Tu reto → Diagnóstico gratis → Solución a la medida → Acompañamiento`

En la página de la plataforma, el flujo comercial: `Web que capta → Asistente de WhatsApp que atiende y califica → Pantalla donde el equipo opera → Cierre de venta`.

---

## Logotipo

- Marca **Nexobite**: monograma "N" con un punto naranja (`#FF7400`), que es el origen del acento de toda la identidad. El logotipo no cambió con la v7.
- Archivos oficiales en `public/`: `logo-mark-dark.svg` (el que usa el sitio, componente `BrandLogo`), `logo-mark-light.svg`, y `nexobite-logo.png`.
- Imágenes para redes sociales (Open Graph y Twitter): se generan en código, no hay PNG estático. Plantilla en `app/_og/og-template.tsx` (fondo `paper` con luz naranja arriba, logomarca, etiqueta mono con cuadro naranja, título grande con frase final en naranja); `app/opengraph-image.tsx` (home), `app/plataforma/opengraph-image.tsx`, `app/soluciones/[slug]/opengraph-image.tsx` (una por solución, desde `lib/services.ts`) y una por cada página legal. Las fuentes TTF que usa están en `app/_og/fonts/`.
- No recolorear, deformar ni añadir efectos a los logotipos.

---

## Paleta de colores oficial (modo oscuro)

Los valores son los definidos en `app/globals.css`. Los nombres de variable se conservan de la v6 (`signal`, `copper`) para no reescribir cada componente; su valor cambió.

### Superficie y tinta

| Rol | Variable CSS | Valor | Uso principal |
| --- | --- | --- | --- |
| **Papel / Canvas** | `--paper` | `#0C0A09` | Fondo general del sitio — negro cálido |
| **Card / Superficie** | `--card` | `#161310` | Tarjetas, paneles, simuladores |
| **Neutro** | `--secondary` / `--muted` | `#1F1A16` | Fondos neutros de componentes |
| **Línea fina** | `--line` | `#29231F` | Borde estructural de 1px y divisores |
| **Línea fuerte** | `--line-strong` | `#3B332D` | Botones outline, badges neutros, pistas de controles |
| **Tinta principal** | `--ink` | `#F5F0EA` | Titulares y cifras — blanco hueso |
| **Tinta secundaria** | `--ink-soft` | `#B8AEA4` | Párrafos, descripciones y eyebrows |
| **Tinta atenuada** | `--ink-mute` | `#7D736A` | Metadatos, etiquetas y microcopy |

### Acentos

| Rol | Variable CSS | Valor | Uso principal |
| --- | --- | --- | --- |
| **Naranja** | `--signal` | `#FF7400` | CTAs, palabra final de titulares, checks, estado activo, cuadro del eyebrow, cruces del marco, foco |
| **Naranja profundo** | `--signal-deep` | `#E05F00` | Hover de botones naranjas |
| **Naranja suave** | `--signal-soft` | `#2A1708` | Burbujas del asistente, badges activos |
| **Arena** | `--copper` | `#D9C4A6` | Dato secundario: plazos, chips de plan, frases secundarias |
| **Arena suave** | `--copper-soft` | `#221D17` | Fondo de chips arena |
| **Alerta** | `--alert` | `#E5484D` | Cruces de la operación manual, acciones destructivas |
| **Alerta suave** | `--alert-soft` | `#35181A` | Fondo de estados de error |
| **Ámbar** | `--amber` / `--amber-soft` | `#F2B441` / `#33270F` | Advertencias |

### Proporción de uso
El negro cálido y las tintas neutras ocupan casi todo. El naranja aparece poco y siempre con intención: lo que se puede hacer (CTA) y lo que importa (la palabra clave del titular, la cifra principal). La arena es un neutro con calidez, nunca un segundo acento. La única "luz" del sitio es el resplandor naranja tenue (`glow-top`) detrás de los heroes.

---

## Tipografía oficial

| Uso | Fuente | Clase | Detalle |
| --- | --- | --- | --- |
| **Titular principal** | Geist | `.display-1` | h1 de la home: hasta 96px, peso 500, interlineado 0.98, tracking -0.05em |
| **Titulares** | Geist | `.display-2` / h1 internos | h2 de sección hasta 64px; h1 de plataforma y soluciones hasta 64px; peso 500, tracking -0.045em |
| **Cuerpo** | Geist | `font-sans` | 16px, regular, interlineado 1.5, color `ink-soft` |
| **Precios** | Geist extrabold | `font-display font-extrabold tnum` | 30–36px, números tabulares |
| **Etiquetas y datos** | Geist Mono | `font-mono` | Eyebrows, badges, chips, plazos, mensualidad, timestamps (10–11px), en mayúsculas con tracking amplio |

### Números
Usar `.tnum` (`font-variant-numeric: tabular-nums`) en precios (`$1.190.000`, `$1.890.000`, `$3.490.000`), mensualidades, plazos, porcentajes y en las cifras de la calculadora.

### Énfasis en titulares
Cada titular cierra con su palabra o frase clave en **naranja**. En las secciones de problema o reto se usa **arena** para no gritar el problema más fuerte que la solución.

---

## Componentes y signos de identidad

### 1. Cruces de registro (`.instrument`)
Cuatro pequeñas cruces naranjas en las esquinas de una tarjeta con borde fino, como las marcas de registro de un plano. Úsalas solo en el elemento de mayor jerarquía de cada vista:
1. La franja *Tu proyecto con NexoBite* del Hero de la home y el simulador de chat del Hero de `/plataforma`.
2. La calculadora *¿Cuánto le cuesta a tu empresa hacerlo a mano?*.
3. La tarjeta del plan recomendado (`Plan Sales`).
4. En páginas internas (propuesta comercial, contacto de condiciones del servicio), el plan u opción destacada.

### 2. Calculadora del trabajo manual
Pieza protagonista de la home: el visitante mueve tres controles (personas, horas a la semana, costo por hora) y ve en grande las horas y el costo al año. Los datos son suyos; la nota fija aclara que es un cálculo orientativo y no una promesa de ahorro. El CTA lleva sus cifras al mensaje de WhatsApp.

### 3. Interfaces de producto (mockups)
- **Tu proyecto con NexoBite** (Hero de la home): franja horizontal con las 4 etapas del método, que se marcan en secuencia una sola vez.
- **Simulador de WhatsApp** (Hero y Demo de `/plataforma`, y sección *Producto propio* de la home): cabecera de estado, timestamps, mensaje del cliente en superficie `card`, respuestas del asistente en `signal-soft`, opciones rápidas y pie `TODO CONECTADO / HECHO AUTOMÁTICAMENTE`. Los mensajes llegan en secuencia con puntos de *escribiendo…*, una sola vez.
- **Franja "Tu pantalla de control"** (Demo): al terminar la conversación aparece el registro que queda en el panel (cliente, cita o seguimiento).
- Toda maqueta lleva la leyenda "Ejemplo ilustrativo" o "Maqueta ilustrativa".

### 4. Gráficos explicativos
- **Línea de tiempo de una venta** (sección "El problema"): el mismo mensaje atendido a mano (pista discontinua en rojo alerta) y con NexoBite (tramo corto en naranja), con un eje proporcional al tiempo.
- **Diagrama de flujo** (sección "Cómo funciona"): cajas con borde de 1px unidas por flechas finas; la etapa del asistente en `signal-soft` y la decisión con borde arena.
- **Gráficos de planes**: barras finas, naranja para el pago único y arena para las mensualidades, cifras en mono y siempre con datos reales de `lib/plans.ts`.
- Se usan solo datos reales o ejemplos marcados como tales; nunca estadísticas inventadas.

### 5. Badges de estado (`.badge`)
Pequeñas etiquetas mono con punto de color:
- `b-active` / `b-completed`: naranja (`Contesta de noche y fines de semana`, `Detecta quién sí quiere comprar`).
- `b-waiting`: neutro (`Funciona con tu número actual`).

### 6. Eyebrows (`.eyebrow`)
Prefijo de sección en mono, mayúsculas, tinta secundaria, con un cuadro naranja de 6px y el número entre corchetes: `[01] SOLUCIONES`, `[03] COSTO DEL TRABAJO MANUAL`, `[04] PLANES`.

### 7. Botones
- **Radio:** 6px (`rounded-sm`); nunca píldora.
- **`signal`:** fondo naranja `#FF7400`, texto negro cálido semibold, hover `#E05F00`; flecha `FaArrowRight` que se desplaza al pasar el cursor.
- **`outline`:** transparente, borde `line-strong`, texto `ink`; hover con borde `ink` y fondo `card`.
- **`default`:** fondo `ink` con texto negro; hover a naranja.
- **Tamaño grande:** 48px de alto, 15px.

### 8. Header y chat
- Header flotante de barra fina con logo, navegación, `Iniciar sesión` y el CTA `Diagnóstico gratis`.
- Botón de chat circular de 56px en la esquina inferior derecha, en naranja con icono oscuro.

---

## Reglas de la marca

### Hacer
- Mantener el sitio en modo oscuro (`<html className="dark">`).
- Usar el naranja con moderación: CTA, palabra clave, cifra principal.
- Estructurar con líneas de 1px (`border-line`).
- Usar `.tnum` en precios, plazos, porcentajes y cifras.
- Mostrar precios netos en COP, separando implementación única y mensualidad, sin tachaduras.
- Reservar `.instrument` para el elemento principal de cada vista.
- Mostrar producto real (calculadoras, simuladores y maquetas) en lugar de arte decorativo.
- Conservar los logotipos SVG sin alteraciones.
- Escribir en lenguaje claro, sin tecnicismos.

### No hacer
- No implementar modo claro ni selector de tema.
- No añadir un segundo color vivo; la arena no es un acento.
- No usar gráficos de "hype de IA" (robots, cerebros, redes neuronales, circuitos).
- No usar campos de partículas ni animaciones decorativas continuas.
- No mostrar telemetría ficticia de backend (`p95`, `tenant_id`) como argumento comercial.
- No usar botones tipo píldora.
- No usar gradientes estridentes ni halos de neón; el único degradado es la luz tenue `glow-top`.
- No inventar testimonios, cifras de ahorro ni descuentos.

---

**Versión:** 7.0 "Operaciones" (sincronizada con el código el 2026-12-11)
**Sistema:** Modo oscuro exclusivo · Next.js 16 + Tailwind CSS v4
**Autor:** NexoBite DIGITAL
