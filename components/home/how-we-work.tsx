import { FaArrowRight, FaArrowDown } from "react-icons/fa";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";

const steps = [
  {
    title: "Diagnóstico",
    description: "Nos muestras una tarea que te quita tiempo y revisamos cómo simplificarla.",
  },
  {
    title: "Propuesta por escrito",
    description: "Definimos qué incluye la primera entrega y qué puede esperar.",
  },
  {
    title: "Construcción",
    description: "Construimos la solución y la revisas con nosotros antes de activarla.",
  },
  {
    title: "Acompañamiento",
    description: "Capacitamos a tu equipo y damos soporte y mejoras después de entregar.",
  },
];

/** Método de trabajo (sección blanca, tarjetas grises de OperatorX unidas por flechas). */
export function HowWeWork({ eyebrow }: { eyebrow: string }) {
  return (
    <section id="como-trabajamos" className="tone-light py-24 sm:py-32">
      <Container size="lg">
        <AnimatedSection>
          <div className="mb-14 grid gap-6 lg:grid-cols-12">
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
          <ol className="stagger flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-0">
            {steps.flatMap((step, index) => {
              const item = (
                <li key={step.title} className="relative flex min-w-0 flex-col overflow-hidden rounded-md bg-card p-6 sm:min-h-[260px] sm:p-8 lg:flex-1 lg:p-4 xl:p-6">
                  <span
                    aria-hidden="true"
                    className="draw-x absolute inset-x-0 top-0 h-0.5 bg-signal"
                    style={{ transitionDelay: `${index * 180}ms` }}
                  />
                  <span className="mb-auto block pb-5 sm:pb-10 font-mono text-label tracking-[0.05em] text-ink-mute">PASO 0{index + 1}</span>
                  <h3 className="mb-3 font-display text-xl font-semibold lg:text-[clamp(1rem,1.48vw,1.375rem)] uppercase leading-none tracking-[0.01em] text-ink">
                    {step.title}
                  </h3>
                  <p className="text-sm text-ink-soft">{step.description}</p>
                </li>
              );
              if (index === steps.length - 1) return [item];
              return [
                item,
                <li
                  key={`${step.title}-flecha`}
                  className="flex items-center justify-center text-ink-mute lg:w-10 lg:px-1"
                  aria-hidden="true"
                >
                  <FaArrowDown className="h-3.5 w-3.5 lg:hidden" />
                  <div className="hidden w-full items-center lg:flex">
                    <span className="draw-x h-px flex-1 bg-ink-mute" />
                    <FaArrowRight className="h-3 w-3 shrink-0" />
                  </div>
                </li>,
              ];
            })}
          </ol>
          <p className="mt-3 rounded-md bg-ink px-6 py-5 text-sm text-paper/70">
            <span className="font-semibold text-paper">Pago en dos partes:</span> un anticipo al empezar y el saldo
            cuando recibes todo funcionando y lo has revisado.
          </p>
        </AnimatedSection>
      </Container>
    </section>
  );
}
