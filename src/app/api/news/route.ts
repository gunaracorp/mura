import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const limit = Number(searchParams.get("limit") ?? "20");
  const category = searchParams.get("category");
  const where: { status?: string; category?: string } = { status: "published" };
  if (category && category !== "all") where.category = category;
  const news = await db.news.findMany({
    where,
    orderBy: { publishedAt: "desc" },
    take: limit,
  });
  return NextResponse.json({ news });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const news = await db.news.create({
    data: {
      slug: body.slug,
      title: body.title ?? "{}",
      excerpt: body.excerpt ?? "{}",
      content: body.content ?? "{}",
      coverImage: body.coverImage ?? null,
      category: body.category ?? "umum",
      status: body.status ?? "published",
      publishedAt: body.publishedAt ? new Date(body.publishedAt) : new Date(),
    },
  });
  return NextResponse.json({ news });
}
