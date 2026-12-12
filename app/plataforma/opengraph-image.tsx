import { ogContentType, ogSize, renderOgImage } from "../_og/og-template";

export const alt = "Plataforma NexoBite · Atención automática en WhatsApp";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Plataforma NexoBite",
    titleLead: "Asistente de WhatsApp",
    titleAccent: "para ventas",
  });
}
