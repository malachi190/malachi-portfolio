import Link from "next/link";
import { getNotes } from "../notes";
import NoteRow from "./note-row";

export default async function LatestNotes() {
  const notes = (await getNotes()).slice(0, 3);
  if (notes.length === 0) return null;

  return (
    <section className="latest-notes" aria-labelledby="latest-notes-title">
      <div className="latest-notes-heading">
        <h2 className="section-label section-heading" id="latest-notes-title">Latest Notes</h2>
        <Link className="ghost-link" href="/notes">ALL NOTES <span aria-hidden="true" className="link-arrow">↗</span></Link>
      </div>
      <div className="note-list">
        {notes.map((note) => <NoteRow key={note.slug} note={note} />)}
      </div>
    </section>
  );
}
