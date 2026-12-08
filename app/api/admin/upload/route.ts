import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { getSession } from "@/lib/auth";

export const runtime = "nodejs";
const types: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };
export async function POST(request: Request) {
  const session = await getSession();
  if (session?.role !== "ADMIN") return NextResponse.json({ error: "Not authorized" }, { status: 403 });
  const data = await request.formData().catch(() => null);
  const photo = data?.get("photo");
  if (!(photo instanceof File) || !types[photo.type]) return NextResponse.json({ error: "Choose a JPG, PNG, WebP or AVIF photo." }, { status: 400 });
  if (photo.size < 1 || photo.size > 8 * 1024 * 1024) return NextResponse.json({ error: "Photo must be smaller than 8 MB." }, { status: 413 });
  const filename = `${randomUUID()}.${types[photo.type]}`;
  const directory = path.join(process.cwd(), "public", "uploads");
  try {
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, filename), Buffer.from(await photo.arrayBuffer()), { flag: "wx" });
    return NextResponse.json({ url: `/uploads/${filename}` });
  } catch {
    return NextResponse.json({ error: "Could not save this photo on the server." }, { status: 500 });
  }
}
