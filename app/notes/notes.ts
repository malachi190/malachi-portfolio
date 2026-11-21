import { compile, run } from "@mdx-js/mdx";
import matter from "gray-matter";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { Note, NoteTag } from "./note-shared";

const notesDirectory = path.join(process.cwd(), "content", "notes");
const validTags = new Set<NoteTag>(["learning", "building"]);

function parseNote(slug: string, data: unknown, source: string): Note | null {
  const frontmatter = data as Record<string, unknown> | null;
  const invalid: string[] = [];
  const yamlBlock = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1] ?? "";
  const rawDate = yamlBlock.match(/^date:\s*(.*?)\s*$/m)?.[1] ?? "";
  const dateValue = rawDate.replace(/^(?:"(.*)"|'(.*)')$/, (_match, doubleQuoted, singleQuoted) => doubleQuoted ?? singleQuoted);
  const isoDateTime = dateValue.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(Z|[+-](\d{2}):(\d{2}))$/);

  if (!frontmatter || typeof frontmatter !== "object") {
    invalid.push("frontmatter");
  } else {
    if (typeof frontmatter.title !== "string" || !frontmatter.title.trim()) invalid.push("title");
    if (typeof frontmatter.summary !== "string" || !frontmatter.summary.trim()) invalid.push("summary");
    const parsedDate = isoDateTime ? new Date(dateValue) : null;
    const datePartsValid = Boolean(isoDateTime)
      && Number(isoDateTime![2]) >= 1 && Number(isoDateTime![2]) <= 12
      && Number(isoDateTime![3]) >= 1 && Number(isoDateTime![3]) <= 31
      && Number(isoDateTime![4]) <= 23 && Number(isoDateTime![5]) <= 59 && Number(isoDateTime![6]) <= 59
      && (!isoDateTime![8] || (Number(isoDateTime![8]) <= 23 && Number(isoDateTime![9]) <= 59));
    const calendarDateValid = isoDateTime && datePartsValid
      && new Date(Date.UTC(Number(isoDateTime[1]), Number(isoDateTime[2]) - 1, Number(isoDateTime[3]))).toISOString().slice(0, 10) === `${isoDateTime[1]}-${isoDateTime[2]}-${isoDateTime[3]}`;
    if (!parsedDate || Number.isNaN(parsedDate.getTime()) || !calendarDateValid) {
      invalid.push("date (expected full ISO datetime with timezone)");
    }
    if (!Array.isArray(frontmatter.tags) || frontmatter.tags.length === 0 || frontmatter.tags.some((tag) => typeof tag !== "string" || !validTags.has(tag as NoteTag))) {
      invalid.push("tags (expected learning and/or building)");
    }
  }

  if (invalid.length) {
    console.warn(`[notes] Skipping "${slug}.mdx": missing or invalid ${invalid.join(", ")}.`);
    return null;
  }

  return {
    slug,
    title: frontmatter!.title as string,
    date: dateValue,
    tags: frontmatter!.tags as NoteTag[],
    summary: frontmatter!.summary as string,
  };
}

export async function getNotes(): Promise<Note[]> {
  let files: string[];
  try {
    files = await readdir(notesDirectory);
  } catch {
    return [];
  }

  const notes = await Promise.all(
    files.filter((file) => file.endsWith(".mdx")).map(async (file) => {
      const slug = file.slice(0, -4);
      try {
        const source = await readFile(path.join(notesDirectory, file), "utf8");
        const { data } = matter(source);
        return parseNote(slug, data, source);
      } catch (error) {
        console.warn(`[notes] Skipping "${file}": frontmatter could not be parsed.`, error);
        return null;
      }
    }),
  );

  return notes.filter((note): note is Note => note !== null).sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

export async function getRenderedNote(slug: string) {
  const note = (await getNotes()).find((item) => item.slug === slug);
  if (!note) return null;

  const source = await readFile(path.join(notesDirectory, `${slug}.mdx`), "utf8");
  const { content } = matter(source);
  const compiled = await compile(content, { outputFormat: "function-body" });
  const module = await run(String(compiled), { Fragment, jsx, jsxs });
  return { note, Content: module.default };
}
