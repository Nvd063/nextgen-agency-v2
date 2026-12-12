"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Code2,
  ShieldCheck,
  Layers3,
  Zap,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const capabilities = [
  {
    icon: Code2,
    title: "Engineering First",
    description:
      "Clean architecture, maintainable code and modern development practices.",
  },
  {
    icon: Zap,
    title: "Built for Performance",
    description:
      "Fast, optimized digital experiences designed for real-world performance.",
  },
  {
    icon: ShieldCheck,
    title: "Security by Design",
    description:
      "Security-conscious development from architecture to deployment.",
  },
  {
    icon: Layers3,
    title: "Ready to Scale",
    description:
      "Flexible solutions designed to evolve with your business.",
  },
];

export default function WhyDevCore() {
  const reduced = useReducedMotion();

  return (
    <section className="dc-why" id="why-devcore">
      <div className="section-container dc-why-layout">

        <motion.div
          className="dc-why-intro"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduced ? 0 : 0.6 }}
        >
          <div className="dc-section-label">
            <span />
            THE DEVCORE DIFFERENCE
          </div>

          <h2>
            Beyond code.
            <br />
            <span>Built with purpose.</span>
          </h2>

          <p>
            We combine engineering, creativity and intelligent
            technology to build digital solutions that solve
            real business challenges.
          </p>

          <Link href="/about" className="dc-why-link">
            Discover DevCore
            <ArrowUpRight size={17} />
          </Link>
        </motion.div>

        <div className="dc-why-grid">
          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                className="dc-why-card"
                initial={
                  reduced ? false : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduced ? 0 : 0.45,
                  delay: reduced ? 0 : index * 0.08,
                }}
              >
                <div className="dc-why-card-top">
                  <div className="dc-why-icon">
                    <Icon size={23} strokeWidth={1.6} />
                  </div>

                  <span className="dc-why-number">
                    0{index + 1}
                  </span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}