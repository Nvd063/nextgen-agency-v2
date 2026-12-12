"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

export default function Portfolio() {
  const reduced = useReducedMotion();
  const featured = projects.slice(0, 6);

  return (
    <section className="dc-work" id="portfolio">
      <div className="section-container">

        <motion.div
          className="dc-work-heading"
          initial={reduced ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <div className="dc-section-label">
              <span />
              DIGITAL SHOWCASE
            </div>

            <h2>
              Digital <span>experiences.</span>
            </h2>
          </div>

          <Link href="/portfolio" className="dc-text-link">
            Explore Portfolio
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>

        <div className="dc-work-grid">
          {featured.map((project, index) => (
            <motion.article
              key={project.id}
              className="dc-work-card"
              initial={reduced ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduced ? 0 : 0.5,
                delay: reduced ? 0 : (index % 3) * 0.08,
              }}
            >
              <Link
                href="/portfolio"
                className="dc-work-link"
              >
                <div className="dc-browser">
                  <div className="dc-browser-bar">
                    <div className="dc-browser-dots">
                      <i />
                      <i />
                      <i />
                    </div>

                    <div className="dc-browser-address" />

                    <ArrowUpRight size={13} />
                  </div>

                  <div className="dc-work-preview">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 480px) 48vw, (max-width: 1024px) 50vw, 33vw"
                      className="dc-work-image"
                    />
                  </div>
                </div>

                <div className="dc-work-info">
                  <div>
                    <span>{project.category}</span>
                    <h3>{project.title}</h3>
                  </div>

                  <div className="dc-work-arrow">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="dc-work-footer">
          <Link href="/portfolio" className="dc-work-all">
            Explore All Projects
            <ArrowUpRight size={18} />
          </Link>

          <p>
            Illustrative external project references,
            not DevCore client work.
          </p>
        </div>

      </div>
    </section>
  );
}

