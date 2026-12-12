import { FaArrowRight } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/container";
import { PhotoSlot } from "@/components/photo-slot";
import { siteConfig } from "@/lib/site-config";

const diagnosisUrl = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
  "Hola NexoBite. Quiero agendar un diagnóstico gratuito para mi empresa."
)}`;

export function HomeHero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-black text-white">
      <PhotoSlot asset="heroHome" sizes="max(150svh, 100vw)" mobileSizes="max(57svh, 100vw)" priority fallbackClassName="glow-top" />
      <div className="photo-veil absolute inset-0" aria-hidden="true" />

      <Container className="relative grid items-end gap-6 pt-32 pb-8 sm:pb-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p className="mb-4 font-mono text-micro uppercase tracking-[0.05em] text-white/85 sm:text-label">
            {siteConfig.contact.address.addressLocality}, {siteConfig.contact.address.addressRegion} · Toda Colombia
          </p>
          <h1 className="display-1 text-balance">
            Software y páginas web para <span className="text-signal">tu empresa.</span>
          </h1>
        </div>

        <div className="intro lg:col-span-5 lg:pb-1">
          <p className="max-w-lg text-pretty text-base leading-snug sm:text-xl">
            Creamos software a la medida, automatizamos tareas y conectamos tus herramientas para que
            tu equipo pueda cotizar, confirmar reservas y atender pedidos sin repetir trabajo.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mr-6">
            <Button size="lg" variant="signal" asChild className="group max-[360px]:text-sm xl:px-5">
              <a href={diagnosisUrl} target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_click">
                Agenda tu diagnóstico gratis
                <FaArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button size="lg" asChild className="bg-white text-black hover:bg-white/85 xl:px-5">
              <a href="#soluciones">Ver soluciones</a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
