"use client";

import { useState } from "react";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { RevealSlot, useRevealSequence } from "@/components/chat-sequence";
import { cn } from "@/lib/utils";
import { FaWhatsapp, FaArrowRight, FaCalendarCheck, FaFilter, FaListAlt, FaCheck } from "react-icons/fa";

const useCases = [
  {
    id: "cotizacion",
    tab: "1. Pedir un precio",
    icon: FaFilter,
    title: "Precios claros y clientes interesados",
    description:
      "El asistente pregunta qué necesita el cliente, le da un rango de precios y pide sus datos solo si de verdad está interesado.",
    chat: [
      {
        sender: "user",
        time: "11:15 AM",
        text: "Hola, me interesa conocer los precios de sus servicios.",
      },
      {
        sender: "bot",
        time: "11:15 AM",
        text: "¡Hola! Con gusto te paso la información. Para indicarte el plan exacto: ¿qué tipo de proyecto necesitas hoy?",
        chips: ["1. Asistente de WhatsApp", "2. Página Web", "3. Solución Completa"],
      },
      {
        sender: "user",
        time: "11:16 AM",
        text: "3. Solución Completa",
      },
      {
        sender: "bot",
        time: "11:16 AM",
        text: "Excelente. La Solución Completa junta Página web + WhatsApp + registro de clientes desde $3.490.000 COP. ¿Para qué empresa o sector sería?",
      },
    ],
    panel: { view: "Clientes", title: "Cliente nuevo", meta: "Solución completa · llegó por WhatsApp", status: "Interesado" },
  },
  {
    id: "citas",
    tab: "2. Reservar una cita",
    icon: FaCalendarCheck,
    title: "Citas reservadas y confirmadas solas",
    description:
      "Tus clientes eligen fecha y hora disponibles sin llamadas ni mensajes de ida y vuelta.",
    chat: [
      {
        sender: "user",
        time: "03:20 PM",
        text: "Quisiera agendar una llamada con un asesor para revisar mi caso.",
      },
      {
        sender: "bot",
        time: "03:20 PM",
        text: "¡Perfecto! Tenemos estos horarios disponibles para mañana por videollamada:",
        chips: ["Mañana 10:00 AM", "Mañana 02:30 PM", "Mañana 04:00 PM"],
      },
      {
        sender: "user",
        time: "03:21 PM",
        text: "Mañana 02:30 PM",
      },
      {
        sender: "bot",
        time: "03:21 PM",
        text: "¡Listo! Tu llamada quedó agendada para mañana a las 2:30 PM. Te enviamos la invitación al calendario y un recordatorio 2 horas antes.",
      },
    ],
    panel: { view: "Agenda", title: "Mañana · 2:30 PM", meta: "Videollamada con un asesor · recordatorio 2 h antes", status: "Agendada" },
  },
  {
    id: "catalogo",
    tab: "3. Resolver dudas",
    icon: FaListAlt,
    title: "Respuestas al instante a las dudas de siempre",
    description:
      "Envía al instante menús, condiciones de entrega, horarios y documentos en PDF.",
    chat: [
      {
        sender: "user",
        time: "08:45 PM",
        text: "¿Tienen catálogo de servicios y ubicación de atención?",
      },
      {
        sender: "bot",
        time: "08:45 PM",
        text: "¡Hola! Atendemos de forma remota en toda Colombia y presencial en todo el Eje Cafetero. Aquí puedes ver nuestro catálogo completo y alcance:",
        chips: ["Descargar catálogo PDF", "Ver condiciones", "Hablar con un asesor"],
      },
      {
        sender: "user",
        time: "08:46 PM",
        text: "Descargar catálogo PDF",
      },
      {
        sender: "bot",
        time: "08:46 PM",
        text: "📄 Aquí tienes el documento: [Catalogo_NexoBite_2026.pdf]. Si deseas cotizar una opción en particular, dime y te transfiero con un especialista.",
      },
    ],
    panel: { view: "Chats", title: "Pidió el catálogo · 8:46 PM", meta: "Tu equipo lo retoma mañana", status: "Seguimiento" },
  },
];

type UseCase = (typeof useCases)[number];
const panelViews = ["Chats", "Agenda", "Clientes"];

