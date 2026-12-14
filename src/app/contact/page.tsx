import type { Metadata } from "next";
import Link from "next/link";
import OfficeLocation from "@/components/contact/OfficeLocation";
import { createSEO } from "@/lib/seo";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata = createSEO({
  title: "Contact DevCore System | IT Company in Gulberg, Lahore",
  description:
    "Contact DevCore System at 34-S Main Boulevard, Gulberg II, Lahore, Pakistan, for professional web development, software engineering, AI automation, mobile apps and IT consulting services.",
  path: "/contact",
});
import {
  ArrowUpRight,
  Mail,
  Globe2,
  Clock3,
  BriefcaseBusiness,
  MessageSquare,
} from "lucide-react";

import ContactForm from "@/components/contact/ContactForm";

import "./contact.css";

export default function ContactPage() {
  return (
    <main className="dccn-page">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <section className="dccn-hero">
        <div className="dccn-container">
          <div className="dccn-label">
            <i /> CONNECT WITH US
          </div>

          <h1>
            Great things begin
            <br />
            with a <span>conversation.</span>
          </h1>

          <p>
            Have a project, a question or a new idea? Let's explore what we can
            build together.
          </p>
        </div>
      </section>

      <section className="dccn-main">
        <div className="dccn-container dccn-grid">
          <div className="dccn-information">
            <div className="dccn-label">
              <i /> GET IN TOUCH
            </div>

            <h2>
              Let's make
              <br />
              <span>something happen.</span>
            </h2>

            <p className="dccn-intro">
              From initial consultation to complete digital transformation,
              we're here to help.
            </p>

            <div className="dccn-info-list">
              <div className="dccn-info-item">
                <div className="dccn-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <h3>General Inquiries</h3>
                  <p>Send us a message using the contact form.</p>
                </div>
              </div>

              <div className="dccn-info-item">
                <div className="dccn-icon">
                  <Globe2 size={20} />
                </div>
                <div>
                  <h3>Global Operations</h3>
                  <p>Based in Pakistan. Serving worldwide.</p>
                </div>
              </div>

              <div className="dccn-info-item">
                <div className="dccn-icon">
                  <Clock3 size={20} />
                </div>
                <div>
                  <h3>Response Time</h3>
                  <p>We aim to respond within one business day.</p>
                </div>
              </div>
            </div>

            <div className="dccn-quick-links">
              <Link href="/careers">
                <BriefcaseBusiness size={19} />
                <div>
                  <strong>Career opportunities</strong>
                  <small>Explore available positions</small>
                </div>
                <ArrowUpRight size={16} />
              </Link>

              <Link href="/#consultation">
                <MessageSquare size={19} />
                <div>
                  <strong>Start a project</strong>
                  <small>Discuss your requirements</small>
                </div>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
      <OfficeLocation />
    </main>
  );
}
