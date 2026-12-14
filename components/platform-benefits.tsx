import { FaBolt, FaFilter, FaDesktop, FaGlobe, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";

/** Las tres cosas que hace la plataforma, cada una con el antes y el después. */
const benefits = [
  {
    icon: FaBolt,
    title: "Contesta al instante",
    description: "Responde precios, horarios y catálogos en segundos, también de noche y los fines de semana.",
    before: "Un cliente escribe a las 10:42 PM y le responden al otro día. Ya le escribió a otro negocio.",
    after: "Recibe respuesta en segundos y su cita queda agendada.",
  },
  {
    icon: FaFilter,
    title: "Detecta quién quiere comprar",
    description: "Pregunta qué necesita cada cliente. Si está listo, lo pasa a tu asesor; si no, le hace seguimiento solo.",
    before: "Tu equipo copia y pega las mismas respuestas todo el día.",
    after: "Tu asesor recibe el chat con los datos y la necesidad del cliente.",
  },
  {
    icon: FaDesktop,
    title: "Ordena todo en una pantalla",
    description: "Chats, agenda y clientes en un solo lugar, para que tu equipo sepa siempre a quién atender.",
    before: "Los interesados quedan en el celular de cada asesor y se olvidan.",
    after: "El equipo ve qué conversaciones están pendientes y puede retomarlas.",
  },
];

const channels = [
  { icon: FaWhatsapp, label: "Tu WhatsApp actual" },
  { icon: FaGlobe, label: "Tu página web" },
  { icon: FaInstagram, label: "Instagram" },
];

export function PlatformBenefits() {
  return (
    <section id="como-funciona" className="tone-light py-24 sm:py-32">
      <Container size="lg">
        <AnimatedSection>
          <span className="eyebrow mb-6 block">[01] Qué hace por ti</span>
          <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="text-balance display-2 text-ink lg:col-span-7">
              Cómo funciona el <span className="accent-dim">asistente de WhatsApp</span>
            </h2>
            <p className="max-w-md text-pretty text-base text-ink-soft lg:col-span-4 lg:col-start-9">
              Start responde consultas y pasa el chat a un asesor. Sales añade citas, recordatorios y
              seguimiento. Scale suma campañas, varias líneas, Instagram e integraciones.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <ol className="stagger grid gap-3 lg:grid-cols-3">
            {benefits.map((b, index) => (
              <li key={b.title} className="flex flex-col rounded-md bg-card p-6 sm:p-8">
                <div className="mb-10 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper">
                    <b.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-ink-mute">0{index + 1}</span>
                </div>
                <h3 className="mb-3 text-3xl leading-none text-ink">{b.title}</h3>
                <p className="mb-8 text-sm leading-relaxed text-ink-soft">{b.description}</p>

                <dl className="mt-auto space-y-2 text-sm">
                  <div className="rounded-md bg-paper p-4">
                    <dt className="mb-1 font-mono text-micro uppercase text-ink-mute">Antes</dt>
                    <dd className="text-ink-soft">{b.before}</dd>
                  </div>
                  <div className="rounded-md bg-ink p-4">
                    <dt className="mb-1 font-mono text-micro uppercase text-signal">Con NexoBite</dt>
                    <dd className="text-paper">{b.after}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </AnimatedSection>

        <AnimatedSection delay={250}>
          <div className="mt-3 flex flex-col gap-4 rounded-md bg-card px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="text-sm font-medium text-ink">Atiende a los clientes que llegan por:</p>
            <ul className="flex flex-wrap gap-2">
              {channels.map((c) => (
                <li
                  key={c.label}
                  className="flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm text-ink"
                >
                  <c.icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {c.label}
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
