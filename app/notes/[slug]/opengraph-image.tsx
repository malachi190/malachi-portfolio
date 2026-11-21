import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { formatNoteDate } from "../note-shared";
import { getNotes } from "../notes";

export const runtime = "nodejs";
export const alt = "A parchment Open Graph card for this note by Malachi.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getNotes()).map(({ slug }) => ({ slug }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = (await getNotes()).find((item) => item.slug === slug);
  if (!note) notFound();

  const fontFile = await readFile(path.join(process.cwd(), "assets", "fonts", "Montserrat-Regular.woff"));
  const fontData = fontFile.buffer.slice(fontFile.byteOffset, fontFile.byteOffset + fontFile.byteLength) as ArrayBuffer;
  const title = note.title.length > 110 ? `${note.title.slice(0, 107).trimEnd()}…` : note.title;

  return new ImageResponse(
    (
      <div style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 76,
        backgroundColor: "#e5e4e0",
        color: "#1d1d1d",
        fontFamily: "Montserrat",
      }}>
        <div style={{ display: "flex", fontSize: 20, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>NOTES</div>
        <div style={{ display: "flex", maxHeight: 360, overflow: "hidden", fontSize: 64, fontWeight: 400, lineHeight: 1.1, textTransform: "uppercase" }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #bfbebe", paddingTop: 20, fontSize: 20, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
          <span>{formatNoteDate(note.date)}</span>
          <span>{note.tags.join(" / ")}</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Montserrat", data: fontData, weight: 400, style: "normal" }],
    },
  );
}