function DemoChat({ useCase }: { useCase: UseCase }) {
  // Cada mensaje + el registro final en la pantalla de control
  const { ref, shown, done } = useRevealSequence(useCase.chat.length + 1, 850);

  return (
    <div ref={ref} className="overflow-hidden rounded-md border border-line shadow-inner">
      <div className="flex items-center justify-between border-b border-line bg-card px-4 py-2.5 font-mono text-xs text-ink-mute">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-signal" />
          WhatsApp de tu negocio
        </span>
        <span>Ejemplo ilustrativo</span>
      </div>

      <div className="flex min-h-[320px] flex-col justify-center space-y-3.5 p-4 text-xs sm:p-6">
        {useCase.chat.map((msg, idx) => {
          const isUser = msg.sender === "user";
          return (
            <RevealSlot
              key={idx}
              visible={shown > idx}
              typing={!isUser && shown === idx}
              align={isUser ? "start" : "end"}
            >
              <div className={cn("flex flex-col", isUser ? "items-start" : "items-end")}>
                <span className="mb-1 px-1 font-mono text-micro text-ink-mute">{msg.time}</span>
                <div
                  className={cn(
                    "max-w-[85%] rounded-md p-3 leading-relaxed text-ink",
                    isUser
                      ? "rounded-tl-none border border-line bg-card"
                      : "rounded-tr-none border border-signal/30 bg-signal-soft"
                  )}
                >
                  <p>{msg.text}</p>
                  {"chips" in msg && msg.chips && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {msg.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-sm border border-line bg-card px-2 py-1 font-mono text-label text-ink-soft"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </RevealSlot>
          );
        })}
      </div>

      {/* Lo que queda registrado en la pantalla de control */}
      <div className="border-t border-line bg-paper p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-label uppercase text-ink-mute">Tu pantalla de control</span>
          <div className="flex gap-1" aria-hidden="true">
            {panelViews.map((v) => (
              <span
                key={v}
                className={cn(
                  "rounded-sm px-2 py-0.5 font-mono text-micro transition-colors duration-300",
                  done && v === useCase.panel.view ? "bg-signal-soft text-signal" : "text-ink-mute"
                )}
              >
                {v}
              </span>
            ))}
          </div>
        </div>
        <div className="relative min-h-[58px]">
          {!done && (
            <p className="absolute inset-0 flex items-center rounded-sm border border-dashed border-line px-3 font-mono text-label text-ink-mute">
              Esperando la conversación…
            </p>
          )}
          <div
            className={cn(
              "flex items-center gap-3 rounded-sm border border-signal/40 bg-card p-3 transition-[opacity,transform] duration-300 ease-[var(--ease-out)] motion-reduce:transition-none",
              done ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
            )}
          >
            <FaCheck className="h-3.5 w-3.5 shrink-0 text-signal" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-ink">{useCase.panel.title}</p>
              <p className="truncate font-mono text-label text-ink-mute">{useCase.panel.meta}</p>
            </div>
            <span className="shrink-0 rounded-sm bg-signal-soft px-1.5 py-0.5 font-mono text-micro text-signal">
              {useCase.panel.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductDemo() {
  const [activeTab, setActiveTab] = useState(useCases[0].id);
  const currentCase = useCases.find((c) => c.id === activeTab) || useCases[0];

  return (
    <section id="demo" className="border-b border-line bg-card/20 py-20 sm:py-28">
      <Container size="lg">
        <AnimatedSection>
          <div className="mb-3">
            <span className="eyebrow">03 · MÍRALO EN ACCIÓN</span>
          </div>
          <h2 className="mb-4 max-w-3xl text-balance text-3xl font-semibold text-ink sm:text-4xl">
            Así te escriben tus clientes y así{" "}
            <span className="text-signal">responde el asistente</span>
          </h2>
          <p className="mb-10 max-w-2xl text-pretty text-base text-ink-soft">
            Mira tres situaciones comunes: pedir un precio, reservar una cita y resolver dudas.
          </p>
        </AnimatedSection>

        {/* Selector de Casos de Uso */}
        <AnimatedSection delay={100}>
          <div className="flex flex-wrap gap-2 mb-8">
            {useCases.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={activeTab === c.id}
                onClick={() => setActiveTab(c.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-mono transition-all ${
                  activeTab === c.id
                    ? "bg-signal text-paper font-semibold"
                    : "bg-card border border-line text-ink-soft hover:text-ink hover:border-line-strong"
                }`}
              >
                <c.icon className="h-3.5 w-3.5" />
                <span>{c.tab}</span>
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Panel Interactivo del Mockup */}
        <AnimatedSection delay={200}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-md border border-line bg-card p-6 sm:p-8">
            {/* Descripción del flujo */}
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-xs text-copper px-2 py-0.5 rounded-sm bg-copper-soft border border-copper/30">
                EJEMPLO
              </span>
              <h3 className="text-2xl font-semibold text-ink">
                {currentCase.title}
              </h3>
              <p className="text-sm text-ink-soft leading-relaxed">
                {currentCase.description}
              </p>
              <div className="pt-2">
                <Button size="sm" variant="signal" asChild className="rounded-sm">
                  <a
                    href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
                      "Hola NexoBite. Quiero probar una demostración de este flujo por WhatsApp."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-analytics-event="whatsapp_click"
                  >
                    <FaWhatsapp className="mr-1.5 h-3.5 w-3.5" />
                    Probar algo similar en mi WhatsApp
                    <FaArrowRight className="ml-1.5 h-3 w-3" />
                  </a>
                </Button>
              </div>
            </div>

            {/* Simulación: el chat avanza mensaje a mensaje y al final el registro aparece en el panel */}
            <div className="lg:col-span-7">
              <DemoChat key={activeTab} useCase={currentCase} />
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
