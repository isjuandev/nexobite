import { services } from "@/lib/services";
import Link from "next/link";
import { FaInstagram, FaWhatsapp, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { Container } from "@/components/container";
import { BrandLogo } from "@/components/brand-logo";
import { PhotoSlot } from "@/components/photo-slot";
import { siteConfig } from "@/lib/site-config";

const socialClass =
  "flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-ink transition-colors hover:bg-signal hover:text-on-signal";

/** Pie de página (OperatorX): texto grande, enlaces en mayúsculas y la marca a todo el ancho al final. */
export function Footer({ localFaq = false }: { localFaq?: boolean }) {
  const hasAddress = Boolean(
    siteConfig.contact.address.streetAddress || siteConfig.contact.address.addressLocality
  );

  return (
    <footer className="relative overflow-hidden bg-black pt-20 sm:pt-28">
      <PhotoSlot
        asset="footerFondo"
        sizes="max(100vw, 1600px)"
        mobileSizes="max(100vw, 600px)"
        className="opacity-35 max-lg:max-h-[1050px] max-lg:mask-b-from-75%"
        fallbackClassName="bg-sheen"
      />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <BrandLogo markClassName="h-8 w-8" />
            <p className="max-w-md text-xl leading-snug text-ink sm:text-2xl">
              Diseñamos y construimos software a la medida, páginas web, automatizaciones e
              integraciones para que tu empresa venda y opere mejor.
            </p>

            {/* Datos de contacto y ubicación visibles solo si están definidos en siteConfig */}
            <div className="flex flex-col gap-2 text-sm text-ink-soft">
              {siteConfig.contact.email && (
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 font-mono transition-colors hover:text-ink"
                >
                  <FaEnvelope className="h-3 w-3 text-ink-mute" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              )}

              {siteConfig.contact.phoneDisplay && (
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="inline-flex items-center gap-2 font-mono transition-colors hover:text-ink"
                >
                  <FaPhoneAlt className="h-3 w-3 text-ink-mute" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              )}

              {hasAddress && (
                <span className="inline-flex items-center gap-2 font-mono text-ink-mute">
                  <FaMapMarkerAlt className="h-3 w-3" />
                  <span>
                    {siteConfig.contact.address.streetAddress
                      ? `${siteConfig.contact.address.streetAddress}, `
                      : ""}
                    {siteConfig.contact.address.addressLocality}
                    {siteConfig.contact.address.addressRegion
                      ? `, ${siteConfig.contact.address.addressRegion}`
                      : ""}
                  </span>
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:order-last lg:col-span-3">
            <div className="flex items-center gap-2">
              {siteConfig.social.instagram && (
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialClass}
                  aria-label="Instagram"
                >
                  <FaInstagram className="h-4 w-4" />
                </a>
              )}

              {siteConfig.social.linkedin && (
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialClass}
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="h-4 w-4" />
                </a>
              )}

              {siteConfig.contact.whatsappUrl && (
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialClass}
                  aria-label="WhatsApp"
                  data-analytics-event="whatsapp_click"
                >
                  <FaWhatsapp className="h-4 w-4" />
                </a>
              )}
            </div>
            {siteConfig.contact.whatsappUrl && (
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-label uppercase tracking-[0.05em] text-ink-soft underline decoration-signal underline-offset-4 transition-colors hover:text-ink"
                data-analytics-event="whatsapp_click"
              >
                Hablar por WhatsApp →
              </a>
            )}
          </div>

          <nav aria-label="Soluciones" className="flex flex-col gap-4 sm:gap-1 lg:col-span-4">
            <span className="mb-3 font-mono text-label tracking-[0.05em] text-ink-mute">SOLUCIONES</span>
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/soluciones/${service.slug}`}
                className="w-fit font-display text-2xl font-semibold uppercase leading-tight tracking-[0.01em] text-ink transition-colors hover:text-signal"
              >
                <span className="roll">
                  <span>{service.shortName}</span>
                </span>
              </Link>
            ))}
            <Link
              href="/plataforma"
              className="w-fit font-display text-2xl font-semibold uppercase leading-tight tracking-[0.01em] text-ink transition-colors hover:text-signal"
            >
              <span className="roll">
                <span>Plataforma NexoBite</span>
              </span>
            </Link>
          </nav>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 lg:flex-row lg:items-center">
          <p className="font-mono text-label text-ink-mute">
            © {new Date().getFullYear()} NexoBite · Software, web, automatización e integraciones
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-5 sm:gap-y-2 font-mono text-label">
            <Link
              href="/#soluciones"
              className="text-ink-mute transition-colors hover:text-ink"
            >
              Todas las soluciones
            </Link>
            <span className="hidden text-line-strong md:inline">/</span>
            <Link
              href="/plataforma#precios"
              className="text-ink-mute transition-colors hover:text-ink"
            >
              Planes de la plataforma
            </Link>
            <span className="hidden text-line-strong md:inline">/</span>
            <Link
              href={localFaq ? "#faq" : "/#faq"}
              className="text-ink-mute transition-colors hover:text-ink"
            >
              {localFaq ? "Preguntas frecuentes" : "Preguntas sobre NexoBite"}
            </Link>
            <span className="hidden text-line-strong md:inline">/</span>
            <Link
              href="/politica-de-privacidad"
              className="text-ink-mute transition-colors hover:text-ink"
            >
              Política de Privacidad
            </Link>
            <span className="hidden text-line-strong md:inline">/</span>
            <Link
              href="/condiciones-del-servicio"
              className="text-ink-mute transition-colors hover:text-ink"
            >
              Condiciones del Servicio
            </Link>
          </div>
        </div>
      </Container>

      {/* Marca a todo el ancho (decorativa: el nombre ya está en el logo) */}
      <div
        className="pointer-events-none relative mt-10 select-none overflow-hidden px-2 text-center font-display font-semibold uppercase leading-[0.8] tracking-[0.01em] text-white/[0.06]"
        style={{ fontSize: "clamp(4rem, 20.5vw, 22rem)" }}
        aria-hidden="true"
      >
        Nexobite
      </div>
    </footer>
  );
}
