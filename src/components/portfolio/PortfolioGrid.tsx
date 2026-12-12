"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  Search,
  Globe,
} from "lucide-react";

import type { Project } from "@/data/projects";

type Props = {
  projects: Project[];
};

const categoryOrder = [
  "All",
  "Shopify & E-commerce",
  "Web Development",
  "Mobile Applications",
  "CRM & ERP",
  "Artificial Intelligence",
];

export default function PortfolioGrid({
  projects,
}: Props) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [visible, setVisible] = useState(12);

  const filtered = projects.filter((project) => {
    const matchesCategory =
      category === "All" ||
      project.category === category;

    const matchesSearch =
      `${project.title} ${project.category} ${project.description}`
        .toLowerCase()
        .includes(search.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="dcp-collection">

      <div className="dcp-toolbar">

        <div
          className="dcp-filters"
          aria-label="Filter projects"
        >
          {categoryOrder.map((item) => {
            const count =
              item === "All"
                ? projects.length
                : projects.filter(
                    (p) => p.category === item
                  ).length;

            return (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                className={
                  category === item ? "active" : ""
                }
                onClick={() => {
                  setCategory(item);
                  setVisible(12);
                }}
              >
                {item}
                <span className="dcp-filter-count">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <label className="dcp-search">
          <Search size={16} />

          <input
            type="search"
            aria-label="Search projects"
            placeholder="Search projects..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setVisible(12);
            }}
          />
        </label>

      </div>

      <div className="dcp-results" aria-live="polite">
        Showing {Math.min(visible, filtered.length)}
        {" "}of {filtered.length} projects
      </div>

      <div className="dcp-grid">

        {filtered.slice(0, visible).map((project) => (
          <article
            className="dcp-card"
            key={project.id}
          >

            <Link
              href={`/portfolio/${project.slug}`}
              className="dcp-preview"
              aria-label={`View ${project.title}`}
            >

              <div className="dcp-browser">

                <div className="dcp-dots">
                  <i />
                  <i />
                  <i />
                </div>

                <span>
                  {new URL(project.liveUrl).hostname}
                </span>

                <Globe size={12} />

              </div>

              <div className="dcp-image">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              </div>

            </Link>

            <div className="dcp-card-content">

              <span className="dcp-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p className="dcp-project-description">
                {project.description}
              </p>

              {project.reference && (
                <span className="dcp-reference">
                  External Reference
                </span>
              )}

              <div className="dcp-card-actions">

                <Link
                  href={`/portfolio/${project.slug}`}
                  className="dcp-details"
                >
                  View Details
                  <ArrowRight size={14} />
                </Link>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dcp-live"
                  >
                    {project.category ===
                    "Mobile Applications"
                      ? "View App"
                      : "Live Website"}

                    <ArrowUpRight size={14} />
                  </a>
                )}

              </div>

            </div>

          </article>
        ))}

      </div>

      {filtered.length === 0 && (
        <div className="dcp-empty">
          <Search size={28} />

          <h3>No projects found</h3>

          <p>Try another search or category.</p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("All");
              setVisible(12);
            }}
          >
            Reset Filters
          </button>
        </div>
      )}

      {visible < filtered.length && (
        <div className="dcp-load">
          <button
            type="button"
            onClick={() => setVisible((v) => v + 12)}
          >
            Load More Projects
            <ArrowRight size={16} />
          </button>
        </div>
      )}

    </div>
  );
}