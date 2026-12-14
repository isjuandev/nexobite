"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    OmniChat?: {
      tenantSlug: string;
      widgetBaseUrl: string;
      widgetPath: string;
      launcher: {
        position: "left" | "right";
        primaryColor: string;
        secondaryColor: string;
        iconColor: string;
        glowColor: string;
        pulseColor: string;
        shadowColor: string;
        size: number;
        iconSize: number;
        bottomOffset: number;
        sideOffset: number;
        showPulse: boolean;
      };
    };
  }
}

const WIDGET_BASE_URL = "https://app.nexobite.com";
const WIDGET_SRC = `${WIDGET_BASE_URL}/widget.js`;

// Observa solo el rectángulo del lanzador. El panel abierto mantiene sus controles.
function protectMobileControls() {
  const mobile = window.matchMedia("(max-width: 767px)");
  let observer: IntersectionObserver | undefined;

  function update() {
    observer?.disconnect();
    const host = document.getElementById("omnichat-widget-root");
    const launcher = window.OmniChat?.launcher;
    if (!host || !launcher) return;
    host.removeAttribute("data-overlap");
    if (!mobile.matches) return;

    const { size, bottomOffset, sideOffset } = launcher;
    const top = Math.max(0, window.innerHeight - bottomOffset - size - 8);
    const left = Math.max(0, window.innerWidth - sideOffset - size - 8);
    const overlaps = new Set<Element>();
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) overlaps.add(entry.target);
        else overlaps.delete(entry.target);
      }
      host.toggleAttribute("data-overlap", overlaps.size > 0);
    }, { rootMargin: `-${top}px -${sideOffset - 8}px -${bottomOffset - 8}px -${left}px` });
    document.querySelectorAll("main :is(a, button, summary, form, input, select, textarea, h1, h2, h3, h4, p, li:not(:has(p)))").forEach(
      (control) => observer?.observe(control)
    );
  }

  update();
  window.addEventListener("resize", update);
  return () => {
    observer?.disconnect();
    window.removeEventListener("resize", update);
    document.getElementById("omnichat-widget-root")?.removeAttribute("data-overlap");
  };
}

function ChatbotWidgetLoader() {
  const pathname = usePathname();
  useEffect(() => {
    window.OmniChat = {
      tenantSlug: "nexobite",
      widgetBaseUrl: WIDGET_BASE_URL,
      widgetPath: "/chat",
      launcher: {
        position: "right",
        primaryColor: "#FF7400",
        secondaryColor: "#E05F00",
        iconColor: "#0C0A09",
        glowColor: "#FF7400",
        pulseColor: "#FF7400",
        shadowColor: "#0C0A09",
        size: 56,
        iconSize: 24,
        bottomOffset: 24,
        sideOffset: 24,
        showPulse: true,
      },
    };

    let stopProtection: (() => void) | undefined;
    const injectShadowOverrides = () => {
      const host = document.getElementById("omnichat-widget-root");
      const shadow = host?.shadowRoot;
      if (!shadow) return false;

      if (!shadow.getElementById("nexobite-landing-ocw-overrides")) {
        const style = document.createElement("style");
        style.id = "nexobite-landing-ocw-overrides";
        // El tenant del SaaS trae sus propios colores de launcher; se fuerzan los de la identidad del sitio.
        style.textContent = `
          :host, #omnichat-widget-root, .ocw-root, * {
            --ocw-launcher-primary-color: #FF7400 !important;
            --ocw-launcher-secondary-color: #E05F00 !important;
            --ocw-launcher-icon-color: #0C0A09 !important;
            --ocw-launcher-glow-color: rgba(255, 116, 0, 0.35) !important;
            --ocw-launcher-pulse-color: rgba(255, 116, 0, 0.2) !important;
            --ocw-launcher-shadow-color: rgba(12, 10, 9, 0.4) !important;
          }
          :host([data-overlap]) .ocw-container:not(:has(.ocw-panel.open)) {
            visibility: hidden !important;
            pointer-events: none !important;
          }
          @media (prefers-reduced-motion: reduce) {
            .ocw-button, .ocw-button::before, .ocw-button::after {
              animation: none !important;
            }
          }
          .ocw-panel {
            height: 640px !important;
            max-height: none !important;
            border: none !important;
            background: transparent !important;
            box-shadow: 0 16px 48px rgba(0, 0, 0, 0.45) !important;
            transform-origin: bottom right !important;
          }
          .ocw-panel:not(.open) {
            position: absolute !important;
            bottom: 72px !important;
            right: 0 !important;
            visibility: hidden !important;
          }
          .ocw-iframe {
            background: transparent !important;
            border-radius: 16px !important;
          }
          @media (max-height: 760px) {
            .ocw-panel.open {
              transform: translateY(0) scale(0.88) !important;
            }
          }
          @media (max-height: 680px) {
            .ocw-panel.open {
              transform: translateY(0) scale(0.8) !important;
            }
          }
        `;
        shadow.appendChild(style);
      }
      stopProtection ??= protectMobileControls();
      return true;
    };

    let observer: MutationObserver | null = null;

    const loadScript = () => {
      if (!injectShadowOverrides()) {
        observer = new MutationObserver(() => {
          if (injectShadowOverrides()) {
            observer?.disconnect();
            observer = null;
          }
        });
        observer.observe(document.body, { childList: true });
      }

      const existingScript = document.querySelector<HTMLScriptElement>(
        `script[src="${WIDGET_SRC}"]`
      );

      if (!existingScript) {
        const script = document.createElement("script");
        script.src = WIDGET_SRC;
        script.async = true;
        document.body.appendChild(script);
      }
    };

    const supportsIdle = typeof window.requestIdleCallback === "function";
    const id = supportsIdle ? window.requestIdleCallback(loadScript) : window.setTimeout(loadScript, 2500);
    return () => {
      if (supportsIdle) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
      observer?.disconnect();
      stopProtection?.();
    };
  }, [pathname]);

  return null;
}

/** Rutas donde el widget no se carga ni se muestra (propuestas a medida para clientes). */
const isWidgetHidden = (pathname: string | null) => Boolean(pathname?.startsWith("/propuesta"));

export function ChatbotWidget() {
  const pathname = usePathname();
  const hidden = isWidgetHidden(pathname);

  // Si el widget ya cargó en otra página, se oculta al navegar a una propuesta
  useEffect(() => {
    const root = document.getElementById("omnichat-widget-root");
    if (root) root.style.display = hidden ? "none" : "";
  }, [hidden]);

  return hidden ? null : <ChatbotWidgetLoader />;
}
