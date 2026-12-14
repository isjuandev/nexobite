import { entryPlan, fallbackPlans, type Plan } from "@/lib/plans";
import { siteConfig } from "@/lib/site-config";

export interface FaqItem {
  q: string;
  a: string;
  link?: { href: string; label: string };
}

const { addressLocality, addressRegion } = siteConfig.contact.address;

/** Preguntas de la Plataforma NexoBite (página /plataforma), con los precios y planes vigentes. */
export function buildPlatformFaqs(plans: Plan[]): FaqItem[] {
  const start = entryPlan(plans);
  return [
    {
      q: "¿Cuánto cuesta automatizar WhatsApp con NexoBite?",
      a: `El plan Start cuesta ${start.setupPrice} de implementación y ${start.monthlyPrice} al mes, en pesos colombianos. Incluye un número de WhatsApp, un asistente que conoce tu negocio y el paso a un asesor. Los cargos de Meta por los mensajes de WhatsApp se pagan aparte.`,
      link: { href: "#precios", label: "Comparar Start, Sales y Scale" },
    },
    {
      q: "¿Puedo seguir usando mi número de WhatsApp?",
      a: "Sí. Conectamos tu número por la plataforma oficial de Meta, siguiendo las políticas de WhatsApp Business. Antes de empezar revisamos contigo los requisitos y te acompañamos en la verificación de tu negocio.",
    },
    {
      q: "¿Cuándo pasa la conversación a una persona?",
      a: "El asistente recoge los datos básicos y responde las preguntas que preparas con nosotros. Si el cliente pide hablar con alguien o necesita una respuesta fuera de esa información, el caso pasa a tu equipo.",
      link: { href: "#demo", label: "Probar una conversación en el simulador" },
    },
    {
      q: "¿Qué plan necesito para agendar citas y hacer seguimiento?",
      a: "Sales: el asistente agenda, confirma y reprograma citas en tu agenda NexoBite, envía recordatorios y hace seguimiento automático a los clientes que no responden. Si además necesitas campañas, varias líneas, Instagram o conectar tus otros sistemas, revisa Scale.",
    },
    {
      q: "¿La página web está incluida en algún plan?",
      a: "No. La página web es un adicional que cotizamos después del diagnóstico y se conecta al chat de la plataforma. Así pagas solo lo que tu negocio necesita.",
      link: { href: "/soluciones/paginas-web-para-empresas", label: "Ver páginas web para empresas" },
    },
    {
      q: "¿Qué cubre la mensualidad?",
      a: "Incluye la plataforma, el mantenimiento del asistente, la revisión de su funcionamiento y soporte. Los tiempos de atención y los ajustes dependen del plan.",
    },
    {
      q: "¿Cuánto tarda la implementación y cómo se paga?",
      a: `Toma ${start.timeframe} en Start y hasta ${(plans.find((plan) => plan.id === "scale") ?? start).timeframe} en Scale. Definimos el alcance por escrito. Pagas un anticipo al empezar y el saldo cuando revisas la entrega. Te enseñamos a usar el asistente con tu equipo.`,
    },
    {
      q: "¿Puedo automatizar tareas fuera de WhatsApp?",
      a: "Sí. Si necesitas coordinar avisos internos, recordatorios u otros procesos de tu empresa, revisamos el proceso y cotizamos la automatización por separado.",
      link: { href: "/soluciones/automatizacion-e-ia", label: "Explorar la automatización de procesos" },
    },
  ];
}

/** Respaldo con los planes locales (la página /plataforma usa `buildPlatformFaqs(await getPlans())`). */
export const faqs: FaqItem[] = buildPlatformFaqs(fallbackPlans);

export const companyFaqs: FaqItem[] = [
  {
    q: "¿Dónde está NexoBite y en qué ciudades atiende?",
    a: `Estamos en ${addressLocality}, ${addressRegion}. Atendemos presencialmente en el Eje Cafetero, incluidas Pereira y Manizales, y trabajamos a distancia con empresas de toda Colombia.`,
  },
  {
    q: "¿Qué necesito para el diagnóstico gratis?",
    a: "Trae un ejemplo de lo que quieres resolver. Puede ser una cotización que toma demasiado tiempo o una reserva que debes registrar en dos sitios. Revisamos los pasos contigo y te recomendamos por dónde empezar, sin compromiso.",
  },
  {
    q: "¿Cuánto cuesta desarrollar una solución a la medida?",
    a: "El precio depende de las funciones, los usuarios y las herramientas que debamos conectar. Después del diagnóstico recibes una propuesta con el alcance, el plazo y el valor. Si buscas atención por WhatsApp, la plataforma tiene planes con precios publicados.",
    link: { href: "/plataforma#precios", label: "Consultar los planes de WhatsApp en pesos colombianos" },
  },
  {
    q: "¿Necesito un sistema nuevo o puedo conectar lo que ya uso?",
    a: "Si tu equipo solo copia los mismos datos de un lugar a otro, primero revisamos si las herramientas se pueden conectar. Si necesitas aplicar reglas propias, como calcular precios según medidas y materiales, puede convenirte un sistema a la medida.",
    link: { href: "/soluciones/integracion-de-herramientas", label: "Ver ejemplos de integración de sistemas" },
  },
  {
    q: "¿Cómo se paga un proyecto y qué pasa después de la entrega?",
    a: "Pagas un anticipo al empezar y el saldo cuando revisas que lo acordado funciona. Capacitamos a tu equipo y ofrecemos mantenimiento mensual con soporte, copias de seguridad y ajustes pequeños.",
  },
];
