import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { createSEO } from "@/lib/seo";

export const metadata = createSEO({
  title: "About Our Software Development Company",

  description:
    "Discover DevCore System, a Lahore-based technology company specializing in software engineering, artificial intelligence, digital transformation and scalable business solutions.",

  path: "/about",
});

import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  BrainCircuit,
  Globe2,
  Layers3,
  Target,
  Eye,
  Lightbulb,
  ShieldCheck,
  Handshake,
  TrendingUp,
  BookOpen,
  Compass,
  CheckCircle2,
  Workflow,
  Cpu,
} from "lucide-react";

import "./about.css";


const capabilities = [
  {
    title: "Engineering First",
    icon: Code2,
  },
  {
    title: "AI-Driven Innovation",
    icon: BrainCircuit,
  },
  {
    title: "Global Perspective",
    icon: Globe2,
  },
  {
    title: "Built to Scale",
    icon: Layers3,
  },
];

const values = [
  {
    number: "01",
    title: "Innovation",
    description:
      "Exploring modern technologies and smarter approaches to solve complex challenges.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Engineering Excellence",
    description:
      "Writing maintainable code and building secure, reliable and scalable systems.",
    icon: Code2,
  },
  {
    number: "03",
    title: "Transparency",
    description:
      "Clear communication, honest expectations and accountability throughout development.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Client Success",
    description:
      "Aligning every technical decision with meaningful business objectives.",
    icon: Handshake,
  },
  {
    number: "05",
    title: "Continuous Learning",
    description:
      "Evolving our expertise alongside emerging technologies and industry standards.",
    icon: BookOpen,
  },
  {
    number: "06",
    title: "Long-Term Thinking",
    description:
      "Creating adaptable solutions designed to support future business growth.",
    icon: TrendingUp,
  },
];

const approach = [
  {
    title: "Understand",
    description:
      "We explore your business, challenges and objectives before choosing a technical direction.",
    icon: Compass,
  },
  {
    title: "Architect",
    description:
      "We plan the right architecture, technology stack and development strategy.",
    icon: Workflow,
  },
  {
    title: "Engineer",
    description:
      "We transform the strategy into functional, secure and carefully designed software.",
    icon: Cpu,
  },
  {
    title: "Evolve",
    description:
      "We focus on optimization, maintainability and opportunities for future improvement.",
    icon: TrendingUp,
  },
];

const expertise = [
  "Modern full-stack development",
  "Artificial intelligence and automation",
  "Scalable software architecture",
  "Mobile-first digital experiences",
  "E-commerce and business solutions",
  "Cloud infrastructure and integrations",
];

