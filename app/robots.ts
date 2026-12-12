import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    // La plantilla debe poder rastrearse para que se lea su noindex.
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/propuestas/"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
