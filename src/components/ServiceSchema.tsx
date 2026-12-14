import { company } from "@/data/company";

type Props = {
  name: string;
  description: string;
  slug: string;
};

export default function ServiceSchema({
  name,
  description,
  slug,
}: Props) {
  const url = `${company.url}/services/${slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",

    "@id": `${url}/#service`,

    name,
    description,
    serviceType: name,
    url,

    provider: {
      "@type": "Organization",
      "@id": `${company.url}/#organization`,
      name: company.name,
      url: company.url,
    },

    areaServed: "Worldwide",

    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${company.url}/contact`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}