import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  Globe2,
  Github,
  Linkedin,
  Instagram,
  Facebook,
} from "lucide-react";

const companyLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

const serviceLinks = [
  "Web Development",
  "Mobile App Development",
  "AI & Automation",
  "E-commerce Solutions",
  "Custom Software",
  "Cloud & DevOps",
];

const socialLinks = [
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: process.env.NEXT_PUBLIC_LINKEDIN_URL,
  },
  {
    name: "GitHub",
    icon: Github,
    href: process.env.NEXT_PUBLIC_GITHUB_URL,
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
  },
  {
    name: "Facebook",
    icon: Facebook,
    href: process.env.NEXT_PUBLIC_FACEBOOK_URL,
  },
];

export default function Footer() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

  return (
    <footer className="dc-footer">
      <div className="dc-footer-container">

        {/* Top CTA */}

        <div className="dc-footer-top">
          <div>
            <span className="dc-footer-kicker">
              ENGINEERING THE FUTURE
            </span>

            <h2>
              Great ideas deserve
              <span> great execution.</span>
            </h2>
          </div>

          <Link
            href="/#consultation"
            className="dc-footer-cta"
          >
            Let&apos;s Build Together
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Main footer */}

        <div className="dc-footer-grid">

          <div className="dc-footer-brand">
            <Link href="/" className="dc-footer-logo">
              <Image
                src="/images/logo/logo.webp"
                alt="DevCore System"
                width={180}
                height={55}
                className="dc-footer-logo-image"
              />
            </Link>

            <p>
              Building intelligent software, scalable
              digital solutions and meaningful
              technology experiences for businesses
              worldwide.
            </p>

            <div className="dc-footer-socials">
              {socialLinks
                .filter((social) => social.href)
                .map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
            </div>
          </div>

          <nav
            className="dc-footer-column"
            aria-label="Company links"
          >
            <h3>Company</h3>

            {companyLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                {link.name}
              </Link>
            ))}
          </nav>

          <nav
            className="dc-footer-column"
            aria-label="Services links"
          >
            <h3>Expertise</h3>

            {serviceLinks.map((service) => (
              <Link key={service} href="/services">
                {service}
              </Link>
            ))}
          </nav>

          <div className="dc-footer-column dc-footer-contact">
            <h3>Get in touch</h3>

            {email && (
              <a href={`mailto:${email}`}>
                <Mail size={15} />
                <span>{email}</span>
              </a>
            )}

            <div className="dc-footer-contact-item">
              <Globe2 size={15} />
              <span>Pakistan · Serving Worldwide</span>
            </div>

            <Link
              href="/#consultation"
              className="dc-footer-contact-link"
            >
              Start a conversation
              <ArrowUpRight size={14} />
            </Link>
          </div>

        </div>

        {/* Copyright */}

        <div className="dc-footer-bottom">
          <p>
            © {new Date().getFullYear()} DevCore System.
            All rights reserved.
          </p>

          <div className="dc-footer-legal">
            <Link href="/privacy-policy">
              Privacy Policy
            </Link>

            <Link href="/terms">
              Terms of Service
            </Link>
          </div>

          <a
            href="#top"
            className="dc-footer-back-top"
            aria-label="Back to top"
          >
            <ArrowUp size={15} />
          </a>
        </div>

      </div>
    </footer>
  );
}