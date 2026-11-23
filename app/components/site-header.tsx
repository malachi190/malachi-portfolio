import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Notes", href: "/notes" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="site-name" href="/" aria-label="Malachi, home">
        <Image
          className="site-logo-image"
          src="/logo-white.png"
          alt="Malachi"
          width={2000}
          height={2000}
          priority
        />
      </Link>
      <nav className="primary-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <Link className="nav-link" href={item.href} key={item.label}>
            {item.label}
            <span aria-hidden="true" className="link-arrow">↗</span>
          </Link>
        ))}
        <Link className="nav-contact" href="/#contact">Let’s talk <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
  );
}
