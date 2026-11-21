import { getNotes } from "../notes/notes";
import { absoluteSiteUrl } from "../site-url";

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const notes = await getNotes();
  const feedUrl = absoluteSiteUrl("/rss.xml");
  const items = notes.map((note) => {
    const url = absoluteSiteUrl(`/notes/${note.slug}`);
    return `
      <item>
        <title>${escapeXml(note.title)}</title>
        <link>${escapeXml(url)}</link>
        <guid isPermaLink="true">${escapeXml(url)}</guid>
        <pubDate>${new Date(note.date).toUTCString()}</pubDate>
        <description>${escapeXml(note.summary)}</description>
        ${note.tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join("\n        ")}
      </item>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Notes — Malachi</title>
    <link>${escapeXml(absoluteSiteUrl("/notes"))}</link>
    <description>Notes on what I’m learning and building.</description>
    <language>en</language>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
