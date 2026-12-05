import SiteHeader from "./site-header";
import HeroDiagram from "./hero-diagram";
import Icon from "./ui-icon";

export default function Hero() {
  return (
    <section className="hero band band-cobalt" id="top" aria-labelledby="hero-title">
      <div className="band-inner hero-inner">
        <SiteHeader />
        <div className="hero-layout">
          <div className="hero-content">
            <h1 className="hero-title type-display" id="hero-title">
              <span>I build the backend</span>
              <span>your product</span>
              <span>runs on.</span>
            </h1>
            <p className="hero-description">
              Backend engineer working in TypeScript, PHP and Go.
            </p>
            <p className="hero-status">
              <span className="hero-status-dot" aria-hidden="true" />
              Available for Backend and Fullstack roles
            </p>
            <div className="hero-actions">
              <a className="hero-button hero-button-primary" href="/#work">
                View work <Icon name="arrow-down" />
              </a>
              <a className="hero-button hero-button-outline" href="/resume.pdf" target="_blank" rel="noopener">
                Download resume <Icon name="download" />
              </a>
            </div>
          </div>
          <HeroDiagram />
        </div>
      </div>
    </section>
  );
}
