"use client";

import { useState } from "react";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";
import { FaCheck, FaArrowRight, FaTimes } from "react-icons/fa";

import { plans, featureComparison } from "@/lib/plans";
import { siteConfig } from "@/lib/site-config";
import { PlanCharts } from "@/components/plan-charts";
import { PhotoSlot } from "@/components/photo-slot";


type ConnectionId = "economica" | "oficial";

/**
 * Las dos formas de conectar WhatsApp. Los precios de los planes son los mismos;
 * lo que cambia es el riesgo, los costos de Meta y la verificación requerida.
 * TODO (Usuario): si la conexión oficial tiene un recargo de implementación o mensual,
 * defínelo en `priceNote` y se mostrará bajo el selector.
 */
const connections: {
  id: ConnectionId;
  label: string;
  tag: string;
  summary: string;
  points: { ok: boolean; text: string }[];
  priceNote: string | null;
  whatsappText: string;
}[] = [
  {
    id: "economica",
    label: "Conexión económica",
    tag: "BAJO COSTO",
    summary: "Conectas tu número escaneando un código, sin trámites con WhatsApp.",
    points: [
      { ok: true, text: "Sin cobros extra de WhatsApp por mensajes" },
      { ok: true, text: "Listo rápido, sin verificar tu empresa" },
      { ok: false, text: "No es la vía oficial: WhatsApp podría limitar o bloquear tu número" },
      { ok: false, text: "Sin botones ni mensajes preaprobados de WhatsApp" },
    ],
    priceNote: null,
    whatsappText: "Prefiero la conexión económica.",
  },
  {
    id: "oficial",
    label: "Conexión oficial de WhatsApp",
    tag: "RECOMENDADA SI WHATSAPP ES CLAVE PARA TUS VENTAS",
    summary: "La vía autorizada por WhatsApp (Meta), la más segura.",
    points: [
      { ok: true, text: "Tu número protegido contra bloqueos" },
      { ok: true, text: "Botones, listas y mensajes oficiales de WhatsApp" },
      { ok: true, text: "Más estable y con soporte de WhatsApp" },
      { ok: false, text: "WhatsApp cobra por conversación (se paga aparte, en tu cuenta)" },
      { ok: false, text: "Hay que verificar tu negocio ante WhatsApp" },
    ],
    priceNote: null,
    whatsappText: "Prefiero la conexión oficial de WhatsApp.",
  },
];

