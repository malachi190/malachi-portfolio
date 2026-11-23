import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatNoteDate, formatNoteTime } from "../note-shared";
import { getNotes, getRenderedNote } from "../notes";
import { absoluteSiteUrl } from "../../site-url";
import Icon from "../../components/ui-icon";
import SiteHeader from "../../components/site-header";
import SiteFooter from "../../components/site-footer";

export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getNotes()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const note = (await getNotes()).find((item) => item.slug === slug);
  if (!note) return {};

  const url = absoluteSiteUrl(`/notes/${slug}`);
  return {
    title: `${note.title} — Malachi`,
    description: note.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: note.title,
      description: note.summary,
      url,
      publishedTime: note.date,
      tags: note.tags,
    },
  };
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const rendered = await getRenderedNote(slug);
  if (!rendered) notFound();
  const { note, Content } = rendered;
  const notes = await getNotes();
  const noteIndex = notes.findIndex((item) => item.slug === slug);
  const newerNote = noteIndex > 0 ? notes[noteIndex - 1] : null;
  const olderNote = noteIndex >= 0 ? notes[noteIndex + 1] ?? null : null;
  const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(absoluteSiteUrl(`/notes/${slug}`))}`;

  return (
    <div className="page-shell note-page-shell" id="top">
      <SiteHeader />
      <article className="note-page">
        <header className="note-post-header">
          <div className="note-meta">
            <time className="section-label" dateTime={note.date}>{formatNoteDate(note.date)}</time>
            <time className="section-label note-post-time" dateTime={note.date}>{formatNoteTime(note.date)}</time>
            <ul className="note-tags" aria-label="Note tags">
              {note.tags.map((tag) => <li className="section-label" key={tag}>{tag}</li>)}
            </ul>
          </div>
          <h1 className="note-post-title">{note.title}</h1>
          <p className="note-summary">{note.summary}</p>
        </header>
        <div className="note-content"><Content /></div>
        <footer className="note-post-footer">
          <ul className="note-tags" aria-label="Note tags">
            {note.tags.map((tag) => <li className="section-label" key={tag}>{tag}</li>)}
          </ul>
          <Link className="ghost-link" href={shareUrl} target="_blank" rel="noreferrer">SHARE ON LINKEDIN <Icon name="arrow-up-right" /></Link>
          <nav className="note-pagination" aria-label="More notes">
            {olderNote ? <Link className="ghost-link" href={`/notes/${olderNote.slug}`}>← PREVIOUS: {olderNote.title}</Link> : <span />}
            {newerNote ? <Link className="ghost-link" href={`/notes/${newerNote.slug}`}>NEXT: {newerNote.title} <span aria-hidden="true" className="link-arrow">→</span></Link> : <span />}
          </nav>
        </footer>
      </article>
      <SiteFooter />
    </div>
  );
}
