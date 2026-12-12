import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/container";
import { siteConfig } from "@/lib/site-config";
import { HeroChat } from "@/components/hero-chat";

const highlights = ["Contesta de noche y fines de semana", "Recoge datos de contacto", "Funciona con tu número actual"];

export function PlatformHero() {
  const whatsappUrl = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
    "Hola. Quiero revisar cómo gestionamos hoy nuestros mensajes en WhatsApp y ver cómo podemos automatizar la atención y el seguimiento."
  )}`;

  return (
    <section className="glow-top relative flex min-h-[100svh] items-center overflow-hidden pt-32 pb-20">
      <Container className="relative z-10" size="lg">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="eyebrow mb-6 block">Plataforma NexoBite · WhatsApp</span>

            {/* Elemento LCP: sin animación de entrada */}
            <h1 className="mb-8 text-balance text-[2.6rem] leading-[0.95] text-ink sm:text-6xl lg:text-[80px]">
              Asistente de WhatsApp <span className="text-signal">para ventas</span>
            </h1>

            <div className="intro">
              <p className="mb-8 max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
                Responde preguntas sobre horarios, precios y servicios incluso cuando tu negocio está cerrado.
                El asistente toma los datos del cliente y entrega la conversación a tu equipo para cerrar la venta.
              </p>

              <ul className="mb-10 flex flex-wrap gap-2">
                {highlights.map((h) => (
                  <li key={h} className="badge b-active">
                    <i />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button size="lg" variant="signal" asChild className="group">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_click">
                    <FaWhatsapp className="mr-2 h-4 w-4" />
                    Revisar mi caso por WhatsApp
                    <FaArrowRight className="ml-2 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
                <Button size="lg" asChild>
                  <a href="#precios">Ver planes y precios</a>
                </Button>
              </div>
              <p className="mt-4 font-mono text-xs text-ink-mute">
                Sin costo · En 15 minutos revisamos cómo atiendes hoy a tus clientes.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroChat />
          </div>
        </div>
      </Container>
    </section>
  );
}
