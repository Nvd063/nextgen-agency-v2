"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="dc-hero">
      <motion.div
        className="dc-hero-visual"
        initial={reduced ? false : { opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduced ? 0 : 1.5 }}
      >
        <Image
          src="/images/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="dc-hero-image"
        />
      </motion.div>

      <div className="dc-hero-shade" />

      <h1 className="sr-only">
        DevCore System — Engineering Digital Experiences
      </h1>

      <motion.div
        className="dc-hero-content"
        initial={reduced ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduced ? 0 : 0.8,
          delay: reduced ? 0 : 0.5,
        }}
      >
        <div className="dc-hero-copy">
          <span className="dc-eyebrow">
            <span className="dc-status-dot" />
            ENGINEERED FOR THE FUTURE
          </span>

          <h2>
            We build what&apos;s
            <br />
            <span>next.</span>
          </h2>

          <p>
            Software. Intelligence. Digital experiences.
          </p>
        </div>

        <a
          href="/#consultation"
          target="_blank"
          id="consultation"
          rel="noopener noreferrer"
          className="dc-hero-cta"
        >
          Start a Project
          <ArrowUpRight size={22} />
        </a>
      </motion.div>

      <a
        href="#explore"
        className="dc-scroll"
        aria-label="Explore website"
      >
        <ArrowDown size={16} />
        <span>SCROLL TO EXPLORE</span>
      </a>
    </section>
  );
}