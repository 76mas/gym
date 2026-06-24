import { NextResponse } from "next/server";

export function proxy(request) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  // Safeguard to let internal Next.js requests, static files, and APIs through, and public view routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/view/") ||
    pathname.includes(".") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // If not logged in and trying to access a protected page, redirect to /login
  if (!token && pathname !== "/login") {
    const url = new URL("/login", request.url);
    return NextResponse.redirect(url);
  }

  // If logged in and trying to access /login, redirect to / (dashboard)
  if (token && pathname === "/login") {
    const url = new URL("/", request.url);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * 1. /api routes
     * 2. /_next (Next.js internals)
     * 3. Static files (e.g. /favicon.ico, /images/*, etc. using regex matching extension)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
