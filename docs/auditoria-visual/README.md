# Auditoría visual de NexoBite · 14 de diciembre de 2026

## Correcciones aplicadas · 14 de diciembre de 2026

Los hallazgos de la auditoría inicial se conservan debajo como referencia del estado anterior. Se corrigieron en el código local y se revisaron en Chrome a 375 y 1440 px.

| Área | Resultado de la segunda revisión |
|---|---|
| Legibilidad | [Portada](despues/375-0.jpg) con texto negro en botones naranjas. Las cinco etiquetas se leen completas en [software](despues/e0.jpg), [web](despues/e1.jpg) e [integraciones](despues/e2.jpg). |
| Navegación | Las cuatro soluciones llevan a su proceso y sus preguntas. Los 16 saltos probados en los dos tamaños dejan la sección a unos 100 px del borde superior. El pie enlaza las FAQ locales donde existen. |
| Recuperación | La ruta inexistente devuelve HTTP 404 y ofrece dos enlaces en español en [móvil](despues/375-10.jpg) y [escritorio](despues/1440-10.jpg). |
| Movimiento | Al activar la reducción de movimiento se detiene la secuencia de pasos. Al desactivarla se reanuda. El icono de FAQ queda sin transición. [La Guaca](despues/deck4.jpg) mantiene los importes fijos. |
| Chat y contenido | El lanzador se oculta cuando coincide con texto protegido en [móvil](despues/375-6.jpg). Se retiró la promesa de respuesta en minutos. El formulario conserva el plazo del siguiente día hábil. |
| Oferta | La [plantilla](despues/e4.jpg) queda sin descuentos de ejemplo ni checks duplicados. Se corrigió la referencia de AGENTS.md y se mantuvieron los precios comerciales. |

## Auditoría inicial · antes de las correcciones

**Prioridad de publicación.** Corregir la legibilidad de los botones y las etiquetas móviles, localizar la página 404 y respetar el movimiento reducido antes de cerrar la revisión. La composición de los cuatro servicios es consistente. Conviene corregir los componentes compartidos una sola vez.

## Hallazgos y pruebas de aceptación

P1 afecta lectura o navegación. P2 afecta claridad y continuidad. P3 corresponde a mantenimiento o pulido. Las referencias a líneas corresponden al estado auditado.

| Prioridad y evidencia | Cambio recomendado | Cómo comprobarlo |
|---|---|---|
| P1 · [Botón de diagnóstico](375-0top.jpg). Letras blancas sobre naranja en los botones comerciales. La misma acción en las [maquetas](e1.jpg) usa negro. La excepción está documentada en DESIGN.MD 164 y 219, pero contradice AGENTS.md. | En components/ui/button.tsx:19 usar text-on-signal. El contraste calculado sobre #FF7400 pasa de 2,7 a 7,8 aproximadamente. Sincronizar las dos guías y revisar los botones personalizados. | Medir texto y fondo en reposo, hover y foco sobre fondos claros y oscuros. Objetivo mínimo de 4,5 a 1 en texto normal. |
| P1 · A 375 px, cinco beneficios pierden palabras con puntos suspensivos. [Software](e0.jpg), [web](e1.jpg) e [integraciones](e2.jpg). | En components/service-mockups.tsx:41 retirar truncate, admitir dos líneas y apilar las etiquetas cuando falte ancho. Mantener el check alineado con la primera línea. | Abrir [02] en los cuatro servicios. Debe leerse cada frase completa sin desplazar horizontalmente. Ver medidas abajo. |
| P1 · [404](375-10top.jpg). Una URL inexistente muestra “This page could not be found” en inglés sobre blanco, con el chat como única acción propia. | Crear app/not-found.tsx con la marca, “No encontramos esta página”, inicio y soluciones. | Abrir /no-existe en ambos tamaños y regresar al sitio sin usar Atrás. |
| P2 · [Menú de servicio](menu.jpg). “Cómo trabajamos” y “Preguntas” llevan a la portada aunque existen secciones locales. El pie de plataforma también lleva a las FAQ generales. | En components/header.tsx:16–24 y 60–63 resolver #proceso y #faq para los servicios. En components/footer.tsx:171–174 usar la FAQ local donde exista o llamar al enlace global “Preguntas sobre NexoBite”. | Desde cada servicio comprobar que el menú llega a su proceso y sus respuestas sin cambiar de producto. Conservar el acceso global desde legales. |
| P2 · El botón “Cómo trabajamos y precios” parece prometer tarifas como en plataforma. En las soluciones solo explica el método de cotización y pago. | En components/service-page.tsx:88 usar “Cómo cotizamos tu proyecto”. Reservar “Ver planes y precios” para /plataforma. | El enlace conduce a #proceso y coincide con “Cómo cotizamos y entregamos tu proyecto”. |
| P2 · “Respuesta en minutos” aparece junto a la opción de [contacto por formulario](e3.jpg), que promete el siguiente día hábil. Son canales distintos. | En components/cta-section.tsx:70 y 99 atribuir el plazo al canal. Usar “Habla por WhatsApp” si no hay un tiempo confirmado. Mantener el plazo del formulario en su confirmación. | Antes de enviar, debe quedar claro cuándo responde cada canal, incluso al abrir el formulario. |
| P2 · [Chat sobre el texto legal](375-6top.jpg) y [sobre un subtítulo](e2.jpg). Al desplazar se puede recuperar la lectura. | components/chatbot-widget.tsx:34–59 protege controles. Ampliar la protección a títulos y reducir o replegar el lanzador durante la lectura móvil. | Recorrer legales e integraciones lentamente a 375 px. Verificar que se puedan leer las líneas inferiores y abrir el chat. |
| P3 · [Pie de maqueta](e0.jpg). “Los datos reales aparecen en tu cuenta” presupone una cuenta en servicios que se cotizan a medida. El pie global dice “Iniciar canal en WhatsApp”. | En components/service-mockups.tsx:31 usar “Ejemplo de cómo podría funcionar en tu empresa”. En components/footer.tsx:122 usar “Hablar por WhatsApp”. | La maqueta se entiende como ejemplo y el enlace describe su acción. |
| P3 · [Plantilla interna](e4.jpg). Checks dobles, emoji verde, precios tachados y ahorros de muestra. | En app/propuesta-template/page.tsx:60–94, 298 y 351 eliminar el emoji redundante y ocultar rebajas predeterminadas. Mantener la identidad propia de La Guaca. | Revisar las tarjetas móviles y de escritorio antes de reutilizar la plantilla. Los ceros son marcadores de plantilla, no ofertas públicas. |

