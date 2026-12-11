import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { services } from "@/lib/services";

/** Las 4 líneas de solución en una lista grande y numerada; cada fila lleva a su página. */
export function SolutionsList({ eyebrow }: { eyebrow: string }) {
  return (
    <section id="soluciones" className="border-b border-line bg-paper py-20 sm:py-28">
      <Container size="lg">
        <AnimatedSection>
          <div className="mb-3">
            <span className="eyebrow">{eyebrow}</span>
          </div>
          <h2 className="mb-4 max-w-3xl text-balance text-3xl font-semibold text-ink sm:text-4xl">
            Lo que tu empresa necesita,{" "}
            <span className="text-signal">construido a la medida</span>
          </h2>
          <p className="mb-12 max-w-2xl text-pretty text-base text-ink-soft">
            Contratas una sola línea o las combinamos en un mismo proyecto. Siempre empezamos por entender el reto.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <ul className="stagger border-t border-line">
            {services.map((s, index) => (
              <li key={s.slug} className="border-b border-line">
                <Link
                  href={`/soluciones/${s.slug}`}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 py-6 sm:gap-x-8 md:grid-cols-[64px_minmax(0,1fr)_minmax(0,1.1fr)_auto] md:py-8"
                >
                  <span className="font-mono text-sm text-copper tnum">.0{index + 1} /</span>
                  <span className="text-xl font-semibold text-ink transition-colors group-hover:text-signal sm:text-2xl lg:text-3xl">
                    {s.shortName}
                  </span>
                  <span className="col-span-3 row-start-2 text-sm leading-relaxed text-ink-soft md:col-span-1 md:col-start-3 md:row-start-1">
                    {s.summary}
                  </span>
                  <FaArrowRight
                    className="h-4 w-4 text-ink-mute transition-[color,transform] group-hover:translate-x-1 group-hover:text-signal"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </Container>
    </section>
  );
}
