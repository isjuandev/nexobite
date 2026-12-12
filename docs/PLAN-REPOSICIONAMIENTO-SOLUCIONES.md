# Plan de reposicionamiento: NexoBite como empresa de soluciones

Fecha: 2026-12-11 · Referente: imaginamos.com · Base: sitio actual (commit `7d28339`), `lib/site-config.ts`, `lib/services.ts`, `IDENTIDAD-VISUAL.md` y `DESIGN.MD`.

> **Regla de este plan:** todo lo que se publique debe ser verdad y verificable. No se inventan clientes, logos, cifras, años de trayectoria ni testimonios. Donde falta un dato real, el plan lo marca como **[PENDIENTE]** y propone cómo conseguirlo.

---

## 0. Resumen ejecutivo

**Hoy** NexoBite se presenta como un producto: un asistente de WhatsApp con planes en COP. **Mañana** debe presentarse como un equipo que diagnostica retos de negocio y construye la tecnología para resolverlos: software a la medida, páginas web, automatización e IA, e integraciones. La plataforma propia (SaaS/CRM) pasa a ser **una solución más y una prueba de capacidad**, no el centro.

Tres movimientos:

1. **Oferta:** pasar de "planes" a **4 líneas de solución + plataforma propia**, con una puerta de entrada común: el **diagnóstico gratuito**.
2. **Prueba:** construir lo que hoy falta y que sostiene a Imaginamos: **casos, equipo y contenido experto**. Sin esto, el cambio de discurso no convence.
3. **Demanda:** medir bien primero y luego atraer con **SEO local, LinkedIn, Google Business y anuncios de búsqueda** dirigidos a empresas del Eje Cafetero y de Colombia.

Qué copiamos de Imaginamos: la **estructura y el tono de socio estratégico**. Qué no copiamos: su estética neón, los contadores animados (sin JavaScript muestran "0K+") ni las cifras grandes que no podemos respaldar.

---

## 1. Diagnóstico

| Aspecto | Hoy | Objetivo | Brecha |
| --- | --- | --- | --- |
| Mensaje principal | "Tu negocio debería vender, no pasar el día respondiendo mensajes" | Soluciones tecnológicas para vender y operar mejor | Home centrada en un solo producto |
| Oferta visible | Asistente de WhatsApp + 3 planes | 4 líneas de solución + plataforma | Las demás soluciones están en una franja secundaria |
| Precio | Planes publicados en la home | Proyectos cotizados; solo la plataforma con planes | Mover precios a `/plataforma` |
| Prueba social | Ninguna (testimonios ocultos) | Casos, logos con permiso, equipo | **Brecha crítica** |
| Equipo | No aparece | Personas reales con nombre y rol | Falta página `/nosotros` |
| Contenido | Sin blog | Blog + LinkedIn + Instagram con criterio experto | Falta todo el sistema editorial |
| Canales | Web, WhatsApp, Instagram; LinkedIn vacío (`social.linkedin: ""`) | LinkedIn como canal B2B principal | Crear página de empresa y perfiles |
| Medición | Vercel Analytics + eventos `data-analytics-event` | GA4 + conversiones de Google Ads y Meta | Sin esto no se puede pautar con criterio |
| Presencia local | Dirección en Armenia y Perfil de Google Business | Referente del Eje Cafetero | Reseñas y publicaciones en Google Business |

---

## 2. Posicionamiento

### Público objetivo

- **Principal:** pequeñas y medianas empresas del **Eje Cafetero** (Armenia, Pereira, Manizales), con atención presencial, y del resto de **Colombia**, de forma remota.
- **Quién decide:** dueños, gerentes generales y jefes comerciales o de operaciones. No son técnicos: compran resultados (vender más, perder menos tiempo, ordenar la operación).
- **Señales de que somos lo indicado:** procesos en Excel y WhatsApp personal, herramientas que no se hablan, una web que no genera contactos, o la necesidad de un sistema propio que las herramientas comunes no cubren.
- **Sectores a validar [PENDIENTE]:** elegir 2 o 3 según los proyectos reales que ya existan (por ejemplo, turismo y hotelería si La Guaca se confirma como caso, salud, servicios profesionales, comercio).

