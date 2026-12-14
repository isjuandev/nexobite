import { plans } from "@/lib/plans";
import { siteConfig } from "@/lib/site-config";

export interface FaqItem {
  q: string;
  a: string;
  link?: { href: string; label: string };
}

const start = plans.find((plan) => plan.id === "start");
if (!start) throw new Error("Falta el plan Start para la FAQ de precios.");
const { addressLocality, addressRegion } = siteConfig.contact.address;

/** Preguntas de la Plataforma NexoBite (página /plataforma). */
export const faqs: FaqItem[] = [
  {
    q: "¿Cuánto cuesta automatizar WhatsApp con NexoBite?",
    a: `El plan Start cuesta ${start.setupPrice} de implementación y ${start.monthlyPrice} al mes, en pesos colombianos. Incluye un número, hasta 15 respuestas frecuentes y el paso a un asesor. Los cargos de Meta por los mensajes de WhatsApp se pagan aparte.`,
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
    a: "Sales permite que el asistente agende citas en tu agenda NexoBite y haga seguimiento automático a los interesados. Si además necesitas una página web y un panel de clientes con etapas de venta y avisos a tu equipo, revisa Scale.",
  },
  {
    q: "¿Qué cubre la mensualidad?",
    a: "Incluye el mantenimiento del asistente, la revisión de su funcionamiento y soporte. Los ajustes y tiempos de atención dependen del plan. En Scale también mantenemos la página web y el panel de clientes.",
  },
  {
    q: "¿Cuánto tarda la implementación y cómo se paga?",
    a: "Según el plan, toma entre 5 y 25 días hábiles. Definimos el alcance por escrito. Pagas un anticipo al empezar y el saldo cuando revisas la entrega. Te enseñamos a usar el asistente con tu equipo.",
  },
  {
    q: "¿Puedo automatizar tareas fuera de WhatsApp?",
    a: "Sí. Si necesitas coordinar avisos internos, recordatorios o respuestas en Instagram, revisamos el proceso y cotizamos la automatización por separado.",
    link: { href: "/soluciones/automatizacion-e-ia", label: "Explorar la automatización de procesos" },
  },
];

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
