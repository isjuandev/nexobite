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

/** Entradas por reto (sección blanca, como "Our work" de OperatorX): el visitante se reconoce en un problema. */
export function ChallengesSection({ eyebrow }: { eyebrow: string }) {
  return (
    <section id="retos" className="tone-light py-24 sm:py-32">
      <Container size="lg">
        <AnimatedSection>
          <div className="mb-6">
            <span className="eyebrow">{eyebrow}</span>
          </div>
          <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="text-balance display-2 text-ink lg:col-span-7">
              Empieza por el problema,{" "}
              <span className="accent-dim">no por la tecnología</span>
            </h2>
            <p className="max-w-md text-pretty text-base text-ink-soft lg:col-span-4 lg:col-start-9">
              Elige la frase que más se parece a lo que vive tu empresa.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <ul className="stagger grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {challenges.map((c) => (
              <li key={c.text}>
                <Link
                  href={c.href}
                  className="group grid h-full grid-cols-[auto_1fr] gap-x-4 rounded-md bg-card p-5 transition-colors hover:bg-line sm:flex sm:min-h-[280px] sm:flex-col sm:p-8"
                >
                  <span className="row-span-2 flex h-10 w-10 sm:mb-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-ink text-paper transition-colors group-hover:bg-signal group-hover:text-on-signal">
                    <c.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="flex-1 text-base sm:text-xl font-medium leading-snug text-ink">&ldquo;{c.text}&rdquo;</span>
                  <span className="mt-3 sm:mt-8 inline-flex items-center gap-2 font-mono text-label uppercase tracking-[0.05em] text-ink">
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
