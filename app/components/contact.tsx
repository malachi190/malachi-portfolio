import Link from "next/link";
import CopyEmailButton from "./copy-email-button";
import Icon from "./ui-icon";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/malachi190" },
  { label: "LinkedIn", href: "https://linkedin.com/in/malachi-okpleya" },
];

export default function Contact({ email }: { email: string }) {
  return (
    <section className="contact-section band band-cobalt" id="contact" aria-labelledby="contact-title">
      <div className="band-inner contact-content">
        <h2 className="contact-title type-heading-lg" id="contact-title">Let&apos;s work together</h2>
        <div className="contact-email-row">
          <a className="contact-email" href={`mailto:${email}`}>{email}</a>
          <CopyEmailButton email={email} />
        </div>
        <p className="contact-availability">
          <span className="contact-status-dot" aria-hidden="true" />
          Available for Backend and Fullstack roles
        </p>
        <nav className="contact-links" aria-label="Contact and profiles">
          <a className="contact-text-link" href="/resume.pdf" target="_blank" rel="noopener">Resume <Icon name="arrow-up-right" /></a>
          <a className="contact-text-link" href="/resume.pdf" download="Malachi-Backend-Engineer.pdf">Download <Icon name="download" /></a>
          {socialLinks.map((item) => (
            <Link className="contact-text-link" href={item.href} key={item.label} target="_blank" rel="noopener noreferrer">
              {item.label} <Icon name={item.label === "GitHub" ? "github" : "linkedin"} />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
