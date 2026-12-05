import Link from "next/link";
import NotesFilter from "./components/notes-filter";
import { getNotes } from "./notes";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";

export default async function NotesPage() {
  const notes = await getNotes();
  return (
    <>
      <div className="notes-nav-band" id="top">
        <div className="band-inner">
          <SiteHeader />
        </div>
      </div>
      <main id="main-content" className="notes-page band band-chalk">
        <div className="band-inner">
          <header className="notes-heading">
            <h1 className="type-heading-lg">Notes</h1>
            {process.env.NODE_ENV !== "production" && (
              <Link className="notes-write-link" href="/write">Write a note</Link>
            )}
          </header>
          <NotesFilter notes={notes} allowDelete={process.env.NODE_ENV !== "production"} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
