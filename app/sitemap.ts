import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/plataforma",
    ...services.map(({ slug }) => `/soluciones/${slug}`),
    "/politica-de-privacidad",
    "/condiciones-del-servicio",
  ];
  return paths.map((path) => ({ url: new URL(path, siteConfig.url).href }));
}
