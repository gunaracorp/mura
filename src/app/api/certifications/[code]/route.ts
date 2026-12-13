import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const cert = await db.certification.findUnique({
    where: { code: code.toUpperCase() },
    include: { steps: { orderBy: { step: "asc" } }, requirements: true },
  });
  if (!cert) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ certification: cert });
}
