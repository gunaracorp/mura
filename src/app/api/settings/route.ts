import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all settings as a map
export async function GET() {
  const rows = await db.setting.findMany();
  const settings: Record<string, unknown> = {};
  for (const r of rows) {
    try {
      settings[r.id] = JSON.parse(r.value);
    } catch {
      settings[r.id] = r.value;
    }
  }
  return NextResponse.json({ settings });
}

// PUT upsert settings
export async function PUT(req: NextRequest) {
  const body = await req.json();
  const ops = Object.entries(body).map(([key, value]) =>
    db.setting.upsert({
      where: { id: key },
      update: { value: JSON.stringify(value) },
      create: { id: key, value: JSON.stringify(value) },
    })
  );
  await db.$transaction(ops);
  return NextResponse.json({ ok: true });
}
