/**
 * Planes de la Plataforma NexoBite (COP).
 *
 * La fuente es el SaaS (`GET /public/plans`, ver `lib/plans.server.ts`). `fallbackPlans` es la copia
 * local que se usa si la API no responde: debe coincidir con el seed del SaaS
 * (migración 1799000000051-PlanCapabilitiesAndTypedCatalog). Este archivo no hace peticiones para que
 * lo puedan importar componentes de cliente.
 */

export type PlanId = "start" | "sales" | "scale";

/** Funciones que dependen del plan; las mismas claves que usa el SaaS. */
export const capabilityKeys = [
  "knowledgeBase",
  "leadCapture",
  "humanHandoff",
  "botScheduling",
  "appointmentReminders",
  "customerAutomations",
  "quotes",
  "botCancelAndWaitlist",
  "campaigns",
  "instagramChannel",
  "outboundWebhooks",
  "advancedReports",
] as const;

export type CapabilityKey = (typeof capabilityKeys)[number];

/** Cómo se nombra cada función en la comparación de la landing (lenguaje del cliente). */
export const capabilityLabels: Record<CapabilityKey, string> = {
  knowledgeBase: "Responde con la información de tu negocio",
  leadCapture: "Toma los datos del cliente",
  humanHandoff: "Pasa el chat a tu equipo",
  botScheduling: "Agenda, confirma y reprograma citas",
  appointmentReminders: "Recordatorios de cita por WhatsApp",
  customerAutomations: "Seguimiento automático a clientes",
  quotes: "Cotizaciones por chat",
  botCancelAndWaitlist: "Cancelaciones y lista de espera",
  campaigns: "Campañas por WhatsApp",
  instagramChannel: "Instagram en la misma bandeja",
  outboundWebhooks: "Conexión con tus otros sistemas",
  advancedReports: "Reportes avanzados",
};

export interface Plan {
  id: PlanId;
  /** "[01] START" */
  name: string;
  /** Promesa del plan. */
  subtitle: string;
  /** Para quién es. */
  target: string;
  setup: number;
  monthly: number;
  setupPrice: string;
  monthlyPrice: string;
  timeframe: string;
  highlighted: boolean;
  badge: string | null;
  features: string[];
  support: string;
  implementation: string;
  ctaText: string;
  whatsappMessage: string;
  limits: { conversations: number; customers: number; appointments: number; team: number; lines: number };
  capabilities: Record<CapabilityKey, boolean>;
}

export interface ComparisonRow {
  name: string;
  start: string;
  sales: string;
  scale: string;
}

/** Formatea pesos colombianos como en el sitio: $1.190.000 */
export function formatCOP(value: number) {
  return `$${value.toLocaleString("es-CO")}`;
}

/** Costo del primer año: pago único + 12 mensualidades. */
export function firstYearCost(plan: { setup: number; monthly: number }) {
  return plan.setup + plan.monthly * 12;
}

/** Nombre corto del plan ("[01] START" → "Start"). */
export function shortPlanName(name: string) {
  const raw = name.replace(/^\[\d+\]\s*/, "");
  return raw.charAt(0) + raw.slice(1).toLowerCase();
}

export const planOrder: PlanId[] = ["start", "sales", "scale"];

const START_CAPS: CapabilityKey[] = ["knowledgeBase", "leadCapture", "humanHandoff"];
const SALES_CAPS: CapabilityKey[] = [...START_CAPS, "botScheduling", "appointmentReminders", "customerAutomations", "quotes"];

const capabilitiesOf = (included: readonly CapabilityKey[]) =>
  Object.fromEntries(capabilityKeys.map((key) => [key, included.includes(key)])) as Record<CapabilityKey, boolean>;

/** Mensaje precargado de WhatsApp por plan (no viene del SaaS: es del sitio). */
export const planWhatsappMessages: Record<PlanId, string> = {
  start: "Hola NexoBite. Me interesa el Plan Start para atender el WhatsApp de mi negocio. Quiero coordinar la implementación.",
  sales: "Hola NexoBite. Me interesa el Plan Sales (citas y seguimiento automático). Quiero revisar si se adapta a mi negocio.",
  scale: "Hola NexoBite. Me interesa el Plan Scale (campañas, varias líneas e integraciones). Quiero agendar una revisión de mi caso.",
};

