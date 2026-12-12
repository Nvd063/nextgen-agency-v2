"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Code2,
  Smartphone,
  BrainCircuit,
  ShoppingBag,
  Layers3,
  Megaphone,
  Database,
} from "lucide-react";

const services = [
  {
    id: "01",
    title: "Web Development",
    description:
      "High-performance websites and scalable web applications engineered for exceptional digital experiences.",
    icon: Code2,
    tags: ["Next.js", "React", "Full Stack"],
    slug: "web-development",
    style: "dc-service-large",
    visual: "code",
  },
  {
    id: "02",
    title: "AI & Automation",
    description:
      "Intelligent AI agents, automated workflows and custom AI-powered business solutions.",
    icon: BrainCircuit,
    tags: ["AI Agents", "LLMs", "Automation"],
    slug: "ai-automation",
    style: "dc-service-large",
    visual: "ai",
  },
  {
    id: "03",
    title: "Mobile Applications",
    description:
      "Fast, intuitive and reliable mobile experiences for Android and iOS.",
    icon: Smartphone,
    tags: ["Flutter", "React Native"],
    slug: "mobile-development",
    style: "",
    visual: "mobile",
  },
  {
    id: "04",
    title: "Custom Software",
    description:
      "Tailored software solutions that simplify complex business operations.",
    icon: Database,
    tags: ["CRM", "ERP", "SaaS"],
    slug: "software-development",
    style: "",
    visual: "software",
  },
  {
    id: "05",
    title: "E-commerce Solutions",
    description:
      "Conversion-focused online stores built for seamless shopping and business growth.",
    icon: ShoppingBag,
    tags: ["Shopify", "Custom Stores"],
    slug: "ecommerce",
    style: "",
    visual: "commerce",
  },
  {
    id: "06",
    title: "UI/UX Design",
    description:
      "Distinctive digital interfaces combining visual excellence with intuitive usability.",
    icon: Layers3,
    tags: ["Figma", "Prototyping"],
    slug: "ui-ux-design",
    style: "dc-service-large",
    visual: "design",
  },
  {
    id: "07",
    title: "Digital Marketing",
    description:
      "Data-driven digital strategies designed to strengthen your brand and reach the right audience.",
    icon: Megaphone,
    tags: ["SEO", "Social Media", "Paid Ads"],
    slug: "digital-marketing",
    style: "dc-service-large",
    visual: "marketing",
  },
];

function handleGlow(event: MouseEvent<HTMLElement>) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();

  card.style.setProperty(
    "--mouse-x",
    `${event.clientX - rect.left}px`
  );

  card.style.setProperty(
    "--mouse-y",
    `${event.clientY - rect.top}px`
  );
}

export default function Services() {
  const reduced = useReducedMotion();

  return (
    <section id="explore" className="dc-services">
      <div className="section-container">
        <motion.div
          className="dc-services-heading"
          initial={reduced ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduced ? 0 : 0.7 }}
        >
          <div>
            <div className="dc-section-label">
              <span />
              OUR EXPERTISE
            </div>

            <h2>
              We engineer.
              <br />
              <span>You evolve.</span>
            </h2>
          </div>

          <div className="dc-services-intro">
            <p>
              From ambitious ideas to powerful digital products,
              we bring technology, creativity and intelligence
              together to solve real business challenges.
            </p>

            <Link href="/services" className="dc-text-link">
              Explore all services
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </motion.div>

        <div className="dc-services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.id}
                className={`dc-service-card ${service.style}`}
                onMouseMove={handleGlow}
                initial={
                  reduced ? false : { opacity: 0, y: 40 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduced ? 0 : 0.6,
                  delay: reduced ? 0 : (index % 3) * 0.1,
                }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="dc-service-link"
                >
                  <div className="dc-card-glow" />

                  <div
                    className={`dc-card-visual dc-visual-${service.visual}`}
                    aria-hidden="true"
                  >
                    <div className="dc-visual-ring ring-one" />
                    <div className="dc-visual-ring ring-two" />
                    <div className="dc-visual-ring ring-three" />
                    <Icon size={115} strokeWidth={0.7} />
                  </div>

                  <div className="dc-service-top">
                    <div className="dc-service-icon">
                      <Icon size={25} strokeWidth={1.6} />
                    </div>

                    <span className="dc-service-number">
                      / {service.id}
                    </span>
                  </div>

                  <div className="dc-service-body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>

                    <div className="dc-service-bottom">
                      <div className="dc-service-tags">
                        {service.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>

                      <span className="dc-service-arrow">
                        <ArrowUpRight size={21} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}