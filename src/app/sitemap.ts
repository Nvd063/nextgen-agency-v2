
import type { MetadataRoute } from "next";
import { connection } from "next/server";

import { company } from "@/data/company";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { jobs, isJobOpen } from "@/data/jobs";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();

  const now = Date.now();

  const baseUrl = company.url.replace(/\/+$/, "");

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

  const activeJobs = jobs.filter(
    (job) =>
      Boolean(job.datePosted) &&
      isJobOpen(job, now)
  );

  return [
    // Main website pages

    ...pages.map((page) => ({
      url: `${baseUrl}${page}`,
      changeFrequency: "weekly" as const,
      priority: page === "" ? 1 : 0.8,
    })),

    // Individual service pages

    ...services.map((service) => ({
      url: `${baseUrl}/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

    // Individual portfolio pages

    ...projects.map((project) => ({
      url: `${baseUrl}/portfolio/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),

    // Active career opportunities

    ...activeJobs.map((job) => ({
      url: `${baseUrl}/careers/${job.id}`,
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
  ];
}
