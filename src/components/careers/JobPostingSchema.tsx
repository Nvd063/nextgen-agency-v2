
import { company } from "@/data/company";
import { isJobOpen, type Job } from "@/data/jobs";

type Props = {
  job: Job;
  now: number;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export default function JobPostingSchema({
  job,
  now,
}: Props) {
  if (!isJobOpen(job, now) || !job.datePosted) {
    return null;
  }

  const url = `${company.url}/careers/${job.id}`;

  const employmentTypes: Record<string, string> = {
    "Full-time": "FULL_TIME",
    "Part-time": "PART_TIME",
    Internship: "INTERN",
    Contract: "CONTRACTOR",
  };

  const description = `
    <p>${escapeHtml(job.description)}</p>
    <h3>Requirements</h3>
    <ul>
      ${job.requirements
        .map(
          (requirement) =>
            `<li>${escapeHtml(requirement)}</li>`
        )
        .join("")}
    </ul>
  `;

  const schema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    "@id": `${url}#job`,

    title: job.title,
    description,
    url,

    identifier: {
      "@type": "PropertyValue",
      name: company.name,
      value: job.id,
    },

    datePosted: job.datePosted,

    ...(job.deadline
      ? {
          validThrough:
            `${job.deadline}T23:59:59+05:00`,
        }
      : {}),

    employmentType:
      employmentTypes[job.type] || "OTHER",

    hiringOrganization: {
      "@type": "Organization",
      "@id": `${company.url}/#organization`,
      name: company.name,
      sameAs: company.url,
    },

    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressCountry: "PK",
      },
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
