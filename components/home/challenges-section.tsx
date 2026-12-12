import Link from "next/link";
import type { IconType } from "react-icons";
import { FaArrowRight, FaExchangeAlt, FaWhatsapp, FaGlobe, FaCode, FaRedo } from "react-icons/fa";
import { PhotoSlot } from "@/components/photo-slot";
import { buttonVariants } from "@/components/ui/button";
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
];

export function ChallengesSection({ eyebrow }: { eyebrow: string }) {
  return (
    <section id="retos" className="tone-light py-20 sm:py-24 lg:py-28">
      <Container size="lg">
        <AnimatedSection className="grid gap-8 lg:grid-cols-[5fr_6fr] lg:grid-rows-[auto_1fr] lg:gap-x-[6%] lg:gap-y-10">
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="display-2 mt-6 text-balance text-ink">
              ¿Dónde se frena{" "}
              <span className="accent-dim">tu equipo?</span>
            </h2>
            <p className="mt-5 max-w-md text-pretty text-base text-ink-soft">
              Elige la situación que reconoces en tu día a día para ver cómo podemos resolverla.
            </p>
          </div>

          <ul className="stagger flex flex-col divide-y divide-line border-y border-line lg:col-start-2 lg:row-span-2 lg:row-start-1">
            {challenges.map((c) => (
              <li key={c.href} className="flex flex-1">
                <Link
                  href={c.href}
                  className="group flex w-full items-center gap-3 py-5 focus-visible:outline-2 focus-visible:outline-signal sm:gap-5 sm:py-6"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-colors group-hover:bg-signal group-hover:text-on-signal group-focus-visible:bg-signal group-focus-visible:text-on-signal sm:size-12">
                    <c.icon className="size-4 sm:size-5" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-pretty text-base font-medium leading-snug text-ink sm:text-xl">
                      &ldquo;{c.text}&rdquo;
                    </span>
                    <span className="mt-2 block font-mono text-label uppercase tracking-[0.05em] text-ink-soft">
                      {c.cta}
                    </span>
                  </span>
                  <FaArrowRight
                    className="mr-1 size-4 shrink-0 -rotate-45 motion-safe:transition-transform group-hover:rotate-0 group-focus-visible:rotate-0"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="#contacto"
            className="group relative isolate flex min-h-60 flex-col items-start justify-end gap-6 overflow-hidden rounded-md bg-ink p-6 text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal sm:p-8"
          >
            <PhotoSlot asset="contactoFondo" useMobileCrop={false} sizes="(min-width: 1024px) 600px, max(100vw, 360px)" className="-z-20" />
            <span className="absolute inset-0 -z-10 bg-linear-to-r from-black/90 via-black/65 to-transparent" />
            <span className="max-w-[75%] text-pretty text-xl font-medium leading-snug sm:max-w-[17rem] sm:text-2xl">
              &ldquo;No sé qué necesito, pero sé que algo no está funcionando.&rdquo;
            </span>
            <span className={buttonVariants({ variant: "signal", className: "group-hover:bg-signal-deep" })}>
              Diagnóstico gratis
              <FaArrowRight aria-hidden="true" />
            </span>
          </Link>
        </AnimatedSection>
      </Container>
    </section>
  );
}
