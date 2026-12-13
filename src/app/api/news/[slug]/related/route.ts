import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await db.news.findUnique({ where: { slug } });
  if (!article) return NextResponse.json({ news: [] });
  const related = await db.news.findMany({
    where: { status: "published", category: article.category, slug: { not: slug } },
    take: 3,
    orderBy: { publishedAt: "desc" },
  });
  return NextResponse.json({ news: related });
}
