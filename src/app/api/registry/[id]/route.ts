import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await db.officialRegistry.findUnique({ where: { id } });
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ item });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const item = await db.officialRegistry.update({ where: { id }, data: body });
  await db.activityLog.create({ data: { action: "updated", entity: "registry", entityId: id, detail: `Updated ${item.name}` } }).catch(() => {});
  return NextResponse.json({ item });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await db.officialRegistry.findUnique({ where: { id } });
  await db.officialRegistry.delete({ where: { id } });
  if (item) await db.activityLog.create({ data: { action: "deleted", entity: "registry", entityId: id, detail: `Deleted ${item.name}` } }).catch(() => {});
  return NextResponse.json({ ok: true });
}
