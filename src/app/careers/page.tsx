
import Link from "next/link";
import { createSEO } from "@/lib/seo";

import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import JobListings from "@/components/careers/JobListings";
import CareersForm from "@/components/careers/CareersForm";

import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Globe,
  TrendingUp,
} from "lucide-react";

import { jobs } from "@/data/jobs";

import "./careers.css";

export const metadata = createSEO({
  title: "Software Engineering & IT Careers in Lahore, Pakistan",
  description:
    "Explore software engineering, full-stack development, AI automation, Shopify development, digital marketing and business development career opportunities at DevCore System in Pakistan.",
  path: "/careers",
});

const values = [
  {
    icon: BrainCircuit,
    title: "Think Beyond",
    description:
      "Explore emerging technologies and solve meaningful challenges.",
  },
  {
    icon: Code2,
    title: "Build With Purpose",
    description:
      "Create digital products that deliver real business value.",
  },
  {
    icon: TrendingUp,
    title: "Keep Growing",
    description:
      "Develop your skills through continuous learning and innovation.",
  },
  {
    icon: Globe,
    title: "Global Mindset",
    description:
      "Bring fresh perspectives to technology and collaboration.",
  },
];

export default function CareersPage() {
  return (
    <main className="dcc-page">

      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ]}
      />

      {/* HERO */}

      <section className="dcc-hero">
        <div className="dcc-container">

          <nav
            className="dcc-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Careers</span>
          </nav>

          <div className="dcc-label">
            <i /> BUILD YOUR FUTURE
          </div>

          <h1>
            Great minds.
            <span>Greater possibilities.</span>
          </h1>

          <p>
            Join a technology-driven environment where
            curiosity, creativity and engineering come
            together to build what&apos;s next.
          </p>

          <a
            href="#open-positions"
            className="dcc-button"
          >
            Explore Opportunities
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>

        </div>
      </section>

      {/* COMPANY VALUES */}

      <section className="dcc-section">
        <div className="dcc-container">

          <div className="dcc-label">
            <i /> OUR MINDSET
          </div>

          <h2>
            More than work.
            <span> Meaningful impact.</span>
          </h2>

          <div className="dcc-values">

            {values.map((item) => (
              <article
                className="dcc-value"
                key={item.title}
              >
                <div className="dcc-icon">
                  <item.icon
                    size={23}
                    aria-hidden="true"
                  />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* CAREER OPPORTUNITIES */}

      <section
        className="dcc-section"
        id="open-positions"
      >
        <div className="dcc-container">

          <div className="dcc-label">
            <i /> CAREER OPPORTUNITIES
          </div>

          <h2>
            Find your <span>next challenge.</span>
          </h2>

          <JobListings jobs={jobs} />

        </div>
      </section>

      {/* APPLICATION FORM */}

      <section
        className="dcc-section"
        id="apply"
      >
        <div className="dcc-container">

          <div className="dcc-application">

            <div className="dcc-application-copy">

              <div className="dcc-label">
                <i /> YOUR NEXT MOVE
              </div>

              <h2>
                Let&apos;s build
                <span> the future together.</span>
              </h2>

              <p>
                Tell us about yourself, share your
                expertise and submit your CV.
                We will review your profile for
                relevant opportunities.
              </p>

            </div>

            <CareersForm jobs={jobs} />

          </div>
        </div>
      </section>

    </main>
  );
}
