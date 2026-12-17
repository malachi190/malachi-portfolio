import Image from "next/image";
import Link from "next/link";
import Icon from "./ui-icon";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Image
        alt="Malachi Okpleya"
        className="hero-portrait"
        height={80}
        priority
        sizes="80px"
        src="/malachi-okpleya.jpg"
        width={80}
      />
      <h1 className="hero-title" id="hero-title">
        <span className="hero-line">I build the </span>
        <span className="hero-line">backend your </span>
        <span className="hero-line">product runs on.</span>
      </h1>

      <div className="hero-signal">
        <span className="hero-wire" aria-hidden="true">
          <span className="hero-packet" />
        </span>
        <p className="hero-status">
          <span className="status-light" aria-hidden="true" />
          Open to backend roles
        </p>
      </div>

      <div className="hero-foot">
        <p className="hero-lead">
          Backend engineer in Lagos, working mostly in Java and Spring Boot. Four years designing APIs,
          services and data models for real products, and the React front ends that sit on top of them.
        </p>
        <div className="hero-actions">
          <a className="button button-solid" href="#work">
            See the systems <Icon name="arrow-down" />
          </a>
          <a className="button button-line" href="/resume.pdf" target="_blank" rel="noopener">
            Resume <Icon name="download" />
          </a>
          <Link className="button button-line" href="/notes">
            View my notes <Icon name="notes" />
          </Link>
        </div>
      </div>
    </section>
  );
}
