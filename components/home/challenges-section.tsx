import Link from "next/link";
import type { IconType } from "react-icons";
import { FaArrowRight, FaExchangeAlt, FaWhatsapp, FaGlobe, FaCode, FaRedo, FaCompass } from "react-icons/fa";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";

const challenges: { icon: IconType; text: string; href: string; cta: string }[] = [
  {
    icon: FaExchangeAlt,
    text: "Mis herramientas no se hablan y copiamos datos a mano.",
    href: "/soluciones/integracion-de-herramientas",
    cta: "Integración de herramientas",
  },
  {
    icon: FaWhatsapp,
    text: "Pierdo clientes porque no alcanzamos a responder en WhatsApp.",
    href: "/plataforma",
    cta: "Plataforma NexoBite",
  },
  {
    icon: FaGlobe,
    text: "Mi página web no me trae contactos, o no tengo página.",
    href: "/soluciones/paginas-web-para-empresas",
    cta: "Páginas web que venden",
  },
  {
    icon: FaCode,
    text: "Necesito un sistema propio: cotizador, reservas o portal de clientes.",
    href: "/soluciones/software-a-medida",
    cta: "Desarrollo a la medida",
  },
  {
    icon: FaRedo,
    text: "Mi equipo repite las mismas tareas todos los días.",
    href: "/soluciones/automatizacion-e-ia",
    cta: "Automatización e IA",
  },
  {
    icon: FaCompass,
    text: "No sé qué necesito, pero sé que algo no está funcionando.",
    href: "#contacto",
    cta: "Diagnóstico gratis",
  },
];

/** Entradas por reto: el visitante se reconoce en un problema y llega a la solución que lo resuelve. */
export function ChallengesSection({ eyebrow }: { eyebrow: string }) {
  return (
    <section id="retos" className="border-b border-line bg-card/30 py-20 sm:py-28">
      <Container size="lg">
        <AnimatedSection>
          <div className="mb-3">
            <span className="eyebrow">{eyebrow}</span>
          </div>
          <h2 className="mb-4 max-w-3xl text-balance text-3xl font-semibold text-ink sm:text-4xl">
            Empieza por el problema,{" "}
            <span className="text-copper">no por la tecnología</span>
          </h2>
          <p className="mb-12 max-w-2xl text-pretty text-base text-ink-soft">
            Elige la frase que más se parece a lo que vive tu empresa.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <ul className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {challenges.map((c) => (
              <li key={c.text}>
                <Link
                  href={c.href}
                  className="group flex h-full flex-col rounded-md border border-line bg-card p-5 transition-colors hover:border-signal/50"
                >
                  <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-sm border border-copper/30 bg-copper-soft text-copper">
                    <c.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="flex-1 text-base font-medium text-ink">&ldquo;{c.text}&rdquo;</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-signal">
                    {c.cta}
                    <FaArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </Container>
    </section>
  );
}
