import CopyEmailButton from "./copy-email-button";
import Icon from "./ui-icon";

const links = [
  { label: "GitHub", href: "https://github.com/malachi190", icon: "github" as const },
  { label: "LinkedIn", href: "https://linkedin.com/in/malachi-okpleya", icon: "linkedin" as const },
];

export default function Contact({ email }: { email: string }) {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <h2 className="contact-title" id="contact-title">Hiring a backend engineer?</h2>
        <div className="contact-email-row">
          <a className="contact-email" href={`mailto:${email}`}>{email}</a>
          <CopyEmailButton email={email} />
        </div>
        <nav className="contact-links" aria-label="Profiles and resume">
          {links.map((link) => (
            <a className="text-link" href={link.href} key={link.label} target="_blank" rel="noopener noreferrer">
              <Icon name={link.icon} /> {link.label}
            </a>
          ))}
          <a className="text-link" href="/resume.pdf" download="Malachi-Okpleya-Resume.pdf">
            <Icon name="download" /> Resume (PDF)
          </a>
        </nav>
      </div>
    </section>
  );
}
