
import Link from "next/link";
import { createSEO } from "@/lib/seo";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  Smartphone,
  BrainCircuit,
  ShoppingBag,
  Layers3,
  Cloud,
  ShieldCheck,
  Zap,
  Workflow,
  CheckCircle2,
} from "lucide-react";

import { services } from "@/data/services";
import "./services.css";

export const metadata = createSEO({
  title: "Software Development, AI & IT Services in Pakistan",
  description:
    "DevCore System provides professional software development and IT services in Lahore, Pakistan, serving businesses worldwide. Explore web development, mobile apps, AI automation, Shopify, e-commerce, CRM, ERP, cloud computing and DevOps solutions.",
  path: "/services",
});

const icons = {
  web: Code2,
  mobile: Smartphone,
  ai: BrainCircuit,
  commerce: ShoppingBag,
  software: Layers3,
  cloud: Cloud,
};

const principles = [
  {
    icon: ShieldCheck,
    title: "Security by Design",
    description:
      "Security and reliability considered throughout development.",
  },
  {
    icon: Zap,
    title: "Performance First",
    description:
      "Efficient architecture and optimized digital experiences.",
  },
  {
    icon: Layers3,
    title: "Built to Scale",
    description:
      "Flexible solutions designed to evolve with your business.",
  },
  {
    icon: Workflow,
    title: "Modern Engineering",
    description:
      "Thoughtful development practices and modern technologies.",
  },
];

export default function ServicesPage() {
  return (
    <main className="dcs-page">

      {/* SEO STRUCTURED DATA */}

      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />

      {/* HERO */}

      <section className="dcs-hero">
        <div className="dcs-container">

          <nav
            className="dcs-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Services</span>
          </nav>

          <div className="dcs-hero-grid">

            <div>
              <div className="dcs-label">
                <span />
                OUR EXPERTISE
              </div>

              <h1>
                Complex challenges.
                <span>Intelligent solutions.</span>
              </h1>

              <p className="dcs-hero-description">
                From modern software engineering to intelligent
                automation, we build technology designed to move
                your business forward.
              </p>

              <div className="dcs-actions">

                <Link
                  href="/#consultation"
                  className="dcs-button"
                >
                  Discuss Your Project
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>

                <a
                  href="#our-services"
                  className="dcs-outline-button"
                >
                  Explore Services
                  <ArrowRight size={16} aria-hidden="true" />
                </a>

              </div>
            </div>

            <div className="dcs-hero-visual">

              <div className="dcs-visual-header">

                <span>DEVCORE / CAPABILITIES</span>

                <span className="dcs-status">
                  <i /> ENGINEERING
                </span>

              </div>

              <div className="dcs-visual-grid">

                {services.map((service) => {
                  const Icon =
                    icons[service.icon as keyof typeof icons] ||
                    Code2;

                  return (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="dcs-visual-item"
                    >
                      <Icon
                        size={25}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />

                      <span>{service.title}</span>
                    </Link>
                  );
                })}

              </div>

              <div className="dcs-visual-footer">
                <span>SOFTWARE</span>
                <span>INTELLIGENCE</span>
                <span>INNOVATION</span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ALL SERVICES */}

      <section
        id="our-services"
        className="dcs-section"
      >
        <div className="dcs-container">

          <div className="dcs-heading">

            <div className="dcs-label">
              <span />
              WHAT WE DO
            </div>

            <h2>
              Technology designed
              <span> around you.</span>
            </h2>

            <p>
              Comprehensive software development, artificial
              intelligence and IT solutions for ambitious
              businesses and modern challenges.
            </p>

          </div>

          <div className="dcs-services-grid">

            {services.map((service) => {
              const Icon =
                icons[service.icon as keyof typeof icons] ||
                Code2;

              return (
                <article
                  key={service.slug}
                  className="dcs-service-card"
                >

                  <div className="dcs-card-top">

                    <div className="dcs-icon">
                      <Icon
                        size={27}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>

                    <span className="dcs-number">
                      SERVICE / {service.id}
                    </span>

                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="dcs-feature-list">

                    {service.features
                      .slice(0, 4)
                      .map((feature) => (
                        <div key={feature}>
                          <CheckCircle2
                            size={15}
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </div>
                      ))}

                  </div>

                  <div className="dcs-technologies">

                    {service.technologies
                      .slice(0, 4)
                      .map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}

                  </div>

                  <Link
                    href={`/services/${service.slug}`}
                    className="dcs-card-link"
                    aria-label={`Explore ${service.title}`}
                  >
                    Explore Service

                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                    />

                  </Link>

                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* ENGINEERING PRINCIPLES */}

      <section className="dcs-section dcs-principles-section">

        <div className="dcs-container">

          <div className="dcs-heading">

            <div className="dcs-label">
              <span />
              OUR ENGINEERING STANDARD
            </div>

            <h2>
              More than development.
              <span> Better engineering.</span>
            </h2>

          </div>

          <div className="dcs-principles-grid">

            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="dcs-principle"
                >

                  <Icon
                    size={26}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="dcs-section">

        <div className="dcs-container">

          <div className="dcs-cta">

            <div>

              <div className="dcs-label">
                <span />
                LET'S BUILD SOMETHING
              </div>

              <h2>
                Your next idea.
                <span> Our next challenge.</span>
              </h2>

              <p>
                Let's discuss the right technology
                for your business.
              </p>

            </div>

            <Link
              href="/#consultation"
              className="dcs-button"
            >
              Start a Project

              <ArrowUpRight
                size={18}
                aria-hidden="true"
              />

            </Link>

          </div>
        </div>
      </section>

    </main>
  );
}