export default function AboutPage() {
  return (
    <main className="dc-about">

      {/* =====================================
          ABOUT HERO
      ====================================== */}

      <section className="dca-hero">
        <div className="dca-container">

          <nav
            className="dca-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>
            <span>/</span>
            <span aria-current="page">About Us</span>
          </nav>

          <div className="dca-hero-grid">

            <div className="dca-hero-content">

              <div className="dca-label">
                <span />
                BEYOND CONVENTIONAL DEVELOPMENT
              </div>

              <h1>
                We don&apos;t just build software.
                <span>We engineer possibilities.</span>
              </h1>

              <p>
                DevCore System brings technology,
                creativity and engineering together
                to transform ambitious ideas into
                intelligent, scalable digital solutions.
              </p>

              <div className="dca-hero-actions">

                <Link
                  href="/#consultation"
                  className="dca-primary-button"
                >
                  Work With Us
                  <ArrowUpRight size={17} />
                </Link>

                <Link
                  href="/services"
                  className="dca-secondary-button"
                >
                  Explore Services
                  <ArrowRight size={16} />
                </Link>

              </div>
            </div>

            {/* Lightweight technology visual */}

            <div
              className="dca-hero-visual"
              aria-hidden="true"
            >
              <div className="dca-visual-grid" />

              <div className="dca-orbit dca-orbit-one" />
              <div className="dca-orbit dca-orbit-two" />
              <div className="dca-orbit dca-orbit-three" />

              <div className="dca-visual-node dca-node-one">
                <Code2 size={22} />
              </div>

              <div className="dca-visual-node dca-node-two">
                <BrainCircuit size={22} />
              </div>

              <div className="dca-visual-node dca-node-three">
                <Globe2 size={22} />
              </div>

              <div className="dca-visual-node dca-node-four">
                <Layers3 size={22} />
              </div>

              <div className="dca-visual-core">
                <Image
                  src="/images/logo.webp"
                  alt=""
                  width={100}
                  height={100}
                  className="dca-visual-logo"
                />
              </div>

              <div className="dca-visual-caption">
                TECHNOLOGY · INTELLIGENCE · INNOVATION
              </div>

            </div>

          </div>

          {/* Capabilities strip */}

          <div className="dca-capabilities">

            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="dca-capability"
                >
                  <Icon size={21} strokeWidth={1.6} />
                  <span>{item.title}</span>
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* =====================================
          WHO WE ARE
      ====================================== */}

      <section className="dca-section">
        <div className="dca-container dca-story-grid">

          <div className="dca-story-content">

            <div className="dca-label">
              <span />
              WHO WE ARE
            </div>

            <h2>
              Technology
              <span> with purpose.</span>
            </h2>

            <p>
              DevCore System is a technology-driven
              software development company focused on
              creating meaningful digital solutions for
              modern businesses.
            </p>

            <p>
              Our approach combines software engineering,
              artificial intelligence, modern design and
              business understanding. We focus on building
              solutions that are not only visually
              compelling, but also reliable, adaptable
              and efficient.
            </p>

            <p>
              From an initial concept to a complete digital
              product, our objective is to simplify
              complexity and help businesses move forward
              with confidence.
            </p>

          </div>

          <div className="dca-expertise-panel">

            <div className="dca-panel-top">
              <div className="dca-icon-box">
                <Layers3 size={23} />
              </div>

              <span>OUR CORE CAPABILITIES</span>
            </div>

            <h3>Built around your ambitions.</h3>

            <div className="dca-expertise-list">

              {expertise.map((item) => (
                <div key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </div>
              ))}

            </div>

            <Link
              href="/services"
              className="dca-text-link"
            >
              Discover our expertise
              <ArrowUpRight size={16} />
            </Link>

          </div>

        </div>
      </section>

      {/* =====================================
          MISSION & VISION
      ====================================== */}

      <section className="dca-section dca-mv-section">
        <div className="dca-container">

          <div className="dca-section-heading">
            <div className="dca-label">
              <span />
              OUR DIRECTION
            </div>

            <h2>
              Purpose today.
              <span> Possibilities tomorrow.</span>
            </h2>
          </div>

          <div className="dca-mv-grid">

            <article className="dca-mv-card">

              <span className="dca-card-number">
                01 / MISSION
              </span>

              <div className="dca-icon-box">
                <Target size={25} />
              </div>

              <h3>Our Mission</h3>

              <p>
                To empower businesses through intelligent,
                reliable and scalable technology that
                simplifies operations, solves real-world
                challenges and creates lasting value.
              </p>

              <Target
                className="dca-mv-watermark"
                aria-hidden="true"
              />

            </article>

            <article className="dca-mv-card">

              <span className="dca-card-number">
                02 / VISION
              </span>

              <div className="dca-icon-box">
                <Eye size={25} />
              </div>

              <h3>Our Vision</h3>

              <p>
                To become a trusted technology partner
                for businesses worldwide, shaping a
                smarter digital future through innovation,
                engineering excellence and responsible
                technology.
              </p>

              <Eye
                className="dca-mv-watermark"
                aria-hidden="true"
              />

            </article>

          </div>

        </div>
      </section>

      {/* =====================================
          CORE VALUES
      ====================================== */}

      <section className="dca-section">
        <div className="dca-container">

          <div className="dca-section-heading">

            <div className="dca-label">
              <span />
              WHAT DRIVES US
            </div>

            <h2>
              Principles that
              <span> define us.</span>
            </h2>

            <p>
              The values behind our engineering,
              decisions and professional relationships.
            </p>

          </div>

          <div className="dca-values-grid">

            {values.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="dca-value-card"
                  key={item.number}
                >

                  <div className="dca-value-top">

                    <div className="dca-icon-box">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>

                    <span>{item.number}</span>

                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </article>
              );
            })}

          </div>

        </div>
      </section>

      {/* =====================================
          ENGINEERING APPROACH
      ====================================== */}

      <section className="dca-section dca-approach-section">
        <div className="dca-container">

          <div className="dca-section-heading">

            <div className="dca-label">
              <span />
              HOW WE THINK
            </div>

            <h2>
              From complexity
              <span> to clarity.</span>
            </h2>

            <p>
              A thoughtful engineering approach
              built around real business needs.
            </p>

          </div>

          <div className="dca-approach-grid">

            {approach.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  className="dca-approach-card"
                  key={item.title}
                >

                  <div className="dca-approach-top">

                    <div className="dca-icon-box">
                      <Icon size={23} />
                    </div>

                    <span>
                      STEP / 0{index + 1}
                    </span>

                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </article>
              );
            })}

          </div>

        </div>
      </section>

      {/* =====================================
          GLOBAL PERSPECTIVE
      ====================================== */}

      <section className="dca-section">
        <div className="dca-container">

          <div className="dca-global-panel">

            <div className="dca-global-content">

              <div className="dca-label">
                <span />
                WITHOUT BOUNDARIES
              </div>

              <h2>
                Based in Pakistan.
                <span> Built for the world.</span>
              </h2>

              <p>
                We embrace a global perspective,
                modern engineering standards and
                collaborative development practices
                to support businesses wherever they
                operate.
              </p>

              <Link
                href="/#consultation"
                className="dca-text-link"
              >
                Connect with our team
                <ArrowUpRight size={16} />
              </Link>

            </div>

            <div
              className="dca-global-visual"
              aria-hidden="true"
            >
              <div className="dca-global-ring" />
              <div className="dca-global-ring" />
              <div className="dca-global-ring" />

              <Globe2
                size={150}
                strokeWidth={0.65}
              />

              <span className="dca-global-dot" />
            </div>

          </div>

        </div>
      </section>

      {/* =====================================
          FINAL CTA
      ====================================== */}

      <section className="dca-final-section">
        <div className="dca-container">

          <div className="dca-final-cta">

            <div>

              <div className="dca-label">
                <span />
                THE NEXT CHAPTER
              </div>

              <h2>
                Let&apos;s build
                <span> what&apos;s next.</span>
              </h2>

              <p>
                Your ambition. Our engineering.
                Endless possibilities.
              </p>

            </div>

            <Link
              href="/#consultation"
              className="dca-primary-button"
            >
              Start a Project
              <ArrowUpRight size={18} />
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
}