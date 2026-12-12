import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { HowWeWorkSteps, type WorkStep } from "@/components/home/how-we-work-steps";

const steps: WorkStep[] = [
  {
    title: "Diagnóstico",
    description: "Nos muestras una tarea que te quita tiempo y revisamos cómo simplificarla.",
    result: "Gratis y sin compromiso",
  },
  {
    title: "Propuesta por escrito",
    description: "Definimos qué incluye la primera entrega y qué puede esperar.",
    result: "Funciones, plazo y precio",
  },
  {
    title: "Construcción",
    description: "Construimos la solución y la revisas con nosotros antes de activarla.",
    result: "Revisión antes de activar",
  },
  {
    title: "Acompañamiento",
    description: "Capacitamos a tu equipo y damos soporte y mejoras después de entregar.",
    result: "Capacitación y soporte",
  },
];

const payment = [
  { label: "Anticipo", description: "al empezar el proyecto." },
  { label: "Saldo", description: "cuando recibes todo funcionando y lo has revisado." },
];

/**
 * Método de trabajo (sección blanca): línea de tiempo con nodos numerados (ver `HowWeWorkSteps`)
 * y franja negra de pago.
 */
export function HowWeWork({ eyebrow }: { eyebrow: string }) {
  return (
    <section id="como-trabajamos" className="tone-light py-24 sm:py-32">
      <Container size="lg">
        <AnimatedSection>
          <div className="mb-14 grid gap-6 lg:mb-16 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="eyebrow">{eyebrow}</span>
            </div>
            <div className="lg:col-span-9">
              <h2 className="mb-6 max-w-4xl text-balance display-2 text-ink">
                Del diagnóstico gratis{" "}
                <span className="accent-dim">al soporte</span>
              </h2>
              <p className="max-w-2xl text-pretty text-base text-ink-soft">
                Antes de contratar, recibes una propuesta con las funciones, el plazo de entrega y el precio del proyecto.
              </p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <HowWeWorkSteps steps={steps} />

          <div className="mt-3 grid overflow-hidden rounded-md bg-ink text-paper md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <div className="px-6 py-6 sm:px-7">
              <span className="mb-2 block font-mono text-label uppercase tracking-[0.05em] text-paper/50">Pago</span>
              <p className="font-display text-lg font-semibold uppercase leading-tight tracking-[0.01em]">
                En dos partes
              </p>
            </div>
            {payment.map((part, index) => (
              <div
                key={part.label}
                className="flex items-start gap-4 border-t border-paper/15 px-6 py-6 sm:px-7 md:border-t-0 md:border-l"
              >
                <span className="tnum font-mono text-label text-paper/50">0{index + 1}</span>
                <p className="text-sm text-paper/70">
                  <span className="font-semibold text-paper">{part.label}</span> {part.description}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
