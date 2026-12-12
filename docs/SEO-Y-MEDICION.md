# SEO de NexoBite

## Qué debe resolver cada página

Estas búsquedas son hipótesis para contrastar con consultas reales de Google Search Console. No se han medido volúmenes ni posiciones.

| Página | Búsqueda que orienta el contenido | Decisión del visitante |
| --- | --- | --- |
| `/` | Software y páginas web en Armenia, Quindío | Encontrar un proveedor en el Eje Cafetero, elegir una solución o pedir diagnóstico |
| `/soluciones/software-a-medida` | Desarrollo de software a la medida en Colombia | Evaluar un cotizador, un portal o un sistema de reservas frente a una licencia |
| `/soluciones/paginas-web-para-empresas` | Diseño de páginas web para empresas en Colombia | Cotizar un sitio, conocer costos recurrentes y medir contactos |
| `/soluciones/automatizacion-e-ia` | Automatización de procesos con IA | Calcular el costo de una tarea y decidir qué delegar |
| `/soluciones/integracion-de-herramientas` | Conectar WhatsApp con CRM y calendario | Verificar compatibilidad y definir los datos que se comparten |
| `/plataforma` | Asistente de WhatsApp para empresas, planes y precios | Probar el simulador y comparar implementación y mantenimiento |
| Privacidad y condiciones | Consultas sobre NexoBite y sus políticas | Consultar los documentos vigentes |

## Cómo medir el resultado

1. Registrar la fecha de publicación y exportar en [Search Console](https://search.google.com/search-console) los 28 días completos anteriores. Separar las búsquedas de marca (NexoBite y Nexo Bite) de las demás. Filtrar por Colombia y comparar móvil y escritorio.
2. Revisar el [mapa del sitio](https://www.nexobite.com/sitemap.xml) en la propiedad verificada. Inspeccionar las seis páginas comerciales y comparar la URL canónica declarada con la que seleccionó Google. Registrar fechas de rastreo, exclusiones y errores.
3. Comparar los 28 días completos posteriores con la línea de base por página y consulta. Medir impresiones, clics, tasa de clics y posición media. Si cambia la mezcla de consultas, revisar cada grupo por separado.
4. Contrastar las visitas desde Google con los eventos `whatsapp_click` de Vercel Analytics por página, los formularios recibidos y los diagnósticos que confirma el equipo. Un clic abre la posibilidad de conversar. Solo el registro comercial permite confirmar el contacto y la venta. No atribuir todos los clics a Google.
5. Revisar que nombre, dirección, teléfono, horario y sitio coincidan con el Perfil de Empresa en Google. Mantener los datos oficiales en `lib/site-config.ts`.

| Señal | Siguiente comprobación |
| --- | --- |
| Una página no recibe impresiones | Revisar indexación, canónica y enlaces entrantes antes de cambiar el texto |
| Aumentan las impresiones pero bajan los clics | Comparar la misma consulta, dispositivo y posición. Revisar el título y el fragmento que Google muestra |
| Hay visitas sin consultas | Probar el recorrido desde la página de entrada hasta WhatsApp y contrastar la oferta con la búsqueda |
| Se repite una duda comercial | Responder con un ejemplo verificable en la página correspondiente y enlazar el siguiente paso |

## Mantenimiento

- Usar `pageMetadata` de `lib/metadata.ts` para cada ruta pública. Editar los servicios y sus preguntas en `lib/services.ts` y las preguntas de inicio y plataforma en `lib/faqs.ts`.
- Mantener las propuestas fuera del mapa del sitio. La plantilla permite el rastreo para que el buscador pueda [leer la directiva noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=es). Las propuestas de clientes conservan la exclusión de rastreo del proyecto. La información confidencial necesita control de acceso.
- Tras una modificación, comprobar en la compilación de producción que cada URL pública responde con 200, tiene un título, una descripción y una URL canónica propios, un h1 y datos estructurados coherentes con el contenido visible. Revisar las vistas de 375 y 1440 px.
