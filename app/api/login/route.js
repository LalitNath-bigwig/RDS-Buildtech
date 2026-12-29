import { NextResponse } from "next/server";
import { tooMany } from "@/lib/http";
import { checkLogin, COOKIE, cookieOptions, createToken } from "@/lib/session";

export async function POST(request) {
  if (tooMany(request, "login", 10, 15)) {
    return NextResponse.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const { username, password } = body ?? {};

  if (typeof username !== "string" || typeof password !== "string") {
    return NextResponse.json({ error: "Enter your ID and password." }, { status: 400 });
  }

  if (!checkLogin(username.trim(), password)) {
    return NextResponse.json({ error: "Wrong ID or password." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE, createToken(), cookieOptions);
  return response;
}
