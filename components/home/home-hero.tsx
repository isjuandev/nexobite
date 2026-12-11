import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/container";
import { ProjectTrack } from "@/components/home/project-track";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services";

const diagnosisUrl = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
  "Hola NexoBite. Quiero agendar un diagnóstico gratuito para mi empresa."
)}`;

export function HomeHero() {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden border-b border-line pt-28 pb-16">
      <Container size="lg">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="mb-4">
              <span className="eyebrow flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-signal" />
                SOLUCIONES TECNOLÓGICAS PARA EMPRESAS
              </span>
            </div>

            {/* Elemento LCP: se renderiza en el servidor, sin animación de entrada */}
            <h1 className="mb-6 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[56px]">
              Entendemos tu reto. <span className="text-signal">Construimos la solución.</span>
            </h1>

            <p className="mb-7 max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
              Diseñamos y construimos software a la medida, páginas web, automatizaciones e integraciones para
              que tu empresa venda y opere mejor. Desde Armenia, para todo Colombia.
            </p>

            <ul className="mb-8 flex flex-wrap gap-2">
              {services.map((s) => (
                <li
                  key={s.slug}
                  className="rounded-sm border border-line bg-card px-2.5 py-1 font-mono text-label text-ink-soft"
                >
                  {s.shortName}
                </li>
              ))}
            </ul>

            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Button size="lg" variant="signal" asChild className="group rounded-sm font-medium">
                <a href={diagnosisUrl} target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_click">
                  <FaWhatsapp className="mr-2 h-4 w-4" />
                  Agenda tu diagnóstico gratis
                  <FaArrowRight className="ml-2 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="rounded-sm bg-card font-medium">
                <a href="#soluciones">Ver soluciones</a>
              </Button>
            </div>
            <p className="mt-3 font-mono text-xs text-ink-mute">Sin costo y sin compromiso.</p>
          </div>

          <div className="lg:col-span-5">
            <ProjectTrack />
          </div>
        </div>
      </Container>
    </section>
  );
}
