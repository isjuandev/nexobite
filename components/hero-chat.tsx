"use client";

import { FaCheck } from "react-icons/fa";
import { RevealSlot, useRevealSequence } from "@/components/chat-sequence";
import { cn } from "@/lib/utils";

/**
 * Simulador de WhatsApp: la conversación aparece mensaje a mensaje y al final se marcan los resultados.
 * `instrument` solo cuando es el elemento principal de la vista (hero de /plataforma).
 */
export function HeroChat({ instrument = true }: { instrument?: boolean }) {
  // 3 mensajes + el pie de resultados
  const { ref, shown } = useRevealSequence(4, 1000);
  const isVisible = (i: number) => shown > i;

  return (
    <div
      ref={ref}
      className={cn("overflow-hidden rounded-md border border-line bg-card", instrument && "instrument shadow-lg")}
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-signal opacity-75 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
          </span>
          <span className="font-mono text-xs font-medium text-ink">WhatsApp de tu negocio</span>
        </div>
        <span className="rounded-sm border border-line bg-paper px-2 py-0.5 font-mono text-label text-ink-mute">
          ASISTENTE ACTIVO
        </span>
      </div>

      <div className="flex min-h-[300px] flex-col justify-center space-y-3.5 p-4 text-xs">
        <RevealSlot visible={isVisible(0)} align="start">
          <div className="flex flex-col items-start gap-1">
            <span className="pl-1 font-mono text-micro text-ink-mute">10:42 PM · Cliente nuevo</span>
            <div className="max-w-[85%] rounded-md rounded-tl-none border border-line bg-card p-3 leading-relaxed text-ink">
              Hola, quiero cotizar la atención automática para mi empresa.
            </div>
          </div>
        </RevealSlot>

        <RevealSlot visible={isVisible(1)} typing={shown === 1} align="end">
          <div className="flex flex-col items-end gap-1">
            <span className="pr-1 font-mono text-micro text-signal">10:42 PM · Asistente NexoBite</span>
            <div className="max-w-[90%] rounded-md rounded-tr-none border border-signal/30 bg-signal-soft p-3 leading-relaxed text-ink">
              <p className="mb-2">
                ¡Hola! Con gusto te oriento. Para recomendarte lo mejor: ¿cuántos mensajes reciben al día?
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="rounded-sm border border-line bg-card px-2 py-1 text-label text-ink-soft">
                  1. Menos de 30
                </span>
                <span className="rounded-sm border border-signal bg-signal/20 px-2 py-1 text-label font-medium text-ink">
                  2. De 30 a 100 ✓
                </span>
              </div>
            </div>
          </div>
        </RevealSlot>

        <RevealSlot visible={isVisible(2)} typing={shown === 2} align="end">
          <div className="flex flex-col items-end gap-1">
            <span className="pr-1 font-mono text-micro text-signal">10:43 PM · Asistente NexoBite</span>
            <div className="max-w-[90%] rounded-md rounded-tr-none border border-signal/30 bg-signal-soft p-3 leading-relaxed text-ink">
              <p className="mb-1.5 font-medium text-ink">Excelente. Tendrás atención prioritaria.</p>
              <p className="text-label text-ink-soft">¿Te reservo una demostración personalizada para mañana?</p>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-sm border border-copper/50 bg-card px-2.5 py-1 font-mono text-label text-copper">
                📅 Horario elegido: Mañana 3:30 PM
              </div>
            </div>
          </div>
        </RevealSlot>
      </div>

      <div className="space-y-1.5 border-t border-line bg-card/90 p-3">
        <div className="flex items-center justify-between font-mono text-label text-ink-mute">
          <span className="text-copper">TODO CONECTADO</span>
          <span className="text-signal">HECHO AUTOMÁTICAMENTE</span>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-1">
          {["Cliente guardado", "Cita en tu agenda"].map((label) => (
            <div
              key={label}
              className="flex items-center gap-1.5 rounded-sm border border-line bg-paper px-2 py-1 text-label text-ink-soft"
            >
              <FaCheck
                className={cn(
                  "h-3 w-3 shrink-0 transition-[opacity,color] duration-300",
                  isVisible(3) ? "text-signal opacity-100" : "text-ink-mute opacity-30"
                )}
              />
              <span className="truncate">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
