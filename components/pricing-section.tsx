"use client";

import { useState } from "react";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";
import { FaCheck, FaArrowRight, FaInfoCircle, FaChevronDown } from "react-icons/fa";

import Link from "next/link";
import {
  buildFeatureComparison,
  fallbackPlans,
  planAddOns,
  shortPlanName as shortName,
  type Plan,
} from "@/lib/plans";
import { siteConfig } from "@/lib/site-config";
import { PhotoSlot } from "@/components/photo-slot";
import { cn } from "@/lib/utils";

/**
 * Conexión de WhatsApp: siempre por la plataforma oficial de Meta, con cualquier plan.
 * `ok: false` marca lo que el cliente debe tener en cuenta (cargos y verificación).
 */
const connectionPoints = [
  { ok: true, text: "Conexión por la plataforma oficial de Meta" },
  { ok: true, text: "Cumple las políticas de WhatsApp Business" },
  { ok: true, text: "Botones, listas y mensajes aprobados por WhatsApp" },
  { ok: false, text: "Los cargos de Meta por los mensajes se pagan aparte en tu cuenta" },
  { ok: false, text: "Hay que verificar tu negocio ante Meta; te acompañamos en el trámite" },
];

const addOnWhatsappMessage = (title: string) =>
  `Hola NexoBite. Quiero saber más sobre este adicional de la plataforma: ${title}.`;

interface PricingSectionProps {
  eyebrow?: string;
  /** Planes leídos del SaaS en el servidor (`getPlans`); sin ellos se usa el respaldo local. */
  plans?: Plan[];
}