### Propuesta de valor

> **Diseñamos y construimos la tecnología que tu empresa necesita para vender y operar mejor: desde el diagnóstico hasta que funciona en tu día a día.**

Diferenciadores **honestos** (sin inventar trayectoria):

1. **Equipo técnico con producto propio.** Tenemos plataforma propia en producción; no solo prestamos servicio, también construimos y operamos software.
2. **Cercanía regional.** Presencial en el Eje Cafetero, remoto en todo el país. Una ventaja real frente a agencias de Bogotá o Medellín.
3. **Claridad comercial.** Propuesta por escrito, alcance definido y pago en dos partes (anticipo y saldo contra entrega). Ya es la práctica actual (`lib/faqs.ts`).
4. **Lenguaje de negocio, no de tecnología.** Hablamos de resultados, no de herramientas.
5. **Acompañamiento después de entregar:** soporte y mejora continua.

### Frase de posicionamiento (uso interno)

Para empresas que quieren crecer sin que la tecnología sea un obstáculo, NexoBite es el equipo que entiende el reto del negocio y construye la solución a la medida (web, automatización, integraciones o software propio), con la cercanía de un socio y la capacidad técnica de quien tiene producto propio.

### Qué **no** somos

- No somos un proveedor de chatbots ni una plataforma de autoservicio.
- No somos agencia de publicidad o pauta para terceros, salvo que se decida abrir esa línea **[PENDIENTE]**.
- No vendemos "IA" como fin: la usamos solo cuando aporta un resultado medible.

---

## 3. Arquitectura de la oferta

### Las 4 líneas de solución (+ plataforma)

| # | Línea | Problema que resuelve | Qué entregamos | Cómo se vende | Página actual |
| --- | --- | --- | --- | --- | --- |
| 01 | **Desarrollo a la medida** | "Las herramientas comunes no se ajustan a cómo trabajamos" | Sistemas internos, portales de clientes, cotizadores, reservas, apps web | Proyecto cotizado + soporte mensual | `/servicios/software-a-medida` |
| 02 | **Páginas web que venden** | "Tengo visitas pero no contactos" o "no tengo web" | Sitios rápidos, SEO local, medición y conexión a WhatsApp o CRM | Proyecto cotizado + alojamiento y mantenimiento | `/servicios/paginas-web-para-empresas` |
| 03 | **Automatización e IA** | "Mi equipo pierde horas en tareas repetitivas" | Flujos automáticos, asistentes en WhatsApp e Instagram, agentes de IA con límites claros | Proyecto o mensualidad | `/servicios/automatizacion-whatsapp` (se amplía) |
| 04 | **Integraciones y datos** | "Mis herramientas no se hablan, copiamos datos a mano" | Conexiones entre sistemas, tableros de indicadores, alertas | Proyecto + soporte | `/servicios/integracion-de-herramientas` |
| — | **Plataforma NexoBite** | Atención comercial por WhatsApp lista para usar | SaaS con chats, agenda, clientes y resultados | **Planes publicados** (Start, Sales, Scale) | Nueva `/plataforma` |

**[PENDIENTE]** Confirmar si existen otras líneas reales: apps móviles nativas, diseño UX/UI como servicio aparte, marketing digital.

### Puerta de entrada única: el diagnóstico

- **Diagnóstico gratuito (30–45 min):** entendemos el reto, revisamos cómo opera hoy la empresa y entregamos un resumen escrito con 2 o 3 recomendaciones. Sustituye el "revisemos tu caso en 15 minutos" actual, que estaba pensado para el asistente.
- **Opcional, para proyectos grandes: "Sprint de descubrimiento" pagado.** Una o dos semanas para definir alcance, prototipo y propuesta cerrada. Precio **[PENDIENTE]**. Se descuenta del proyecto si se contrata.

### Modelo de precios

- **Soluciones:** se cotizan. En la web no se publican precios; si se quiere filtrar presupuestos, se puede indicar "proyectos desde $X" solo con un piso real **[PENDIENTE]**.
- **Plataforma:** mantiene los planes actuales de `lib/plans.ts` en `/plataforma`, con los gráficos de costo del primer año y de plazos.
- **Acompañamiento mensual:** soporte, mejoras y alojamiento como ingreso recurrente común a todas las líneas.

