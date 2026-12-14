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
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16", type: "image/x-icon" },
      {
        url: "/logo-mark-light.svg",
        type: "image/svg+xml",
        sizes: "any",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/logo-mark-dark.svg",
        type: "image/svg+xml",
        sizes: "any",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/nexobite-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CO" className="dark" data-scroll-behavior="smooth">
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
