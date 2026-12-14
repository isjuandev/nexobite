import Link from "next/link";
import { FaArrowDown, FaArrowRight, FaCheck, FaWhatsapp } from "react-icons/fa";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";
import { PricingSection } from "@/components/pricing-section";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";
import { ServiceMockup } from "@/components/service-mockups";
import { PhotoSlot } from "@/components/photo-slot";
import { FaqSchema, ServiceSchema } from "@/components/schema-markup";
import { siteConfig } from "@/lib/site-config";
import { entryPlan, type Plan } from "@/lib/plans";
import { getPlans } from "@/lib/plans.server";
import { services, type Service } from "@/lib/services";
import { serviceImageKey, serviceImages, visualAssets } from "@/lib/visual-assets";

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

/** Portada como la del home: foto a sangre, titular abajo a la izquierda y acciones a la derecha. */
function Hero({ service }: { service: Service }) {
  const { hero } = service;
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-black text-white">
      <PhotoSlot
        asset={serviceImages[service.slug].hero}
        sizes="max(150svh, 100vw)"
        mobileSizes="max(57svh, 100vw)"
        priority
        fallbackClassName="glow-top"
      />
      <div className="photo-veil absolute inset-0" aria-hidden="true" />

      <Container size="lg" className="relative grid items-end gap-6 pt-32 pb-8 sm:pb-16 lg:grid-cols-12 lg:gap-8">
        <div className="min-w-0 lg:col-span-7">
          <p className="mb-4 font-mono text-micro uppercase tracking-[0.05em] text-white/85 sm:text-label">
            {service.category}
          </p>
          {/* Elemento LCP: sin animación de entrada */}
          <h1 className="text-balance break-words text-[clamp(2rem,9vw,2.625rem)] leading-[0.95] sm:text-6xl lg:text-[clamp(3rem,5vw,4.75rem)]">
            {hero.titleLead} <span className="text-signal">{hero.titleAccent}</span>
          </h1>
        </div>

        <div className="intro min-w-0 lg:col-span-5 lg:pb-1">
          <p className="max-w-lg text-pretty text-base leading-snug sm:text-xl">{hero.lead}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button size="lg" variant="signal" asChild className="group max-sm:h-auto max-sm:min-h-12 max-sm:whitespace-normal max-sm:py-3 max-sm:text-center xl:px-5">
              <a
                href={whatsappLink(hero.ctaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-event="whatsapp_click"
              >
                <FaWhatsapp className="h-4 w-4" />
                {hero.ctaLabel}
                <FaArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button size="lg" asChild className="bg-white text-black hover:bg-white/85 xl:px-5">
              <a href="#proceso">Cómo cotizamos tu proyecto</a>
            </Button>
          </div>
          <p className="mt-4 font-mono text-label text-white/70">Sin costo · Diagnóstico sin compromiso.</p>
        </div>
      </Container>
    </section>
  );
}

/** [01] El reto: titular y foto a la izquierda, los 3 problemas en filas a la derecha (como los retos del home). */
function Problem({ service }: { service: Service }) {
  const { problem } = service;
  const reto = serviceImages[service.slug].reto;
  return (
    <section className="tone-light py-20 sm:py-24 lg:py-28">
      <Container size="lg">
        <AnimatedSection className="grid gap-8 lg:grid-cols-[5fr_6fr] lg:grid-rows-[auto_1fr] lg:gap-x-[6%] lg:gap-y-10">
          <div>
            <span className="eyebrow">[01] El reto</span>
            <h2 className="display-2 mt-6 text-balance text-ink">
              {problem.titleLead} <span className="accent-dim">{problem.titleAccent}</span>
            </h2>
            <p className="mt-5 max-w-md text-pretty text-base text-ink-soft">{problem.intro}</p>
          </div>

          <ol className="stagger flex flex-col divide-y divide-line border-y border-line lg:col-start-2 lg:row-span-2 lg:row-start-1">
            {problem.items.map((item) => (
              <li key={item.title} className="flex flex-1 items-center gap-4 py-7 sm:gap-6">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-paper sm:size-12">
                  <item.icon className="size-4 sm:size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="mb-2 text-xl leading-tight text-ink sm:text-2xl">{item.title}</h3>
                  <p className="max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* La foto de "El reto" aparece cuando exista; mientras tanto no se deja un hueco vacío */}
          {visualAssets[reto].src && (
            <div className="relative aspect-[4/5] overflow-hidden rounded-md md:aspect-[4/3] lg:aspect-auto lg:min-h-72">
              <PhotoSlot asset={reto} sizes="(min-width: 1024px) min(42vw, 565px), 100vw" />
            </div>
          )}
        </AnimatedSection>
      </Container>
    </section>
  );
}

/** [02] Lo que recibes: la maqueta del producto se queda fija mientras se recorre la lista. */
function Includes({ service }: { service: Service }) {
  const { includes, hero } = service;
  return (
    <section id="incluye" className="bg-black py-24 sm:py-32">
      <Container size="lg">
        <SectionHeading
          eyebrow="[02] Lo que recibes"
          lead={includes.titleLead}
          accent={includes.titleAccent}
          intro={includes.intro}
        />
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <AnimatedSection className="min-w-0 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              {/* Ventajas en lista con divisor, como en el hero de /plataforma */}
              <ul className="mb-6 grid gap-x-6 gap-y-2.5 border-t border-line pt-4 sm:grid-cols-3">
                {hero.badges.map((b) => (
                  <li key={b.label} className="flex gap-2.5 text-sm leading-snug text-ink-soft">
                    <FaCheck className="mt-[3px] size-3 shrink-0 text-signal" aria-hidden="true" />
                    {b.label}
                  </li>
                ))}
              </ul>
              <ServiceMockup kind={hero.mockup} />
            </div>
          </AnimatedSection>
          <AnimatedSection delay={150} className="lg:col-span-7">
            <ol className="stagger border-t border-line">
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
        </div>
      </Container>
    </section>
  );
}

/** Recuadro hacia un producto con precio publicado, solo en las soluciones donde aplica. */
function ProductLink({ service, plans }: { service: Service; plans: Plan[] }) {
  const start = entryPlan(plans);

  if (service.slug === "automatizacion-e-ia") {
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

  if (service.slug === "paginas-web-para-empresas") {
    return (
      <div className="mt-3 flex flex-col gap-5 rounded-md bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="mb-2 font-display text-xl font-semibold uppercase leading-tight text-ink">
            ¿La quieres conectada a WhatsApp?
          </p>
          <p className="text-sm text-ink-soft">
            Suma la Plataforma NexoBite: el chat de tu página y tu WhatsApp llegan a la misma bandeja y cada
            cliente queda registrado.
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            Planes desde <span className="font-semibold text-ink tnum">{start.setupPrice}</span> pago único ·{" "}
            <span className="tnum">{start.monthlyPrice}</span> / mes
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
function Process({ service, plans }: { service: Service; plans: Plan[] }) {
  const { process } = service;
  return (
    <section id="proceso" className="tone-light py-24 sm:py-32">
      <Container size="lg">
        <SectionHeading
          eyebrow="[03] Cómo trabajamos"
          lead="Cómo cotizamos y"
          accent="entregamos tu proyecto"
          intro={process.intro}
        />
        <AnimatedSection delay={150}>
          <ol className="stagger flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-0">
            {process.steps.flatMap((step, index) => {
              const item = (
                <li key={step.title} className="relative flex min-w-0 flex-col overflow-hidden rounded-md bg-card p-6 sm:p-8 lg:flex-1">
                  <span
                    aria-hidden="true"
                    className="draw-x absolute inset-x-0 top-0 h-0.5 bg-signal"
                    style={{ transitionDelay: `${index * 180}ms` }}
                  />
                  <div className="mb-10 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-label tracking-[0.05em] text-ink-mute">PASO 0{index + 1}</span>
                    <span className="rounded-full bg-paper px-3 py-1 font-mono text-label text-ink-soft">{step.chip}</span>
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
              );
              if (index === process.steps.length - 1) return [item];
              return [
                item,
                <li
                  key={`${step.title}-flecha`}
                  className="flex items-center justify-center text-ink-mute lg:w-10 lg:px-1"
                  aria-hidden="true"
                >
                  <FaArrowDown className="h-3.5 w-3.5 lg:hidden" />
                  <div className="hidden w-full items-center lg:flex">
                    <span className="draw-x h-px flex-1 bg-ink-mute" />
                    <FaArrowRight className="h-3 w-3 shrink-0" />
                  </div>
                </li>,
              ];
            })}
          </ol>

          {/* Cómo se cotiza: sin precio único publicado y sin inventar valores */}
          <div
            id="precios"
            className="mt-3 grid gap-6 rounded-md bg-ink p-6 text-paper sm:p-8 lg:grid-cols-12 lg:items-center"
          >
            <h3 className="font-display text-2xl font-semibold uppercase leading-tight lg:col-span-4">
              ¿Cuánto cuesta?
            </h3>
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

          <ProductLink service={service} plans={plans} />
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
                className="group flex flex-col overflow-hidden rounded-md bg-card transition-colors hover:bg-line"
              >
                <div className="zoom-media relative m-3 aspect-[4/3] rounded-md">
                  <div className="absolute inset-0">
                    <PhotoSlot
                      asset={serviceImageKey[s.slug]}
                      sizes="(min-width: 768px) min(33vw, 425px), 100vw"
                      fallbackClassName="bg-sheen"
                    />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6 pt-3">
                  <h3 className="mb-3 text-2xl leading-none text-ink">{s.shortName}</h3>
                  <p className="mb-6 text-sm leading-relaxed text-ink-soft">{s.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                    Ver la solución
                    <FaArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}

export async function ServicePage({ service }: { service: Service }) {
  const plans = await getPlans();
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Header />
      <Hero service={service} />
      <Problem service={service} />
      <Includes service={service} />
      <Process service={service} plans={plans} />
      {service.pricing === "plans" && <PricingSection eyebrow="Planes" plans={plans} />}
      <FaqSection
        items={service.faqs}
        eyebrow="[04] Tus dudas"
        titleLead="Preguntas frecuentes sobre"
        titleAccent={service.shortName}
        intro="Qué puedes contratar, qué necesitamos para cotizar y cómo te acompañamos."
      />
      <CtaSection
        asset={serviceImages[service.slug].cierre}
        eyebrow="[05] Hablemos"
        titleLead={service.finalCta.titleLead}
        titleAccent={service.finalCta.titleAccent}
        description={service.finalCta.description}
        message={service.finalCta.message}
      />
      <RelatedServices current={service} />
      <Footer localFaq />
      <ServiceSchema name={service.shortName} description={service.metaDescription} path={`/soluciones/${service.slug}`} />
      <FaqSchema items={service.faqs} />
    </main>
  );
}
