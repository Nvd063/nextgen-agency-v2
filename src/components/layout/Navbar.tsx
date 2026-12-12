"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", close);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={reduced ? false : { y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: reduced ? 0 : 0.8 }}
        className="dc-navbar"
      >
        <Link
          href="/"
          className="dc-brand"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/logo.webp"
            alt="DevCore System"
            width={48}
            height={48}
            className="dc-logo"
          />

          <span>
            DEVCORE
            <small>SYSTEM</small>
          </span>
        </Link>

        <nav className="dc-desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={pathname === link.href ? "active" : ""}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="dc-nav-actions">
          <a
            href="https://wa.me/923057200064"
            target="_blank"
            rel="noopener noreferrer"
            className="dc-talk"
          >
            Let&apos;s Talk
            <ArrowUpRight size={17} />
          </a>

          <button
            type="button"
            className="dc-menu-button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="dc-mobile-menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="dc-mobile-menu"
            aria-label="Mobile navigation"
            className="dc-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.3 }}
          >
            <div className="dc-menu-links">
              {links.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={reduced ? false : { y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: reduced ? 0 : index * 0.08 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                  >
                    <small>0{index + 1}</small>
                    {link.name}
                    <ArrowUpRight size={26} />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}