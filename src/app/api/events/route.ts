import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const where: { status?: string } = {};
  if (status && status !== "all") where.status = status;
  const events = await db.event.findMany({
    where,
    orderBy: { startDate: "asc" },
  });
  return NextResponse.json({ events });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const event = await db.event.create({
    data: {
      title: body.title ?? "{}",
      description: body.description ?? "{}",
      location: body.location ?? null,
      coverImage: body.coverImage ?? null,
      startDate: new Date(body.startDate),
      endDate: body.endDate ? new Date(body.endDate) : null,
      category: body.category ?? "kegiatan",
      status: body.status ?? "upcoming",
    },
  });
  return NextResponse.json({ event });
}
// trigger reload 1789160513
