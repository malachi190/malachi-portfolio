import Image from "next/image";
import Contact from "./components/contact";
import Experience from "./components/experience";
import Hero from "./components/hero";
import LatestNotes from "./notes/components/latest-notes";
import SelectedWork from "./components/selected-work";
import SiteFooter from "./components/site-footer";
import Stack from "./components/stack";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Notes", href: "/notes" },
  { label: "Contact", href: "/#contact" },
];

export default function Home() {
  return (
    <div className="page-shell" id="top">
      <header className="site-header">
        <a className="site-name" href="/" aria-label="Malachi, home">
          <Image
            className="site-logo-image"
            src="/logo-parchment.png"
            alt="Malachi"
            width={2000}
            height={2000}
            priority
          />
        </a>
        <nav className="primary-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a className="nav-link" href={item.href} key={item.label}>
              {item.label}
              <span aria-hidden="true" className="link-arrow">→</span>
            </a>
          ))}
        </nav>
      </header>
      <main>
        <Hero />
        <SelectedWork />
        <Experience />
        <Stack />
        <LatestNotes />
        <Contact email="malachiokpleya@gmail.com" />
      </main>
      <SiteFooter />
    </div>
  );
}
