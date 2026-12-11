import Link from "next/link";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { FaGlobe, FaWhatsapp, FaCogs, FaCode, FaArrowRight } from "react-icons/fa";

const serviceModules = [
  {
    icon: FaWhatsapp,
    title: "Asistente para WhatsApp e Instagram",
    href: "/servicios/automatizacion-whatsapp",
    description: "Responde, filtra y agenda por ti.",
  },
  {
    icon: FaGlobe,
    title: "Páginas web",
    href: "/servicios/paginas-web-para-empresas",
    description: "Rápidas y con botones directos a tu WhatsApp.",
  },
  {
    icon: FaCogs,
    title: "Conectamos tus herramientas",
    href: "/servicios/integracion-de-herramientas",
    description: "Sin pasar datos a mano entre aplicaciones.",
  },
  {
    icon: FaCode,
    title: "Programas a tu medida",
    href: "/servicios/software-a-medida",
    description: "Cotizadores, reservas y pantallas para tus clientes.",
  },
];

export function ServicesSection() {
  return (
    <section id="servicios" className="border-b border-line bg-paper py-16 sm:py-20">
      <Container size="lg">
        <AnimatedSection>
          <div className="mb-3">
            <span className="eyebrow">05 · SERVICIOS POR SEPARADO</span>
          </div>
          <h2 className="mb-8 max-w-3xl text-balance text-2xl font-semibold text-ink sm:text-3xl">
            ¿Solo necesitas una parte?{" "}
            <span className="text-signal">También la hacemos por separado</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <ul className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceModules.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="group flex h-full flex-col rounded-md border border-line bg-card p-5 transition-colors hover:border-signal/50"
                >
                  <s.icon className="mb-4 h-4 w-4 text-signal" aria-hidden="true" />
                  <span className="font-semibold text-ink">{s.title}</span>
                  <span className="mt-1 flex-1 text-sm text-ink-soft">{s.description}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-signal">
                    Ver el servicio
                    <FaArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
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
