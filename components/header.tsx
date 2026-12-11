"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/brand-logo";
import { siteConfig } from "@/lib/site-config";

/** Un ítem lleva a una sección (`id`) de la página base del menú o a otra ruta (`href`). */
type NavItem = { label: string } & ({ id: string; href?: never } | { href: string; id?: never });
/** `base`: página donde viven las secciones; `null` = la página actual (propuestas). */
type NavSet = { base: string | null; items: NavItem[] };

const HOME_NAV: NavSet = {
  base: "/",
  items: [
    { id: "soluciones", label: "Soluciones" },
    { id: "como-trabajamos", label: "Cómo trabajamos" },
    { href: "/plataforma", label: "Plataforma" },
    { id: "faq", label: "Preguntas" },
  ],
};

const PLATFORM_NAV: NavSet = {
  base: "/plataforma",
  items: [
    { href: "/#soluciones", label: "Soluciones" },
    { id: "como-funciona", label: "Cómo funciona" },
    { id: "demo", label: "Demo" },
    { id: "precios", label: "Planes" },
  ],
};

const PROPOSAL_NAV: NavSet = {
  base: null,
  items: [
    { id: "proposals", label: "Propuestas" },
    { id: "payment", label: "Opciones de Pago" },
    { id: "contact", label: "Contacto" },
  ],
};

const DIAGNOSIS_MESSAGE = "Hola NexoBite. Quiero agendar un diagnóstico gratuito para mi empresa.";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();

  // Menú según la página: propuestas, plataforma o el de la home (también en el resto de páginas)
  const navSet = pathname?.startsWith("/propuesta")
    ? PROPOSAL_NAV
    : pathname === "/plataforma"
      ? PLATFORM_NAV
      : HOME_NAV;
  const navItems = navSet.items;
  // ¿Las secciones del menú están en esta página? Si no, los enlaces llevan a `base#seccion`.
  const isOnBase = navSet.base === null || pathname === navSet.base;
  const hrefFor = (item: NavItem) =>
    item.href ?? (isOnBase ? `#${item.id}` : `${navSet.base}#${item.id}`);

  // Función reutilizable para smooth scroll o redirección
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
      setIsMenuOpen(false);
      // Rutas y secciones de otra página: navegación normal del enlace
      if (!item.id || !isOnBase) return;
      e.preventDefault();
      const sectionId = item.id;

      const el = document.getElementById(sectionId);
      if (el) {
        const headerEl = document.getElementById("main-header");
        const headerHeight = headerEl ? headerEl.offsetHeight : 72;
        const targetY =
          el.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
        window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
      }
    },
    [isOnBase]
  );

  // Cerrar menú con tecla Escape o clic fuera
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      const headerEl = document.getElementById("main-header");
      if (headerEl && !headerEl.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  // Scroll listener optimizado con requestAnimationFrame
  useEffect(() => {
    let ticking = false;

    const updateScrollState = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);

      // Si las secciones del menú no están en esta página, no hay sección activa
      if (!isOnBase) {
        setActiveSection("");
        ticking = false;
        return;
      }

      const headerEl = document.getElementById("main-header");
      const headerHeight = headerEl ? headerEl.offsetHeight : 72;
      const offsetThreshold = headerHeight + 64;
      const scrollPosition = currentScrollY + offsetThreshold;

      let currentSection = "";
      for (const item of navItems) {
        if (!item.id) continue;
        const el = document.getElementById(item.id);
        if (!el) continue;

        const absoluteTop = el.getBoundingClientRect().top + currentScrollY;
        if (scrollPosition >= absoluteTop) {
          currentSection = item.id;
        }
      }

      setActiveSection(currentSection);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    };

    updateScrollState(); // Ejecutar al montar
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isOnBase, navItems]);

  return (
    <header id="main-header" className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      {/* Backdrop decorativo sin interceptar clicks */}
      <div className="absolute inset-0 -z-10 backdrop-blur-sm pointer-events-none" />

      <div
        className={`mx-auto max-w-7xl transition-all duration-300 ${
          isScrolled
            ? "bg-card/95 backdrop-blur-xl border border-line-strong shadow-xs"
            : "bg-card/85 backdrop-blur-md border border-line"
        } rounded-md`}
      >
        <div className="flex h-14 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex items-center gap-2 transition-opacity hover:opacity-90"
            aria-label="NexoBite - Inicio"
          >
            <BrandLogo markClassName="h-8 w-8" />
          </Link>

          {/* Navegación Desktop */}
          <nav
            className="hidden items-center gap-4 lg:gap-6 md:flex"
            aria-label="Navegación principal"
          >
            {navItems.map((item) => {
              const isActive = item.id ? activeSection === item.id : pathname === item.href;

              return (
                <Link
                  key={item.label}
                  href={hrefFor(item)}
                  onClick={(e) => handleNavClick(e, item)}
                  aria-current={isActive ? (item.id ? "location" : "page") : undefined}
                  className={`group relative whitespace-nowrap text-xs lg:text-sm font-medium transition-colors ${
                    isActive
                      ? "text-ink"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute -bottom-1 left-1/2 h-0.5 bg-signal transition-all duration-300 transform -translate-x-1/2 ${
                      isActive
                        ? "w-full scale-x-100"
                        : "w-0 scale-x-0 group-hover:w-full group-hover:scale-x-100"
                    }`}
                    style={{ transformOrigin: "center" }}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Acciones del Header */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href={siteConfig.appLoginUrl}
              className="hidden whitespace-nowrap text-sm font-medium text-ink-soft transition-colors hover:text-ink lg:inline"
              data-analytics-event="login_click"
            >
              Iniciar sesión
            </a>
            <Button
              variant="signal"
              size="sm"
              asChild
              className="rounded-sm font-medium text-xs px-3.5"
            >
              <a
                href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(DIAGNOSIS_MESSAGE)}`}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-event="whatsapp_click"
              >
                <span>Diagnóstico gratis</span>
              </a>
            </Button>
          </div>

          {/* Botón Menú Móvil */}
          <div className="md:hidden">
            <button
              type="button"
              className="relative rounded-sm p-2 text-ink transition-colors hover:bg-card border border-line"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={isMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            >
              {isMenuOpen ? (
                <FaTimes className="h-5 w-5" />
              ) : (
                <FaBars className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Menú Desplegable Móvil */}
        {isMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="border-t border-line bg-card/98 backdrop-blur-md md:hidden rounded-b-md motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-200"
          >
            <nav
              className="flex flex-col gap-3 p-4"
              aria-label="Navegación móvil"
            >
              {navItems.map((item) => {
                const isActive = item.id ? activeSection === item.id : pathname === item.href;

                return (
                  <Link
                    key={item.label}
                    href={hrefFor(item)}
                    onClick={(e) => handleNavClick(e, item)}
                    aria-current={isActive ? (item.id ? "location" : "page") : undefined}
                    className={`text-sm py-2 transition-colors ${
                      isActive
                        ? "text-ink font-semibold underline decoration-signal decoration-2 underline-offset-4"
                        : "text-ink-soft font-medium hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <a
                href={siteConfig.appLoginUrl}
                className="block px-1 py-2 text-sm font-medium text-ink-soft hover:text-ink"
                data-analytics-event="login_click"
              >
                Iniciar sesión
              </a>

              <Button variant="signal" asChild className="w-full rounded-sm mt-2">
                <a
                  href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(DIAGNOSIS_MESSAGE)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics-event="whatsapp_click"
                >
                  Agendar diagnóstico gratis
                </a>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