---

## 4. Branding

### Principio: evolución, no reinvención

El sistema visual "Instrumento" (modo oscuro, verde señal, cobre, bordes de 1px, tipografías Plus Jakarta Sans y JetBrains Mono) **se mantiene**. Comunica precisión y oficio técnico, que es justo lo que una empresa de soluciones necesita. Se amplía la **historia**: de "asistente que atiende" a "equipo que construye".

| Elemento | Hoy | Nuevo |
| --- | --- | --- |
| Concepto | La marca se parece al producto que vende (asistente + panel) | La marca es un **instrumento de precisión**: diagnostica, diseña y construye |
| Relato visual | `Web que capta → Asistente que atiende → Pantalla del equipo → Venta` | `Reto del negocio → Diagnóstico → Solución construida → Resultado medido` |
| Vocabulario base | atender, ordenar, vender | **entender, construir, acompañar** (y vender, operar, crecer como resultado) |
| Pieza estrella | Simulador de WhatsApp | **Diagrama de la solución** y **ficha de caso** con antes, solución y resultado |
| Prueba | Maquetas ilustrativas | Capturas reales de proyectos (con permiso), fotos del equipo |

### Eslogan (opciones para elegir)

1. **"Tecnología a la medida de tu negocio."** Clara, amplia y fácil de recordar.
2. **"Entendemos tu reto. Construimos la solución."** Resume el método.
3. **"Del problema a la solución que funciona."** Más orientada a resultados.

Recomendación: la **2** como titular de la home y la **1** como descripción corta (metadatos, redes, Google Business).

### Voz y tono

- **Somos:** un socio cercano, claro y concreto. Decimos qué vamos a hacer, cuánto se demora y qué no incluye.
- **Hablamos de:** resultados, tiempos, procesos, clientes, equipo.
- **Evitamos:** tecnicismos sin explicar ("API", "stack", "pipeline"), promesas vacías ("revolucionamos", "disruptivo"), superlativos sin prueba ("los mejores", "líderes").

| En vez de | Decimos |
| --- | --- |
| "Transformación digital de alto impacto" | "Dejamos de copiar datos a mano entre tus sistemas" |
| "Soluciones con IA de última generación" | "Un asistente que responde las preguntas de siempre y te pasa los casos importantes" |
| "Desarrollo full-stack escalable" | "Un sistema propio que crece con tu empresa y es tuyo" |

### Ajustes al sistema visual

1. **Fotografía real.** Sesión del equipo en la oficina de Armenia, reuniones de diagnóstico y trabajo en pantalla. Luz natural, tratamiento oscuro y sobrio, sin filtros de color. **Nada de bancos de imágenes ni personas generadas con IA.**
2. **Capturas de proyectos.** Dentro de un marco de dispositivo en `card` con borde de 1px y leyenda; si son ilustrativas, se dice ("Maqueta ilustrativa").
3. **Diagramas de solución.** Mismo lenguaje del diagrama de "Cómo funciona": cajas con borde de 1px, flechas finas, etapa clave en `signal-soft`, decisiones con borde cobre. Uno por línea de solución.
4. **Ficha de caso.** Plantilla fija con cliente, sector, reto, solución, plazo y resultado; las cifras solo si están medidas y aprobadas por el cliente.
5. **Iconografía.** Seguir con `react-icons` de trazo simple, siempre en caja de `signal-soft` o `copper-soft`. Prohibidos los robots, cerebros y circuitos (ya en `DESIGN.MD`).
6. **Imágenes para redes (Open Graph).** Una plantilla por solución y por caso, generada en código como las actuales (`app/_og/`).

### Documentos a actualizar cuando se ejecute

`CLAUDE.md` (discurso y precios en la home), `IDENTIDAD-VISUAL.md` (concepto, relato, vocabulario), `DESIGN.MD` (secciones de la home, nuevas páginas, ficha de caso), `README.md`, `lib/site-config.ts` (`description`, LinkedIn) y una nota en `docs/REPORTE-VINCULACION-SAAS.md` aclarando que la recomendación "A con vista a C" se sustituye por este posicionamiento.

