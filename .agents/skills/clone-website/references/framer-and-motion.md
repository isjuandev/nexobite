# Framer y páginas animadas

Úsala con referencias hechas en Framer o con animación más allá de transiciones de hover. Framer es la herramienta de publicación: lo que se reproduce es su diseño renderizado y su comportamiento, aplicado a los componentes existentes de NexoBite.

## Inspección en Framer

Framer puede renderizar variantes duplicadas de escritorio y móvil y ocultar una con clases de breakpoint. Lee el layout y los estilos **visibles** en cada viewport en vez de copiar todos los nodos. `data-framer-name` identifica secciones; las clases generadas no son arquitectura de componentes.

Espera a la hidratación y a las animaciones de entrada, y recorre el contenido bajo el pliegue. Captura posiciones inicial y revelada cuando el movimiento importa: una captura de página completa puede dejar invisible el contenido que se revela al hacer scroll.

Comprueba el peso y estilo reales de cada fuente antes de declararla: un archivo estático medium anunciado como familia variable vuelve el texto regular demasiado pesado. Si la fuente es libre, cárgala con `next/font`; si no, elige la alternativa libre más cercana.

Los SVG animados pueden depender de selectores ancestros, símbolos compartidos y keyframes de la hoja de estilos. Si recreas un SVG decorativo, observa un ciclo completo: cambiar una secuencia por unos pocos objetos que laten juntos pierde el comportamiento.

Los scripts de despliegue y los wrappers minificados son evidencia, no código para pegar. Se reconstruye con componentes de React (Server Components por defecto, `"use client"` solo con estado) sobre los componentes que ya existen.

## Inspección del movimiento

| Motor | Evidencia | Implementación típica |
|---|---|---|
| Tiempo | ciclo, pausa, dirección, medios en bucle | keyframes de CSS; una librería solo con autorización |
| Revelado por scroll | límite de entrada, posiciones inicio/fin, si se repite al volver | `AnimatedSection` / `IntersectionObserver` + CSS |
| Scroll continuo | progreso, duración del pin, velocidades de capas | progreso de scroll + variables CSS |
| Clic/hover | contenido alterno, transición, cierre | estado en componente cliente + CSS |
| Puntero/canvas | respuesta, renderizador | aproximación declarada; recuerda que `DESIGN.MD` prohíbe canvas decorativo salvo decisión del usuario |

Observa ambas direcciones y el móvil. Una escena fija necesita distancia de scroll y comportamiento al soltar, no solo `position: sticky`.

Iguala curvas y duraciones medibles. Limpia los bucles de animación en el ciclo de vida del componente. El smooth scroll de Framer es Lenis (clase `lenis` en `html` o global `window.lenis`); no lo añadas sin autorización, porque es una dependencia nueva.

Antes de sustituir un patrón de movimiento que ya existe en NexoBite (`AnimatedSection`, `.stagger`, `.draw-x`, `chat-sequence`), confirma que el alcance lo incluye: lo usan varias páginas.

## Verificar la experiencia

Compara estados inicial, activo y asentado en posiciones equivalentes. Prueba los controles durante el movimiento y navega fuera y de vuelta para detectar estados atascados. Confirma que el movimiento no ensancha el documento ni oculta contenido para siempre, y que con `prefers-reduced-motion` todo el contenido queda visible. Declara cualquier comportamiento de shader o canvas no implementado en lugar de presentar una imagen fija como prueba.
