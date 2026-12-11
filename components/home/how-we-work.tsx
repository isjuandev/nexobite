import { FaArrowRight, FaArrowDown } from "react-icons/fa";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";

const steps = [
  {
    title: "Diagnóstico",
    description: "Sin costo. Entendemos tu reto y cómo trabaja hoy tu empresa.",
  },
  {
    title: "Propuesta por escrito",
    description: "Alcance, plazo y valor claros antes de empezar.",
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

/** Método de trabajo de la empresa: 4 etapas unidas por flechas (horizontal en escritorio, vertical en móvil). */
export function HowWeWork({ eyebrow }: { eyebrow: string }) {
  return (
    <section id="como-trabajamos" className="border-b border-line bg-paper py-20 sm:py-28">
      <Container size="lg">
        <AnimatedSection>
          <div className="mb-3">
            <span className="eyebrow">{eyebrow}</span>
          </div>
          <h2 className="mb-4 max-w-3xl text-balance text-3xl font-semibold text-ink sm:text-4xl">
            Un socio que te acompaña{" "}
            <span className="text-signal">de principio a fin</span>
          </h2>
          <p className="mb-12 max-w-2xl text-pretty text-base text-ink-soft">
            Sin letra pequeña: sabes qué vamos a hacer, cuánto se demora y cuánto cuesta antes de empezar.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <ol className="stagger flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-0">
            {steps.flatMap((step, index) => {
              const item = (
                <li key={step.title} className="rounded-md border border-line bg-card p-5 lg:flex-1">
                  <span className="mb-2 block font-mono text-xs text-copper">PASO 0{index + 1}</span>
                  <p className="mb-1 font-semibold text-ink">{step.title}</p>
                  <p className="text-sm text-ink-soft">{step.description}</p>
                </li>
              );
              if (index === steps.length - 1) return [item];
              return [
                item,
                <li
                  key={`${step.title}-flecha`}
                  className="flex items-center justify-center text-ink-soft lg:w-12 lg:px-1"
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
          <p className="mt-6 rounded-md border border-line bg-card px-5 py-3 text-sm text-ink-soft">
            <span className="font-medium text-ink">Pago en dos partes:</span> un anticipo al empezar y el saldo
            cuando recibes todo funcionando y lo has revisado.
          </p>
        </AnimatedSection>
      </Container>
    </section>
  );
}
