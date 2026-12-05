import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getNotes } from "../notes";

export const runtime = "nodejs";
export const alt = "A cobalt Open Graph card with the note title and Malachi wordmark.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getNotes()).map(({ slug }) => ({ slug }));
}

async function getDesignTokens() {
  const css = await readFile(path.join(process.cwd(), "app", "globals.css"), "utf8");
  const read = (name: string) => {
    const value = css.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1]?.trim();
    if (!value) throw new Error(`Missing design token --${name} for Notes Open Graph image.`);
    return value;
  };

  const sizeValue = read("text-heading-lg");
  const clamp = sizeValue.match(/^clamp\((\d+(?:\.\d+)?)px,\s*(\d+(?:\.\d+)?)vw,\s*(\d+(?:\.\d+)?)px\)$/);
  const titleSize = clamp
    ? Math.max(Number(clamp[1]), Math.min((Number(clamp[2]) / 100) * size.width, Number(clamp[3])))
    : Number.parseFloat(sizeValue);

  return {
    cobalt: read("color-cobalt"),
    white: read("color-white"),
    padding: Number.parseFloat(read("space-8")),
    titleSize,
    labelSize: Number.parseFloat(read("text-label")),
  };
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = (await getNotes()).find((item) => item.slug === slug);
  if (!note) notFound();

  const fontFile = await readFile(path.join(process.cwd(), "assets", "fonts", "BricolageGrotesque-Bold.woff"));
  const fontData = fontFile.buffer.slice(fontFile.byteOffset, fontFile.byteOffset + fontFile.byteLength) as ArrayBuffer;
  const title = note.title.length > 110 ? `${note.title.slice(0, 107).trimEnd()}…` : note.title;
  const tokens = await getDesignTokens();

  return new ImageResponse(
    (
      <div style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: tokens.padding,
        backgroundColor: tokens.cobalt,
        color: tokens.white,
        fontFamily: "Bricolage Grotesque",
      }}>
        <div style={{ display: "flex", maxHeight: 420, overflow: "hidden", fontSize: tokens.titleSize, fontWeight: 700, lineHeight: 1.05 }}>{title}</div>
        <div style={{ display: "flex", fontSize: tokens.labelSize, fontWeight: 500 }}>Malachi / Backend Engineer</div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Bricolage Grotesque", data: fontData, weight: 700, style: "normal" }],
    },
  );
}
