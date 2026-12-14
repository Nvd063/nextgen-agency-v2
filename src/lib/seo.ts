import type { Metadata } from "next";
import { company } from "@/data/company";

type SEOOptions = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

export function createSEO({
  title,
  description,
  path = "/",
  image = "/images/hero.webp",
  noIndex = false,
}: SEOOptions): Metadata {
  const url = new URL(path, company.url).toString();

  return {
    title,
    description,

    alternates: {
      canonical: url,
    },

    robots: {
      index: !noIndex,
      follow: true,

      googleBot: {
        index: !noIndex,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: company.name,
      title,
      description,

      images: [
        {
          url: new URL(image, company.url).toString(),
          alt: `${company.name} - ${title}`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        new URL(image, company.url).toString(),
      ],
    },
  };
}