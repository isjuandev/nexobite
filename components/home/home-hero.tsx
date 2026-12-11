import { FaArrowRight } from "react-icons/fa";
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
    <section className="glow-top relative overflow-hidden border-b border-line pt-32 pb-12 sm:pt-40 sm:pb-16">
      <Container size="lg">
        <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-label uppercase tracking-[0.08em] text-ink-soft">
          <span className="inline-flex items-center gap-2 rounded-sm border border-line bg-card/60 px-2.5 py-1">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" />
            Diagnóstico gratis
          </span>
          <span className="text-ink-mute">Armenia, Colombia · Para todo el país</span>
        </div>

        {/* Elemento LCP: se renderiza en el servidor, sin animación de entrada */}
        <h1 className="display-1 mb-10 max-w-5xl text-balance text-ink">
          Entendemos tu reto. Construimos la <span className="text-signal">solución.</span>
        </h1>

        <div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
              Diseñamos, construimos y mantenemos software a la medida, páginas web, automatizaciones e
              integraciones para que tu empresa venda y opere mejor.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {services.map((s) => (
                <li
                  key={s.slug}
                  className="rounded-sm border border-line px-2.5 py-1 font-mono text-label text-ink-soft"
                >
                  {s.shortName}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end">
            <Button size="lg" variant="signal" asChild className="group">
              <a href={diagnosisUrl} target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_click">
                Agenda tu diagnóstico gratis
                <FaArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#soluciones">Ver soluciones</a>
            </Button>
          </div>
        </div>

        <ProjectTrack />
      </Container>
    </section>
  );
}
