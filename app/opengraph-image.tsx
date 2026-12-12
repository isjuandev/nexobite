import { ogContentType, ogSize, renderOgImage } from "./_og/og-template";

export const alt = "NexoBite · Software y páginas web para tu empresa.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Armenia, Quindío · Toda Colombia",
    titleLead: "Software y páginas web",
    titleAccent: "para tu empresa.",
  });
}
