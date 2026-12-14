import Link from "next/link";
import { FaArrowRight, FaCheck } from "react-icons/fa";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";
import { HeroChat } from "@/components/hero-chat";
import { entryPlan } from "@/lib/plans";
import { getPlans } from "@/lib/plans.server";

/** Producto propio (sección negra con brillo, como "Why choose us" de OperatorX). */
export async function PlatformTeaser({ eyebrow }: { eyebrow: string }) {
  const start = entryPlan(await getPlans());

  return (
    <section id="plataforma" className="bg-sheen py-24 sm:py-32">
      <Container size="lg">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <AnimatedSection className="lg:col-span-6">
            <div className="mb-6">
              <span className="eyebrow">{eyebrow}</span>
            </div>
            <h2 className="mb-8 text-balance display-2 text-ink">
              Atención automática <span className="accent-dim">por WhatsApp</span>
            </h2>
            <p className="mb-8 max-w-xl text-pretty text-base text-ink-soft">
              La Plataforma NexoBite responde preguntas sobre precios y horarios, recoge los datos del cliente
              y pasa el chat a un asesor. Desde el plan Sales también agenda citas y hace seguimiento.
            </p>
            <ul className="mb-10 divide-y divide-line border-y border-line">
              {[
                "Lista para usar, con implementación incluida",
                "Con la conexión oficial de WhatsApp (Meta)",
                "Planes publicados en pesos colombianos",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 py-3.5 text-base text-ink">
                  <FaCheck className="mt-1 h-3.5 w-3.5 shrink-0 text-signal" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-5">
              <Button variant="signal" size="lg" asChild>
                <Link href="/plataforma">
                  Ver cómo funciona NexoBite
                  <FaArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </Button>
              <Link
                  href="/plataforma#precios"
                  className="font-mono text-label text-ink-soft underline decoration-white/30 underline-offset-4 transition-colors hover:text-ink"
                >
                  Planes desde <span className="tnum">{start.setupPrice}</span> + <span className="tnum">{start.monthlyPrice}</span>/mes
                </Link>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={150} className="lg:col-span-6">
            <div className="glass p-3 sm:p-4">
              <HeroChat instrument={false} />
            </div>
            <p className="mt-3 text-center font-mono text-label text-ink-mute">Ejemplo ilustrativo de una conversación.</p>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
