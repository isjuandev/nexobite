"use client";

import { useState } from "react";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";
import { FaCheck, FaArrowRight, FaTimes, FaChevronDown } from "react-icons/fa";

import { plans, featureComparison } from "@/lib/plans";
import { siteConfig } from "@/lib/site-config";
import { PhotoSlot } from "@/components/photo-slot";
import { cn } from "@/lib/utils";

/** Nombre corto del plan ("[01] START" → "Start"). */
const shortName = (name: string) => {
  const raw = name.replace(/^\[\d+\]\s*/, "");
  return raw.charAt(0) + raw.slice(1).toLowerCase();
};

/**
 * Las dos formas de conectar WhatsApp. Sirven con cualquier plan y el precio del plan no cambia;
 * lo que cambia es la seguridad del número y lo que cobra WhatsApp.
 */
const connections = [
  {
    label: "Conexión oficial de WhatsApp",
    tag: "Recomendada si vendes por WhatsApp",
    summary: "Conecta tu número a través de Meta para atender a tus clientes.",
    points: [
      { ok: true, text: "Conexión mediante la plataforma oficial de Meta" },
      { ok: true, text: "Botones, listas y mensajes oficiales de WhatsApp" },
      { ok: false, text: "Los cargos de Meta se pagan aparte en tu cuenta" },
      { ok: false, text: "Hay que verificar tu negocio ante WhatsApp" },
    ],
  },
  {
    label: "Conexión económica",
    tag: "Bajo costo",
    summary: "Conectas tu número escaneando un código, sin trámites con WhatsApp.",
    points: [
      { ok: true, text: "Sin cobros extra de WhatsApp por mensajes" },
      { ok: true, text: "Listo rápido, sin verificar tu empresa" },
      { ok: false, text: "No es la vía oficial: WhatsApp podría limitar o bloquear tu número" },
      { ok: false, text: "Sin botones ni mensajes preaprobados de WhatsApp" },
    ],
  },
];

export function PricingSection({ eyebrow = "[04] PLANES" }: { eyebrow?: string }) {
  const [showMatrix, setShowMatrix] = useState(false);

  return (
    <section id="precios" className="relative overflow-hidden bg-black py-24 sm:py-32">
      <PhotoSlot asset="planesFondo" fallbackClassName="bg-sheen" />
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
                Pagas la implementación una sola vez y el mantenimiento cada mes. Si eliges la conexión oficial, los cargos de Meta se pagan aparte.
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

          {/* Tipo de conexión: informativo, aplica a cualquier plan */}
          <AnimatedSection delay={100}>
            <div className="mt-16">
              <div className="mb-8 grid gap-4 lg:grid-cols-12 lg:items-end">
                <h3 className="text-3xl leading-none text-ink sm:text-4xl lg:col-span-7">
                  Dos formas de conectar tu WhatsApp
                </h3>
                <p className="max-w-md text-sm text-ink-soft lg:col-span-4 lg:col-start-9">
                  Funcionan con cualquier plan y el precio del plan no cambia. Te ayudamos a elegir la que te conviene.
                </p>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {connections.map((c) => (
                  <div key={c.label} className="glass p-6 sm:p-8">
                    <span className="mb-4 inline-block rounded-full bg-white/10 px-3 py-1 font-mono text-micro font-semibold uppercase text-ink">
                      {c.tag}
                    </span>
                    <h4 className="mb-2 text-xl leading-tight text-ink">{c.label}</h4>
                    <p className="mb-5 text-sm text-ink-soft">{c.summary}</p>
                    <ul className="space-y-2.5">
                      {c.points.map((pt) => (
                        <li key={pt.text} className="flex items-start gap-2.5 text-sm text-ink-soft">
                          {pt.ok ? (
                            <FaCheck className="mt-1 h-3 w-3 shrink-0 text-signal" aria-hidden="true" />
                          ) : (
                            <FaTimes className="mt-1 h-3 w-3 shrink-0 text-ink-mute" aria-hidden="true" />
                          )}
                          <span>
                            <span className="sr-only">{pt.ok ? "Ventaja: " : "A tener en cuenta: "}</span>
                            {pt.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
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
