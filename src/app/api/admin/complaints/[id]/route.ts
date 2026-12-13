import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const complaint = await db.complaint.update({
    where: { id },
    data: { status: body.status },
  });
  await db.activityLog.create({ data: { action: "updated", entity: "complaint", entityId: id, detail: `Status → ${body.status}` } }).catch(() => {});
  return NextResponse.json({ complaint });
}