---

## 5. Sitio web

### Mapa del sitio

```
/                       Home: centro de soluciones
/soluciones/[slug]      4 líneas (hoy /servicios/[slug], con redirección 301)
/plataforma             SaaS: demo, línea de tiempo, planes y gráficos (lo construido en la fase 2)
/casos                  Listado de casos (se publica cuando haya al menos 2)
/casos/[slug]           Ficha de caso
/nosotros               Historia, forma de trabajo y equipo
/insights               Blog
/insights/[slug]        Artículo
/contacto               Formulario + WhatsApp + dirección y mapa
/propuestas/*           Sin cambios (noindex)
```

### Home: estructura

| # | Sección | Contenido | Visual |
| --- | --- | --- | --- |
| 1 | Hero | Eslogan, una línea de apoyo y CTA "Agenda tu diagnóstico gratis" + "Ver soluciones" | Mosaico de 3 piezas reales: captura web, diagrama de automatización, panel |
| 2 | Logos | Clientes reales con permiso; **se oculta hasta tener al menos 4** | Logos en gris, sin color |
| 3 | 01 · Soluciones | 4 líneas numeradas, cada una con su problema y enlace | Lista grande al estilo Imaginamos, adaptada a Instrumento |
| 4 | 02 · ¿Qué necesitas resolver? | 6 retos frecuentes, cada uno lleva a su solución | Tarjetas con icono |
| 5 | 03 · Cómo trabajamos | Diagnóstico → Propuesta → Construcción → Acompañamiento | Línea de pasos con plazos típicos reales |
| 6 | 04 · Casos | 2 o 3 casos destacados; mientras no existan, sección oculta | Ficha de caso |
| 7 | 05 · Producto propio | "También construimos y operamos nuestra plataforma" + enlace a `/plataforma` | Mini demo del chat (componente actual) |
| 8 | 06 · Equipo | 3 o 4 personas reales con foto, nombre y rol | Fotografía real |
| 9 | 07 · Insights | Últimos 3 artículos (cuando existan) | Tarjetas |
| 10 | 08 · Preguntas | FAQ de la empresa (no del asistente) | Acordeón actual |
| 11 | 09 · Hablemos | Formulario con "solución de interés" + WhatsApp | Formulario actual ampliado |

### Plantilla de página de solución

Hero con problema y promesa → señales de que la necesitas → qué entregamos → diagrama de la solución → cómo trabajamos → casos de esa línea → preguntas frecuentes → CTA de diagnóstico. Es casi la plantilla actual (`components/service-page.tsx`); cambia el contenido y se añade el diagrama.

### Formulario de contacto

Campos: nombre, empresa, correo, WhatsApp, **solución de interés** (las 4 líneas + plataforma + "aún no lo tengo claro") y "cuéntanos tu reto". Se mantiene el envío firmado a n8n (`app/api/leads/route.ts`); añadir `solucion` y `empresa` al payload. Aviso de tratamiento de datos (Ley 1581 de 2012) con enlace a la política.

### SEO

- **Grupos de palabras clave** (validar volumen en Google Keyword Planner antes de priorizar):
  - Desarrollo: "desarrollo de software a la medida Colombia", "empresa de desarrollo de software Armenia".
  - Web: "diseño de páginas web Armenia", "páginas web para empresas Eje Cafetero", "diseño web Pereira".
  - Automatización: "automatización de procesos empresas", "chatbot WhatsApp para empresas", "automatizar WhatsApp Business".
  - Integraciones: "integrar sistemas empresa", "conectar CRM con WhatsApp".
- **Local:** coherencia de nombre, dirección y teléfono con Google Business (ya contemplado en `site-config`), schema `LocalBusiness` y `Service` por solución, y páginas por ciudad solo si hay contenido propio (nada de páginas clonadas).
- **Técnico:** redirecciones 301 de `/servicios/*` a `/soluciones/*`, sitemap actualizado, schema `Article` en el blog y `CreativeWork` en los casos.

---

## 6. Estrategia de contenido

### Pilares

