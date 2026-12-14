
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import {
  ArrowUpRight,
  ArrowLeft,
  Briefcase,
  MapPin,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

import { createSEO } from "@/lib/seo";
import { jobs, isJobOpen } from "@/data/jobs";

import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import JobPostingSchema from "@/components/careers/JobPostingSchema";

import "../careers.css";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return jobs.map((job) => ({
    id: job.id,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { id } = await params;

  const job = jobs.find((item) => item.id === id);

  if (!job) {
    return {
      title: "Job Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return createSEO({
    title: `${job.title} Careers in Pakistan`,
    description: job.description,
    path: `/careers/${job.id}`,
  });
}

export default function JobDetailPage({
  params,
}: Props) {
  return (
    <Suspense
      fallback={
        <main
          className="dcc-page"
          style={{ minHeight: "70vh" }}
          aria-busy="true"
        />
      }
    >
      <JobDetailContent params={params} />
    </Suspense>
  );
}

async function JobDetailContent({
  params,
}: Props) {
  const { id } = await params;

  const job = jobs.find((item) => item.id === id);

  if (!job) {
    notFound();
  }

  await connection();

  const now = Date.now();
  const open = isJobOpen(job, now);

  return (
    <main className="dcc-page">

      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
          {
            name: job.title,
            path: `/careers/${job.id}`,
          },
        ]}
      />

      <JobPostingSchema job={job} now={now} />

      <section className="dcc-hero">
        <div className="dcc-container">

          <nav
            className="dcc-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/careers">Careers</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">
              {job.title}
            </span>
          </nav>

          <div className="dcc-label">
            <i />
            {open
              ? "APPLICATIONS OPEN"
              : "APPLICATIONS CLOSED"}
          </div>

          <h1>{job.title}</h1>

          <p>{job.description}</p>

          <div className="dcc-job-meta">

            <span>
              <Briefcase size={16} />
              {job.type}
            </span>

            <span>
              <MapPin size={16} />
              {job.location}
            </span>

            {job.deadline && (
              <span>
                <CalendarDays size={16} />
                Deadline: {job.deadline}
              </span>
            )}

          </div>

          <div className="dcc-job-actions">

            {open && (
              <Link
                href="/careers#apply"
                className="dcc-button"
              >
                Apply Now
                <ArrowUpRight size={17} />
              </Link>
            )}

            <Link
              href="/careers"
              className="dcc-job-back"
            >
              <ArrowLeft size={16} />
              All Opportunities
            </Link>

          </div>
        </div>
      </section>

      <section className="dcc-section">
        <div className="dcc-container">

          <div className="dcc-label">
            <i /> WHAT WE LOOK FOR
          </div>

          <h2>
            Skills & <span>requirements.</span>
          </h2>

          <div className="dcc-job-requirements">

            {job.requirements.map((requirement) => (
              <article key={requirement}>
                <CheckCircle2 size={20} />
                <span>{requirement}</span>
              </article>
            ))}

          </div>

        </div>
      </section>

      {!open && (
        <section className="dcc-section">
          <div className="dcc-container">
            <p className="dcc-job-closed">
              Applications for this position are closed.
              Explore other career opportunities at
              DevCore System.
            </p>
          </div>
        </section>
      )}

    </main>
  );
}
