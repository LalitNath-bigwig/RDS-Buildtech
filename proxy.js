import { NextResponse } from "next/server";
import { sameSite } from "@/lib/http";
import { COOKIE, isLoggedIn } from "@/lib/session";

// Next.js 16 calls middleware "proxy". It runs before every admin page and API route.
export function proxy(request) {
  const path = request.nextUrl.pathname.replace(/\/$/, "");
  const isApi = path.startsWith("/api");

  if (isApi && !sameSite(request)) {
    return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  }

  // These work without a login. Everything else needs one.
  const isPublic =
    ["/admin/login", "/api/login", "/api/logout"].includes(path) ||
    (path === "/api/leads" && request.method === "POST");

  if (isPublic || isLoggedIn(request.cookies.get(COOKIE)?.value)) {
    return NextResponse.next();
  }

  if (isApi) {
    return NextResponse.json({ error: "Please log in." }, { status: 401 });
  }
  return NextResponse.redirect(new URL("/admin/login/", request.url));
}

export const config = { matcher: ["/admin/:path*", "/api/:path*"] };
