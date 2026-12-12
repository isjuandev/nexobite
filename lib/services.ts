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
    shortName: "Software a la medida",
    category: "DESARROLLO A LA MEDIDA",
    icon: FaCode,
    summary:
      "Cotizadores, portales de clientes y sistemas de reservas hechos con tus reglas de precios, horarios y permisos.",
    metaTitle: "Desarrollo de software a la medida en Colombia",
    metaDescription:
      "Creamos cotizadores, portales de clientes y sistemas de reservas con las reglas de tu empresa. Solicita un diagnóstico gratis y una propuesta por escrito.",
    hero: {
      titleLead: "Software a la medida",
      titleAccent: "para tu empresa",
      lead: "Si cada cotización depende de una hoja de cálculo o cada reserva se confirma por chat, creamos una aplicación web para que tu equipo trabaje con la misma información.",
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
      titleLead: "¿Tu equipo depende de",
      titleAccent: "una hoja de cálculo?",
      intro:
        "Cuando varias personas editan versiones distintas de un archivo, hasta confirmar un precio puede tomar varias llamadas.",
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
      titleLead: "Aplicaciones web",
      titleAccent: "para tu operación",
      intro: "Un taller, por ejemplo, puede calcular una cotización a partir de medidas, materiales y cantidades. El cliente consulta la propuesta y el equipo trabaja con el mismo precio.",
      items: [
        {
          title: "Cotizadores",
          description: "Tus clientes calculan o piden su cotización solos, con tus reglas y tus precios.",
        },
        {
          title: "Portales de clientes",
          description: "Un espacio donde tus clientes ven su información, su estado o sus pedidos.",
        },
        {
          title: "Sistemas de reservas",
          description: "Reservas y agendas organizadas según cómo funciona tu negocio.",
        },
        {
          title: "Acceso desde el navegador",
          description: "Tu equipo entra a la aplicación desde el navegador para consultar o actualizar los datos que necesita.",
        },
        {
          title: "Nuevas funciones",
          description: "Puedes empezar con un cotizador y añadir un portal para que el cliente revise sus pedidos.",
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
        a: "Aplicaciones web para cuando las herramientas comunes no alcanzan: cotizadores, portales de clientes o sistemas de reservas. Si tu necesidad es distinta, cuéntanosla y vemos si tiene sentido construirla.",
      },
      {
        q: "¿El programa es mío?",
        a: "Sí. Se construye para tu negocio, crece contigo y es tuyo. Los términos quedan escritos en la propuesta.",
      },
      {
        q: "¿Cuánto cuesta desarrollar software a la medida y cuánto tarda?",
        a: "El costo y el plazo cambian según el número de procesos, los permisos de cada usuario y las conexiones con otros sistemas. En el diagnóstico definimos qué funciones necesitas primero y te enviamos una cotización por escrito.",
      },
      {
        q: "¿Qué pasa después de entregarlo?",
        a: "Incluimos seguridad, copias de respaldo y soporte dedicado, para que el programa siga funcionando y puedas pedir ajustes cuando lo necesites.",
      },
      {
        q: "¿Cuándo conviene desarrollar software en vez de comprar una licencia?",
        a: "Compara el trabajo que queda por fuera del programa. Si solo falta mover datos entre dos aplicaciones, una integración puede bastar. Si tu equipo sigue calculando cada pedido a mano porque el programa no admite tus reglas, vale la pena evaluar un desarrollo propio.",
        link: { href: "/soluciones/integracion-de-herramientas", label: "Ver cómo conectar las herramientas actuales" },
      },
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
      "Una página rápida en el celular que explica tus servicios y permite pedir una cotización por WhatsApp.",
    metaTitle: "Diseño de páginas web para empresas en Colombia",
    metaDescription:
      "Diseñamos páginas web para celular y escritorio con textos, enlaces a WhatsApp y una base técnica para Google. Cotiza el sitio de tu empresa con NexoBite.",
    hero: {
      titleLead: "Diseño de páginas web",
      titleAccent: "para recibir consultas",
      lead: "Mostramos qué ofreces, dónde atiendes y cómo pedir una cotización. Desde el celular, tus clientes pueden abrir WhatsApp con una pregunta sobre el servicio que les interesa.",
      badges: [
        { label: "Diseño a tu medida", tone: "active" },
        { label: "Carga rápido en el celular", tone: "completed" },
        { label: "Lista para Google", tone: "waiting" },
      ],
      ctaLabel: "Cotizar mi página web",
      ctaMessage:
        "Hola NexoBite. Vi la página de desarrollo web y quiero cotizar una página para mi negocio.",
      mockup: "web",
    },
    problem: {
      titleLead: "¿Recibes visitas,",
      titleAccent: "pero pocas consultas?",
      intro:
        "Si una persona busca tu servicio desde el celular, necesita saber en segundos si la atiendes y cómo pedir un precio.",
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
          title: "Poca visibilidad en Google",
          description:
            "Si todas las páginas tienen el mismo título y apenas describen tus servicios, es difícil saber cuál responde a cada búsqueda.",
        },
      ],
    },
    includes: {
      titleLead: "Qué incluye el diseño",
      titleAccent: "de tu página web",
      intro: "Organizamos la información según las dudas de quien compra. Por ejemplo, una página de reservas puede mostrar horarios, ubicación y un botón para consultar disponibilidad.",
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
          title: "Textos para cada servicio",
          description: "Explicamos qué recibe el cliente, cómo trabajas y qué necesita para pedir una cotización.",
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
          title: "SEO y medición de contactos",
          description: "Configuramos títulos y descripciones para Google y medimos clics en los botones de contacto.",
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
            "Publicamos con tu dirección web, verificamos que se vea bien en celular y medimos los clics en WhatsApp.",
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
        a: "Sí. Puedes contratar solo lo que necesitas hoy y sumar más cuando tu negocio crezca. Si quieres la web conectada al asistente y al registro de clientes, el plan Scale incluye los tres.",
        link: { href: "/plataforma#precios", label: "Consultar el precio y el alcance de Scale" },
      },
      {
        q: "¿Cómo sé si la página me está trayendo clientes?",
        a: "Registramos los clics en WhatsApp. Para saber cuántos se convierten en clientes, compara esos clics con las conversaciones que llegan desde la página y las ventas que cierra tu equipo.",
      },
      {
        q: "¿Cuánto cuesta una página web para mi empresa?",
        a: "Para cotizar revisamos cuántos servicios quieres presentar, qué textos y fotos tienes y si necesitas formularios, reservas o un catálogo. La propuesta separa el desarrollo de los costos recurrentes, como el dominio y el alojamiento.",
      },
      {
        q: "¿Qué incluye el posicionamiento en Google?",
        a: "Preparamos títulos, descripciones y enlaces internos para que Google pueda entender las páginas. La posición también depende de la búsqueda, la competencia y la utilidad del contenido. No garantizamos un puesto específico.",
      },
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
      "Confirmaciones de citas, recordatorios y seguimiento de clientes en WhatsApp e Instagram.",
    metaTitle: "Automatización de procesos con IA en Colombia",
    metaDescription:
      "Automatiza recordatorios, respuestas y seguimiento de clientes en WhatsApp e Instagram. Identificamos qué tareas delegar y cuándo debe intervenir tu equipo.",
    hero: {
      titleLead: "Automatización de procesos",
      titleAccent: "con IA",
      lead: "¿Tu equipo pasa el día confirmando citas o respondiendo las mismas preguntas? Automatizamos los pasos repetitivos y definimos cuándo debe intervenir una persona.",
      badges: [
        { label: "Atención en WhatsApp e Instagram", tone: "active" },
        { label: "Avisos y seguimientos automáticos", tone: "completed" },
        { label: "IA solo donde aporta", tone: "waiting" },
      ],
      ctaLabel: "Evaluar mi proceso",
      ctaMessage:
        "Hola NexoBite. Vi la página de automatización e IA y quiero contarles qué tareas quiero automatizar en mi empresa.",
      mockup: "whatsapp",
    },
    problem: {
      titleLead: "¿Qué tareas se repiten",
      titleAccent: "todos los días?",
      intro: "Una cita puede requerir varios mensajes para confirmar la hora, recordar la visita y avisar al equipo si el cliente cancela.",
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
            "Cuando llega una consulta fuera del horario de atención, el cliente puede pasar horas sin saber si hay disponibilidad.",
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
      titleLead: "Qué puedes automatizar",
      titleAccent: "en tu negocio",
      intro: "Para enviar un recordatorio basta una regla de fecha y hora. Para interpretar una pregunta escrita de distintas maneras puede servir un asistente con inteligencia artificial.",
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
            "Definimos qué información puede usar el asistente y qué preguntas debe pasar a una persona.",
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
        a: "Sí, puede equivocarse. Para reducir el riesgo, usamos información que apruebas, probamos preguntas frecuentes y acordamos qué consultas debe pasar a tu equipo.",
      },
      {
        q: "¿Tengo que cambiar las herramientas que ya uso?",
        a: "No necesariamente. Siempre que se pueda, conectamos la automatización a lo que ya usas. Si alguna herramienta no lo permite, te lo decimos en la propuesta.",
      },
      {
        q: "¿Cómo calculo si vale la pena automatizar una tarea?",
        a: "Multiplica las horas que dedica cada persona a la semana por el número de personas y el costo por hora. Compara ese valor con el costo de implementación y mantenimiento, teniendo en cuenta los pasos que seguirán en manos de tu equipo.",
        link: { href: "/#costo", label: "Calcular el costo anual del trabajo manual" },
      },
      {
        q: "¿Tienen un asistente de WhatsApp listo para usar?",
        a: "Sí. La Plataforma NexoBite incluye respuestas frecuentes y el paso a un asesor. Los planes Sales y Scale también permiten agendar citas.",
        link: { href: "/plataforma#precios", label: "Comparar planes del asistente de WhatsApp" },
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
      "Conectamos WhatsApp con tu calendario, tus hojas de cálculo y tu sistema de ventas para evitar registros duplicados.",
    metaTitle: "Integración de sistemas, CRM y WhatsApp en Colombia",
    metaDescription:
      "Conecta WhatsApp con tu sistema de ventas, calendario y hojas de cálculo. Registra clientes y avisa a tus asesores sin copiar datos entre aplicaciones.",
    hero: {
      titleLead: "Integración de sistemas",
      titleAccent: "para ventas",
      lead: "Conectamos WhatsApp, tu agenda y tu sistema de clientes (CRM) para que cada solicitud llegue al asesor indicado sin que tengas que copiar los datos a mano.",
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
      titleLead: "¿Cuántas veces registras",
      titleAccent: "al mismo cliente?",
      intro:
        "Una solicitud llega por chat, se copia en una hoja y después se vuelve a escribir en el sistema de ventas. En cada paso puede perderse un dato.",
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
      titleLead: "Cómo se conectan",
      titleAccent: "tus herramientas",
      intro: "Por ejemplo, al recibir una solicitud desde tu página web, el sistema puede registrar al interesado, avisar al asesor y guardar la cita en su calendario.",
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
        a: "Depende de las opciones de conexión que ofrezca cada aplicación. Primero comprobamos qué permite tu plan actual y te explicamos si hace falta algún cambio antes de cotizar.",
      },
      {
        q: "¿Qué pasa si una conexión falla?",
        a: "Vigilamos que todo funcione y te ayudamos cuando algo se presente. Esa vigilancia hace parte del mantenimiento mensual.",
      },
      {
        q: "¿Puedo contratarlo sin el asistente de WhatsApp?",
        a: "Sí. Puedes contratar solo lo que necesitas hoy y sumar más cuando tu negocio crezca.",
      },
      {
        q: "¿Cómo puedo saber si mi CRM se conecta con WhatsApp?",
        a: "Dinos qué sistema de ventas usas, qué plan tienes y qué datos necesitas compartir. Revisamos si el sistema permite crear o actualizar contactos desde otra aplicación y qué permisos requiere.",
      },
      {
        q: "¿Cuál es la diferencia entre integrar y automatizar?",
        a: "Una integración lleva los datos de una herramienta a otra. Una automatización decide qué hacer con ellos. Por ejemplo, puedes guardar una cita en el calendario y después enviar un recordatorio al cliente.",
        link: { href: "/soluciones/automatizacion-e-ia", label: "Ver ejemplos de automatización de procesos" },
      },
    ],
    finalCta: {
      titleLead: "Cuéntanos qué herramientas usas y",
      titleAccent: "qué datos necesitas compartir",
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
