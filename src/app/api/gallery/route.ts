import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const where: { category?: string } = {};
  if (category && category !== "all") where.category = category;
  const items = await db.galleryItem.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const item = await db.galleryItem.create({
    data: {
      title: body.title ?? "{}",
      image: body.image,
      category: body.category ?? "kegiatan",
      eventDate: body.eventDate ? new Date(body.eventDate) : null,
    },
  });
  return NextResponse.json({ item });
}
