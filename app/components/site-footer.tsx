import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <p className="section-label">© {new Date().getFullYear()} MALACHI AFEN OKPLEYA</p>
      <Link className="ghost-link" href="#top">BACK TO TOP <span aria-hidden="true" className="link-arrow">↑</span></Link>
    </footer>
  );
}
