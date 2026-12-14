import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { createSEO } from "@/lib/seo";
import { serviceSEO } from "@/data/service-seo";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Code2,
  Smartphone,
  BrainCircuit,
  ShoppingBag,
  Layers3,
  Cloud,
  CheckCircle2,
  Target,
  Workflow,
  ShieldCheck,
  Zap,
} from "lucide-react";

import { services } from "@/data/services";
import "../services.css";

const icons = {
  web: Code2,
  mobile: Smartphone,
  ai: BrainCircuit,
  commerce: ShoppingBag,
  software: Layers3,
  cloud: Cloud,
};

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const service = services.find(
    (item) => item.slug === slug
  );

  if (!service) {
    return {
      title: "Service Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const seo = serviceSEO[slug];

  const fallbackTitle = slug
    .split("-")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");

  return createSEO({
    title:
      seo?.title ||
      `${fallbackTitle} Services`,

    description:
      seo?.description ||
      `Explore professional ${fallbackTitle.toLowerCase()} solutions from DevCore System in Lahore, Pakistan.`,

    path: `/services/${slug}`,
  });
}

const process = [
  {
    title: "Discovery",
    description: "Understand your requirements, goals and business challenges.",
    icon: Target,
  },
  {
    title: "Architecture",
    description: "Define the right technology and implementation strategy.",
    icon: Workflow,
  },
  {
    title: "Development",
    description: "Engineer, integrate and test your solution.",
    icon: ShieldCheck,
  },
  {
    title: "Deployment",
    description: "Launch, optimize and prepare your solution for growth.",
    icon: Zap,
  },
];

export default function ServiceDetailPage({ params }: Props) {
  return (
    <Suspense
      fallback={<main className="dcs-page" style={{ minHeight: "70vh" }} />}
    >
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({ params }: Props) {
  const { slug } = await params;

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const Icon = icons[service.icon as keyof typeof icons];

  const relatedServices = services
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <main className="dcs-page">
      {/* SERVICE HERO */}

      <section className="dcs-hero">
        <div className="dcs-container">
          <nav className="dcs-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/services">Services</Link>
            <span>/</span>
            <span aria-current="page">{service.title}</span>
          </nav>

          <div className="dcs-hero-grid">
            <div>
              <div className="dcs-label">
                <span />
                DEVCORE EXPERTISE / {service.id}
              </div>

              <h1>
                <span>{service.title}</span>
              </h1>

              <h2 className="dcs-detail-tagline">{service.tagline}</h2>

              <p className="dcs-hero-description">{service.overview}</p>

              <div className="dcs-actions">
                <Link href="/#consultation" className="dcs-button">
                  Discuss Your Project
                  <ArrowUpRight size={17} />
                </Link>

                <Link href="/services" className="dcs-outline-button">
                  <ArrowLeft size={15} />
                  All Services
                </Link>
              </div>
            </div>

            <div className="dcs-detail-visual" aria-hidden="true">
              <div className="dcs-detail-orbit" />
              <div className="dcs-detail-orbit" />
              <div className="dcs-detail-orbit" />

              <div className="dcs-detail-core">
                <Icon size={76} strokeWidth={1.2} />
              </div>

              <span className="dcs-detail-visual-label">
                ENGINEERED FOR THE FUTURE
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE CAPABILITIES */}

      <section className="dcs-section">
        <div className="dcs-container">
          <div className="dcs-heading">
            <div className="dcs-label">
              <span />
              OUR CAPABILITIES
            </div>

            <h2>
              What we
              <span> can build.</span>
            </h2>
          </div>

          <div className="dcs-detail-features">
            {service.features.map((feature, index) => (
              <article key={feature} className="dcs-detail-feature">
                <CheckCircle2 size={22} />

                <h3>{feature}</h3>

                <span>{String(index + 1).padStart(2, "0")}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY STACK */}

      <section className="dcs-section dcs-principles-section">
        <div className="dcs-container">
          <div className="dcs-heading">
            <div className="dcs-label">
              <span />
              TECHNOLOGY ECOSYSTEM
            </div>

            <h2>
              Modern tools.
              <span> Powerful solutions.</span>
            </h2>

            <p>
              Technologies selected according to project requirements,
              architecture and business objectives.
            </p>
          </div>

          <div className="dcs-stack-grid">
            {service.technologies.map((tech) => (
              <div key={tech} className="dcs-stack-item">
                <Code2 size={20} />
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROCESS */}

      <section className="dcs-section">
        <div className="dcs-container">
          <div className="dcs-heading">
            <div className="dcs-label">
              <span />
              OUR APPROACH
            </div>

            <h2>
              From concept
              <span> to execution.</span>
            </h2>
          </div>

          <div className="dcs-principles-grid">
            {process.map((item, index) => {
              const ProcessIcon = item.icon;

              return (
                <article key={item.title} className="dcs-principle">
                  <div className="dcs-card-top">
                    <ProcessIcon size={25} />
                    <span className="dcs-number">STEP / 0{index + 1}</span>
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}

      <section className="dcs-section">
        <div className="dcs-container">
          <div className="dcs-heading">
            <div className="dcs-label">
              <span />
              EXPLORE MORE
            </div>

            <h2>
              Connected
              <span> capabilities.</span>
            </h2>
          </div>

          <div className="dcs-related-grid">
            {relatedServices.map((item) => {
              const RelatedIcon = icons[item.icon as keyof typeof icons];

              return (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="dcs-related-card"
                >
                  <RelatedIcon size={25} />

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.tagline}</p>
                  </div>

                  <ArrowRight size={17} />
                </Link>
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
                LET'S WORK TOGETHER
              </div>

              <h2>
                Ready to build
                <span> something great?</span>
              </h2>

              <p>
                Discuss your {service.title.toLowerCase()} requirements with our
                team.
              </p>
            </div>

            <Link href="/#consultation" className="dcs-button">
              Start a Project
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
