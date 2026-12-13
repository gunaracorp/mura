import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const faqs = await db.faq.findMany({ orderBy: [{ order: "asc" }, { createdAt: "asc" }] });
  return NextResponse.json({ faqs });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const faq = await db.faq.create({
    data: {
      question: body.question ?? "{}",
      answer: body.answer ?? "{}",
      category: body.category ?? "umum",
      order: body.order ?? 0,
    },
  });
  return NextResponse.json({ faq });
}
