import { Header } from "@/components/header";
import { HomeHero } from "@/components/home/home-hero";
import { SolutionsList } from "@/components/home/solutions-list";
import { ChallengesSection } from "@/components/home/challenges-section";
import { HowWeWork } from "@/components/home/how-we-work";
import { ManualCostCalculator } from "@/components/home/manual-cost-calculator";
import { CasesSection } from "@/components/home/cases-section";
import { PlatformTeaser } from "@/components/home/platform-teaser";
import { TeamSection } from "@/components/home/team-section";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import { FaqSchema } from "@/components/schema-markup";
import { companyFaqs } from "@/lib/faqs";
import { cases } from "@/lib/cases";
import { team } from "@/lib/team";

/**
 * Numera los eyebrows solo con las secciones visibles: casos y equipo se ocultan
 * mientras `lib/cases.ts` y `lib/team.ts` estén vacíos, y la numeración no salta.
 */
function numberSections<T extends string>(sections: { key: T; label: string; visible?: boolean }[]) {
  const result = {} as Record<T, string>;
  let n = 0;
  for (const s of sections) {
    if (s.visible === false) continue;
    n += 1;
    result[s.key] = `[${String(n).padStart(2, "0")}] ${s.label}`;
  }
  return result;
}

export default function Home() {
  const eyebrow = numberSections([
    { key: "solutions", label: "SOLUCIONES" },
    { key: "challenges", label: "¿QUÉ NECESITAS RESOLVER?" },
    { key: "cost", label: "COSTO DEL TRABAJO MANUAL" },
    { key: "how", label: "CÓMO TRABAJAMOS" },
    { key: "cases", label: "CASOS", visible: cases.length > 0 },
    { key: "platform", label: "PRODUCTO PROPIO" },
    { key: "team", label: "EQUIPO", visible: team.length > 0 },
    { key: "faq", label: "PREGUNTAS" },
    { key: "contact", label: "HABLEMOS" },
  ]);

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Header />
      <HomeHero />
      <SolutionsList eyebrow={eyebrow.solutions} />
      <ChallengesSection eyebrow={eyebrow.challenges} />
      <ManualCostCalculator eyebrow={eyebrow.cost} />
      <HowWeWork eyebrow={eyebrow.how} />
      <CasesSection eyebrow={eyebrow.cases} />
      <PlatformTeaser eyebrow={eyebrow.platform} />
      <TeamSection eyebrow={eyebrow.team} />
      <FaqSection
        items={companyFaqs}
        eyebrow={eyebrow.faq}
        titleLead="Preguntas frecuentes sobre"
        titleAccent="cómo trabajamos"
        intro="Lo que más nos preguntan antes de empezar un proyecto."
      />
      <CtaSection
        id="contacto"
        eyebrow={eyebrow.contact}
        titleLead="Cuéntanos tu reto y te decimos"
        titleAccent="cómo lo resolveríamos"
        description="Agenda un diagnóstico gratuito. Entendemos qué necesita tu empresa y te proponemos un camino claro, antes de que tomes cualquier decisión."
        message="Hola NexoBite. Quiero agendar un diagnóstico gratuito para mi empresa."
        showSolutionField
      />
      <Footer />
      <FaqSchema items={companyFaqs} />
    </main>
  );
}
