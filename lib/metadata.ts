import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

/** La portada comparte segmento con el layout. Usa el mismo título completo en HTML y redes. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, siteConfig.url).href;
  const fullTitle = `${title} | ${siteConfig.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    robots: {
      index: true,
      follow: true,
      googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "es_CO",
      siteName: siteConfig.name,
      url,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