export const fallbackPlans: Plan[] = [
  {
    id: "start",
    name: "[01] START",
    subtitle: "Que ningún cliente se quede sin respuesta",
    target: "Para negocios locales y profesionales que pierden clientes por responder tarde o fuera de horario.",
    setup: 790000,
    monthly: 149000,
    setupPrice: formatCOP(790000),
    monthlyPrice: formatCOP(149000),
    timeframe: "5 a 7 días hábiles",
    highlighted: false,
    badge: null,
    features: [
      "Responde al instante, también de noche y los fines de semana",
      "Conoce tu negocio: horarios, precios y servicios",
      "Toma los datos del cliente y pasa el chat a tu asesor",
      "Bandeja de chats y panel de clientes para tu equipo",
      "1 número de WhatsApp con conexión oficial de Meta y chat en tu página web",
    ],
    support: "Soporte por WhatsApp en 1 día hábil",
    implementation: "1 hora de capacitación para tu equipo",
    ctaText: "Elegir Plan Start",
    whatsappMessage: planWhatsappMessages.start,
    limits: { conversations: 1000, customers: 1000, appointments: 80, team: 3, lines: 1 },
    capabilities: capabilitiesOf(START_CAPS),
  },
  {
    id: "sales",
    name: "[02] SALES",
    subtitle: "Que cada chat termine en una cita",
    target: "Para negocios de servicios con agenda: salud, belleza, asesorías y similares.",
    setup: 1490000,
    monthly: 249000,
    setupPrice: formatCOP(1490000),
    monthlyPrice: formatCOP(249000),
    timeframe: "10 a 14 días hábiles",
    highlighted: true,
    badge: "Recomendado",
    features: [
      "Todo lo del Plan Start",
      "El asistente agenda, confirma y reprograma citas en tu agenda NexoBite",
      "Recordatorios de cita por WhatsApp para reducir las ausencias",
      "Seguimiento automático a los clientes que no responden",
      "Cotizaciones por chat",
    ],
    support: "Soporte en menos de 4 horas hábiles y ajuste mensual de respuestas",
    implementation: "2 horas de capacitación para tu equipo",
    ctaText: "Elegir Plan Sales",
    whatsappMessage: planWhatsappMessages.sales,
    limits: { conversations: 5000, customers: 5000, appointments: 400, team: 10, lines: 1 },
    capabilities: capabilitiesOf(SALES_CAPS),
  },
  {
    id: "scale",
    name: "[03] SCALE",
    subtitle: "Que tu equipo venda más con menos esfuerzo",
    target: "Para empresas con equipo comercial, varias líneas o varias sedes.",
    setup: 2490000,
    monthly: 449000,
    setupPrice: formatCOP(2490000),
    monthlyPrice: formatCOP(449000),
    timeframe: "15 a 20 días hábiles",
    highlighted: false,
    badge: "Para equipos comerciales",
    features: [
      "Todo lo del Plan Sales",
      "Campañas por WhatsApp con plantillas aprobadas por Meta",
      "Hasta 3 números de WhatsApp e Instagram en la misma bandeja",
      "Integraciones con tus otros sistemas",
      "Reportes avanzados, cancelaciones y lista de espera",
    ],
    support: "Soporte en menos de 2 horas hábiles y revisión mensual de resultados",
    implementation: "3 horas de capacitación y acompañamiento el primer mes",
    ctaText: "Elegir Plan Scale",
    whatsappMessage: planWhatsappMessages.scale,
    limits: { conversations: 20000, customers: 25000, appointments: 1200, team: 25, lines: 3 },
    capabilities: capabilitiesOf(capabilityKeys),
  },
];

/** El plan de entrada (para "Planes desde…"). */
export function entryPlan(plans: Plan[]): Plan {
  return plans.find((plan) => plan.id === "start") ?? plans[0] ?? fallbackPlans[0];
}

/** Tabla "punto por punto", armada con las capacidades y límites de cada plan. */
export function buildFeatureComparison(plans: Plan[]): ComparisonRow[] {
  const byId = new Map(plans.map((plan) => [plan.id, plan]));
  const row = (name: string, value: (plan: Plan) => string): ComparisonRow => {
    const [start, sales, scale] = planOrder.map((id) => {
      const plan = byId.get(id);
      return plan ? value(plan) : "—";
    });
    return { name, start, sales, scale };
  };
  const count = (value: number) => value.toLocaleString("es-CO");

  return [
    row("Números de WhatsApp (conexión oficial de Meta)", (p) => count(p.limits.lines)),
    ...capabilityKeys.map((key) => row(capabilityLabels[key], (p) => (p.capabilities[key] ? "✓" : "—"))),
    row("Conversaciones al mes", (p) => count(p.limits.conversations)),
    row("Clientes guardados", (p) => count(p.limits.customers)),
    row("Citas al mes en la agenda", (p) => count(p.limits.appointments)),
    row("Personas de tu equipo con acceso", (p) => count(p.limits.team)),
    row("Tiempo para dejarlo listo", (p) => p.timeframe),
    row("Soporte", (p) => p.support),
    row("Mantenimiento mensual", (p) => `${p.monthlyPrice}/mes`),
  ];
}

/** Lo que se contrata aparte, con cualquier plan. Sin precio inventado: se cotiza. */
export const planAddOns = [
  {
    title: "Página web para tu negocio",
    text: "Diseñada a tu medida y conectada al chat de la plataforma. Se cotiza tras el diagnóstico.",
    href: "/soluciones/paginas-web-para-empresas",
    linkLabel: "Ver páginas web",
  },
  {
    title: "Más números o más conversaciones",
    text: "Si tu operación crece por encima del plan, ampliamos líneas y volumen sin cambiar de plataforma.",
    href: null,
    linkLabel: null,
  },
  {
    title: "¿Solo necesitas reservas?",
    text: "NexoBite Reservas es una página para que tus clientes agenden en línea, con una mensualidad más baja.",
    href: null,
    linkLabel: null,
  },
] as const;