| Pilar | Objetivo | Ejemplos |
| --- | --- | --- |
| **Retos de negocio** | Atraer a quien tiene el problema pero aún no busca proveedor | "5 señales de que tu empresa ya necesita un sistema propio", "Cuánto tiempo pierde tu equipo copiando datos" |
| **Cómo lo hicimos** | Probar capacidad con proyectos reales | Casos, antes y después, decisiones técnicas explicadas en simple |
| **Guías prácticas** | Generar confianza y búsquedas orgánicas | "Cómo preparar un brief para tu página web", "Cómo verificar tu negocio para usar WhatsApp oficial" |
| **Detrás de cámaras** | Humanizar la marca y mostrar al equipo | Un día en el equipo, cómo hacemos un diagnóstico, aprendizajes de un proyecto |

### Embudo

| Etapa | Pregunta del cliente | Contenido | Llamado a la acción |
| --- | --- | --- | --- |
| Descubrimiento | "¿Tengo un problema?" | Artículos de retos, carruseles, reels cortos | Leer más, seguir |
| Consideración | "¿Cómo se resuelve? ¿Quién lo hace?" | Guías, casos, páginas de solución, recursos descargables | Descargar recurso, ver caso |
| Decisión | "¿Confío en ellos?" | Casos detallados, equipo, proceso, FAQ, propuesta de ejemplo | **Agendar diagnóstico** |
| Cliente | "¿Hice bien?" | Informe de resultados, novedades, soporte | Referir, ampliar el proyecto |

### Recursos descargables (a cambio de correo)

1. **Checklist: ¿qué procesos de tu empresa conviene automatizar?** (PDF de 1–2 páginas)
2. **Plantilla de brief** para página web o software a la medida.
3. **Calculadora de horas manuales:** el usuario pone tareas y tiempos y ve las horas al mes. Herramienta en la web, sin cifras inventadas: solo calcula con lo que el usuario escribe.

### Proceso para producir casos de éxito

1. Elegir proyectos terminados con cliente satisfecho.
2. Pedir permiso por escrito para nombre, logo, capturas y cifras.
3. Entrevista de 20 minutos: reto, por qué nos eligió, qué cambió.
4. Medir el antes y el después con datos del cliente (tiempos, contactos, ventas); si no hay datos, el caso es cualitativo y lo dice.
5. Publicar en web (ficha), LinkedIn (carrusel) e Instagram (reel o post), y usarlo en propuestas.

**[PENDIENTE]** Lista de proyectos reales candidatos (¿La Guaca?).

### Calendario editorial (cadencia sostenible para un equipo pequeño)

| Canal | Frecuencia | Formato principal |
| --- | --- | --- |
| Blog (`/insights`) | 2 artículos al mes | Guía o reto de negocio, 800–1.200 palabras |
| LinkedIn (empresa + fundador) | 3 publicaciones por semana | Texto con opinión, carrusel, caso |
| Instagram | 3 publicaciones por semana | Carrusel, reel de 30–45 s, historias |
| Google Business | 1 publicación por semana | Novedad, caso, consejo |
| Correo (newsletter) | 1 al mes | Resumen de artículos + un caso |

Regla de reciclaje: **cada artículo del blog se convierte en** 1 carrusel para LinkedIn e Instagram, 1 reel corto y 1 publicación de Google Business.

---

## 7. Visuales: qué producir

| Pieza | Para qué | Cómo | Prioridad |
| --- | --- | --- | --- |
| Sesión de fotos del equipo | Nosotros, home, LinkedIn, anuncios | Fotógrafo local, 1 jornada en la oficina | Alta |
| Capturas de proyectos | Casos, soluciones, hero | Capturas en alta resolución con marco de dispositivo | Alta |
| Diagrama por solución (×4) | Páginas de solución y carruseles | Componente en código, estilo Instrumento | Alta |
| Video corto de la plataforma | `/plataforma`, anuncios | Grabación de pantalla de 30–60 s con voz o subtítulos | Media |
| Plantillas de redes | Consistencia en Instagram y LinkedIn | Carrusel, cita, caso, consejo (Figma o Canva) | Alta |
| Imágenes Open Graph | Cada solución, caso y artículo | Generadas en código (`app/_og/`) | Media |
| Video del fundador | Home o Nosotros, LinkedIn | 60–90 s: por qué existe NexoBite y cómo trabajamos | Media |

