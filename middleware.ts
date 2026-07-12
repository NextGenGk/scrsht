import { NextRequest, NextResponse } from "next/server";

// Protect everything except /login, /api/login, /api/screenshots (agent uses x-api-key), and static assets
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isPublic =
    pathname.startsWith("/login") ||
    pathname.startsWith("/api/login") ||
    pathname.startsWith("/api/screenshots") || // agent auth handled inside the route via x-api-key
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon");

  if (isPublic) return NextResponse.next();

  const session = req.cookies.get("dashboard_session")?.value;

  if (!session || session !== process.env.DASHBOARD_PASSWORD) {
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
