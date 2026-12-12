"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import { projects } from "@/data/projects";

const featured = projects.slice(0, 8);

export default function Portfolio() {
  const slider = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  function navigate(direction: number) {
    const container = slider.current;
    if (!container) return;

    const card = container.querySelector<HTMLElement>(
      ".dc-project-card"
    );

    if (!card) return;

    container.scrollBy({
      left: direction * (card.offsetWidth + 20),
      behavior: reduced ? "instant" : "smooth",
    });
  }

  function handleScroll() {
    const container = slider.current;
    if (!container) return;

    const card = container.querySelector<HTMLElement>(
      ".dc-project-card"
    );

    if (!card) return;

    setActive(
      Math.min(
        featured.length - 1,
        Math.round(
          container.scrollLeft / (card.offsetWidth + 20)
        )
      )
    );
  }

  return (
    <section className="dc-portfolio" id="portfolio">
      <div className="section-container">
        <motion.div
          className="dc-portfolio-heading"
          initial={reduced ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduced ? 0 : 0.7 }}
        >
          <div>
            <div className="dc-section-label">
              <span />
              DIGITAL SHOWCASE
            </div>

            <h2>
              Ideas in
              <br />
              <span>motion.</span>
            </h2>
          </div>

          <div className="dc-portfolio-intro">
            <p>
              Explore a collection of digital design references,
              innovative interfaces and modern technology
              experiences.
            </p>

            <Link
              href="/portfolio"
              className="dc-text-link"
            >
              Explore Portfolio
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </motion.div>
      </div>

      <div
        ref={slider}
        className="dc-project-slider"
        onScroll={handleScroll}
        tabIndex={0}
        aria-label="Project reference gallery"
      >
        {featured.map((project, index) => (
          <motion.article
            key={project.id}
            className="dc-project-card"
            initial={
              reduced ? false : { opacity: 0, y: 30 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduced ? 0 : 0.6,
              delay: reduced ? 0 : (index % 2) * 0.1,
            }}
          >
            <div className="dc-project-image">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 88vw, 52vw"
                className="dc-project-preview"
              />

              <div className="dc-project-overlay" />

              <div className="dc-project-index">
                / {String(project.id).padStart(2, "0")}
              </div>

              <span className="dc-project-badge">
                REFERENCE
              </span>

              <Link
                href="/portfolio"
                className="dc-project-open"
                aria-label={`Explore ${project.title}`}
              >
                <ArrowUpRight size={26} />
              </Link>
            </div>

            <div className="dc-project-info">
              <div>
                <p>{project.category}</p>
                <h3>{project.title}</h3>
              </div>

              <span>
                {String(project.id).padStart(2, "0")}
              </span>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="section-container">
        <div className="dc-portfolio-controls">
          <div className="dc-project-counter">
            <strong>
              {String(active + 1).padStart(2, "0")}
            </strong>

            <span>/</span>

            {String(featured.length).padStart(2, "0")}
          </div>

          <div className="dc-project-progress">
            <motion.div
              animate={{
                width: `${((active + 1) / featured.length) * 100}%`,
              }}
              transition={{ duration: reduced ? 0 : 0.3 }}
            />
          </div>

          <div className="dc-project-buttons">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Previous project"
            >
              <ArrowLeft size={22} />
            </button>

            <button
              type="button"
              onClick={() => navigate(1)}
              aria-label="Next project"
            >
              <ArrowRight size={22} />
            </button>
          </div>
        </div>

        <p className="dc-reference-note">
          Illustrative external project references, not
          DevCore client work.
        </p>
      </div>
    </section>
  );
}