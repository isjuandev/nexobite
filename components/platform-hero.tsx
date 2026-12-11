import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/container";
import { siteConfig } from "@/lib/site-config";
import { HeroChat } from "@/components/hero-chat";

export function PlatformHero() {
  const whatsappUrl = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
    "Hola. Quiero revisar cómo gestionamos hoy nuestros mensajes en WhatsApp y ver cómo podemos automatizar la atención y el seguimiento."
  )}`;

  return (
    <section className="glow-top relative flex min-h-[90vh] items-center justify-center overflow-hidden pt-28 pb-16 border-b border-line">
      <Container className="relative z-10" size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna Izquierda: Copy y CTAs (Renderizado inmediato en SSR para garantizar LCP < 2.5s) */}
          <div className="lg:col-span-7 text-left">
            <div className="mb-4 flex items-center gap-2">
              <span className="eyebrow flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-signal inline-block" />
                PLATAFORMA NEXOBITE · WHATSAPP
              </span>
            </div>

            {/* Elemento LCP: Renderizado de inmediato sin opacity-0 ni retrasos de hidratación JS */}
            <h1 className="mb-6 text-balance text-[2.5rem] font-medium leading-[1.02] tracking-[-0.045em] text-ink sm:text-6xl lg:text-[64px]">
              Tu negocio debería vender, no pasar el día{" "}
              <span className="text-signal">respondiendo mensajes</span>.
            </h1>

            <p className="mb-7 max-w-xl text-pretty text-base text-ink-soft sm:text-lg leading-relaxed">
              Un asistente automático contesta a tus clientes en WhatsApp al instante, descubre quiénes sí quieren comprar y deja todo ordenado para que tu equipo solo se dedique a vender.
            </p>

            <div className="mb-8 flex flex-wrap gap-2.5">
              <span className="badge b-active">
                <i />
                Contesta de noche y fines de semana
              </span>
              <span className="badge b-completed">
                <i />
                Detecta quién sí quiere comprar
              </span>
              <span className="badge b-waiting">
                <i />
                Funciona con tu número actual
              </span>
            </div>

            <div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Button size="lg" variant="signal" asChild className="group rounded-sm font-medium">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-analytics-event="whatsapp_click"
                  >
                    <FaWhatsapp className="mr-2 h-4 w-4" />
                    Revisar mi caso por WhatsApp
                    <FaArrowRight className="ml-2 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="rounded-sm font-medium bg-card hover:border-ink hover:text-ink"
                >
                  <a href="#como-funciona">Ver cómo funciona</a>
                </Button>
              </div>
              <p className="mt-3 text-xs font-mono text-ink-mute">
                Sin costo · En 15 minutos revisamos cómo atiendes hoy a tus clientes.
              </p>
            </div>
          </div>

          {/* Columna Derecha: simulador de WhatsApp (los mensajes aparecen en secuencia) */}
          <div className="lg:col-span-5">
            <HeroChat />
          </div>
        </div>
      </Container>
    </section>
  );
}
