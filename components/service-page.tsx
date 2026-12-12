import Link from "next/link";
import { FaArrowRight, FaCheck, FaWhatsapp } from "react-icons/fa";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";
import { PricingSection } from "@/components/pricing-section";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";
import { ServiceMockup } from "@/components/service-mockups";
import { FaqSchema, ServiceSchema } from "@/components/schema-markup";
import { siteConfig } from "@/lib/site-config";
import { plans } from "@/lib/plans";
import { services, type Service } from "@/lib/services";

const whatsappLink = (message: string) => `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;

/** Encabezado de sección: eyebrow, h2 a la izquierda (frase final atenuada) y párrafo a la derecha. */
function SectionHeading({
  eyebrow,
  lead,
  accent,
  intro,
}: {
  eyebrow: string;
  lead: string;
  accent: string;
  intro: string;
}) {
  return (
    <AnimatedSection>
      <span className="eyebrow mb-6 block">{eyebrow}</span>
      <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 className="text-balance display-2 text-ink lg:col-span-7">
          {lead} <span className="accent-dim">{accent}</span>
        </h2>
        <p className="max-w-md text-pretty text-base text-ink-soft lg:col-span-4 lg:col-start-9">{intro}</p>
      </div>
    </AnimatedSection>
  );
}

function Hero({ service }: { service: Service }) {
  const { hero } = service;
  return (
    <section className="glow-top relative flex min-h-[90svh] items-center pt-32 pb-20 sm:pt-36 sm:pb-24">
      <Container size="lg" className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-7">
          <span className="eyebrow mb-6 block">{service.category}</span>
          {/* Elemento LCP: sin animación de entrada */}
          <h1 className="mb-8 text-balance break-words text-[2.35rem] leading-[0.95] text-ink sm:text-6xl lg:text-[72px]">
            {hero.titleLead} <span className="text-signal">{hero.titleAccent}</span>
          </h1>
          <div className="intro">
            <p className="mb-8 max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">{hero.lead}</p>
            <ul className="mb-10 flex flex-wrap gap-2">
              {hero.badges.map((b) => (
                <li key={b.label} className="badge b-active">
                  <i />
                  {b.label}
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Button size="lg" variant="signal" asChild className="group">
                <a
                  href={whatsappLink(hero.ctaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics-event="whatsapp_click"
                >
                  <FaWhatsapp className="mr-2 h-4 w-4" />
                  {hero.ctaLabel}
                  <FaArrowRight className="ml-2 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button size="lg" asChild>
                <a href="#proceso">Cómo trabajamos y precios</a>
              </Button>
            </div>
            <p className="mt-4 font-mono text-xs text-ink-mute">Sin costo · Diagnóstico sin compromiso.</p>
          </div>
        </div>
        <div className="min-w-0 lg:col-span-5">
          <ServiceMockup kind={hero.mockup} />
        </div>
      </Container>
    </section>
  );
}

/** [01] El reto: los 3 problemas que resuelve la solución. */
function Problem({ service }: { service: Service }) {
  const { problem } = service;
  return (
    <section className="tone-light py-24 sm:py-32">
      <Container size="lg">
        <SectionHeading
          eyebrow="[01] El reto"
          lead={problem.titleLead}
          accent={problem.titleAccent}
          intro={problem.intro}
        />
        <AnimatedSection delay={150}>
          <ol className="stagger grid gap-3 md:grid-cols-3">
            {problem.items.map((item, index) => (
              <li key={item.title} className="flex min-h-[280px] flex-col rounded-md bg-card p-6 sm:p-8">
                <div className="mb-auto flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper">
                    <item.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-ink-mute">0{index + 1}</span>
                </div>
                <h3 className="mt-10 mb-3 text-2xl leading-none text-ink">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{item.description}</p>
              </li>
            ))}
          </ol>
        </AnimatedSection>
      </Container>
    </section>
  );
}

/** [02] Lo que recibes: lista numerada en dos columnas, fácil de recorrer. */
function Includes({ service }: { service: Service }) {
  const { includes } = service;
  return (
    <section id="incluye" className="bg-black py-24 sm:py-32">
      <Container size="lg">
        <SectionHeading
          eyebrow="[02] Lo que recibes"
          lead={includes.titleLead}
          accent={includes.titleAccent}
          intro={includes.intro}
        />
        <AnimatedSection delay={150}>
          <ol className="stagger grid border-t border-line md:grid-cols-2 md:gap-x-10">
            {includes.items.map((item) => (
              <li key={item.title} className="flex gap-5 border-b border-line py-7">
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-signal text-on-signal">
                  <FaCheck className="h-3 w-3" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="mb-2 text-xl leading-tight text-ink">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </AnimatedSection>
      </Container>
    </section>
  );
}

/** Recuadro hacia un producto con precio publicado, solo en las soluciones donde aplica. */
function ProductLink({ service }: { service: Service }) {
  const scale = plans.find((p) => p.id === "scale");
  const start = plans.find((p) => p.id === "start");

  if (service.slug === "automatizacion-e-ia" && start) {
    return (
      <div className="mt-3 flex flex-col gap-5 rounded-md bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="mb-2 font-display text-xl font-semibold uppercase leading-tight text-ink">
            ¿Necesitas un asistente de WhatsApp listo para usar?
          </p>
          <p className="text-sm text-ink-soft">
            La Plataforma NexoBite atiende tu WhatsApp, agenda citas y ordena a tus clientes, con planes publicados.
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            Desde <span className="font-semibold text-ink tnum">{start.setupPrice}</span> pago único ·{" "}
            <span className="tnum">{start.monthlyPrice}</span> / mes
          </p>
        </div>
        <Button asChild className="shrink-0">
          <Link href="/plataforma">
            Conocer la plataforma
            <FaArrowRight className="ml-2 h-3 w-3" />
          </Link>
        </Button>
      </div>
    );
  }

  if (service.slug === "paginas-web-para-empresas" && scale) {
    return (
      <div className="mt-3 flex flex-col gap-5 rounded-md bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="mb-2 font-display text-xl font-semibold uppercase leading-tight text-ink">
            ¿La quieres conectada al asistente y al registro de clientes?
          </p>
          <p className="text-sm text-ink-soft">
            El Plan Scale incluye página web, asistente de WhatsApp y registro de clientes, con entrega en{" "}
            {scale.timeframe}.
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            <span className="font-semibold text-ink tnum">{scale.setupPrice}</span> pago único ·{" "}
            <span className="tnum">{scale.monthlyPrice}</span> / mes
          </p>
        </div>
        <Button asChild className="shrink-0">
          <Link href="/plataforma#precios">
            Ver los planes
            <FaArrowRight className="ml-2 h-3 w-3" />
          </Link>
        </Button>
      </div>
    );
  }

  return null;
}

/** [03] Cómo trabajamos y cuánto cuesta: los 3 pasos del proyecto y cómo se cotiza, en una sola sección. */
function Process({ service }: { service: Service }) {
  const { process } = service;
  return (
    <section id="proceso" className="tone-light py-24 sm:py-32">
      <Container size="lg">
        <SectionHeading
          eyebrow="[03] Cómo trabajamos"
          lead="Tres pasos y un precio"
          accent="claro antes de empezar"
          intro={process.intro}
        />
        <AnimatedSection delay={150}>
          <ol className="stagger grid gap-3 md:grid-cols-3">
            {process.steps.map((step, index) => (
              <li key={step.title} className="flex flex-col rounded-md bg-card p-6 sm:p-8">
                <div className="mb-10 flex items-center justify-between">
                  <span className="font-mono text-xs text-ink-mute">Paso 0{index + 1}</span>
                  <span className="rounded-full bg-paper px-3 py-1 font-mono text-xs text-ink-soft">{step.chip}</span>
                </div>
                <h3 className="mb-3 text-xl leading-tight text-ink">{step.title}</h3>
                <p className="mb-8 text-sm leading-relaxed text-ink-soft">{step.description}</p>
                <p className="mt-auto flex items-start gap-2 rounded-md bg-paper p-4 text-sm text-ink">
                  <FaCheck className="mt-1 h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="sr-only">Recibes: </span>
                    {step.deliverable}
                  </span>
                </p>
              </li>
            ))}
          </ol>

          {/* Cómo se cotiza: sin precio único publicado y sin inventar valores */}
          <div
            id="precios"
            className="mt-3 grid gap-6 rounded-md bg-ink p-6 text-paper sm:p-8 lg:grid-cols-12 lg:items-center"
          >
            <p className="font-display text-2xl font-semibold uppercase leading-tight lg:col-span-4">
              ¿Cuánto cuesta?
            </p>
            <ul className="grid gap-4 text-sm sm:grid-cols-3 lg:col-span-8">
              <li>
                <span className="mb-1 block font-semibold">Diagnóstico gratis</span>
                <span className="text-paper/70">Revisamos tu caso, sin costo ni compromiso.</span>
              </li>
              <li>
                <span className="mb-1 block font-semibold">Propuesta por escrito</span>
                <span className="text-paper/70">Con lo que incluye, el plazo y el valor en COP.</span>
              </li>
              <li>
                <span className="mb-1 block font-semibold">Pago en dos partes</span>
                <span className="text-paper/70">Anticipo al empezar y saldo cuando todo funcione.</span>
              </li>
            </ul>
          </div>

          <ProductLink service={service} />
        </AnimatedSection>
      </Container>
    </section>
  );
}

/** [06] Otras soluciones. */
function RelatedServices({ current }: { current: Service }) {
  const others = services.filter((s) => s.slug !== current.slug);
  return (
    <section className="tone-light py-24 sm:py-32">
      <Container size="lg">
        <AnimatedSection>
          <span className="eyebrow mb-6 block">[06] Otras soluciones</span>
          <h2 className="mb-14 max-w-4xl text-balance display-2 text-ink">
            Puedes sumar más <span className="accent-dim">cuando tu empresa crezca</span>
          </h2>
          <div className="stagger grid gap-3 md:grid-cols-3">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/soluciones/${s.slug}`}
                className="group flex min-h-[260px] flex-col rounded-md bg-card p-6 transition-colors hover:bg-line sm:p-8"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper transition-colors group-hover:bg-signal group-hover:text-on-signal">
                  <s.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-10 mb-3 text-2xl leading-none text-ink">{s.shortName}</h3>
                <p className="mb-6 text-sm leading-relaxed text-ink-soft">{s.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                  Ver la solución
                  <FaArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}

export function ServicePage({ service }: { service: Service }) {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Header />
      <Hero service={service} />
      <Problem service={service} />
      <Includes service={service} />
      <Process service={service} />
      {service.pricing === "plans" && <PricingSection eyebrow="Planes" />}
      <FaqSection
        items={service.faqs}
        eyebrow="[04] Tus dudas"
        titleLead="Preguntas frecuentes sobre"
        titleAccent="esta solución"
        intro="Lo que más nos preguntan antes de empezar."
      />
      <CtaSection
        eyebrow="[05] Hablemos"
        titleLead={service.finalCta.titleLead}
        titleAccent={service.finalCta.titleAccent}
        description={service.finalCta.description}
        message={service.finalCta.message}
      />
      <RelatedServices current={service} />
      <Footer />
      <ServiceSchema name={service.shortName} description={service.metaDescription} path={`/soluciones/${service.slug}`} />
      <FaqSchema items={service.faqs} />
    </main>
  );
}
