import { siteConfig } from "@/lib/site-config";
import type { FaqItem } from "@/lib/faqs";

const businessId = `${siteConfig.url}/#empresa`;

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function SchemaMarkup() {
  const { contact, name, legalName, url, description, social } = siteConfig;
  const hours = contact.openingHours;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "LocalBusiness",
            "@id": businessId,
            name,
            legalName,
            url,
            description,
            logo: `${url}/nexobite-logo.png`,
            telephone: contact.phone,
            email: contact.email,
            address: { "@type": "PostalAddress", ...contact.address },
            areaServed: contact.areaServed,
            sameAs: Object.values(social).filter(Boolean),
            openingHoursSpecification: hours && {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: hours.days,
              opens: hours.opens,
              closes: hours.closes,
            },
            contactPoint: {
              "@type": "ContactPoint",
              telephone: contact.phone,
              email: contact.email,
              contactType: "customer service",
              availableLanguage: "es",
            },
          },
          {
            "@type": "WebSite",
            "@id": `${url}/#sitio`,
            name,
            url,
            description,
            inLanguage: "es-CO",
            publisher: { "@id": businessId },
          },
        ],
      }}
    />
  );
}

export function FaqSchema({ items }: { items: FaqItem[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      }}
    />
  );
}

export function ServiceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  const url = new URL(path, siteConfig.url).href;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            "@id": `${url}#servicio`,
            name,
            description,
            url,
            provider: { "@id": businessId },
            areaServed: siteConfig.contact.areaServed,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Inicio", item: siteConfig.url },
              { "@type": "ListItem", position: 2, name, item: url },
            ],
          },
        ],
      }}
    />
  );
}
