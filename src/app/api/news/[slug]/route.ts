import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await db.news.findUnique({ where: { slug } });
  if (!article) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ article });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const body = await req.json();
  const article = await db.news.update({
    where: { slug },
    data: {
      ...body,
      publishedAt: body.publishedAt ? new Date(body.publishedAt) : undefined,
    },
  });
  return NextResponse.json({ article });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await db.news.delete({ where: { slug } });
  return NextResponse.json({ ok: true });
}
