import { FaArrowRight, FaChevronDown, FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/animated-section";
import { Container } from "@/components/container";
import { LeadForm } from "@/components/lead-form";
import { PhotoSlot } from "@/components/photo-slot";
import type { VisualAssetKey } from "@/lib/visual-assets";
import { leadSolutionOptions } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

interface CtaSectionProps {
  id?: string;
  /** Foto de fondo (cada página de solución usa la suya). */
  asset?: VisualAssetKey;
  /** Muestra en el formulario el campo "¿Qué te interesa?" con las líneas de solución. */
  showSolutionField?: boolean;
  eyebrow?: string;
  titleLead?: string;
  titleAccent?: string;
  description?: string;
  message?: string;
}

/** Cierre de contacto (OperatorX "Let's start a conversation"): tarjeta blanca centrada sobre una foto. */
export function CtaSection({
  id,
  asset = "contactoFondo",
  showSolutionField = false,
  eyebrow = "[06] HABLEMOS",
  titleLead = "Revisemos cómo responde tu negocio hoy y dónde",
  titleAccent = "puedes recuperar tiempo y ventas",
  description = "Conversemos por WhatsApp. Revisamos cómo atiendes hoy a tus clientes, vemos dónde se te escapan ventas y te mostramos cómo solucionarlo, antes de que tomes cualquier decisión.",
  message = "Hola, estuve revisando los planes de NexoBite y quiero coordinar una revisión de 15 minutos para la atención de mi negocio.",
}: CtaSectionProps) {
  return (
    <section id={id} className="relative overflow-hidden bg-black py-24 sm:py-36">
      <PhotoSlot
        asset={asset}
        sizes="max(100vw, 1620px)"
        mobileSizes="max(100vw, 540px)"
        className="max-lg:[&_img]:object-center!"
        fallbackClassName="bg-gradient-to-b from-neutral-600 via-neutral-800 to-black"
      />
      <Container className="relative z-10" size="lg">
        <div className="tone-light mx-auto max-w-[600px] rounded-md px-6 py-10 sm:px-12 sm:py-14">
          <AnimatedSection>
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="eyebrow">{eyebrow}</span>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper">
                <FaWhatsapp className="h-5 w-5" />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <h2 className="mb-6 text-balance font-display text-[min(8vw,2.25rem)] font-semibold uppercase leading-none tracking-[0.01em] text-ink sm:text-5xl">
              {titleLead}{" "}
              <span className="accent-dim">{titleAccent}</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <p className="mb-6 text-pretty text-base leading-relaxed text-ink-soft">
              {description}
            </p>

            <div className="mb-8 flex flex-wrap gap-x-3 gap-y-1 font-mono text-label text-ink-mute">
              <span>✓ Sin compromiso</span>
              <span>·</span>
              <span>✓ Respuesta en minutos</span>
              <span>·</span>
              <span>✓ Asesoría personalizada</span>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={300}>
            <Button size="lg" variant="signal" asChild className="group w-full">
              <a
                href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-event="whatsapp_click"
              >
                <FaWhatsapp className="mr-1 h-4 w-4" />
                Hablar por WhatsApp
                <FaArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </AnimatedSection>

          <AnimatedSection delay={400}>
            <details className="group mt-8 border-t border-line pt-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-ink transition-colors hover:text-ink-soft [&::-webkit-details-marker]:hidden">
                ¿Prefieres que te escribamos nosotros?
                <FaChevronDown className="h-3 w-3 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="pt-6">
                <p className="mb-6 text-sm text-ink-soft">
                  Déjanos tus datos y te contactamos el siguiente día hábil.
                </p>
                <LeadForm solutionOptions={showSolutionField ? leadSolutionOptions : undefined} />
              </div>
            </details>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
