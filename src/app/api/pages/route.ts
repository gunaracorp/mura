import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const menuOnly = searchParams.get("menu") === "true";
  const pages = await db.page.findMany({
    where: menuOnly ? { showInMenu: true, status: "published" } : { status: "published" },
    orderBy: [{ menuOrder: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ pages });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const page = await db.page.create({
    data: {
      slug: body.slug,
      title: body.title ?? "{}",
      excerpt: body.excerpt ?? "{}",
      content: body.content ?? "{}",
      featuredImage: body.featuredImage ?? null,
      status: body.status ?? "draft",
      showInMenu: body.showInMenu ?? false,
      menuOrder: body.menuOrder ?? 0,
      layout: body.layout ?? "default",
    },
  });
  return NextResponse.json({ page });
}
