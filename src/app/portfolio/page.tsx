import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import { projects } from "@/data/projects";
import "./portfolio.css";
import { createSEO } from "@/lib/seo";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata = createSEO({
  title: "Software Development Portfolio & Digital Projects",
  description:
    "Explore DevCore System's portfolio of web development, Shopify e-commerce, mobile applications, artificial intelligence, CRM, ERP and custom software projects across multiple industries.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <main className="dcp-page">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ]}
      />

      <section className="dcp-hero dcp-hero-compact">
        <div className="dcp-container">
          <nav className="dcp-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Portfolio</span>
          </nav>

          <div className="dcp-label">
            <i /> DIGITAL SHOWCASE
          </div>

          <h1>
            Technology in action.
            <span>Ideas without limits.</span>
          </h1>

          <p>
            Explore digital experiences across industries, platforms and modern
            technologies.
          </p>
        </div>
      </section>

      <section className="dcp-showcase">
        <div className="dcp-container">
          <PortfolioGrid projects={projects} />
        </div>
      </section>

      <section className="dcp-container">
        <div className="dcp-cta">
          <div>
            <div className="dcp-label">
              <i /> LET'S BUILD TOGETHER
            </div>

            <h2>Have something in mind?</h2>

            <p>Let's turn your next idea into a powerful digital experience.</p>
          </div>

          <Link href="/#consultation" className="dcp-primary">
            Start a Project
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
