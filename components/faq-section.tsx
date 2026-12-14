import Link from "next/link";
import { Container } from "@/components/container";
import { siteConfig } from "@/lib/site-config";
import { AnimatedSection } from "@/components/animated-section";
import { FaPlus } from "react-icons/fa";
import { faqs, type FaqItem } from "@/lib/faqs";

interface FaqSectionProps {
  items?: FaqItem[];
  eyebrow?: string;
  titleLead?: string;
  titleAccent?: string;
  intro?: string;
  /** "light" pinta la sección en blanco para alternar con la anterior. */
  tone?: "dark" | "light";
}

/** Preguntas frecuentes (OperatorX): titular a dos tonos a la izquierda y lista con divisores a la derecha. */
export function FaqSection({
  items = faqs,
  eyebrow = "[06] TUS DUDAS",
  titleLead = "Preguntas frecuentes sobre la",
  titleAccent = "forma de trabajar y el servicio",
  intro = "Todo lo que necesitas saber sobre tu número, los tiempos, los pagos y el soporte.",
  tone = "dark",
}: FaqSectionProps) {
  return (
    <section id="faq" className={tone === "light" ? "tone-light py-24 sm:py-32" : "bg-black py-24 sm:py-32"}>
      <Container size="lg">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <AnimatedSection className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="mb-6">
                <span className="eyebrow">{eyebrow}</span>
              </div>
              <h2 className="mb-6 text-balance display-2 text-ink">
                {titleLead}{" "}
                <span className="accent-dim">{titleAccent}</span>
              </h2>
              <p className="max-w-md text-pretty text-base text-ink-soft">
                {intro}
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={150} className="lg:col-span-7">
            <div className="border-t border-line">
              {items.map((faq, index) => (
                <details
                  key={index}
                  className="group border-b border-line"
                  {...(index === 0 ? { open: true } : {})}
                >
                  <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-ink transition-colors select-none hover:text-ink-soft [&::-webkit-details-marker]:hidden">
                    <span className="text-base font-medium sm:text-lg">
                      {faq.q}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-card transition-colors group-open:bg-signal group-open:text-on-signal">
                      <FaPlus className="h-3 w-3 transition-transform duration-300 motion-reduce:transition-none group-open:rotate-45" />
                    </span>
                  </summary>
                  <div className="max-w-2xl pb-6 pr-14 text-sm leading-relaxed text-ink-soft sm:text-base">
                    {faq.a}
                    {faq.link && (
                      <Link
                        href={faq.link.href}
                        className="mt-3 block w-fit text-ink underline decoration-signal underline-offset-4"
                      >
                        {faq.link.label}
                      </Link>
                    )}
                  </div>
                </details>
              ))}
            </div>

            <div className="mt-8">
              <p className="font-mono text-label text-ink-mute">
                ¿Tienes una duda específica sobre tu caso?{" "}
                <a
                  href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
                    "Hola, tengo una pregunta específica sobre mi negocio antes de iniciar."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-signal underline-offset-4 hover:text-signal"
                >
                  Pregúntanos directo por WhatsApp →
                </a>
              </p>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
