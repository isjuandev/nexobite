import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import {
  FaGlobe,
  FaInstagram,
  FaWhatsapp,
  FaUserTie,
  FaRedo,
  FaDesktop,
  FaArrowRight,
  FaArrowDown,
} from "react-icons/fa";

const channels = [
  { icon: FaGlobe, label: "Tu página web" },
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaWhatsapp, label: "WhatsApp" },
];

/** Flecha entre etapas del diagrama: horizontal en escritorio, vertical en móvil. */
function Connector() {
  return (
    <li className="flex items-center justify-center text-ink-soft lg:w-12 lg:px-1" aria-hidden="true">
      <FaArrowDown className="h-3.5 w-3.5 lg:hidden" />
      <div className="hidden w-full items-center lg:flex">
        <span className="draw-x h-px flex-1 bg-ink-mute" />
        <FaArrowRight className="h-3 w-3 shrink-0" />
      </div>
    </li>
  );
}

const steps = [
  {
    title: "Entendemos tu negocio",
    description: "Escribimos contigo lo que dirá el asistente.",
  },
  {
    title: "Lo armamos y lo probamos",
    description: "Lo conectamos a tu WhatsApp y a tu web.",
  },
  {
    title: "Lo activamos contigo",
    description: "Capacitamos a tu equipo y lo vigilamos.",
  },
];

export function SolutionsSection() {
  return (
    <section id="como-funciona" className="border-b border-line bg-paper py-20 sm:py-28">
      <Container size="lg">
        <AnimatedSection>
          <div className="mb-3">
            <span className="eyebrow">02 · CÓMO FUNCIONA</span>
          </div>
          <h2 className="mb-4 max-w-3xl text-balance text-3xl font-semibold text-ink sm:text-4xl">
            Todo conectado para{" "}
            <span className="text-signal">conseguir, atender y no perder clientes</span>
          </h2>
          <p className="mb-12 max-w-2xl text-pretty text-base text-ink-soft">
            Contratas todo junto o solo la parte que necesitas. Nosotros nos encargamos de dejarlo funcionando.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <figure aria-label="Recorrido de un cliente con NexoBite">
            <ol className="stagger flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-0">
              <li className="rounded-md border border-line bg-card p-5 lg:w-[22%]">
                <span className="mb-3 block font-mono text-xs text-ink-mute">1 · LLEGA EL CLIENTE</span>
                <ul className="space-y-2">
                  {channels.map((c) => (
                    <li
                      key={c.label}
                      className="flex items-center gap-2 rounded-sm border border-line bg-paper px-2.5 py-1.5 text-sm text-ink"
                    >
                      <c.icon className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                      {c.label}
                    </li>
                  ))}
                </ul>
              </li>
              <Connector />
              <li className="rounded-md border border-signal/40 bg-signal-soft p-5 lg:flex-1">
                <span className="mb-3 block font-mono text-xs text-signal">2 · RESPONDE EL ASISTENTE</span>
                <p className="flex items-start gap-2 text-sm text-ink">
                  <FaWhatsapp className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                  Contesta al instante, envía precios y catálogos y pregunta qué necesita.
                </p>
              </li>
              <Connector />
              <li className="flex flex-col justify-center rounded-md border border-copper/50 bg-card p-5 text-center lg:w-[16%]">
                <span className="mb-2 block font-mono text-xs text-copper">3 · FILTRA</span>
                <p className="text-base font-semibold text-ink">¿Quiere comprar?</p>
              </li>
              <Connector />
              <li className="grid gap-3 lg:w-[28%]">
                <div className="rounded-md border border-signal/40 bg-card p-4">
                  <span className="mb-1 flex items-center gap-2 font-mono text-xs text-signal">
                    <FaUserTie className="h-3 w-3" aria-hidden="true" />
                    SÍ
                  </span>
                  <p className="text-sm text-ink">Pasa a tu asesor y la cita queda en tu agenda.</p>
                </div>
                <div className="rounded-md border border-line bg-card p-4">
                  <span className="mb-1 flex items-center gap-2 font-mono text-xs text-copper">
                    <FaRedo className="h-3 w-3" aria-hidden="true" />
                    AÚN NO
                  </span>
                  <p className="text-sm text-ink">Queda guardado y recibe seguimiento automático.</p>
                </div>
              </li>
            </ol>
            <div className="mt-3 flex items-center gap-3 rounded-md border border-line bg-card px-5 py-3 text-sm text-ink-soft">
              <FaDesktop className="h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
              <span>
                <span className="font-medium text-ink">Todo queda en tu pantalla de control:</span> chats, agenda,
                clientes y resultados en un solo lugar.
              </span>
            </div>
          </figure>
        </AnimatedSection>

        <AnimatedSection delay={250}>
          <div className="mt-12">
            <h3 className="mb-5 font-mono text-xs uppercase text-ink-mute">
              Lo dejamos funcionando en 3 pasos ·{" "}
              <span className="text-copper tnum">de 5 a 25 días hábiles según el plan</span>
            </h3>
            <ol className="grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-3">
              {steps.map((s, index) => (
                <li key={s.title} className="bg-card p-5">
                  <span className="mb-2 block font-mono text-xs text-ink-mute">PASO 0{index + 1}</span>
                  <p className="font-semibold text-ink">{s.title}</p>
                  <p className="mt-1 text-sm text-ink-soft">{s.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
