import Link from "next/link";
import NotesFilter from "./components/notes-filter";
import { getNotes } from "./notes";

export default async function NotesPage() {
  const notes = await getNotes();
  return (
    <div className="page-shell notes-page">
      <header className="notes-heading">
        <p className="section-label">Notes</p>
        <h1 className="notes-page-title">LEARNING / BUILDING</h1>
        {process.env.NODE_ENV !== "production" && (
          <Link className="ghost-link" href="/write">WRITE A NOTE <span aria-hidden="true" className="link-arrow">→</span></Link>
        )}
      </header>
      <NotesFilter notes={notes} allowDelete={process.env.NODE_ENV !== "production"} />
    </div>
  );
}
