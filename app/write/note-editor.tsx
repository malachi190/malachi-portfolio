"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import type { Note } from "../notes/note-shared";

type SaveResult = { slug: string; path: string; url: string };

async function sendJson(url: string, body: unknown, method = "POST") {
  const response = await fetch(url, {
    method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error ?? "The request failed.");
  return result;
}

export default function NoteEditor({ notes }: { notes: Note[] }) {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<SaveResult | null>(null);
  const [existingNotes, setExistingNotes] = useState(notes);
  const [busy, setBusy] = useState(false);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await sendJson("/api/write/login", { password });
      setAuthenticated(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Login failed.");
    } finally {
      setBusy(false);
    }
  }

  async function saveNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setSaved(null);
    try {
      const result = await sendJson("/api/write/notes", { title, tags, summary, content });
      setSaved({ slug: result.slug, path: result.path, url: result.url });
      setExistingNotes((current) => [
        { slug: result.slug, date: result.date, title: title.trim(), tags: [...tags] as Note["tags"], summary: summary.trim() },
        ...current.filter((note) => note.slug !== result.slug),
      ]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The note could not be saved.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteNote(note: Note) {
    if (!window.confirm(`Delete “${note.title}” permanently? This removes ${note.slug}.mdx from content/notes.`)) return;
    setBusy(true);
    setError("");
    try {
      await sendJson("/api/write/notes", { slug: note.slug }, "DELETE");
      setExistingNotes((current) => current.filter((item) => item.slug !== note.slug));
      setSaved((current) => current?.slug === note.slug ? null : current);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The note could not be deleted.");
    } finally {
      setBusy(false);
    }
  }

  function toggleTag(tag: string) {
    setTags((current) => current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]);
  }

  if (!authenticated) {
    return (
      <form className="write-form" onSubmit={login}>
        <label className="write-field">
          <span className="section-label">Password</span>
          <input autoComplete="current-password" className="write-input" onChange={(event) => setPassword(event.target.value)} required type="password" value={password} />
        </label>
        {error && <p className="write-message" role="alert">{error}</p>}
        <button className="ghost-link write-button" disabled={busy} type="submit">{busy ? "CHECKING…" : "LOG IN"}<span aria-hidden="true" className="link-arrow">→</span></button>
      </form>
    );
  }

  return (
    <form className="write-form" onSubmit={saveNote}>
      <label className="write-field">
        <span className="section-label">Title</span>
        <input className="write-input" maxLength={160} onChange={(event) => setTitle(event.target.value)} required value={title} />
      </label>
      <fieldset className="write-tags">
        <legend className="section-label">Tags</legend>
        {(["learning", "building"] as const).map((tag) => (
          <label className="write-tag-option" key={tag}>
            <input checked={tags.includes(tag)} onChange={() => toggleTag(tag)} type="checkbox" value={tag} />
            <span className="section-label">{tag}</span>
          </label>
        ))}
      </fieldset>
      <label className="write-field">
        <span className="section-label">Summary</span>
        <input className="write-input" maxLength={280} onChange={(event) => setSummary(event.target.value)} required value={summary} />
      </label>
      <label className="write-field">
        <span className="section-label">MDX body</span>
        <textarea className="write-input write-textarea" onChange={(event) => setContent(event.target.value)} required value={content} />
      </label>
      {error && <p className="write-message" role="alert">{error}</p>}
      {saved && (
        <p className="write-message" role="status">
          Saved to <code>{saved.path}</code>. <Link className="ghost-link" href={saved.url}>OPEN NOTE <span aria-hidden="true" className="link-arrow">→</span></Link>
        </p>
      )}
      <button className="ghost-link write-button" disabled={busy} type="submit">{busy ? "SAVING…" : "SAVE NOTE"}<span aria-hidden="true" className="link-arrow">→</span></button>
      <section className="write-existing" aria-labelledby="write-existing-title">
        <h2 className="section-label" id="write-existing-title">Existing Notes</h2>
        {existingNotes.length ? (
          <ul className="write-existing-list">
            {existingNotes.map((note) => (
              <li className="write-existing-row" key={note.slug}>
                <span>{note.title}</span>
                <button className="ghost-link write-button write-delete-button" disabled={busy} onClick={() => void deleteNote(note)} type="button">DELETE</button>
              </li>
            ))}
          </ul>
        ) : <p className="write-message">No notes to delete.</p>}
      </section>
    </form>
  );
}
