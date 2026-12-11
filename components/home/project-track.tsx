"use client";

import { FaCheck, FaClipboardList, FaComments, FaCode, FaChartLine } from "react-icons/fa";
import { useRevealSequence } from "@/components/chat-sequence";
import { cn } from "@/lib/utils";

const stages = [
  {
    icon: FaComments,
    label: "Diagnóstico",
    title: "Entendemos tu reto",
    detail: "Cómo trabaja hoy tu empresa y qué hay que resolver.",
  },
  {
    icon: FaClipboardList,
    label: "Propuesta",
    title: "Todo por escrito",
    detail: "Alcance, plazo y valor antes de empezar.",
  },
  {
    icon: FaCode,
    label: "Construcción",
    title: "Construimos la solución",
    detail: "Web, automatización, integración o sistema propio.",
  },
  {
    icon: FaChartLine,
    label: "Acompañamiento",
    title: "Funcionando en tu día a día",
    detail: "Capacitación, soporte y mejoras.",
  },
];

/** Pieza principal del hero de la home: las 4 etapas del método, que se marcan en secuencia (franja horizontal en escritorio). */
export function ProjectTrack() {
  const { ref, shown } = useRevealSequence(stages.length, 700);

  return (
    <div ref={ref} className="instrument overflow-hidden">
      <div className="flex items-center justify-between border-b border-line bg-card px-5 py-3">
        <span className="font-mono text-label uppercase tracking-[0.08em] text-ink">Tu proyecto con NexoBite</span>
        <span className="hidden font-mono text-label uppercase tracking-[0.08em] text-ink-mute md:inline">
          Pago en dos partes · anticipo y saldo contra entrega
        </span>
      </div>
      <ol className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage, index) => {
          const done = shown > index;
          return (
            <li
              key={stage.label}
              className="relative bg-card p-5"
            >
              <span
                className={cn(
                  "absolute inset-x-0 top-0 h-0.5 origin-left transition-transform duration-700",
                  done ? "scale-x-100 bg-signal" : "scale-x-0 bg-signal"
                )}
                aria-hidden="true"
              />
              <div className="mb-6 flex items-center justify-between">
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-sm border transition-colors duration-300",
                    done ? "border-signal/50 bg-signal-soft text-signal" : "border-line bg-paper text-ink-mute"
                  )}
                  aria-hidden="true"
                >
                  <stage.icon className="h-3.5 w-3.5" />
                </span>
                <span className="flex items-center gap-1.5 font-mono text-micro uppercase tracking-[0.08em] text-ink-mute">
                  0{index + 1} · {stage.label}
                  <FaCheck
                    className={cn(
                      "h-2.5 w-2.5 transition-opacity duration-300",
                      done ? "text-signal opacity-100" : "opacity-0"
                    )}
                    aria-hidden="true"
                  />
                </span>
              </div>
              <p className="text-lg font-medium tracking-[-0.02em] text-ink">{stage.title}</p>
              <p className="mt-1 text-sm text-ink-soft">{stage.detail}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
