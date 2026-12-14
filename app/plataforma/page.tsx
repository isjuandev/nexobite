import { pageMetadata } from "@/lib/metadata";
import dynamic from "next/dynamic";
import { Header } from "@/components/header";
import { PlatformHero } from "@/components/platform-hero";
import { PlatformBenefits } from "@/components/platform-benefits";
import { PlatformSteps } from "@/components/platform-steps";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import { FaqSchema, ServiceSchema } from "@/components/schema-markup";
import { buildPlatformFaqs } from "@/lib/faqs";
import { getPlans } from "@/lib/plans.server";

// Carga diferida de componentes interactivos bajo el pliegue (reduce el bundle JS inicial)
const ProductDemo = dynamic(() => import("@/components/product-demo").then((mod) => mod.ProductDemo));
const PricingSection = dynamic(() => import("@/components/pricing-section").then((mod) => mod.PricingSection));

const description =
  "Compara planes en pesos colombianos para responder consultas por WhatsApp, agendar citas y hacer seguimiento a clientes. Prueba el simulador de NexoBite.";

export const metadata = pageMetadata(
  "/plataforma",
  "Asistente de WhatsApp para empresas en Colombia",
  description,
);

export default async function PlatformPage() {
  const plans = await getPlans();
  const faqs = buildPlatformFaqs(plans);

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Header />
      <PlatformHero />
      <PlatformBenefits />
      <ProductDemo />
      <PlatformSteps />
      <PricingSection plans={plans} />
      <FaqSection
        items={faqs}
        tone="light"
        eyebrow="[05] TUS DUDAS"
        titleLead="Preguntas frecuentes sobre"
        titleAccent="la plataforma"
        intro="Tu número, los tiempos, los pagos y el soporte."
      />
      <CtaSection asset="plataformaCierre" eyebrow="[06] HABLEMOS" />
      <Footer localFaq />
      <ServiceSchema name="Plataforma NexoBite" description={description} path="/plataforma" />
      <FaqSchema items={faqs} />
    </main>
  );
}
