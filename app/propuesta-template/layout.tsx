import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plantilla de propuesta comercial",
  robots: { index: false, follow: false },
};

export default function ProposalLayout({ children }: { children: React.ReactNode }) {
  return children;
}
