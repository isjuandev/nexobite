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

/** Pieza principal del hero de la home: el método de trabajo, con las etapas marcándose en secuencia. */
export function ProjectTrack() {
  const { ref, shown } = useRevealSequence(stages.length, 700);

  return (
    <div ref={ref}>
      <div className="instrument overflow-hidden rounded-md border border-line bg-card shadow-lg">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <span className="font-mono text-xs font-medium text-ink">Tu proyecto con NexoBite</span>
          <span className="rounded-sm border border-line bg-paper px-2 py-0.5 font-mono text-label text-ink-mute">
            CÓMO TRABAJAMOS
          </span>
        </div>
        <ol className="relative p-4">
          {stages.map((stage, index) => {
            const done = shown > index;
            const isLast = index === stages.length - 1;
            return (
              <li key={stage.label} className="relative flex gap-3 pb-5 last:pb-0">
                {!isLast && (
                  <span
                    className={cn(
                      "absolute top-9 bottom-0 left-[17px] w-px transition-colors duration-500",
                      done ? "bg-signal/60" : "bg-line"
                    )}
                    aria-hidden="true"
                  />
                )}
                <span
                  className={cn(
                    "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border transition-colors duration-300",
                    done ? "border-signal/40 bg-signal-soft text-signal" : "border-line bg-paper text-ink-mute"
                  )}
                  aria-hidden="true"
                >
                  <stage.icon className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-micro uppercase text-ink-mute">
                      0{index + 1} · {stage.label}
                    </span>
                    <FaCheck
                      className={cn(
                        "h-3 w-3 shrink-0 transition-opacity duration-300",
                        done ? "text-signal opacity-100" : "opacity-0"
                      )}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm font-semibold text-ink">{stage.title}</p>
                  <p className="text-xs text-ink-soft">{stage.detail}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="mt-3 text-center font-mono text-label text-ink-mute">
        Pago en dos partes: anticipo al empezar y saldo contra entrega.
      </p>
    </div>
  );
}
