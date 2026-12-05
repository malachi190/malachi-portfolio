import Link from "next/link";
import { getNotes } from "../notes";
import NoteRow from "./note-row";
import Icon from "../../components/ui-icon";

export default async function LatestNotes() {
  const notes = (await getNotes()).slice(0, 3);
  if (notes.length === 0) return null;

  return (
    <section className="latest-notes band band-chalk" aria-labelledby="latest-notes-title">
      <div className="band-inner">
        <div className="latest-notes-heading">
          <h2 className="type-heading-lg" id="latest-notes-title">Latest notes</h2>
          <Link className="note-text-link" href="/notes">All notes <Icon name="arrow-up-right" /></Link>
        </div>
        <div className="note-list">
          {notes.map((note) => <NoteRow key={note.slug} note={note} />)}
        </div>
      </div>
    </section>
  );
}
