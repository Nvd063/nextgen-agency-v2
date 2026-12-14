
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  ArrowUpRight,
  Briefcase,
  MapPin,
  CalendarDays,
  ChevronDown,
} from "lucide-react";

import { isJobOpen } from "@/data/jobs";
import type { Job } from "@/data/jobs";

export default function JobListings({
  jobs,
}: {
  jobs: Job[];
}) {
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("all");
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setNow(Date.now());

    update();

    const timer = window.setInterval(update, 30000);

    return () => window.clearInterval(timer);
  }, []);

  const categories = [
    "All",
    ...Array.from(
      new Set(jobs.map((job) => job.department))
    ),
  ];

  const open = (job: Job) =>
    now !== null && isJobOpen(job, now);

  const filtered = jobs.filter((job) => {
    const categoryMatch =
      category === "All" ||
      job.department === category;

    const statusMatch =
      status === "all" ||
      (now !== null &&
        (status === "open" ? open(job) : !open(job)));

    return categoryMatch && statusMatch;
  });

  return (
    <div className="dcc-listings">

      <div
        className="dcc-job-filters"
        aria-label="Filter by department"
      >
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div
        className="dcc-status-filters"
        aria-label="Filter by application status"
      >
        {[
          ["all", "All Positions"],
          ["open", "Open Positions"],
          ["closed", "Closed Positions"],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={status === value}
            className={status === value ? "active" : ""}
            onClick={() => setStatus(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="dcc-jobs">

        {filtered.map((job) => {
          const available = open(job);

          return (
            <details
              key={job.id}
              className={`dcc-job ${
                now !== null && !available
                  ? "dcc-job-closed"
                  : ""
              }`}
            >
              <summary>

                <div className="dcc-job-main">

                  <span className="dcc-department">
                    {job.department}
                  </span>

                  <h3>{job.title}</h3>

                  <div className="dcc-job-meta">

                    <span>
                      <Briefcase size={14} />
                      {job.type}
                    </span>

                    <span>
                      <MapPin size={14} />
                      {job.location}
                    </span>

                  </div>

                </div>

                <div className="dcc-job-side">

                  <span
                    className={`dcc-job-badge ${
                      now === null
                        ? ""
                        : available
                          ? "open"
                          : "closed"
                    }`}
                  >
                    <i />

                    {now === null
                      ? "Checking..."
                      : available
                        ? "Open"
                        : "Closed"}
                  </span>

                  {available && job.deadline && (
                    <span className="dcc-deadline">
                      <CalendarDays size={13} />

                      Apply by{" "}

                      <time dateTime={job.deadline}>
                        {new Date(
                          `${job.deadline}T12:00:00+05:00`
                        ).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          timeZone: "Asia/Karachi",
                        })}
                      </time>

                    </span>
                  )}

                  <ChevronDown
                    size={17}
                    className="dcc-job-chevron"
                  />

                </div>

              </summary>

              <div className="dcc-job-details">

                <p>{job.description}</p>

                <h3>What we are looking for</h3>

                <ul>
                  {job.requirements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="dcc-job-actions">

                  <Link
                    href={`/careers/${job.id}`}
                    className="dcc-job-view"
                    aria-label={`View ${job.title} job details`}
                  >
                    View Job Details
                    <ArrowUpRight size={15} />
                  </Link>

                  {available ? (
                    <a
                      href="#apply"
                      className="dcc-button"
                      onClick={() => {
                        const select =
                          document.querySelector<HTMLSelectElement>(
                            '#apply select[name="position"]'
                          );

                        if (select) {
                          select.value = job.title;

                          select.dispatchEvent(
                            new Event("change", {
                              bubbles: true,
                            })
                          );
                        }
                      }}
                    >
                      Apply Now
                      <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <span className="dcc-closed-message">
                      {now === null
                        ? "Checking availability..."
                        : "Applications are closed."}
                    </span>
                  )}

                </div>

              </div>

            </details>
          );
        })}

        {filtered.length === 0 && (
          <div className="dcc-empty">
            No positions found matching your filters.
          </div>
        )}

      </div>

    </div>
  );
}
