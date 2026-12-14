import type { MetadataRoute } from "next";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/careers",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
  ];

  return [
    ...pages.map((page) => ({
      url: `${company.url}${page}`,
      changeFrequency: "weekly" as const,
      priority: page === "" ? 1 : 0.8,
    })),

    ...services.map((service) => ({
      url: `${company.url}/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

    ...projects.map((project) => ({
      url: `${company.url}/portfolio/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
