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
    title: `${note.title}, Malachi Okpleya`,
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
    <>
      <div className="notes-nav-band" id="top">
        <div className="band-inner">
          <SiteHeader />
        </div>
      </div>
      <main id="main-content" className="note-page-band band band-chalk">
        <div className="band-inner">
          <article className="note-page">
            <header className="note-post-header">
              <div className="note-meta">
                <time className="type-label" dateTime={note.date}>{formatNoteDate(note.date)}</time>
                <time className="type-label note-post-time" dateTime={note.date}>{formatNoteTime(note.date)}</time>
                <ul className="note-tags" aria-label="Note tags">
                  {note.tags.map((tag) => <li className="note-tag type-label" key={tag}>{tag}</li>)}
                </ul>
              </div>
              <h1 className="note-post-title type-heading">{note.title}</h1>
              <p className="note-summary type-body-sm">{note.summary}</p>
            </header>
            <div className="note-content"><Content /></div>
            <footer className="note-post-footer">
              <ul className="note-tags" aria-label="Note tags">
                {note.tags.map((tag) => <li className="note-tag type-label" key={tag}>{tag}</li>)}
              </ul>
              <Link className="note-text-link" href={shareUrl} target="_blank" rel="noreferrer">Share on LinkedIn <Icon name="arrow-up-right" /></Link>
              <nav className="note-pagination" aria-label="More notes">
                {olderNote ? <Link className="note-text-link" href={`/notes/${olderNote.slug}`}>Previous: {olderNote.title}</Link> : <span />}
                {newerNote ? <Link className="note-text-link" href={`/notes/${newerNote.slug}`}>Next: {newerNote.title}</Link> : <span />}
              </nav>
            </footer>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
