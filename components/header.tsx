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
        window.scrollTo({ top: Math.max(0, targetY) });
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
    <header id="main-header" className="fixed top-0 left-0 right-0 z-50">
      {/* OperatorX: transparente sobre el hero; al bajar, negro translúcido con desenfoque y filo inferior */}
      <div
        className={`transition-[background-color,border-color,backdrop-filter] duration-300 border-b ${
          isScrolled || isMenuOpen
            ? "bg-black/80 backdrop-blur-xl border-white/10"
            : "bg-transparent border-white/10"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-[60px]">
          <Link
            href="/"
            className="group flex items-center gap-2 transition-opacity hover:opacity-90"
            aria-label="NexoBite - Inicio"
          >
            <BrandLogo markClassName="h-7 w-7" />
          </Link>

          {/* Navegación Desktop: enlaces con número en superíndice y texto que rueda al pasar el cursor */}
          <div className="hidden items-center gap-5 min-[900px]:flex xl:gap-8">
            <nav
              className="flex items-center gap-4 xl:gap-7"
              aria-label="Navegación principal"
            >
              {navItems.map((item, index) => {
                const isActive = item.id ? activeSection === item.id : pathname === item.href;

                return (
                  <Link
                    key={item.label}
                    href={hrefFor(item)}
                    onClick={(e) => handleNavClick(e, item)}
                    aria-current={isActive ? (item.id ? "location" : "page") : undefined}
                    className={`relative inline-flex items-start gap-1 whitespace-nowrap text-sm xl:text-[15px] font-medium transition-colors ${
                      isActive ? "text-white" : "text-white/80 hover:text-white"
                    }`}
                  >
                    <span className="roll">
                      <span>{item.label}</span>
                    </span>
                    <span
                      className={`font-mono text-[10px] leading-none tracking-[0.05em] ${
                        isActive ? "text-signal" : "text-white/50"
                      }`}
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Acciones del Header */}
            <div className="flex items-center gap-5">
              <a
                href={siteConfig.appLoginUrl}
                className="hidden whitespace-nowrap text-sm xl:text-[15px] font-medium text-white/80 transition-colors hover:text-white lg:inline-flex"
                data-analytics-event="login_click"
              >
                <span className="roll">
                  <span>Iniciar sesión</span>
                </span>
              </a>
              <Button
                size="sm"
                asChild
                className="bg-white text-black hover:bg-white/85"
              >
                <a
                  href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(DIAGNOSIS_MESSAGE)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics-event="whatsapp_click"
                >
                  <span className="roll">
                    <span>Diagnóstico gratis</span>
                  </span>
                </a>
              </Button>
            </div>
          </div>

          {/* Botón Menú Móvil */}
          <div className="min-[900px]:hidden">
            <button
              type="button"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={isMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            >
              {isMenuOpen ? (
                <FaTimes className="h-4 w-4" />
              ) : (
                <FaBars className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Menú Desplegable Móvil */}
        {isMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="border-t border-white/10 min-[900px]:hidden motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-200"
          >
            <nav
              className="flex flex-col gap-1 px-5 pb-6 pt-4 sm:px-8"
              aria-label="Navegación móvil"
            >
              {navItems.map((item, index) => {
                const isActive = item.id ? activeSection === item.id : pathname === item.href;

                return (
                  <Link
                    key={item.label}
                    href={hrefFor(item)}
                    onClick={(e) => handleNavClick(e, item)}
                    aria-current={isActive ? (item.id ? "location" : "page") : undefined}
                    className={`flex items-start gap-1.5 py-2 font-display text-3xl font-semibold uppercase tracking-[0.01em] transition-colors ${
                      isActive ? "text-white" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`font-mono text-[10px] font-medium ${isActive ? "text-signal" : "text-white/50"}`}
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </Link>
                );
              })}

              <a
                href={siteConfig.appLoginUrl}
                className="block py-3 text-sm font-medium text-white/70 hover:text-white"
                data-analytics-event="login_click"
              >
                Iniciar sesión
              </a>

              <Button variant="signal" size="lg" asChild className="mt-2 w-full">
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
