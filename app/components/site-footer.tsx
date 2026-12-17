import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer-inner">
        <p>© {new Date().getFullYear()} Malachi Okpleya</p>
        <nav className="site-footer-links" aria-label="Footer">
          <Link href="/notes">Notes</Link>
          <Link href="/rss.xml">RSS</Link>
          <a href="https://github.com/malachi190" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/malachi-okpleya" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
      </div>
    </footer>
  );
}
