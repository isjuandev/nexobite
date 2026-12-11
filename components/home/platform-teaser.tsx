import Link from "next/link";
import { FaArrowRight, FaCheck } from "react-icons/fa";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";
import { HeroChat } from "@/components/hero-chat";
import { plans } from "@/lib/plans";

const start = plans.find((p) => p.id === "start");

/** Producto propio: la plataforma como prueba de capacidad y solución lista para usar. */
export function PlatformTeaser({ eyebrow }: { eyebrow: string }) {
  return (
    <section id="plataforma" className="border-b border-line bg-card/30 py-20 sm:py-28">
      <Container size="lg">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <AnimatedSection className="lg:col-span-6">
            <div className="mb-3">
              <span className="eyebrow">{eyebrow}</span>
            </div>
            <h2 className="mb-4 text-balance text-3xl font-semibold text-ink sm:text-4xl">
              También construimos{" "}
              <span className="text-signal">y operamos nuestra propia plataforma</span>
            </h2>
            <p className="mb-6 text-pretty text-base text-ink-soft">
              La Plataforma NexoBite atiende tu WhatsApp al instante, agenda citas y ordena a tus clientes en una
              pantalla de control. Es software que diseñamos, construimos y mantenemos nosotros mismos.
            </p>
            <ul className="mb-8 space-y-2.5">
              {[
                "Lista para usar, con implementación incluida",
                "Funciona con tu número actual de WhatsApp",
                "Planes publicados en pesos colombianos",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <FaCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-signal" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="signal" asChild className="rounded-sm font-medium">
                <Link href="/plataforma">
                  Conocer la plataforma
                  <FaArrowRight className="ml-2 h-3 w-3" />
                </Link>
              </Button>
              {start && (
                <Link
                  href="/plataforma#precios"
                  className="font-mono text-xs text-ink-soft underline decoration-signal/40 underline-offset-4 transition-colors hover:text-signal"
                >
                  Planes desde <span className="tnum">{start.setupPrice}</span> + <span className="tnum">{start.monthlyPrice}</span>/mes
                </Link>
              )}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={150} className="lg:col-span-6">
            <HeroChat instrument={false} />
            <p className="mt-3 text-center font-mono text-label text-ink-mute">Ejemplo ilustrativo de una conversación.</p>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