### Medidas de las etiquetas a 375 px

Cada etiqueta afectada dispone de 116 px para texto. Se midieron scrollWidth y clientWidth tras cargar las fuentes.

| Solución | Texto completo | Ancho necesario |
|---|---|---:|
| Software | Con tus reglas y precios | 142 px |
| Software | Cotización por WhatsApp | 150 px |
| Web | Se ve bien en celular | 122 px |
| Web | Botón directo al chat | 121 px |
| Integraciones | Sin copiar datos a mano | 141 px |

## Animaciones

| Antes | Después | Motivo y aceptación |
|---|---|---|
| P1 · Inicio, [paso 01](pasos0.jpg) y [paso 02](pasos1.jpg) con movimiento reducido, separados por 1,55 s. components/home/how-we-work-steps.tsx:32–40 mantiene el temporizador aunque se quiten las transiciones. | Suspender el intervalo con prefers-reduced-motion y escuchar cambios de preferencia. Mostrar los pasos con el mismo peso visual. | Durante 6 s sin interacción no debe cambiar el resaltado. Con movimiento normal mantener la secuencia prevista mientras sea visible. |
| P2 · [FAQ](faq0.jpg). El panel reduce la transición a opacidad, pero el signo + aún gira 45° en 300 ms. components/faq-section.tsx:59 y app/globals.css:463. | Añadir motion-reduce:transition-none al icono y conservar el estado final abierto. | Con reducción activa el icono cambia de inmediato al abrir y cerrar, también con teclado. |
| P2 · [La Guaca, durante la entrada](deck4.jpg). El contador muestra temporalmente $669.795 en lugar de $990.000. El valor final está definido en deck.html:263. | Excluir los importes de data-count en app/propuestas/la-guaca/guaca-deck.tsx:158. Animar la entrada de la tarjeta con el importe fijo. | Al avanzar, retroceder o capturar la diapositiva durante la entrada, el precio siempre es $990.000. Es un riesgo de lectura durante la animación, no una tarifa distinta. |

**Dictamen de movimiento.** Pendiente de aprobación por la rotación automática en modo reducido. La portada de La Guaca sí detuvo las animaciones decorativas al cargar con esa preferencia.

## Consistencia comercial y editorial

La tabla visible en /plataforma coincide con README.md:22–24, DESIGN.MD:283 y el respaldo de lib/plans.ts. La primera FAQ confirma Start. AGENTS.md:44 conserva otra lista. Actualizar esa instrucción para remitir a getPlans() y su respaldo. Conservar las tarifas visibles hasta que haya una decisión comercial distinta.

| Plan | Web · implementación + mensualidad COP | AGENTS.md |
|---|---:|---:|
| Start | $790.000 + $149.000 | $1.190.000 + $140.000 |
| Sales | $1.490.000 + $249.000 | $1.890.000 + $220.000 |
| Scale | $2.490.000 + $449.000 | $3.490.000 + $290.000 |

La portada separa diagnóstico y propuesta en cuatro pasos. Los servicios los agrupan en el primero de tres. El contenido es compatible. Para facilitar la comparación, titular ese paso “Diagnóstico y propuesta”. Los superíndices del [menú](menu.jpg) también compiten con la numeración de secciones. “Cómo trabajamos” lleva 02 en el menú, [04] en inicio y [03] en servicios. Quitar los ordinales del menú evitaría dos índices distintos. Sincronizar DESIGN.MD si se cambia el patrón.

## Alcance y límites

Chrome local en localhost:3000, 1440 × 900 y 375 × 812. Capturas iniciales, recorrido vertical y medición de ancho en las diez páginas y una ruta inexistente. Ninguna excedió el ancho del documento. Los recortes son internos. El indicador de Next.js en la esquina inferior izquierda corresponde a desarrollo.

- Inicio y /plataforma. Revisión del contenido, tabla de planes, apertura de FAQ, formulario desplegado sin enviar y movimiento reducido en puntos concretos.
- /soluciones/software-a-medida, /soluciones/paginas-web-para-empresas, /soluciones/automatizacion-e-ia y /soluciones/integracion-de-herramientas. Comparación de cabeceras, maquetas, procesos, preguntas y cierres. El menú móvil de software cerró con Escape.
- /condiciones-del-servicio y /politica-de-privacidad. Lectura visual y convivencia con el chat.
- /propuesta-template y /propuestas/la-guaca. Revisión de las vistas iniciales y avance por las ocho diapositivas en móvil. La identidad independiente del cliente queda fuera de la comparación de marca.
- /no-existe como control de error. pnpm lint y pnpm build finalizaron correctamente.

Revisión visual en Chrome con tamaños simulados. Quedan fuera otros motores, equipos físicos, envíos de datos, conversaciones reales, destinos externos y validación de todas las combinaciones de la calculadora y el simulador. Las imágenes enlazadas son una selección de evidencia.
