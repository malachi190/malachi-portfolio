import Link from "next/link";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Notes", href: "/notes" },
  { label: "Contact", href: "/#contact" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="site-name" href="/" aria-label="Malachi, home">
        <span>Malachi</span>
        <span className="site-name-separator" aria-hidden="true">/</span>
        <span>Backend Engineer</span>
      </Link>
      <nav className="primary-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <Link className="nav-link" href={item.href} key={item.label}>
            {item.label}
          </Link>
        ))}
        <Link className="nav-resume" href="/resume.pdf" target="_blank" rel="noopener">
          Resume
        </Link>
      </nav>
    </header>
  );
}
