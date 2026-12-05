import Link from "next/link";
import Icon from "./ui-icon";

const footerLinks = [
  { label: "GitHub", href: "https://github.com/malachi190", icon: "github" as const },
  { label: "LinkedIn", href: "https://linkedin.com/in/malachi-okpleya", icon: "linkedin" as const },
  { label: "RSS", href: "/rss.xml" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer band band-navy">
      <div className="band-inner site-footer-inner">
        <p className="footer-wordmark type-body-sm">Malachi / Backend Engineer</p>
        <p className="footer-year type-body-sm">© {new Date().getFullYear()}</p>
        <nav className="footer-links" aria-label="Footer links">
          {footerLinks.map((item) => (
            <Link href={item.href} key={item.label} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}>
              {item.label}
              {item.icon && <Icon name={item.icon} />}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
