import { FaArrowRight } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/container";
import { PhotoSlot } from "@/components/photo-slot";
import { ProjectTrack } from "@/components/home/project-track";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services";

const diagnosisUrl = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
  "Hola NexoBite. Quiero agendar un diagnóstico gratuito para mi empresa."
)}`;

/**
 * Hero de la home (OperatorX): foto a sangre de pantalla completa, titular enorme abajo a la izquierda
 * y texto de apoyo abajo a la derecha. Debajo, la franja del método sobre negro.
 */
export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      <div className="relative flex min-h-[100svh] flex-col">
        <PhotoSlot asset="heroHome" priority fallbackClassName="glow-top" />
        <div className="photo-veil absolute inset-0" aria-hidden="true" />

        <Container size="lg" className="relative flex flex-1 flex-col justify-end pt-32 pb-12 sm:pb-16">
          <div className="intro mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-label uppercase tracking-[0.05em] text-white/70">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-md">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" />
              Diagnóstico gratis
            </span>
            <span>Armenia, Colombia · Para todo el país</span>
          </div>

          {/* Elemento LCP: se renderiza en el servidor, sin animación de entrada */}
          <h1 className="display-1 mb-10 max-w-[1200px] text-white">
            Entendemos tu reto. Construimos la <span className="text-signal">solución.</span>
          </h1>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="intro lg:col-span-5 lg:col-start-8">
              <p className="max-w-xl text-pretty text-lg leading-snug text-white sm:text-xl">
                Diseñamos, construimos y mantenemos software a la medida, páginas web, automatizaciones e
                integraciones para que tu empresa venda y opere mejor.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {services.map((s) => (
                  <li
                    key={s.slug}
                    className="rounded-full border border-white/20 px-3 py-1 font-mono text-label text-white/70"
                  >
                    {s.shortName}
                  </li>
                ))}
              </ul>
            </div>

            <div className="intro flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:col-start-1 lg:row-start-1">
              <Button size="lg" variant="signal" asChild className="group">
                <a href={diagnosisUrl} target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_click">
                  Agenda tu diagnóstico gratis
                  <FaArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button size="lg" asChild className="bg-white text-black hover:bg-white/85">
                <a href="#soluciones">Ver soluciones</a>
              </Button>
            </div>
          </div>
        </Container>
      </div>

      <Container size="lg" className="relative py-12 sm:py-16">
        <ProjectTrack />
      </Container>
    </section>
  );
}
