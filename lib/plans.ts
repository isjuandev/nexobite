/** Planes comerciales de NexoBite (COP). Fuente única para la landing y las páginas de servicio. */

/** Formatea pesos colombianos como en el sitio: $1.190.000 */
export function formatCOP(value: number) {
  return `$${value.toLocaleString("es-CO")}`;
}

/** Costo del primer año: pago único + 12 mensualidades. */
export function firstYearCost(plan: { setup: number; monthly: number }) {
  return plan.setup + plan.monthly * 12;
}

export const plans = [
  {
    id: "start",
    name: "[01] START",
    subtitle: "Respuesta Inmediata a tus Clientes",
    target: "Para negocios locales y profesionales que pierden clientes por responder tarde o fuera de horario.",
    setup: 1190000,
    monthly: 140000,
    days: [5, 7] as const,
    setupPrice: formatCOP(1190000),
    monthlyPrice: formatCOP(140000),
    timeframe: "5 a 7 días hábiles",
    highlighted: false,
    badge: null,
    features: [
      "1 número de WhatsApp (conexión oficial o económica)",
      "Saludo, menú y hasta 15 respuestas a las preguntas más comunes",
      "Pide los datos básicos y pasa el chat a tu asesor",
      "1 hora de capacitación para tu equipo",
      "Vigilamos que todo funcione y cambiamos textos 2 veces al mes",
    ],
    ctaText: "Elegir Plan Start",
    whatsappMessage:
      "Hola NexoBite. Me interesa el Plan Start de atención para mi negocio. Quiero coordinar la implementación.",
  },
  {
    id: "sales",
    name: "[02] SALES",
    subtitle: "Ventas y Citas Automáticas",
    target: "Para empresas de servicios que reciben muchas consultas y quieren saber quién sí va a comprar y agendar citas sin esfuerzo.",
    setup: 1890000,
    monthly: 220000,
    days: [10, 14] as const,
    setupPrice: formatCOP(1890000),
    monthlyPrice: formatCOP(220000),
    timeframe: "10 a 14 días hábiles",
    highlighted: true,
    badge: "MÁS ELEGIDO · IDEAL PARA EMPRESAS DE SERVICIOS",
    features: [
      "Todo lo incluido en el Plan Start",
      "Asistente que conoce tu negocio y responde como tú",
      "Identifica quién va a comprar y agenda citas en tu calendario",
      "Guarda cada interesado y le vuelve a escribir a las 24 horas",
      "Mejoramos las respuestas cada mes y te atendemos en menos de 4 horas",
    ],
    ctaText: "Elegir Plan Sales",
    whatsappMessage:
      "Hola NexoBite. Me interesa el Plan Sales (ventas y citas automáticas). Quiero revisar si se adapta a mi negocio.",
  },
  {
    id: "scale",
    name: "[03] SCALE",
    subtitle: "Todo en Uno (Página Web + WhatsApp + Registro de Clientes)",
    target: "Para empresas que quieren todo resuelto: conseguir clientes en la web, atenderlos en WhatsApp y tenerlos ordenados en un solo lugar.",
    setup: 3490000,
    monthly: 290000,
    days: [20, 25] as const,
    setupPrice: formatCOP(3490000),
    monthlyPrice: formatCOP(290000),
    timeframe: "20 a 25 días hábiles",
    highlighted: false,
    badge: "SOLUCIÓN TODO EN UNO",
    features: [
      "Página web a tu medida, lista para celular y Google, con el primer año de alojamiento",
      "Todo lo del Plan Sales, conectado a tu página web",
      "Sistema de ventas con aviso inmediato a tu equipo cuando llega un cliente",
      "2 horas de capacitación para tu equipo de ventas",
      "Mantenimiento de tu web y tu sistema, con atención en menos de 2 horas",
    ],
    ctaText: "Elegir Plan Scale",
    whatsappMessage:
      "Hola NexoBite. Me interesa el Plan Scale (Página web + WhatsApp + registro de clientes). Quiero agendar una revisión de mi caso.",
  },
];

export const featureComparison = [
  { name: "Conexión de WhatsApp (oficial o económica)", start: "✓ (1 línea)", sales: "✓ (1 línea)", scale: "✓ (1 línea)" },
  { name: "Respuestas automáticas fuera de horario", start: "✓", sales: "✓", scale: "✓" },
  { name: "Respuestas a dudas y catálogos", start: "Hasta 15", sales: "Ilimitadas", scale: "Ilimitadas" },
  { name: "Detecta quién sí quiere comprar", start: "—", sales: "✓", scale: "✓" },
  { name: "Citas automáticas en tu calendario", start: "—", sales: "✓", scale: "✓" },
  { name: "Seguimiento automático a interesados", start: "—", sales: "✓", scale: "✓" },
  { name: "Página web hecha a tu medida", start: "—", sales: "—", scale: "✓ (Hasta 6 secciones)" },
  { name: "Registro y orden de tus clientes", start: "—", sales: "Hoja simple", scale: "Sistema de ventas completo" },
  { name: "Tiempo para dejarlo listo", start: "5–7 días", sales: "10–14 días", scale: "20–25 días" },
  { name: "Mantenimiento mensual", start: "$140.000/mes", sales: "$220.000/mes", scale: "$290.000/mes" },
];
