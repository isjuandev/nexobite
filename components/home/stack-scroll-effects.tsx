"use client";

import { useEffect, useRef, type ReactNode } from "react";

const MAX_SCALE_DROP = 0.06; // la tarjeta cubierta se encoge hasta un 6 %
const MAX_SHADE = 0.7; // y se oscurece hasta un 70 %
const PARALLAX_PX = 36; // recorrido máximo de la foto dentro de su marco (holgura: 48px)
const HOVER_RESUME_MS = 160; // tiempo sin scroll antes de reactivar el hover

/** Debe coincidir con `lg:[@media(min-height:700px)]:sticky` de los `li`. */
const STICKY_QUERY = "(min-width: 1024px) and (min-height: 700px)";

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/**
 * Efectos de scroll de las tarjetas apiladas de Soluciones. Lee el DOM que renderiza el servidor:
 * - `[data-stack-item]`: cada `li` (sticky en escritorio).
 * - `[data-stack-card]`: la tarjeta; se encoge cuando la siguiente la cubre.
 * - `[data-stack-shade]`: velo negro que se oscurece al ser cubierta.
 * - `[data-stack-parallax]`: la foto, que se desplaza más lento que el scroll.
 *
 * Todo se calcula con la posición *natural* de cada tarjeta (la que tendría sin sticky), así
 * el movimiento es continuo y no se congela mientras la tarjeta está fija. Durante el scroll se
 * desactiva el hover para que las tarjetas que pasan bajo el cursor no disparen el zoom.
 * Sin JavaScript o con `prefers-reduced-motion` las tarjetas quedan estáticas.
 */
export function StackScrollEffects({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const list = root?.querySelector<HTMLElement>("ul");
    if (!root || !list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stickyMedia = window.matchMedia(STICKY_QUERY);
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-stack-item]"));
    const parts = items.map((item) => ({
      card: item.querySelector<HTMLElement>("[data-stack-card]"),
      shade: item.querySelector<HTMLElement>("[data-stack-shade]"),
      parallax: item.querySelector<HTMLElement>("[data-stack-parallax]"),
      last: { card: "", shade: "", parallax: "" },
    }));

    // Geometría natural (relativa al `ul`, que no es sticky). Se mide solo al cargar y al redimensionar.
    let offsets: number[] = [];
    let heights: number[] = [];
    let stickyTops: number[] = [];
    const measure = () => {
      let y = 0;
      const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
      offsets = [];
      heights = items.map((item) => item.offsetHeight);
      heights.forEach((h) => {
        offsets.push(y);
        y += h + gap;
      });
      stickyTops = items.map((item) => parseFloat(item.style.getPropertyValue("--stack-top")) || 0);
    };

    const write = (el: HTMLElement | null, prop: "transform" | "opacity", value: string, cache: { [k: string]: string }, key: string) => {
      if (!el || cache[key] === value) return;
      cache[key] = value;
      el.style[prop] = value;
    };

    let frame = 0;
    let inView = false;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const listTop = list.getBoundingClientRect().top;
      const sticky = stickyMedia.matches;

      parts.forEach((part, i) => {
        const h = heights[i];
        const naturalTop = listTop + offsets[i];

        // Cobertura: avance de la siguiente tarjeta desde el borde inferior de esta hasta su sitio fijo.
        let cover = 0;
        if (sticky && i < parts.length - 1) {
          const nextTop = Math.max(listTop + offsets[i + 1], stickyTops[i + 1]);
          const travel = stickyTops[i] + h - stickyTops[i + 1];
          cover = travel > 0 ? clamp((stickyTops[i] + h - nextTop) / travel) : 0;
        }
        write(part.card, "transform", cover ? `scale(${(1 - cover * MAX_SCALE_DROP).toFixed(4)})` : "", part.last, "card");
        write(part.shade, "opacity", (cover * MAX_SHADE).toFixed(3), part.last, "shade");

        // Parallax continuo: de +PARALLAX_PX (entrando por abajo) a -PARALLAX_PX (ya cubierta).
        const progress = clamp((naturalTop + h / 2 - vh / 2) / (vh / 2 + h), -1, 1);
        write(part.parallax, "transform", `translate3d(0, ${(progress * PARALLAX_PX).toFixed(1)}px, 0)`, part.last, "parallax");
      });
    };

    const schedule = () => {
      if (inView && !frame) frame = requestAnimationFrame(update);
    };

    let hoverTimer: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      if (!inView) return;
      root.style.pointerEvents = "none";
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => (root.style.pointerEvents = ""), HOVER_RESUME_MS);
      schedule();
    };

    const onResize = () => {
      measure();
      schedule();
    };

    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    });
    const resize = new ResizeObserver(onResize);

    measure();
    visibility.observe(root);
    items.forEach((item) => resize.observe(item));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    stickyMedia.addEventListener("change", onResize);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(hoverTimer);
      root.style.pointerEvents = "";
      visibility.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      stickyMedia.removeEventListener("change", onResize);
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
