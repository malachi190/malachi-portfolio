import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createWriteToken, passwordMatches, writePassword, WRITE_COOKIE } from "../auth";

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") return new Response(null, { status: 404 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a valid JSON request." }, { status: 400 });
  }

  const password = writePassword();
  if (!password) {
    return NextResponse.json({ error: "Set WRITE_PASSWORD in .env.local before logging in." }, { status: 503 });
  }
  const candidate = (body as { password?: unknown } | null)?.password;
  if (typeof candidate !== "string" || candidate.length > 1024 || !passwordMatches(candidate, password)) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  const cookieStore = await cookies();
  cookieStore.set(WRITE_COOKIE, createWriteToken(password), {
    httpOnly: true,
    sameSite: "strict",
    secure: false,
    path: "/api/write",
    maxAge: 12 * 60 * 60,
  });
  return NextResponse.json({ ok: true });
}
