"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Revela `total` elementos uno a uno cuando el contenedor entra en pantalla.
 * Se reproduce una sola vez (sin bucle). Con `prefers-reduced-motion` muestra todo de inmediato.
 * Para reiniciar la secuencia, cambia la `key` del componente que usa el hook.
 */
export function useRevealSequence(total: number, interval = 900) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const tick = (n: number) => {
      setShown(n);
      if (n < total) timer = setTimeout(() => tick(n + 1), interval);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (reduce) {
          setShown(total);
          return;
        }
        timer = setTimeout(() => tick(1), 400);
      },
      { threshold: 0.35 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [total, interval]);

  return { ref, shown, done: shown >= total };
}

/** Tres puntos de "escribiendo…". Solo aparece mientras llega el siguiente mensaje. */
export function TypingDots({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "typing-dots inline-flex items-center gap-1 rounded-md border border-signal/30 bg-signal-soft px-3 py-2",
        className
      )}
      aria-hidden="true"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
    </span>
  );
}

/**
 * Espacio fijo de un mensaje: ocupa su lugar desde el principio (sin saltos de layout)
 * y aparece con opacidad + 4px. Mientras es el siguiente mensaje del asistente, muestra los puntos.
 */
export function RevealSlot({
  visible,
  typing,
  align,
  children,
}: {
  visible: boolean;
  typing?: boolean;
  align: "start" | "end";
  children: ReactNode;
}) {
  return (
    <div className="relative">
      {typing && !visible && (
        <TypingDots className={cn("absolute top-4", align === "end" ? "right-0" : "left-0")} />
      )}
      <div
        className={cn(
          "transition-[opacity,translate] duration-300 ease-[var(--ease-out)] motion-reduce:transition-none motion-reduce:translate-y-0",
          visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
        )}
      >
        {children}
      </div>
    </div>
  );
}
