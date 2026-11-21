export type NoteTag = "learning" | "building";

export type Note = {
  slug: string;
  title: string;
  date: string;
  tags: NoteTag[];
  summary: string;
};

export function formatNoteDate(date: string) {
  const [year, month, day] = date.slice(0, 10).split("-");
  const monthName = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"][Number(month) - 1];
  return `${day} ${monthName} ${year}`;
}

export function formatNoteTime(date: string) {
  const match = date.match(/T(\d{2}:\d{2}):\d{2}(?:\.\d+)?(Z|[+-]\d{2}:\d{2})$/);
  if (!match) return "";
  return `${match[1]} ${match[2] === "Z" ? "UTC" : `UTC${match[2]}`}`;
}
