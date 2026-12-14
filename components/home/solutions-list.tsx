import type { CSSProperties } from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { PhotoSlot } from "@/components/photo-slot";
import { services } from "@/lib/services";
import { serviceImageKey } from "@/lib/visual-assets";
import { StackScrollEffects } from "@/components/home/stack-scroll-effects";

/**
 * Las 4 líneas de solución. Estilo OperatorX:
 * 1) introducción en una tarjeta blanca centrada sobre una foto ("Who we are");
 * 2) tarjetas grandes que se apilan al hacer scroll ("Services"), cada una con su imagen.
 *    `StackScrollEffects` añade parallax a las fotos y encoge y oscurece la tarjeta que queda cubierta.
 */
export function SolutionsList({ eyebrow }: { eyebrow: string }) {
  return (
    <section id="soluciones" className="bg-black">
      {/* Introducción: tarjeta blanca sobre foto */}
      <div className="relative overflow-hidden py-24 sm:py-32">
        <PhotoSlot
          asset="introFondo"
          sizes="max(100vw, 1200px)"
          mobileSizes="max(100vw, 440px)"
          fallbackClassName="bg-gradient-to-b from-neutral-200 via-neutral-300 to-neutral-500"
        />
        <Container size="lg" className="relative">
          <AnimatedSection>
            <div className="tone-light mx-auto max-w-[640px] rounded-md px-6 py-12 sm:px-12 sm:py-16">
              <div className="mb-6">
                <span className="eyebrow">{eyebrow}</span>
              </div>
              <h2 className="mb-8 text-balance display-2 text-ink">
                Soluciones para vender{" "}
                <span className="accent-dim">y atender clientes</span>
              </h2>
              <p className="max-w-md text-pretty text-base text-ink-soft">
                Una página web para recibir consultas, un sistema de reservas o una forma de conectar tus ventas con la agenda. Puedes empezar por una solución y sumar otras después.
              </p>
            </div>
          </AnimatedSection>
        </Container>
      </div>

      {/* Tarjetas apiladas: cada una se queda fija y la siguiente la cubre al hacer scroll */}
      <Container size="lg" className="py-20 sm:py-28">
        <StackScrollEffects>
          <ul className="flex flex-col gap-6">
            {services.map((s, index) => (
              <li
                key={s.slug}
                data-stack-item
                className="relative lg:[@media(min-height:700px)]:sticky lg:[@media(min-height:700px)]:top-(--stack-top)"
                style={{ "--stack-top": `${90 + index * 22}px` } as CSSProperties}
              >
                <AnimatedSection className="relative">
                  {/* Sombra que proyecta la tarjeta entrante sobre la anterior */}
                  {index > 0 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 -top-28 hidden h-28 bg-gradient-to-t from-black/70 to-transparent lg:[@media(min-height:700px)]:block"
                    />
                  )}
                  <Link
                    href={`/soluciones/${s.slug}`}
                    data-stack-card
                    className="group relative grid origin-top overflow-hidden rounded-md bg-card will-change-transform lg:min-h-[clamp(420px,56svh,520px)] lg:grid-cols-2"
                  >
                    <span
                      aria-hidden="true"
                      data-stack-shade
                      className="pointer-events-none absolute inset-0 z-10 bg-black opacity-0 will-change-[opacity]"
                    />
                    <div className="flex min-w-0 flex-col justify-center p-6 sm:p-10">
                      <span className="mb-8 font-mono text-label text-ink-mute tnum">.0{index + 1} /</span>
                      <h3 className="mb-6 font-display text-[clamp(1.5rem,8.1vw,2.25rem)] font-semibold uppercase leading-[0.95] tracking-[0.01em] text-ink sm:text-5xl lg:text-[clamp(2rem,3.8vw,3.5rem)]">
                        {s.shortName}
                      </h3>
                      <span className="max-w-md text-base leading-relaxed text-ink-soft">{s.summary}</span>
                      <span className="mt-7 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-ink transition-colors group-hover:bg-signal">
                        <FaArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                    <div className="relative m-3 min-h-[260px] overflow-hidden rounded-md sm:min-h-[340px] lg:m-4">
                      <div data-stack-parallax className="absolute inset-x-0 -inset-y-12 will-change-transform">
                        <div className="zoom-media absolute inset-0">
                          <PhotoSlot
                            asset={serviceImageKey[s.slug]}
                            sizes="(min-width: 1024px) max(560px, min(47vw, 680px)), (min-width: 640px) calc(100vw - 48px), max(365px, 100vw)"
                            fallbackClassName="bg-sheen"
                          >
                            <s.icon className="absolute bottom-6 right-6 h-24 w-24 text-white/10" />
                          </PhotoSlot>
                        </div>
                      </div>
                    </div>
                  </Link>
                </AnimatedSection>
              </li>
            ))}
          </ul>
        </StackScrollEffects>
      </Container>
    </section>
  );
}