Prohibido en todas las piezas: imágenes de bancos genéricos, personas generadas con IA, robots y cerebros, neón y degradados estridentes, y cifras o logos sin permiso.

---

## 8. Marketing

### Canales orgánicos

1. **Google Business Profile (Armenia):** pedir reseña a cada cliente al cerrar un proyecto, publicar cada semana y cargar fotos reales. Es el canal local con mejor relación entre esfuerzo y resultado.
2. **LinkedIn:** crear la página de empresa (hoy no existe) y activar el perfil personal del fundador, que en B2B suele llegar más lejos que la página. Contenido de opinión y casos.
3. **Instagram:** ya existe (`instagram.com/nexobite`). Reorientarlo de "asistente de WhatsApp" a soluciones, con los 4 pilares.
4. **SEO y blog:** ver secciones 5 y 6.
5. **Correo:** lista construida con los recursos descargables; un boletín mensual.

### Alianzas y comunidad (fuerte en el mercado regional)

- **Cámaras de comercio** del Quindío, Risaralda y Caldas: charlas o talleres sobre automatización para empresas.
- **Gremios y asociaciones sectoriales** de los sectores elegidos.
- **Agencias de marketing** que no hacen desarrollo: alianza de referidos (ellos traen el cliente, nosotros construimos).
- **Contadores y consultores empresariales:** ven de primera mano los procesos manuales de sus clientes.
- **Universidades locales:** eventos y talento.

### Programa de referidos

Para clientes y aliados: beneficio por cada proyecto cerrado que refieran (un mes de soporte gratis o un porcentaje del proyecto) **[PENDIENTE: definir beneficio]**.

### Proceso comercial

`Lead (web, WhatsApp, referido, anuncio) → Diagnóstico gratuito → Resumen escrito → Propuesta (plantilla actual de /propuesta-template) → Seguimiento a 3, 7 y 15 días → Cierre → Anticipo → Ejecución → Entrega → Reseña y caso`

- Registrar todos los leads en la **propia plataforma NexoBite**: es la mejor demostración de producto y da datos del embudo.
- Tiempo de primera respuesta objetivo: el mismo día hábil.

---

## 9. Publicidad

### Requisitos antes de invertir

1. **Medición:**
   - Instalar GA4 y la etiqueta de Google Ads.
   - Instalar el píxel de Meta (o la API de conversiones vía n8n).
   - Marcar como conversiones el **envío del formulario** y el **clic a WhatsApp**, que ya existe como evento `whatsapp_click`.
2. **Consentimiento:** banner de cookies con opción de rechazar, coherente con la política de privacidad.
3. **Páginas de destino:** cada campaña lleva a la página de su solución (o a una página dedicada), nunca a la home genérica.
4. **Seguimiento de origen:** UTM en todos los enlaces; el `ConversionTracker` ya añade atribución a los enlaces de WhatsApp.

### Campañas por fase

| Fase | Canal | Campaña | Segmentación | Objetivo |
| --- | --- | --- | --- | --- |
| 1 | **Google Ads (búsqueda)** | Una campaña por solución con palabras clave de intención ("diseño de páginas web Armenia", "desarrollo de software a la medida") | Eje Cafetero primero; luego Colombia para desarrollo a la medida | Diagnósticos agendados |
| 1 | **Google Ads (marca)** | Nombre de la marca | Colombia | Proteger búsquedas propias |
| 2 | **Meta (Facebook e Instagram)** | Remarketing a visitantes de la web con casos y recursos | Visitantes de los últimos 30–90 días | Volver y agendar |
| 2 | **Meta** | Recurso descargable (checklist) para dueños de empresa | Eje Cafetero, intereses de negocio, administradores de páginas de empresa | Leads para nutrir por correo |
| 3 | **LinkedIn Ads** | Contenido patrocinado (casos) a cargos de gerencia | Empresas de 10–200 empleados en Colombia | Solo cuando haya casos sólidos: es el canal más caro |

### Presupuesto

El monto lo define el negocio **[PENDIENTE]**. Recomendación de reparto para un piloto de 8 semanas:

