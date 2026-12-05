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
    <>
      <div className="notes-nav-band" id="top">
        <div className="band-inner">
          <SiteHeader />
        </div>
      </div>
      <main id="main-content" className="write-page band band-chalk">
        <div className="band-inner">
          <header className="write-heading">
            <h1 className="type-heading-lg">Write a note</h1>
          </header>
          <NoteEditor notes={notes} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
