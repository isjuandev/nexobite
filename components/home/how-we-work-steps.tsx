"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface WorkStep {
  title: string;
  description: string;
  result: string;
}

const CYCLE_MS = 1500;

/**
 * Línea de tiempo del método de trabajo. El nodo activo va en `signal`:
 * - Móvil (< lg): el paso cuya tarjeta cruza el centro de la pantalla al hacer scroll.
 * - Escritorio (lg+): recorre los pasos cada 1,5 s mientras la sección está visible.
 */
export function HowWeWorkSteps({ steps }: { steps: WorkStep[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1024px)");
    let cleanupMode: () => void = () => {};

    const startDesktop = () => {
      let timer: ReturnType<typeof setInterval> | undefined;
      let inView = false;
      const stop = () => {
        clearInterval(timer);
        timer = undefined;
      };
      const start = () => {
        if (timer || !inView || document.hidden) return;
        timer = setInterval(() => setActive((i) => (i + 1) % steps.length), CYCLE_MS);
      };
      const visibility = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          if (inView) start();
          else stop();
        },
        { threshold: 0.3 },
      );
      const onVisibilityChange = () => (document.hidden ? stop() : start());
      visibility.observe(list);
      document.addEventListener("visibilitychange", onVisibilityChange);
      return () => {
        stop();
        visibility.disconnect();
        document.removeEventListener("visibilitychange", onVisibilityChange);
      };
    };

    const startMobile = () => {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const index = itemRefs.current.indexOf(entry.target as HTMLLIElement);
            if (index >= 0) setActive(index);
          }
        },
        // Banda estrecha en el centro de la pantalla: el paso que la cruza es el actual.
        { rootMargin: "-45% 0px -45% 0px" },
      );
      itemRefs.current.forEach((item) => item && observer.observe(item));
      return () => observer.disconnect();
    };

    const apply = () => {
      cleanupMode();
      if (reduced.matches) {
        setActive(-1);
        cleanupMode = () => {};
        return;
      }
      setActive(0);
      cleanupMode = desktop.matches ? startDesktop() : startMobile();
    };

    apply();
    reduced.addEventListener("change", apply);
    desktop.addEventListener("change", apply);
    return () => {
      cleanupMode();
      reduced.removeEventListener("change", apply);
      desktop.removeEventListener("change", apply);
    };
  }, [steps.length]);

  return (
    <ol ref={listRef} className="stagger grid gap-0 lg:grid-cols-4 lg:gap-3">
      {steps.map((step, index) => {
        const isActive = index === active;
        const isLast = index === steps.length - 1;
        return (
          <li
            key={step.title}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            aria-current={isActive ? "step" : undefined}
            className="flex gap-4 lg:flex-col lg:gap-5"
          >
            {/* Nodo y tramo de la línea de tiempo */}
            <div aria-hidden="true" className="flex flex-col items-center lg:flex-row">
              <span
                className={cn(
                  "tnum flex size-9 shrink-0 items-center justify-center rounded-full font-mono text-label transition-colors duration-300 ease-[var(--ease-out)] motion-reduce:transition-none",
                  isActive ? "bg-signal text-on-signal" : "bg-ink text-paper",
                )}
              >
                0{index + 1}
              </span>
              {!isLast && (
                <>
                  <span className="w-px flex-1 bg-line-strong lg:hidden" />
                  <span
                    className="draw-x ml-3 hidden h-px flex-1 bg-line-strong lg:block"
                    style={{ transitionDelay: `${300 + index * 220}ms` }}
                  />
                </>
              )}
            </div>

            <div
              className={cn(
                "flex min-w-0 flex-1 flex-col rounded-md bg-card p-6 sm:p-7 lg:p-6 xl:p-7",
                !isLast && "mb-3 lg:mb-0",
              )}
            >
              <span className="mb-4 font-mono text-label uppercase tracking-[0.05em] text-ink-mute">
                Paso 0{index + 1}
              </span>
              <h3 className="mb-3 font-display text-xl font-semibold uppercase leading-[1.05] tracking-[0.01em] text-ink lg:min-h-[2.1em] lg:text-[clamp(1.05rem,1.4vw,1.375rem)]">
                {step.title}
              </h3>
              <p className="text-sm text-pretty text-ink-soft">{step.description}</p>
              <div className="mt-auto pt-6">
                <div className="flex items-start gap-2.5 border-t border-line pt-4">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-1 size-1.5 shrink-0 rounded-full transition-colors duration-300 motion-reduce:transition-none",
                      isActive ? "bg-signal" : "bg-ink",
                    )}
                  />
                  <span className="text-sm font-medium text-ink">{step.result}</span>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
