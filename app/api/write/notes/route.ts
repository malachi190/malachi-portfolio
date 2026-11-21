import { open, mkdir, unlink } from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { isValidWriteToken, writePassword, WRITE_COOKIE } from "../auth";

const allowedTags = new Set(["learning", "building"]);
const notesDirectory = path.join(process.cwd(), "content", "notes");

function slugFromTitle(title: string) {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function validText(value: unknown, maxLength: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.trim().length <= maxLength;
}

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") return new Response(null, { status: 404 });

  const password = writePassword();
  const cookieStore = await cookies();
  const token = cookieStore.get(WRITE_COOKIE)?.value ?? "";
  if (!isValidWriteToken(token, password)) {
    return NextResponse.json({ error: "Log in before saving a note." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a valid JSON request." }, { status: 400 });
  }

  const fields = body as { title?: unknown; tags?: unknown; summary?: unknown; content?: unknown } | null;
  const title = typeof fields?.title === "string" ? fields.title.trim() : "";
  const summary = typeof fields?.summary === "string" ? fields.summary.trim() : "";
  const content = typeof fields?.content === "string" ? fields.content.trim() : "";
  const tags = fields?.tags;
  const errors: string[] = [];

  if (!validText(title, 160)) errors.push("Title is required and must be 160 characters or fewer.");
  if (!validText(summary, 280)) errors.push("Summary is required and must be 280 characters or fewer.");
  if (!validText(content, 200_000)) errors.push("MDX body is required and must be 200,000 characters or fewer.");
  if (!Array.isArray(tags) || tags.length === 0 || tags.some((tag) => typeof tag !== "string" || !allowedTags.has(tag)) || new Set(tags).size !== tags.length) {
    errors.push("Select one or more valid tags: learning and/or building.");
  }

  const slug = slugFromTitle(title);
  if (!slug) errors.push("Title must include at least one letter or number to create a file name.");
  if (errors.length) return NextResponse.json({ error: errors.join(" ") }, { status: 400 });

  const date = new Date().toISOString();
  const filename = path.join(notesDirectory, `${slug}.mdx`);
  const frontmatterTags = (tags as string[]).map((tag) => `  - ${tag}`).join("\n");
  const fileContents = [
    "---",
    `title: ${JSON.stringify(title)}`,
    `date: ${JSON.stringify(date)}`,
    "tags:",
    frontmatterTags,
    `summary: ${JSON.stringify(summary)}`,
    "---",
    "",
    content,
    "",
  ].join("\n");

  try {
    await mkdir(notesDirectory, { recursive: true });
    const file = await open(filename, "wx");
    try {
      await file.writeFile(fileContents, "utf8");
    } catch (error) {
      await file.close();
      await unlink(filename).catch(() => undefined);
      throw error;
    }
    await file.close();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") {
      return NextResponse.json({ error: `A note already exists at content/notes/${slug}.mdx.` }, { status: 409 });
    }
    console.error("[write] Could not save note.", error);
    return NextResponse.json({ error: "The note could not be saved. Check the development server output." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, slug, date, path: `content/notes/${slug}.mdx`, url: `/notes/${slug}` });
}

export async function DELETE(request: Request) {
  if (process.env.NODE_ENV === "production") return new Response(null, { status: 404 });

  const password = writePassword();
  const cookieStore = await cookies();
  const token = cookieStore.get(WRITE_COOKIE)?.value ?? "";
  if (!isValidWriteToken(token, password)) {
    return NextResponse.json({ error: "Log in before deleting a note." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a valid JSON request." }, { status: 400 });
  }

  const slug = (body as { slug?: unknown } | null)?.slug;
  if (typeof slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return NextResponse.json({ error: "Choose a valid note to delete." }, { status: 400 });
  }

  try {
    await unlink(path.join(notesDirectory, `${slug}.mdx`));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return NextResponse.json({ error: "That note no longer exists." }, { status: 404 });
    }
    console.error(`[write] Could not delete note "${slug}".`, error);
    return NextResponse.json({ error: "The note could not be deleted. Check the development server output." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, path: `content/notes/${slug}.mdx` });
}
