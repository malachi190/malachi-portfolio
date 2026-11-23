import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNotes } from "../notes/notes";
import NoteEditor from "./note-editor";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";

export const metadata: Metadata = {
  title: "Write a Note",
  robots: { index: false, follow: false },
};

export default async function WritePage() {
  if (process.env.NODE_ENV === "production") notFound();
  const notes = await getNotes();
  return (
    <div className="page-shell write-page" id="top">
      <SiteHeader />
      <header className="write-heading">
        <p className="section-label">Local editor</p>
        <h1 className="write-title">WRITE A NOTE</h1>
      </header>
      <NoteEditor notes={notes} />
      <SiteFooter />
    </div>
  );
}
