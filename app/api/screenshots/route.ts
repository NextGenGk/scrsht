import { put } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthorized } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("file");

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: "no file provided" }, { status: 400 });
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const fileName = `screenshot-${Date.now()}.png`;

  const blob = await put(`screenshots/${fileName}`, buffer, {
    access: "public",
    contentType: "image/png",
  });

  const record = await prisma.screenshot.create({
    data: {
      blobUrl: blob.url,
      fileName,
      sizeBytes: buffer.length,
    },
  });

  return NextResponse.json(record, { status: 201 });
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const screenshots = await prisma.screenshot.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(screenshots);
}
