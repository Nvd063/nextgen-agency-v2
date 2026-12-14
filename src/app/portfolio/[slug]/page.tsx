import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createSEO } from "@/lib/seo";
import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
} from "lucide-react";

import { projects } from "@/data/projects";

import "../portfolio.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return {
      title: "Project Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return createSEO({
    title: `${project.title} - ${project.category} Portfolio`,

    description:
      `Explore ${project.title}, a ${project.category} portfolio reference featured by DevCore System.`,

    path: `/portfolio/${slug}`,

    image: project.image,
  });
}

export default function ProjectPage({
  params,
}: Props) {
  return (
    <Suspense
      fallback={
        <main
          className="dcp-page"
          style={{ minHeight: "70vh" }}
        />
      }
    >
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({
  params,
}: Props) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  const related = projects
    .filter((item) => item.id !== project.id)
    .slice(0, 3);

  return (
    <main className="dcp-page">

      <section className="dcp-hero">
        <div className="dcp-container">

          <nav
            className="dcp-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/portfolio">Portfolio</Link>
            <span>/</span>
            <span>{project.title}</span>
          </nav>

          <div className="dcp-label">
            <i /> PROJECT SHOWCASE
          </div>

          <h1>{project.title}</h1>

          <p>{project.description}</p>

          <div className="dcp-detail-actions">

            <Link
              href="/portfolio"
              className="dcp-secondary"
            >
              <ArrowLeft size={16} />
              All Projects
            </Link>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dcp-primary"
              >
                Visit Live Website
                <ArrowUpRight size={17} />
              </a>
            )}

          </div>

          <div className="dcp-detail-preview">

            <div className="dcp-browser">
              <div className="dcp-dots">
                <i /><i /><i />
              </div>
              <span>{project.title}</span>
              <Globe size={14} />
            </div>

            <div className="dcp-detail-image">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 1180px"
                loading="eager"
              />
            </div>

          </div>

          <div className="dcp-project-info">

            <div>
              <span>PROJECT</span>
              <strong>{project.title}</strong>
            </div>

            <div>
              <span>CATEGORY</span>
              <strong>{project.category}</strong>
            </div>

            <div>
              <span>COLLECTION</span>
              <strong>Digital Reference</strong>
            </div>

          </div>

        </div>
      </section>

      <section className="dcp-showcase">
        <div className="dcp-container">

          <div className="dcp-label">
            <i /> EXPLORE MORE
          </div>

          <h2 className="dcp-heading">
            More <span>digital experiences.</span>
          </h2>

          <div className="dcp-grid">

            {related.map((item) => (
              <Link
                key={item.id}
                href={`/portfolio/${item.slug}`}
                className="dcp-card"
              >

                <div className="dcp-image">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </div>

                <div className="dcp-card-content">
                  <span className="dcp-category">
                    {item.category}
                  </span>
                  <h3>{item.title}</h3>
                </div>

              </Link>
            ))}

          </div>

        </div>
      </section>

      <section className="dcp-container">

        <div className="dcp-cta">
          <div>
            <h2>Have a project in mind?</h2>
            <p>
              Let's turn your vision into a digital solution.
            </p>
          </div>

          <Link
            href="/#consultation"
            className="dcp-primary"
          >
            Start a Project
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </section>

    </main>
  );
}