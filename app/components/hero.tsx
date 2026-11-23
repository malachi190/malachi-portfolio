"use client";

import { useEffect, useState } from "react";
import Icon from "./ui-icon";

const heroLinks: { label: string; href: string; target?: string }[] = [
  { label: "VIEW WORK", href: "/#work" },
  { label: "READ NOTES", href: "/notes" },
  { label: "RESUME", href: "/resume.pdf", target: "_blank" },
];

export default function Hero() {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 48);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-circles" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="hero-sphere-orbit" aria-hidden="true">
        <div className="hero-sphere" />
      </div>

      <div className="hero-content">
        <h1 className="hero-title" id="hero-title">
          <span>Malachi<span className="hero-slash">/</span></span>
          <span>Backend<span className="hero-slash">/</span></span>
          <span>Engineer</span>
        </h1>
        <nav className="hero-links" aria-label="Explore the portfolio">
          {heroLinks.map((link) => (
            <a className={`hero-action ${link.label === "VIEW WORK" ? "hero-action-primary" : link.label === "READ NOTES" ? "hero-action-soft" : "hero-action-link"}`} href={link.href} key={link.label} target={link.target} rel={link.target ? "noopener" : undefined}>
              {link.label}
              <Icon name="arrow-up-right" />
            </a>
          ))}
        </nav>
      </div>

      <a
        className={`scroll-indicator${hasScrolled ? " is-hidden" : ""}`}
        href="/#work"
        aria-hidden={hasScrolled}
        tabIndex={hasScrolled ? -1 : 0}
      >
        SCROLL <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
