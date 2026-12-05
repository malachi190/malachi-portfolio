"use client";

import { useState } from "react";
import Link from "next/link";
import type { Note, NoteTag } from "../note-shared";
import NoteRow from "./note-row";

const filters: { label: string; value: NoteTag | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Learning", value: "learning" },
  { label: "Building", value: "building" },
];

export default function NotesFilter({ notes, allowDelete }: { notes: Note[]; allowDelete: boolean }) {
  const [active, setActive] = useState<NoteTag | "all">("all");
  const [allNotes, setAllNotes] = useState(notes);
  const [error, setError] = useState("");
  const visibleNotes = active === "all" ? allNotes : allNotes.filter((note) => note.tags.includes(active));

  async function deleteNote(note: Note) {
    if (!window.confirm(`Delete “${note.title}” permanently? This removes ${note.slug}.mdx from content/notes.`)) return;
    setError("");
    try {
      const response = await fetch("/api/write/notes", {
        method: "DELETE",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ slug: note.slug }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error === "Log in before deleting a note."
          ? "Log in to the local editor before deleting notes."
          : result.error ?? "The note could not be deleted.");
        return;
      }
      setAllNotes((current) => current.filter((item) => item.slug !== note.slug));
    } catch {
      setError("The delete request failed. Check the local development server and try again.");
    }
  }

  return (
    <>
      <div className="note-filters" role="group" aria-label="Filter notes">
        {filters.map((filter) => (
          <button
            aria-pressed={active === filter.value}
            className={`note-filter${active === filter.value ? " is-active" : ""}`}
            key={filter.value}
            onClick={() => setActive(filter.value)}
            type="button"
          >
            {filter.label}
          </button>
        ))}
      </div>
      {error && (
        <p className="note-delete-message" role="alert">
          {error} {error.startsWith("Log in") && <Link className="ghost-link" href="/write">Write a note</Link>}
        </p>
      )}
      <div className="note-list" aria-live="polite">
        {visibleNotes.length > 0
          ? visibleNotes.map((note) => <NoteRow key={note.slug} note={note} onDelete={allowDelete ? deleteNote : undefined} />)
          : <p className="notes-empty type-body">
              {allNotes.length === 0 ? "No notes yet. Check back soon." : `No ${active} notes yet.`}
            </p>}
      </div>
    </>
  );
}