- **60 %** Google Ads de búsqueda (intención alta).
- **25 %** Meta: remarketing y recurso descargable.
- **15 %** pruebas de anuncios (textos, ofertas, páginas).

Regla: no subir presupuesto hasta tener al menos 4 semanas de datos de costo por diagnóstico agendado.

### Ángulos creativos (sin promesas que no podamos cumplir)

- **Reto:** "¿Tu equipo pasa horas copiando datos entre Excel y WhatsApp? Lo automatizamos."
- **Local:** "Desarrollo de software en Armenia. Te visitamos y entendemos tu operación."
- **Proceso:** "Diagnóstico gratis, propuesta por escrito y pagas el saldo cuando lo recibes funcionando."
- **Caso** (cuando exista): "Así ayudamos a [cliente] a [resultado medido]."

---

## 10. Medición y KPIs

**Métrica principal:** diagnósticos agendados por mes.

| Etapa | Indicador | Fuente |
| --- | --- | --- |
| Atracción | Visitas orgánicas, impresiones en Google Business, alcance en LinkedIn | GA4, Search Console, Google Business, LinkedIn |
| Conversión | Tasa de contacto en la web (formulario + WhatsApp ÷ visitas) | GA4, eventos `data-analytics-event` |
| Calificación | % de leads que llegan a diagnóstico | Plataforma NexoBite (CRM) |
| Venta | % de diagnósticos que pasan a propuesta y % de propuestas que se cierran | CRM |
| Publicidad | Costo por lead y costo por diagnóstico, por canal | Google Ads, Meta |
| Clientes | Reseñas en Google, casos publicados, clientes con soporte mensual | Google Business, web, CRM |

Revisión: semanal (anuncios y leads) y mensual (embudo completo y contenido).

---

## 11. Hoja de ruta

| Fase | Semanas | Entregables | Responsable |
| --- | --- | --- | --- |
| **0. Fundamentos** | 1 | Decisiones pendientes cerradas (líneas, sectores, eslogan, casos, equipo); permisos de clientes; GA4 y píxeles | Tú (decisiones) · desarrollo (medición) |
| **1. Sitio nuevo** | 2–4 | Home de soluciones, `/soluciones/*` con redirecciones, `/plataforma`, `/nosotros`, `/contacto`, documentos de diseño actualizados | Desarrollo (Claude + tú) |
| **2. Prueba y contenido** | 3–6 | Sesión de fotos, 2 casos publicados, 4 artículos, plantillas de redes, LinkedIn de empresa, Google Business al día | Tú + fotógrafo + Claude (redacción) |
| **3. Adquisición** | 6–14 | Campañas de Google Ads, remarketing en Meta, recurso descargable, alianzas con 2 o 3 entidades locales | Tú + gestor de pauta |
| **4. Optimización** | 14+ | Ajustes por datos, nuevos casos, LinkedIn Ads si hay casos sólidos, páginas por sector | Equipo |

---

## 12. Decisiones pendientes

1. Líneas de solución definitivas (¿las 4 propuestas? ¿apps móviles o marketing?).
2. Sectores prioritarios (2 o 3).
3. Eslogan (opciones de la sección 4).
4. Clientes y proyectos que se pueden mostrar, con permiso por escrito.
5. Personas del equipo que aparecen en `/nosotros` (nombre, rol, foto).
6. Duración y formato del diagnóstico gratuito; si existe el sprint de descubrimiento pagado y su precio.
7. Si se publica un "desde $X" por línea de solución.
8. Presupuesto mensual de publicidad y quién la gestiona.
9. Beneficio del programa de referidos.

## 13. Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Discurso de "soluciones" sin prueba suena genérico | No lanzar anuncios hasta tener al menos 2 casos y el equipo visible |
| Perder el posicionamiento ganado con el asistente de WhatsApp (SEO, clientes actuales) | `/plataforma` conserva todo ese contenido y las URLs redirigen con 301 |
| Oferta demasiado amplia para un equipo pequeño | Priorizar 2 sectores y medir qué línea cierra más; recortar las que no |
| Costo alto de pauta sin medición | Fase 0 obligatoria antes de invertir |
| Copiar a Imaginamos de forma visible | Se adopta la estructura, no su texto ni su estética |
