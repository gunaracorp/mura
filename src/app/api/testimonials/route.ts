import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const items = await db.testimonial.findMany({
    orderBy: [{ order: "asc" }, { featured: "desc" }],
  });
  return NextResponse.json({ testimonials: items });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const item = await db.testimonial.create({
    data: {
      name: body.name,
      role: body.role ?? null,
      company: body.company ?? null,
      avatar: body.avatar ?? null,
      quote: body.quote ?? "{}",
      rating: body.rating ?? 5,
      featured: body.featured ?? false,
      order: body.order ?? 0,
    },
  });
  return NextResponse.json({ testimonial: item });
}
