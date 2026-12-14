import { FaArrowRight, FaCheck, FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/container";
import { siteConfig } from "@/lib/site-config";
import { PhotoSlot } from "@/components/photo-slot";
import { HeroChat } from "@/components/hero-chat";

const highlights = [
  "Atiende fuera de horario",
  "Guarda los datos del cliente",
  "Conexión oficial de Meta",
];

export function PlatformHero() {
  const whatsappUrl = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
    "Hola. Quiero revisar cómo gestionamos hoy nuestros mensajes en WhatsApp y ver cómo podemos automatizar la atención y el seguimiento."
  )}`;

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-black">
      <div className="absolute inset-x-0 top-0 h-[150vw] md:h-[70vw] lg:top-10 lg:bottom-0 lg:h-auto lg:-translate-x-[9%]">
        <PhotoSlot asset="plataformaHero" priority sizes="(min-width: 1024px) max(150svh, 100vw), 100vw" fallbackClassName="glow-top" />
        <div className="absolute inset-0 bg-linear-to-b from-black via-transparent via-25% to-black" />
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-transparent to-65% lg:bg-linear-to-r lg:from-black/90 lg:via-transparent lg:to-black lg:to-100%" />
      </div>
      <Container className="relative pt-[69vw] pb-12 md:pt-[42vw] lg:pt-32 lg:pb-12">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5 xl:col-span-6">
            <span className="eyebrow mb-4 block text-white/85">Plataforma NexoBite · WhatsApp</span>

            {/* Elemento LCP: sin animación de entrada */}
            <h1 className="mb-6 text-balance text-[clamp(2rem,10vw,2.625rem)] leading-[0.95] text-ink sm:text-6xl lg:text-[clamp(3rem,4.6vw,4.5rem)]">
              Asistente de WhatsApp <span className="text-signal">para ventas</span>
            </h1>

            <div className="intro">
              <p className="mb-6 max-w-lg text-pretty text-base leading-snug text-white/90 sm:text-lg">
                Responde preguntas sobre horarios, precios y servicios incluso cuando tu negocio está cerrado.
                El asistente toma los datos del cliente y entrega la conversación a tu equipo para cerrar la venta.
              </p>

              {/* Lista de ventajas con divisor, sin píldoras */}
              <ul className="mb-8 grid max-w-xl gap-x-6 gap-y-2.5 border-t border-white/15 pt-4 sm:grid-cols-3">
                {highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-sm leading-snug text-white/85">
                    <FaCheck className="mt-[3px] size-3 shrink-0 text-signal" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 max-sm:flex-col">
                <Button size="lg" variant="signal" asChild className="group max-[360px]:h-auto max-[360px]:whitespace-normal max-[360px]:py-3 max-[360px]:text-center max-[360px]:text-sm">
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
              <p className="mt-4 font-mono text-xs text-white/80">
                Sin costo · En 15 minutos revisamos cómo atiendes hoy a tus clientes.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:ml-auto lg:w-full lg:max-w-[min(34vw,432px)]">
            <HeroChat />
          </div>
        </div>
      </Container>
    </section>
  );
}