export function PricingSection({ eyebrow = "[04] PLANES", plans = fallbackPlans }: PricingSectionProps) {
  const [showMatrix, setShowMatrix] = useState(false);
  const featureComparison = buildFeatureComparison(plans);

  return (
    <section id="precios" className="relative overflow-hidden bg-black py-24 sm:py-32">
      <PhotoSlot
        asset="planesFondo"
        sizes="max(100vw, 1920px)"
        mobileSizes="max(100vw, min(135vw, 900px))"
        className="max-h-[min(240vw,1600px)] mask-b-from-70% lg:max-h-[max(1280px,66.66vw)]"
        fallbackClassName="bg-sheen"
      />
      <div className="absolute inset-0 bg-black/70" aria-hidden="true" />
      <div className="relative">
        <Container size="lg">
          <AnimatedSection>
            <span className="eyebrow mb-6 block">{eyebrow}</span>
            <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
              <h2 className="text-balance display-2 text-ink lg:col-span-7">
                Planes y precios <span className="accent-dim">en pesos colombianos</span>
              </h2>
              <p className="max-w-md text-pretty text-base text-ink-soft lg:col-span-4 lg:col-start-9">
                Pagas la implementación una sola vez y el mantenimiento cada mes. Los cargos de Meta por los mensajes de WhatsApp se pagan aparte.
              </p>
            </div>
          </AnimatedSection>

          {/* Planes */}
          <AnimatedSection delay={150}>
            <div className="stagger grid grid-cols-1 items-stretch gap-3 lg:grid-cols-3">
              {plans.map((p) => (
                <article
                  key={p.id}
                  className={cn("glass relative flex flex-col p-6 sm:p-8", p.highlighted && "ring-1 ring-signal")}
                >
                  <div className="mb-6 flex min-h-7 items-start justify-between gap-3">
                    <span className="font-mono text-xs text-ink-mute">{p.name.match(/^\[\d+\]/)?.[0]}</span>
                    {p.badge && (
                      <span
                        className={cn(
                          "rounded-full px-3 py-1 text-right font-mono text-micro font-semibold",
                          p.highlighted ? "bg-signal text-on-signal" : "bg-white/10 text-ink"
                        )}
                      >
                        {p.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-4xl leading-none text-ink">
                    <span className="sr-only">Plan </span>
                    {shortName(p.name)}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-ink">{p.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.target}</p>

                  <div className="my-8 border-y border-white/10 py-6">
                    <div className="font-display text-[clamp(2.25rem,12vw,2.75rem)] font-bold leading-none tracking-[0.01em] text-ink tnum">
                      {p.setupPrice}
                    </div>
                    <p className="mt-2 font-mono text-xs text-ink-mute">Pago único para dejarlo listo · COP</p>
                    <p className="mt-4 text-base text-ink">
                      + <span className="font-semibold tnum">{p.monthlyPrice}</span>
                      <span className="text-ink-soft"> al mes (servidor y soporte)</span>
                    </p>
                    <p className="mt-1 text-sm text-ink-soft">
                      Listo en <span className="text-ink tnum">{p.timeframe}</span>
                    </p>
                    <p className="mt-1 text-sm text-ink-soft">{p.implementation}</p>
                  </div>

                  <ul className="mb-8 space-y-3">
                    {p.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-ink-soft">
                        <FaCheck className="mt-1 h-3 w-3 shrink-0 text-signal" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Button variant={p.highlighted ? "signal" : "default"} size="lg" className="mt-auto w-full" asChild>
                    <a
                      href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(p.whatsappMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-analytics-event="whatsapp_click"
                    >
                      {p.ctaText}
                      <FaArrowRight className="ml-2 h-3 w-3" />
                    </a>
                  </Button>
                </article>
              ))}
            </div>
          </AnimatedSection>

          {/* Adicionales: se contratan aparte con cualquier plan, sin precio publicado */}
          <AnimatedSection delay={100}>
            <div className="mt-16">
              <h3 className="mb-6 text-3xl leading-none text-ink sm:text-4xl">Adicionales</h3>
              <ul className="grid gap-3 md:grid-cols-3">
                {planAddOns.map((addOn) => (
                  <li key={addOn.title} className="glass flex flex-col p-6">
                    <p className="mb-2 font-display text-lg font-semibold uppercase leading-tight text-ink">{addOn.title}</p>
                    <p className="mb-5 text-sm leading-relaxed text-ink-soft">{addOn.text}</p>
                    {addOn.href ? (
                      <Link
                        href={addOn.href}
                        className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-ink underline-offset-4 hover:underline"
                      >
                        {addOn.linkLabel}
                        <FaArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    ) : (
                      <a
                        href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(addOnWhatsappMessage(addOn.title))}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-analytics-event="whatsapp_click"
                        className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-ink underline-offset-4 hover:underline"
                      >
                        Preguntar por WhatsApp
                        <FaArrowRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          {/* Conexión oficial: informativa, aplica a cualquier plan */}
          <AnimatedSection delay={100}>
            <div className="glass mt-16 grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-6">
              <div className="lg:col-span-5">
                <span className="mb-4 inline-block rounded-full bg-white/10 px-3 py-1 font-mono text-micro font-semibold uppercase text-ink">
                  Con cualquier plan
                </span>
                <h3 className="mb-3 text-3xl leading-none text-ink sm:text-4xl">Conexión oficial de WhatsApp</h3>
                <p className="max-w-md text-sm text-ink-soft">
                  Conectamos tu número a través de Meta, la empresa dueña de WhatsApp, para que atiendas a tus clientes por la vía aprobada.
                </p>
              </div>
              <ul className="space-y-3 lg:col-span-6 lg:col-start-7 lg:self-center">
                {connectionPoints.map((pt) => (
                  <li key={pt.text} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    {pt.ok ? (
                      <FaCheck className="mt-1 h-3 w-3 shrink-0 text-signal" aria-hidden="true" />
                    ) : (
                      <FaInfoCircle className="mt-1 h-3 w-3 shrink-0 text-ink-mute" aria-hidden="true" />
                    )}
                    <span>
                      <span className="sr-only">{pt.ok ? "Incluye: " : "A tener en cuenta: "}</span>
                      {pt.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          {/* Comparación detallada, plegada */}
          <div className="mt-10">
            <button
              type="button"
              aria-expanded={showMatrix}
              onClick={() => setShowMatrix((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white/10"
            >
              {showMatrix ? "Ocultar la comparación" : "Comparar los planes punto por punto"}
              <FaChevronDown
                className={cn("h-3 w-3 transition-transform duration-300", showMatrix && "rotate-180")}
                aria-hidden="true"
              />
            </button>
          </div>

          {showMatrix && (
            <div className="glass stagger-enter mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="border-b border-white/10 font-mono text-xs uppercase text-ink-mute">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-medium">Qué incluye</th>
                    {plans.map((p) => (
                      <th
                        key={p.id}
                        scope="col"
                        className={cn("px-5 py-4 text-center font-medium", p.highlighted && "text-ink")}
                      >
                        {shortName(p.name)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {featureComparison.map((row) => (
                    <tr key={row.name}>
                      <th scope="row" className="px-5 py-3.5 font-medium text-ink">{row.name}</th>
                      <td className="px-5 py-3.5 text-center text-ink-soft">{row.start}</td>
                      <td className="bg-signal/10 px-5 py-3.5 text-center font-semibold text-ink">{row.sales}</td>
                      <td className="px-5 py-3.5 text-center text-ink-soft">{row.scale}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Container>
      </div>
    </section>
  );
}
