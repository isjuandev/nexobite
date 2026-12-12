import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { PhotoSlot } from "@/components/photo-slot";

const steps = [
  {
    asset: "plataformaDiagnostico",
    title: "Entendemos tu negocio",
    description: "Hablamos contigo y escribimos juntos lo que dirá el asistente.",
  },
  {
    asset: "plataformaPruebas",
    title: "Lo armamos y lo probamos",
    description: "Lo conectamos a tu WhatsApp y a tu web, y lo probamos antes de activarlo.",
  },
  {
    asset: "plataformaActivacion",
    title: "Lo activamos contigo",
    description: "Capacitamos a tu equipo y vigilamos que todo funcione.",
  },
] as const;

/** Cómo se pone en marcha la plataforma: 3 pasos y el plazo real de lib/plans.ts. */
export function PlatformSteps() {
  return (
    <section id="como-empezamos" className="tone-light py-24 sm:py-32">
      <Container size="lg">
        <AnimatedSection>
          <span className="eyebrow mb-6 block">[03] Cómo empezamos</span>
          <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="text-balance display-2 text-ink lg:col-span-7">
              Lo dejamos funcionando <span className="accent-dim">en tres pasos</span>
            </h2>
            <p className="max-w-md text-pretty text-base text-ink-soft lg:col-span-4 lg:col-start-9">
              Tú no tienes que configurar nada. Toma de <span className="text-ink tnum">5 a 25 días hábiles</span>, según el
              plan.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <ol className="stagger grid gap-3 md:grid-cols-3">
            {steps.map((s, index) => (
              <li key={s.title} className="flex flex-col overflow-hidden rounded-md bg-card">
                <div className="relative aspect-3/2">
                  <PhotoSlot
                    asset={s.asset}
                    sizes="(min-width: 1440px) 432px, (min-width: 768px) 31vw, 100vw"
                  />
                </div>
                <div className="p-6 xl:p-8">
                  <span className="font-mono text-xs text-ink-mute">Paso 0{index + 1}</span>
                  <h3 className="mt-5 mb-3 text-2xl leading-none text-ink">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </AnimatedSection>
      </Container>
    </section>
  );
}
