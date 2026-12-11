import type { IconType } from "react-icons";
import {
  FaClock,
  FaCopy,
  FaFolderMinus,
  FaChartLine,
  FaMobileAlt,
  FaSearch,
  FaBell,
  FaTable,
  FaPuzzlePiece,
  FaCoins,
  FaClipboardList,
  FaCogs,
  FaCheckDouble,
  FaGlobe,
  FaCode,
  FaBolt,
} from "react-icons/fa";
import { companyFaqs, faqs } from "@/lib/faqs";
import type { FaqItem } from "@/lib/faqs";

export type ServiceSlug =
  | "software-a-medida"
  | "paginas-web-para-empresas"
  | "automatizacion-e-ia"
  | "integracion-de-herramientas";

export type MockupKind = "whatsapp" | "web" | "integraciones" | "software";

interface IconItem {
  icon: IconType;
  title: string;
  description: string;
}

export interface Service {
  slug: ServiceSlug;
  /** Nombre corto para tarjetas, enlaces y migas de pan. */
  shortName: string;
  /** Etiqueta mono de la línea de solución (eyebrow del hero y chips). */
  category: string;
  icon: IconType;
  /** Resumen de una línea para tarjetas de "otros servicios". */
  summary: string;
  metaTitle: string;
  metaDescription: string;
  hero: {
    titleLead: string;
    titleAccent: string;
    lead: string;
    badges: { label: string; tone: "active" | "completed" | "waiting" }[];
    ctaLabel: string;
    ctaMessage: string;
    mockup: MockupKind;
  };
  problem: {
    titleLead: string;
    titleAccent: string;
    intro: string;
    items: IconItem[];
  };
  includes: {
    titleLead: string;
    titleAccent: string;
    intro: string;
    items: { title: string; description: string }[];
  };
  process: {
    intro: string;
    steps: {
      chip: string;
      icon: IconType;
      title: string;
      description: string;
      deliverable: string;
    }[];
  };
  /** `plans`: muestra los planes de la plataforma. `quote`: explica cómo se cotiza. */
  pricing: "plans" | "quote";
  faqs: FaqItem[];
  finalCta: {
    titleLead: string;
    titleAccent: string;
    description: string;
    message: string;
  };
}

