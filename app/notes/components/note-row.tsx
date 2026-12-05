import Link from "next/link";
import { formatNoteDate, type Note } from "../note-shared";
import Icon from "../../components/ui-icon";

export default function NoteRow({ note, onDelete }: { note: Note; onDelete?: (note: Note) => void }) {
  return (
    <article className="note-card">
      <div className="note-meta">
        <time className="type-label" dateTime={note.date}>{formatNoteDate(note.date)}</time>
        <ul className="note-tags" aria-label="Note tags">
          {note.tags.map((tag) => <li className="note-tag type-label" key={tag}>{tag}</li>)}
        </ul>
      </div>
      <div className="note-copy">
        <div className="note-title-line">
          <h3 className="note-title type-heading-sm">
            <Link href={`/notes/${note.slug}`}>
              {note.title}<Icon name="arrow-up-right" />
            </Link>
          </h3>
          {onDelete && (
            <button className="note-delete-button" onClick={() => onDelete(note)} type="button">
              Delete
            </button>
          )}
        </div>
        <p className="note-summary type-body-sm">{note.summary}</p>
      </div>
    </article>
  );
}
