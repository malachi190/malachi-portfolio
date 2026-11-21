import Link from "next/link";
import CopyEmailButton from "./copy-email-button";

const socialLinks = [
  { label: "GITHUB", href: "https://github.com/malachi190" },
  { label: "LINKEDIN", href: "https://linkedin.com/in/malachi-okpleya" },
];

export default function Contact({ email }: { email: string }) {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-circles" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="contact-content">
        <h2 className="contact-title" id="contact-title">LET’S WORK TOGETHER</h2>
        <div className="contact-email-row">
          <a className="contact-email" href={`mailto:${email}`}>{email}</a>
          <CopyEmailButton email={email} />
        </div>
        <p className="contact-availability">Available for Backend and Fullstack roles</p>
        <nav className="contact-links" aria-label="Contact and profiles">
          <a className="ghost-link" href="/resume.pdf" target="_blank" rel="noopener">RESUME <span aria-hidden="true" className="link-arrow">→</span></a>
          <a className="ghost-link" href="/resume.pdf" download="Malachi-Backend-Engineer.pdf">DOWNLOAD <span aria-hidden="true" className="link-arrow">↓</span></a>
          {socialLinks.map((item) => (
            <Link className="ghost-link" href={item.href} key={item.label} target="_blank" rel="noopener noreferrer">
              {item.label} <span aria-hidden="true" className="link-arrow">→</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
