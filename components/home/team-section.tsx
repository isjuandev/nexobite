import Image from "next/image";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { team } from "@/lib/team";

/** Personas reales del equipo. No se muestra mientras `lib/team.ts` esté vacío. */
export function TeamSection({ eyebrow }: { eyebrow: string }) {
  if (team.length === 0) return null;

  return (
    <section id="equipo" className="border-b border-line bg-card/30 py-20 sm:py-28">
      <Container size="lg">
        <AnimatedSection>
          <div className="mb-3">
            <span className="eyebrow">{eyebrow}</span>
          </div>
          <h2 className="mb-12 max-w-3xl text-balance text-3xl font-semibold text-ink sm:text-4xl">
            Las personas detrás{" "}
            <span className="text-signal">de cada proyecto</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <ul className="stagger grid grid-cols-2 gap-6 lg:grid-cols-4">
            {team.map((member) => (
              <li key={member.name}>
                <div className="relative mb-3 aspect-[4/5] overflow-hidden rounded-md border border-line bg-card">
                  <Image
                    src={member.photo}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <p className="font-semibold text-ink">{member.name}</p>
                <p className="font-mono text-label text-ink-mute">{member.role}</p>
                {member.bio && <p className="mt-1 text-sm text-ink-soft">{member.bio}</p>}
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </Container>
    </section>
  );
}
