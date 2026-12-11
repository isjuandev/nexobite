import type { NextConfig } from "next";
import withBundleAnalyzer from "@next/bundle-analyzer";

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Optimización de importaciones de paquetes para evitar código innecesario
  experimental: {
    optimizePackageImports: ["react-icons"],
  },
  // Las páginas de servicio pasaron a /soluciones (2026-12); la del asistente de WhatsApp se amplió a "Automatización e IA".
  async redirects() {
    return [
      {
        source: "/servicios/automatizacion-whatsapp",
        destination: "/soluciones/automatizacion-e-ia",
        permanent: true,
      },
      { source: "/servicios/:slug", destination: "/soluciones/:slug", permanent: true },
      { source: "/servicios", destination: "/#soluciones", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default bundleAnalyzer(nextConfig);
