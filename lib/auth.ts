import { NextRequest } from "next/server";

/**
 * Single-user auth: the Python capture agent (and any other client)
 * must send this exact key in the x-api-key header.
 * Dashboard pages are protected separately by DASHBOARD_PASSWORD (see middleware.ts).
 */
export function isAuthorized(req: NextRequest): boolean {
  const key = req.headers.get("x-api-key");
  return !!key && key === process.env.SCREENSHOT_API_KEY;
}
