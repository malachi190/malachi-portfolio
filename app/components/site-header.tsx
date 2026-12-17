import Link from "next/link";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Stack", href: "/#stack" },
  { label: "Experience", href: "/#experience" },
  { label: "Notes", href: "/notes" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Malachi Okpleya, home">
        <span className="wordmark-mark" aria-hidden="true" />
        Malachi Okpleya
      </Link>
      <nav className="site-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <Link className="site-nav-link" href={item.href} key={item.label}>
            {item.label}
          </Link>
        ))}
        <a className="site-nav-resume" href="/resume.pdf" target="_blank" rel="noopener">
          Resume
        </a>
      </nav>
    </header>
  );
}
