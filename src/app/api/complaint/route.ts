import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  // Public list: only aggregate counts (no PII)
  const count = await db.complaint.count();
  return NextResponse.json({ count });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const complaint = await db.complaint.create({
    data: {
      memberName: body.memberName ?? null,
      pilgrimName: body.pilgrimName,
      email: body.email,
      phone: body.phone ?? null,
      category: body.category,
      subject: body.subject,
      message: body.message,
    },
  });
  return NextResponse.json({ ok: true, id: complaint.id });
}
