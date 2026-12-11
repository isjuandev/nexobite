import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { cases } from "@/lib/cases";

/** Casos reales con permiso del cliente. No se muestra mientras `lib/cases.ts` esté vacío. */
export function CasesSection({ eyebrow }: { eyebrow: string }) {
  if (cases.length === 0) return null;

  return (
    <section id="casos" className="border-b border-line bg-paper py-20 sm:py-28">
      <Container size="lg">
        <AnimatedSection>
          <div className="mb-3">
            <span className="eyebrow">{eyebrow}</span>
          </div>
          <h2 className="mb-12 max-w-3xl text-balance text-3xl font-semibold text-ink sm:text-4xl">
            Proyectos que ya están{" "}
            <span className="text-signal">funcionando</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <ul className="stagger grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cases.map((c) => (
              <li key={c.slug} className="flex flex-col rounded-md border border-line bg-card p-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="font-semibold text-ink">{c.client}</span>
                  <span className="rounded-sm border border-line px-2 py-0.5 font-mono text-micro text-copper">
                    {c.sector}
                  </span>
                </div>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="font-mono text-label uppercase text-ink-mute">Reto</dt>
                    <dd className="text-ink-soft">{c.challenge}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-label uppercase text-ink-mute">Solución</dt>
                    <dd className="text-ink-soft">{c.solutionSummary}</dd>
                  </div>
                  <div className="rounded-sm border border-signal/40 bg-signal-soft p-3">
                    <dt className="font-mono text-label uppercase text-signal">Resultado</dt>
                    <dd className="text-ink">{c.result}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </Container>
    </section>
  );
}
