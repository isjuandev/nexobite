# Checklist del clon visual

Úsala junto con [SKILL.md](../SKILL.md). Nada se da por terminado sin cumplir la lista final (sección 6). Si algo no se pudo verificar, dilo: no uses "listo", "idéntico" ni "pixel-perfect" sin evidencia.

## 0. Antes de empezar

- Referencia (URL y, si aplica, el elemento concreto), `alcance`, `destino` y `slug`, confirmados con el usuario.
- Lista de conflictos con `DESIGN.MD` presentada y decisión tomada: **traducir al sistema** o **la referencia manda** en el alcance.
- Rama `feat/clon-visual-<slug>` creada desde `main` actualizado.

## 1. Mapeo (`docs/clones/<slug>/brief.md`)

- Tabla: elemento de la referencia → destino en NexoBite → archivos → fuente de contenido.
- Piezas de la referencia "sin destino" listadas y no construidas (o aprobadas por el usuario con contenido real).
- Piezas compartidas (tokens, `ui/*`, `Container`, `header`, `footer`, `AnimatedSection`) señaladas con las páginas a las que afectan.

## 2. Línea base de contenido (`docs/clones/<slug>/contenido-antes/`)

Por cada ruta afectada:
- Texto visible.
- Enlaces con `href`.
- Elementos con `data-analytics-event`.
- Captura 1440 y 375.

## 3. Lectura de la referencia

- Tipografía, color, layout, forma y breakpoints medidos con estilos computados, no estimados.
- Fuentes identificadas; las de pago con alternativa libre anotada.
- Inventario de animaciones e interacciones (elemento, disparador, propiedades, duración, curva, retardo, reversible). Revisa al menos: entrada al cargar, aparición por scroll, sticky/parallax, header al hacer scroll, menús, acordeones, tabs, carruseles, hover de botones, enlaces y tarjetas, marquesinas, videos de fondo.
- Capturas etiquetadas en `docs/clones/<slug>/referencia/`.

## 4. Construcción

- Colores nuevos como tokens en `app/globals.css`; ningún hex suelto en componentes.
- Fuentes con `next/font`.
- Componentes base cambiados con variantes cuando el alcance es parcial.
- Props, tipos e importaciones de `lib/*` intactos; ningún texto duplicado dentro de un componente.
- Sin activos de la referencia (fotos, logos, ilustraciones con marca) en `public/`.
- Sin librerías nuevas sin autorización.
- Animaciones con `prefers-reduced-motion`.
- Server Components por defecto; `"use client"` solo donde hace falta.

## 5. Prohibiciones

- Cambiar textos, datos, precios, enlaces, CTAs, formularios, `metadata`, JSON-LD o analítica.
- Inventar testimonios, clientes, cifras, equipo o descuentos para llenar un hueco del diseño.
- Copiar textos, imágenes o logos de la referencia.
- Cambiar el logo o el idioma, o romper las prohibiciones de contenido de `DESIGN.MD`, sin pedido expreso.
- Cambiar una pieza compartida cuando el alcance era más pequeño sin avisar.
- Dejar `DESIGN.MD` describiendo un sistema que ya no existe.

## 6. Lista final (marcada y con evidencia)

- [ ] Cada fila del mapeo está construida o justificada como "sin destino" / "no verificado".
- [ ] Decisión sobre los conflictos con `DESIGN.MD` aplicada de forma coherente.
- [ ] Diff de contenido contra la línea base: texto, enlaces y analítica sin cambios (adjuntar el resultado).
- [ ] `metadata`, JSON-LD y `lib/*` sin cambios (`git diff` revisado).
- [ ] Comparación visual con la referencia por destino en 1440, 1920 y 375, con capturas.
- [ ] Inventario de animaciones implementado; movimiento reducido probado.
- [ ] Sin overflow horizontal a 375; foco visible y teclado funcionan; contraste revisado.
- [ ] `pnpm lint` y `pnpm build` pasan (adjuntar salida).
- [ ] `DESIGN.MD` (e `IDENTIDAD-VISUAL.md` / `CLAUDE.md` si aplica) actualizado en el mismo commit.
- [ ] Huecos sin contenido real listados para el usuario.
- [ ] `git status` sin secretos, `.env` ni archivos fuera del alcance.
