import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Header } from "@/components/header";
import { PlatformHero } from "@/components/platform-hero";
import { PlatformBenefits } from "@/components/platform-benefits";
import { PlatformSteps } from "@/components/platform-steps";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import { FaqSchema, ServiceSchema } from "@/components/schema-markup";
import { faqs } from "@/lib/faqs";
import { siteConfig } from "@/lib/site-config";

// Carga diferida de componentes interactivos bajo el pliegue (reduce el bundle JS inicial)
const ProductDemo = dynamic(() => import("@/components/product-demo").then((mod) => mod.ProductDemo));
const PricingSection = dynamic(() => import("@/components/pricing-section").then((mod) => mod.PricingSection));

const title = "Plataforma NexoBite: atención automática en WhatsApp";
const description =
  "Nuestra plataforma atiende tu WhatsApp al instante, agenda citas y ordena a tus clientes en una pantalla de control. Planes en COP con implementación incluida.";
const url = `${siteConfig.url}/plataforma`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url,
    siteName: siteConfig.name,
    title: `${title} | ${siteConfig.name}`,
    description,
  },
};

export default function PlatformPage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Header />
      <PlatformHero />
      <PlatformBenefits />
      <ProductDemo />
      <PlatformSteps />
      <PricingSection />
      <FaqSection
        tone="light"
        eyebrow="[05] TUS DUDAS"
        titleLead="Preguntas frecuentes sobre"
        titleAccent="la plataforma"
        intro="Tu número, los tiempos, los pagos y el soporte."
      />
      <CtaSection eyebrow="[06] HABLEMOS" />
      <Footer />
      <ServiceSchema name="Plataforma NexoBite" description={description} path="/plataforma" />
      <FaqSchema items={faqs} />
    </main>
  );
}
