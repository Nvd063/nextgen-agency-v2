import { company } from "@/data/company";

export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${company.url}/#organization`,
    hasMap:
      "https://www.google.com/maps/search/?api=1&query=DevCore+System+34-S+Main+Boulevard+Gulberg+II+Lahore",

    name: company.name,
    url: company.url,
    description: company.description,
    email: company.email,

    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressRegion: company.address.region,
      postalCode: company.address.postalCode,
      addressCountry: company.address.countryCode,
    },

    contactPoint: {
      "@type": "ContactPoint",
      email: company.email,
      contactType: "customer service",
      availableLanguage: ["English", "Urdu"],
    },

    areaServed: "Worldwide",

    knowsAbout: [
      "Web Development",
      "Mobile Application Development",
      "Artificial Intelligence",
      "AI Agents",
      "Workflow Automation",
      "E-commerce Development",
      "Custom Software Development",
      "Cloud Computing",
      "DevOps",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
