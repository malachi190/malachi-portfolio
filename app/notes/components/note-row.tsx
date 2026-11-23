import Link from "next/link";
import { formatNoteDate, type Note } from "../note-shared";
import Icon from "../../components/ui-icon";

export default function NoteRow({ note, onDelete }: { note: Note; onDelete?: (note: Note) => void }) {
  return (
    <article className="note-row">
      <div className="note-meta">
        <time className="section-label" dateTime={note.date}>{formatNoteDate(note.date)}</time>
        <ul className="note-tags" aria-label="Note tags">
          {note.tags.map((tag) => <li className="section-label" key={tag}>{tag}</li>)}
        </ul>
      </div>
      <div className="note-copy">
        <div className="note-title-line">
          <h3 className="note-title"><Link href={`/notes/${note.slug}`}>{note.title}<Icon name="arrow-up-right" /></Link></h3>
          {onDelete && <button className="ghost-link note-delete-button" onClick={() => onDelete(note)} type="button">DELETE</button>}
        </div>
        <p className="note-summary">{note.summary}</p>
      </div>
    </article>
  );
}