export const services: Service[] = [
  {
    slug: "software-a-medida",
    shortName: "Desarrollo a la medida",
    category: "DESARROLLO A LA MEDIDA",
    icon: FaCode,
    summary:
      "Aplicaciones web para cuando las herramientas comunes no alcanzan: cotizadores, pantallas para clientes y sistemas de reservas.",
    metaTitle: "Software a Medida para Empresas en Colombia",
    metaDescription:
      "Programas hechos para tu negocio: cotizadores, pantallas para tus clientes y sistemas de reservas, con seguridad, copias de respaldo y soporte.",
    hero: {
      titleLead: "Un programa hecho",
      titleAccent: "a la medida de cómo trabaja tu negocio",
      lead: "Aplicaciones web para cuando las herramientas comunes no alcanzan: cotizadores, pantallas para tus clientes o sistemas de reservas, adaptados a tu forma de trabajar.",
      badges: [
        { label: "Adaptado a tu forma de trabajar", tone: "active" },
        { label: "Crece contigo y es tuyo", tone: "completed" },
        { label: "Soporte dedicado", tone: "waiting" },
      ],
      ctaLabel: "Hablar por WhatsApp",
      ctaMessage:
        "Hola NexoBite. Vi la página de software a medida y quiero contarles lo que necesita mi negocio.",
      mockup: "software",
    },
    problem: {
      titleLead: "Cuando las herramientas comunes no alcanzan,",
      titleAccent: "tu negocio se adapta a ellas",
      intro:
        "Un programa hecho a medida se adapta a cómo trabajas tú, no al revés.",
      items: [
        {
          icon: FaPuzzlePiece,
          title: "Herramientas que no encajan",
          description:
            "Terminas forzando tu forma de trabajar para que quepa en un programa pensado para todos y para nadie en particular.",
        },
        {
          icon: FaTable,
          title: "Procesos en hojas y mensajes sueltos",
          description:
            "Cotizaciones, reservas o pedidos manejados entre hojas de cálculo y chats, donde cuesta tener todo claro.",
        },
        {
          icon: FaCoins,
          title: "Pagar por lo que no usas",
          description:
            "Planes llenos de funciones que nunca abres mientras te falta justo la que necesitas.",
        },
      ],
    },
    includes: {
      titleLead: "Lo que podemos construir",
      titleAccent: "para ti",
      intro: "Cada proyecto parte de tu proceso real, no de una plantilla.",
      items: [
        {
          title: "Cotizadores",
          description: "Tus clientes calculan o piden su cotización solos, con tus reglas y tus precios.",
        },
        {
          title: "Pantallas para tus clientes",
          description: "Un espacio donde tus clientes ven su información, su estado o sus pedidos.",
        },
        {
          title: "Sistemas de reservas",
          description: "Reservas y agendas organizadas según cómo funciona tu negocio.",
        },
        {
          title: "Tecnología moderna y confiable",
          description: "Construido con herramientas actuales, pensado para durar y poder crecer.",
        },
        {
          title: "Es tuyo y crece contigo",
          description: "Se adapta a la forma de trabajar de tu negocio y se amplía cuando lo necesites.",
        },
        {
          title: "Seguridad y soporte",
          description: "Seguridad, copias de respaldo y soporte dedicado después de la entrega.",
        },
      ],
    },
    process: {
      intro: "Construimos contigo y te mostramos avances para que nada te sorprenda al final.",
      steps: [
        {
          chip: "Entender",
          icon: FaClipboardList,
          title: "Entendemos tu proceso y lo que necesitas resolver",
          description:
            "Revisamos cómo trabajas hoy, dónde se complica y qué debería hacer el programa. Todo queda definido por escrito.",
          deliverable: "Propuesta con alcance, plazo y valor",
        },
        {
          chip: "Construir",
          icon: FaCogs,
          title: "Lo diseñamos y lo construimos contigo",
          description:
            "Desarrollamos el programa y te vamos mostrando avances para ajustar a tiempo.",
          deliverable: "Programa funcionando y revisado contigo",
        },
        {
          chip: "Entregar",
          icon: FaCheckDouble,
          title: "Lo entregamos y te acompañamos",
          description:
            "Lo ponemos en marcha, capacitamos a tu equipo y te damos soporte para que siga funcionando bien.",
          deliverable: "Capacitación, copias de respaldo y soporte",
        },
      ],
    },
    pricing: "quote",
    faqs: [
      {
        q: "¿Qué tipo de programas construyen?",
        a: "Aplicaciones web para cuando las herramientas comunes no alcanzan: cotizadores, pantallas para tus clientes o sistemas de reservas. Si tu necesidad es distinta, cuéntanosla y vemos si tiene sentido construirla.",
      },
      {
        q: "¿El programa es mío?",
        a: "Sí. Se construye para tu negocio, crece contigo y es tuyo. Los términos quedan escritos en la propuesta.",
      },
      {
        q: "¿Cuánto cuesta y cuánto se demora?",
        a: "Depende de lo que necesites. Después de revisar tu caso recibes una propuesta por escrito con lo que incluye, el plazo y el valor, y el pago se divide en un anticipo al empezar y el saldo cuando recibas todo funcionando.",
      },
      {
        q: "¿Qué pasa después de entregarlo?",
        a: "Incluimos seguridad, copias de respaldo y soporte dedicado, para que el programa siga funcionando y puedas pedir ajustes cuando lo necesites.",
      },
      companyFaqs[5],
    ],
    finalCta: {
      titleLead: "Cuéntanos qué necesita tu negocio y vemos si",
      titleAccent: "un programa a medida es la salida",
      description:
        "Conversemos por WhatsApp. Escuchamos tu proceso y te decimos con honestidad si necesitas algo a medida o una herramienta más simple.",
      message:
        "Hola NexoBite. Estuve en la página de software a medida y quiero agendar un diagnóstico gratuito.",
    },
  },
  {
    slug: "paginas-web-para-empresas",
    shortName: "Páginas web que venden",
    category: "PÁGINAS WEB",
    icon: FaGlobe,
    summary:
      "Páginas web rápidas, con textos que convencen y botones que llevan al cliente directo a tu WhatsApp.",
    metaTitle: "Páginas Web para Empresas que Convierten Visitas en Clientes",
    metaDescription:
      "Páginas web rápidas, hechas a tu medida, con textos que convencen y botones directos a tu WhatsApp. Listas para el celular y para Google.",
    hero: {
      titleLead: "Una página web hecha para que",
      titleAccent: "tus visitas te escriban por WhatsApp",
      lead: "Páginas web rápidas y claras, con textos que convencen y pensadas para que quien te visita te escriba directo por WhatsApp.",
      badges: [
        { label: "Diseño a tu medida", tone: "active" },
        { label: "Carga rápido en el celular", tone: "completed" },
        { label: "Lista para Google", tone: "waiting" },
      ],
      ctaLabel: "Cotizar página web por WhatsApp",
      ctaMessage:
        "Hola NexoBite. Vi la página de desarrollo web y quiero cotizar una página para mi negocio.",
      mockup: "web",
    },
    problem: {
      titleLead: "Una página que no vende",
      titleAccent: "es solo una tarjeta bonita",
      intro:
        "Tener web no es lo mismo que conseguir clientes con ella. Estos son los tres problemas más comunes.",
      items: [
        {
          icon: FaChartLine,
          title: "Visitas que no se vuelven clientes",
          description:
            "La gente entra, mira y se va porque no encuentra qué hacer. Sin un camino claro hacia tu WhatsApp, el interés se pierde.",
        },
        {
          icon: FaMobileAlt,
          title: "Una web lenta o difícil en el celular",
          description:
            "La mayoría de tus clientes te visita desde el teléfono. Si tarda en cargar o se ve mal, se van antes de leer.",
        },
        {
          icon: FaSearch,
          title: "Nadie te encuentra en Google",
          description:
            "Sin una base técnica bien hecha, tu negocio no aparece cuando alguien busca lo que tú ofreces.",
        },
      ],
    },
    includes: {
      titleLead: "Lo que incluye tu",
      titleAccent: "página web",
      intro: "Una web pensada para atraer, convencer y llevar al cliente al chat.",
      items: [
        {
          title: "Diseño a tu medida",
          description: "Sin plantillas genéricas ni moldes lentos. Se ve como tu negocio.",
        },
        {
          title: "Carga rápido en el celular",
          description: "Pensada primero para el teléfono, donde está la mayoría de tus clientes.",
        },
        {
          title: "Textos que convencen",
          description: "Mensajes claros, escritos para atraer y vender, no para llenar espacio.",
        },
        {
          title: "Botones directos a tu WhatsApp",
          description: "Cada botón y formulario abre el chat con el mensaje listo, sin pasos de más.",
        },
        {
          title: "Dirección web propia y alojamiento",
          description: "Tu dirección web, candado de seguridad y el alojamiento resueltos por nosotros.",
        },
        {
          title: "Lista para que te encuentren",
          description: "Base técnica para Google y medición de cuánta gente te escribe desde tu web.",
        },
      ],
    },
    process: {
      intro: "Un proceso corto y acompañado, donde tú apruebas cada decisión importante.",
      steps: [
        {
          chip: "Entender",
          icon: FaClipboardList,
          title: "Conocemos tu negocio y definimos el mensaje",
          description:
            "Hablamos de lo que vendes, a quién y qué quieres que haga quien te visita. De ahí sale la estructura de la página.",
          deliverable: "Estructura y mensajes de la página aprobados",
        },
        {
          chip: "Construir",
          icon: FaCogs,
          title: "Diseñamos y armamos tu web",
          description:
            "Creamos el diseño, escribimos los textos y conectamos los botones a tu WhatsApp. Revisas el avance antes de publicar.",
          deliverable: "Página lista y revisada contigo",
        },
        {
          chip: "Lanzar",
          icon: FaCheckDouble,
          title: "La publicamos y la dejamos midiendo",
          description:
            "Publicamos con tu dirección web, verificamos que se vea bien en celular y medimos cuánta gente te escribe desde ella.",
          deliverable: "Web publicada y medición activa",
        },
      ],
    },
    pricing: "quote",
    faqs: [
      {
        q: "¿La página incluye dirección web y alojamiento?",
        a: "Sí, nos encargamos de la dirección web propia, el candado de seguridad y el alojamiento. En el Plan Scale el primer año de alojamiento ya va incluido; para una página contratada sola, lo dejamos escrito en la propuesta.",
      },
      {
        q: "¿Se ve bien en el celular?",
        a: "Sí. La diseñamos pensando primero en el teléfono y la probamos antes de publicarla, porque ahí está la mayoría de tus clientes.",
      },
      {
        q: "¿Puedo pedir solo la página, sin el asistente de WhatsApp?",
        a: "Sí. Puedes contratar solo lo que necesitas hoy y sumar más cuando tu negocio crezca. Si quieres la web conectada al asistente y al registro de clientes, el Plan Scale lo incluye todo en uno.",
      },
      {
        q: "¿Cómo sé si la página me está trayendo clientes?",
        a: "Medimos cuánta gente te escribe a tu WhatsApp desde la web, para que veas con datos si la página está funcionando.",
      },
      companyFaqs[3],
    ],
    finalCta: {
      titleLead: "Cuéntanos de tu negocio y te decimos",
      titleAccent: "cómo debería verse tu página",
      description:
        "Conversemos por WhatsApp. Revisamos lo que ofreces, cómo te encuentran hoy tus clientes y qué necesita tu web para que te escriban más.",
      message:
        "Hola NexoBite. Estuve en la página de desarrollo web y quiero agendar un diagnóstico gratuito para mi página.",
    },
  },
  {
    slug: "automatizacion-e-ia",
    shortName: "Automatización e IA",
    category: "AUTOMATIZACIÓN E IA",
    icon: FaBolt,
    summary:
      "Flujos automáticos y asistentes que hacen las tareas repetitivas por tu equipo, en WhatsApp, Instagram o tus herramientas.",
    metaTitle: "Automatización de Procesos e IA para Empresas en Colombia",
    metaDescription:
      "Automatizamos tareas repetitivas y la atención en WhatsApp e Instagram con asistentes que responden con tu información. Proyectos a la medida para empresas en Colombia.",
    hero: {
      titleLead: "Automatizamos las tareas repetitivas para que",
      titleAccent: "tu equipo se dedique a lo importante",
      lead: "Diseñamos flujos automáticos y asistentes con inteligencia artificial que responden, registran, avisan y hacen seguimiento por ti. Usamos la IA solo donde aporta un resultado claro.",
      badges: [
        { label: "Atención en WhatsApp e Instagram", tone: "active" },
        { label: "Avisos y seguimientos automáticos", tone: "completed" },
        { label: "IA solo donde aporta", tone: "waiting" },
      ],
      ctaLabel: "Contarles qué quiero automatizar",
      ctaMessage:
        "Hola NexoBite. Vi la página de automatización e IA y quiero contarles qué tareas quiero automatizar en mi empresa.",
      mockup: "whatsapp",
    },
    problem: {
      titleLead: "El tiempo de tu equipo se va en",
      titleAccent: "tareas que se pueden automatizar",
      intro: "Cuando todo depende de hacerlo a mano, el equipo se agota y los clientes esperan.",
      items: [
        {
          icon: FaCopy,
          title: "Las mismas respuestas todo el día",
          description:
            "Precios, horarios, catálogos y estados de pedido. Tu equipo copia y pega en lugar de atender lo que de verdad necesita a una persona.",
        },
        {
          icon: FaClock,
          title: "Clientes que esperan",
          description:
            "Quien responde primero suele quedarse con la venta. Si tu cliente espera, es probable que ya haya escrito a tu competencia.",
        },
        {
          icon: FaClipboardList,
          title: "Pasos que dependen de la memoria",
          description:
            "Confirmar citas, recordar pagos o volver a escribirle a un interesado depende de que alguien se acuerde.",
        },
      ],
    },
    includes: {
      titleLead: "Lo que podemos",
      titleAccent: "automatizar por ti",
      intro: "Cada automatización se diseña con tu información y tu forma de trabajar.",
      items: [
        {
          title: "Asistentes en WhatsApp e Instagram",
          description:
            "Responden las preguntas de siempre al instante, averiguan qué necesita el cliente y pasan el chat a una persona cuando hace falta.",
        },
        {
          title: "Confirmaciones y recordatorios",
          description: "Citas, pedidos y pagos se confirman y se recuerdan solos.",
        },
        {
          title: "Seguimiento a interesados",
          description: "Mensajes programados que retoman a los clientes que no respondieron.",
        },
        {
          title: "Avisos a tu equipo",
          description: "Tu equipo se entera al instante cuando llega un cliente o algo necesita atención.",
        },
        {
          title: "IA con límites claros",
          description:
            "El asistente responde con la información que tú apruebas. Si no sabe algo, no inventa: pasa el caso a una persona.",
        },
        {
          title: "Capacitación y ajustes",
          description: "Te enseñamos a usarlo y mejoramos las respuestas con el uso.",
        },
      ],
    },
    process: {
      intro: "Empezamos por lo que más tiempo le quita a tu equipo.",
      steps: [
        {
          chip: "Diagnóstico",
          icon: FaClipboardList,
          title: "Encontramos qué conviene automatizar",
          description:
            "Revisamos tus procesos y elegimos las tareas donde automatizar ahorra más tiempo.",
          deliverable: "Lista de tareas a automatizar, priorizadas",
        },
        {
          chip: "Construcción",
          icon: FaCogs,
          title: "Lo construimos y lo probamos contigo",
          description:
            "Armamos los flujos y los asistentes con tu información y los probamos antes de activarlos.",
          deliverable: "Automatizaciones probadas con tu equipo",
        },
        {
          chip: "Acompañamiento",
          icon: FaCheckDouble,
          title: "Lo activamos y lo mejoramos",
          description:
            "Lo ponemos en marcha, capacitamos a tu equipo y ajustamos según los resultados.",
          deliverable: "Capacitación + mejoras continuas",
        },
      ],
    },
    pricing: "quote",
    faqs: [
      {
        q: "¿Qué tareas se pueden automatizar?",
        a: "Casi cualquier tarea que se repita y siga reglas claras: responder preguntas frecuentes, registrar clientes, confirmar citas, enviar recordatorios, avisar a tu equipo o hacer seguimiento. En el diagnóstico revisamos cuáles te ahorran más tiempo.",
      },
      {
        q: "¿El asistente con inteligencia artificial puede inventar respuestas?",
        a: "No debe. Responde con la información que tú apruebas y, si le preguntan algo que no sabe, orienta al cliente y avisa a tu equipo para que una persona tome el chat.",
      },
      {
        q: "¿Tengo que cambiar las herramientas que ya uso?",
        a: "No necesariamente. Siempre que se pueda, conectamos la automatización a lo que ya usas. Si alguna herramienta no lo permite, te lo decimos en la propuesta.",
      },
      faqs[0],
      {
        q: "¿Tienen un asistente de WhatsApp listo para usar?",
        a: "Sí. Nuestra Plataforma NexoBite atiende WhatsApp, agenda citas y ordena a tus clientes, con planes publicados en pesos colombianos. La encuentras en la página de la plataforma.",
      },
      {
        q: "¿Cómo se cotiza y se paga?",
        a: "Después del diagnóstico recibes una propuesta por escrito con lo que incluye, el plazo y el valor. El pago se divide en dos partes: un anticipo al empezar y el saldo cuando recibes todo funcionando.",
      },
    ],
    finalCta: {
      titleLead: "Cuéntanos qué tareas le quitan más tiempo a tu equipo y",
      titleAccent: "te decimos cómo automatizarlas",
      description:
        "Conversemos por WhatsApp. Revisamos tu caso y te proponemos por dónde empezar, antes de que tomes cualquier decisión.",
      message:
        "Hola NexoBite. Estuve en la página de automatización e IA y quiero agendar un diagnóstico gratuito.",
    },
  },
  {
    slug: "integracion-de-herramientas",
    shortName: "Integración de herramientas",
    category: "INTEGRACIONES",
    icon: FaCogs,
    summary:
      "Unimos tus chats y tus ventas con las herramientas que ya usas, para que no pases datos a mano.",
    metaTitle: "Conexión de Herramientas y Automatización de Ventas",
    metaDescription:
      "Conectamos tus chats, tu calendario y tu registro de clientes para que cada cliente interesado se guarde solo y tu equipo se entere al instante.",
    hero: {
      titleLead: "Tus chats y tus ventas conectados,",
      titleAccent: "sin pasar datos a mano",
      lead: "Unimos tus chats y tus ventas con las herramientas que ya usas, para que cada cliente interesado quede guardado y tu equipo se entere al instante.",
      badges: [
        { label: "Cada cliente se guarda solo", tone: "active" },
        { label: "Avisos a tu equipo", tone: "completed" },
        { label: "Con las herramientas que ya usas", tone: "waiting" },
      ],
      ctaLabel: "Hablar por WhatsApp",
      ctaMessage:
        "Hola NexoBite. Vi la página de conexión de herramientas y quiero revisar cómo conectar mis chats y mis ventas.",
      mockup: "integraciones",
    },
    problem: {
      titleLead: "Cuando las herramientas no se hablan,",
      titleAccent: "tu equipo hace de puente",
      intro:
        "Pasar datos de un lado a otro a mano consume tiempo y deja huecos por donde se pierden clientes.",
      items: [
        {
          icon: FaTable,
          title: "Datos copiados a mano",
          description:
            "Del chat a una hoja, de la hoja a otra herramienta. Cada paso manual es tiempo perdido y una oportunidad de error.",
        },
        {
          icon: FaFolderMinus,
          title: "Clientes que se pierden entre aplicaciones",
          description:
            "Si cada cliente queda en un lugar distinto, nadie sabe en qué punto está ni quién debe escribirle.",
        },
        {
          icon: FaBell,
          title: "Tu equipo se entera tarde",
          description:
            "Un cliente listo para comprar espera horas porque nadie vio el mensaje a tiempo.",
        },
      ],
    },
    includes: {
      titleLead: "Lo que conectamos",
      titleAccent: "para ti",
      intro: "Trabajamos con lo que ya usas. No tienes que cambiar tus herramientas.",
      items: [
        {
          title: "Cada cliente se guarda al instante",
          description:
            "Cuando alguien escribe y muestra interés, queda registrado con sus datos y su conversación.",
        },
        {
          title: "Avisos a tu equipo",
          description:
            "Tu equipo recibe una notificación por chat o correo cuando llega un cliente que hay que atender.",
        },
        {
          title: "Confirmaciones automáticas",
          description:
            "Mensajes de confirmación enviados solos, sin que nadie tenga que acordarse.",
        },
        {
          title: "Seguimiento a los interesados",
          description:
            "Si el cliente no compra de inmediato, se le vuelve a escribir a tiempo para retomar la conversación.",
        },
        {
          title: "Conexión entre tus herramientas",
          description:
            "Unimos tu calendario, tus hojas de cálculo o tu sistema de ventas con tus chats.",
        },
        {
          title: "Vigilancia continua",
          description:
            "Revisamos que todo siga funcionando y te ayudamos cuando algo se presente.",
        },
      ],
    },
    process: {
      intro: "Primero entendemos cómo trabajas hoy; después conectamos solo lo que tiene sentido.",
      steps: [
        {
          chip: "Entender",
          icon: FaClipboardList,
          title: "Revisamos cómo trabajas hoy",
          description:
            "Vemos por dónde entran tus clientes, qué herramientas usas y en qué puntos tu equipo pasa datos a mano.",
          deliverable: "Mapa de lo que se conecta y en qué orden",
        },
        {
          chip: "Conectar",
          icon: FaCogs,
          title: "Conectamos y probamos contigo",
          description:
            "Unimos las herramientas, configuramos los avisos y probamos con casos reales de tu negocio.",
          deliverable: "Conexiones funcionando y probadas",
        },
        {
          chip: "Vigilar",
          icon: FaCheckDouble,
          title: "Lo activamos y lo vigilamos",
          description:
            "Dejamos todo en marcha, capacitamos a tu equipo y revisamos que nada falle con el tiempo.",
          deliverable: "Capacitación y vigilancia continua",
        },
      ],
    },
    pricing: "quote",
    faqs: [
      {
        q: "¿Qué herramientas se pueden conectar?",
        a: "Tus chats con tu calendario, tus hojas de cálculo, tu sistema de ventas y los canales de mensajes que ya uses. En el diagnóstico vemos cuáles conviene conectar primero según tu caso.",
      },
      {
        q: "¿Tengo que cambiar las herramientas que ya uso?",
        a: "No. Trabajamos con lo que ya tienes y solo agregamos las conexiones necesarias para que no pases datos a mano.",
      },
      {
        q: "¿Qué pasa si una conexión falla?",
        a: "Vigilamos que todo funcione y te ayudamos cuando algo se presente. Esa vigilancia hace parte del mantenimiento mensual.",
      },
      {
        q: "¿Puedo contratarlo sin el asistente de WhatsApp?",
        a: "Sí. Puedes contratar solo lo que necesitas hoy y sumar más cuando tu negocio crezca.",
      },
      companyFaqs[5],
    ],
    finalCta: {
      titleLead: "Mostremos dónde tu equipo pierde tiempo y",
      titleAccent: "cómo conectarlo todo",
      description:
        "Conversemos por WhatsApp. Revisamos cómo trabajas hoy y te decimos qué conexiones te ahorran más tiempo primero.",
      message:
        "Hola NexoBite. Estuve en la página de conexión de herramientas y quiero agendar un diagnóstico gratuito.",
    },
  },
];

/** Opciones del campo "¿Qué te interesa?" del formulario de contacto (las valida `/api/leads`). */
export const leadSolutionOptions = [
  ...services.map((s) => ({ value: s.slug as string, label: s.shortName })),
  { value: "plataforma", label: "Plataforma NexoBite (WhatsApp)" },
  { value: "no-lo-se", label: "Aún no lo tengo claro" },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