export function PricingSection({
  eyebrow = "[04] PLANES",
}: {
  eyebrow?: string;
}) {
  const [showMatrix, setShowMatrix] = useState(false);
  const [connectionId, setConnectionId] = useState<ConnectionId>("economica");
  const connection = connections.find((c) => c.id === connectionId) ?? connections[0];

  return (
    <section id="precios" className="relative overflow-hidden bg-black py-24 sm:py-32">
      <PhotoSlot asset="planesFondo" fallbackClassName="bg-sheen" />
      <div className="relative">
      <Container size="lg">
        <AnimatedSection>
          <div className="mb-6">
            <span className="eyebrow">{eyebrow}</span>
          </div>
          <h2 className="mb-6 max-w-4xl text-balance display-2 text-ink">
            Planes claros con{" "}
            <span className="accent-dim">lo que incluyen y lo que cuestan</span>
          </h2>
          <p className="mb-14 max-w-2xl text-pretty text-base text-ink-soft">
            Precios en pesos colombianos (COP), sin costos ocultos: un pago único para dejarlo listo y una mensualidad para mantenerlo funcionando.
          </p>
        </AnimatedSection>

        {/* Selector de conexión de WhatsApp */}
        <AnimatedSection delay={100}>
          <div className="mb-10 max-w-3xl">
            <div
              role="radiogroup"
              aria-label="Tipo de conexión de WhatsApp"
              className="glass grid grid-cols-2 gap-1 rounded-full p-1"
            >
              {connections.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="radio"
                  aria-checked={c.id === connectionId}
                  onClick={() => setConnectionId(c.id)}
                  className={`rounded-full px-3 py-2.5 text-sm font-semibold transition-colors ${
                    c.id === connectionId
                      ? "bg-ink text-paper"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="glass mt-3 p-6" aria-live="polite">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-micro font-semibold text-ink">
                {connection.tag}
              </div>
              <p className="mb-3 text-sm text-ink-soft">{connection.summary}</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {connection.points.map((p) => (
                  <li key={p.text} className="flex items-start gap-2 text-xs text-ink-soft">
                    {p.ok ? (
                      <FaCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-signal" />
                    ) : (
                      <FaTimes className="mt-0.5 h-3.5 w-3.5 shrink-0 text-copper" />
                    )}
                    <span>{p.text}</span>
                  </li>
                ))}
              </ul>
              {connection.priceNote && (
                <p className="mt-3 border-t border-line pt-3 font-mono text-xs text-signal">
                  {connection.priceNote}
                </p>
              )}
            </div>
          </div>
        </AnimatedSection>

        {/* 3 Planes con Jerarquía Asimétrica */}
        <AnimatedSection delay={150}>
          <div className="stagger grid gap-6 lg:grid-cols-3 items-stretch">
            {plans.map((p) => (
              <div
                key={p.id}
                className={`glass relative flex flex-col justify-between p-6 sm:p-8 transition-all ${
                  p.highlighted ? "ring-1 ring-signal lg:-translate-y-2" : ""
                }`}
              >
                <div>
                  {p.badge && (
                    <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-signal px-3 py-1 font-mono text-micro font-semibold text-on-signal">
                      <span className="h-1.5 w-1.5 rounded-full bg-on-signal inline-block" />
                      {p.badge}
                    </div>
                  )}
                  <h3 className="text-2xl text-ink">
                    {p.name}
                  </h3>
                  <p className="text-xs font-mono text-ink-mute mt-1">
                    {p.subtitle}
                  </p>
                  <p className="text-xs text-ink-soft mt-3 leading-relaxed min-h-[40px]">
                    {p.target}
                  </p>

                  {/* Precios desglosados */}
                  <div className="my-6 py-5 border-y border-line space-y-1">
                    <span className="font-mono text-xs text-ink-mute block">
                      Dejarlo listo (pago único):
                    </span>
                    <div className="font-display font-bold text-4xl sm:text-[44px] leading-none text-ink tnum tracking-[0.01em]">
                      {p.setupPrice}
                      <span className="text-xs font-mono text-ink-mute font-normal ml-1">
                        COP
                      </span>
                    </div>
                    <span className="font-mono text-xs text-ink block pt-2">
                      + {p.monthlyPrice} COP / mes (Servidor y soporte)
                    </span>
                    <span className="font-mono text-label text-ink-mute block pt-1">
                      ⏱ Entrega: {p.timeframe}
                    </span>
                  </div>

                  {/* Lista de Entregables */}
                  <div className="space-y-2.5 mb-8">
                    <span className="font-mono text-xs text-ink-mute uppercase tracking-wider block mb-2">
                      Qué incluye:
                    </span>
                    {p.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-ink-soft">
                        <FaCheck className="h-3.5 w-3.5 text-signal shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div>
                  <Button
                    variant={p.highlighted ? "signal" : "outline"}
                    className="w-full"
                    asChild
                  >
                    <a
                      href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
                        `${p.whatsappMessage} ${connection.whatsappText}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-analytics-event="whatsapp_click"
                    >
                      {p.ctaText}
                      <FaArrowRight className="ml-2 h-3 w-3" />
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Comparación visual: costo del primer año y tiempo de entrega */}
        <AnimatedSection delay={100}>
          <div className="mt-12">
            <PlanCharts />
          </div>
        </AnimatedSection>

        {/* Botón para alternar la Matriz Comparativa */}
        <div className="mt-12">
          <button
            onClick={() => setShowMatrix((prev) => !prev)}
            className="text-xs font-mono text-ink-soft hover:text-ink underline decoration-signal underline-offset-4 transition-colors"
          >
            {showMatrix
              ? "▲ Ocultar tabla comparativa detallada"
              : "▼ Comparar los planes en detalle"}
          </button>
        </div>

        {/* Matriz Comparativa Detallada */}
        {showMatrix && (
          <AnimatedSection delay={100}>
            <div className="glass mt-8 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-line font-mono uppercase text-ink-mute">
                  <tr>
                    <th className="py-3 px-4 font-medium">Capacidad / Entregable</th>
                    <th className="py-3 px-4 font-medium text-center">[01] START</th>
                    <th className="py-3 px-4 font-medium text-center text-signal">
                      [02] SALES
                    </th>
                    <th className="py-3 px-4 font-medium text-center">[03] SCALE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line font-mono">
                  {featureComparison.map((row, idx) => (
                    <tr key={idx} className="hover:bg-paper/40">
                      <td className="py-3 px-4 text-ink font-sans font-medium">
                        {row.name}
                      </td>
                      <td className="py-3 px-4 text-center text-ink-soft">
                        {row.start}
                      </td>
                      <td className="py-3 px-4 text-center text-ink bg-signal/10 font-semibold">
                        {row.sales}
                      </td>
                      <td className="py-3 px-4 text-center text-ink-soft">
                        {row.scale}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        )}
      </Container>
      </div>
    </section>
  );
}
