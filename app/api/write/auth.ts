import { createHmac, timingSafeEqual } from "node:crypto";

export const WRITE_COOKIE = "notes_write_auth";

export function writePassword() {
  return process.env.WRITE_PASSWORD ?? "";
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function passwordMatches(candidate: string, expected: string) {
  return Boolean(expected) && safeEqual(candidate, expected);
}

export function createWriteToken(password: string) {
  return createHmac("sha256", password).update("notes-write-session").digest("hex");
}

export function isValidWriteToken(candidate: string, password: string) {
  return Boolean(password) && safeEqual(candidate, createWriteToken(password));
}
