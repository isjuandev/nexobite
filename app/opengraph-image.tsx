import { ogContentType, ogSize, renderOgImage } from "./_og/og-template";

export const alt = "NexoBite · Entendemos tu reto. Construimos la solución.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Software · Web · Automatización · Integraciones",
    titleLead: "Entendemos tu reto.",
    titleAccent: "Construimos la solución.",
  });
}
