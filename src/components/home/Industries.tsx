"use client";

import { useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  ShoppingBag,
  HeartPulse,
  GraduationCap,
  Building2,
  Wallet,
  Rocket,
  Plus,
  Minus,
  ArrowUpRight,
} from "lucide-react";

const industries = [
  {
    title: "E-commerce & Retail",
    icon: ShoppingBag,
    description:
      "Digital commerce solutions designed to simplify operations, improve customer experiences and support business growth.",
    solutions: [
      "Online Stores",
      "Inventory Systems",
      "Order Automation",
    ],
  },
  {
    title: "Healthcare",
    icon: HeartPulse,
    description:
      "Digital solutions designed to streamline healthcare operations and improve accessibility.",
    solutions: [
      "Patient Portals",
      "Appointment Systems",
      "Workflow Automation",
    ],
  },
  {
    title: "Education & EdTech",
    icon: GraduationCap,
    description:
      "Modern educational platforms that connect students, educators and institutions.",
    solutions: [
      "Learning Platforms",
      "Student Portals",
      "Management Systems",
    ],
  },
  {
    title: "Real Estate",
    icon: Building2,
    description:
      "Technology solutions that simplify property discovery, management and customer engagement.",
    solutions: [
      "Property Platforms",
      "CRM Solutions",
      "Listing Management",
    ],
  },
  {
    title: "Finance & FinTech",
    icon: Wallet,
    description:
      "Security-conscious digital solutions for financial operations, reporting and business intelligence.",
    solutions: [
      "Financial Dashboards",
      "Reporting Systems",
      "Process Automation",
    ],
  },
  {
    title: "Startups & Enterprises",
    icon: Rocket,
    description:
      "Flexible software solutions designed to transform business ideas into scalable digital products.",
    solutions: [
      "SaaS Platforms",
      "Custom Software",
      "AI Integration",
    ],
  },
];

export default function Industries() {
  const [active, setActive] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <section className="dc-industries" id="industries">
      <div className="section-container dc-industries-layout">

        <motion.div
          className="dc-industries-intro"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduced ? 0 : 0.5 }}
        >
          <div className="dc-section-label">
            <span />
            INDUSTRIES WE SERVE
          </div>

          <h2>
            Different industries.
            <br />
            <span>One digital vision.</span>
          </h2>

          <p>
            Every industry has unique challenges. We design
            technology around your business requirements,
            creating solutions that make a meaningful
            difference.
          </p>

          <Link
            href="/contact"
            className="dc-industries-link"
          >
            Discuss Your Industry
            <ArrowUpRight size={17} />
          </Link>

          <div
            className="dc-industries-visual"
            aria-hidden="true"
          >
            <div className="dc-industry-ring ring-outer" />
            <div className="dc-industry-ring ring-middle" />
            <div className="dc-industry-ring ring-inner" />

            <div className="dc-industry-core">
              <Building2 size={42} strokeWidth={1.3} />
            </div>

            <span className="dc-industry-point point-one" />
            <span className="dc-industry-point point-two" />
            <span className="dc-industry-point point-three" />
          </div>
        </motion.div>

        <div className="dc-industries-list">
          {industries.map((item, index) => {
            const Icon = item.icon;
            const isActive = active === index;

            return (
              <motion.article
                key={item.title}
                className={`dc-industry-item ${
                  isActive ? "is-active" : ""
                }`}
                initial={
                  reduced ? false : { opacity: 0, y: 12 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduced ? 0 : 0.35,
                  delay: reduced ? 0 : index * 0.05,
                }}
              >
                <h3>
                  <button
                    type="button"
                    id={`industry-button-${index}`}
                    className="dc-industry-trigger"
                    aria-expanded={isActive}
                    aria-controls={`industry-panel-${index}`}
                    onClick={() =>
                      setActive(isActive ? null : index)
                    }
                  >
                    <span className="dc-industry-number">
                      0{index + 1}
                    </span>

                    <span className="dc-industry-icon">
                      <Icon size={22} strokeWidth={1.6} />
                    </span>

                    <span className="dc-industry-title">
                      {item.title}
                    </span>

                    <span className="dc-industry-toggle">
                      {isActive ? (
                        <Minus size={18} />
                      ) : (
                        <Plus size={18} />
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={`industry-panel-${index}`}
                  role="region"
                  aria-labelledby={`industry-button-${index}`}
                >
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        className="dc-industry-expand"
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{
                          duration: reduced ? 0 : 0.3,
                        }}
                      >
                        <div className="dc-industry-content">
                          <p>{item.description}</p>

                          <div className="dc-industry-tags">
                            {item.solutions.map((solution) => (
                              <span key={solution}>
                                {solution}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}