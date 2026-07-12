import { del } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthorized } from "@/lib/auth";
import { cookies } from "next/headers";

export const runtime = "nodejs";

async function isDashboardSession(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get("dashboard_session")?.value;
  return session === process.env.DASHBOARD_PASSWORD;
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAuthorized(req) && !(await isDashboardSession())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const screenshot = await prisma.screenshot.findUnique({
    where: { id },
  });

  if (!screenshot) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  await del(screenshot.blobUrl);
  await prisma.screenshot.delete({ where: { id } });

  return NextResponse.json({ success: true });
}
