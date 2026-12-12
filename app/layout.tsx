import type React from "react";
import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SchemaMarkup } from "../components/schema-markup";
import { siteConfig } from "../lib/site-config";
import { ConversionTracker } from "../components/conversion-tracker";
import { ChatbotWidget } from "../components/chatbot-widget";
import "./globals.css";

// Tipografía de la identidad "Estudio": Clash Grotesk (titulares), Inter (texto) y Geist Mono (etiquetas y datos)
const clashGrotesk = localFont({
  src: [
    { path: "../public/fonts/clash-grotesk/ClashGrotesk-Semibold.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/clash-grotesk/ClashGrotesk-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
  axes: ["opsz"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "NexoBite | Software a la medida, páginas web y automatización",
    template: "%s | NexoBite",
  },
  description:
    siteConfig.description,
  metadataBase: new URL("https://www.nexobite.com"),
  alternates: {
    canonical: "https://www.nexobite.com",
  },
  keywords: [
    "desarrollo de software a la medida colombia",
    "empresa de desarrollo de software armenia",
    "diseño de páginas web armenia eje cafetero",
    "automatización de procesos empresas",
    "integración de sistemas empresas",
    "chatbot whatsapp empresas",
    "NexoBite",
  ],
  authors: [{ name: "NexoBite", url: "https://www.nexobite.com" }],
  creator: "NexoBite",
  publisher: "NexoBite",
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "https://www.nexobite.com",
    siteName: "NexoBite",
    title: "NexoBite | Software a la medida, páginas web y automatización",
    description:
      siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "NexoBite | Software a la medida, páginas web y automatización",
    description:
      siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon-dark-32x32.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${inter.variable} ${clashGrotesk.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <SchemaMarkup />
        {children}
        <Analytics />
        <ConversionTracker />
        <ChatbotWidget />
        <SpeedInsights />
      </body>
    </html>
  );
}
