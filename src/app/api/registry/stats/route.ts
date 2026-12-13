import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const [total, ppiu, pihk, active, muraMembers] = await Promise.all([
    db.officialRegistry.count(),
    db.officialRegistry.count({ where: { type: "PPIU" } }),
    db.officialRegistry.count({ where: { type: "PIHK" } }),
    db.officialRegistry.count({ where: { status: "active" } }),
    db.officialRegistry.count({ where: { isMuraMember: true } }),
  ]);
  const byProvince = await db.officialRegistry.groupBy({
    by: ["province"],
    _count: { _all: true },
    orderBy: { _count: { province: "desc" } },
    take: 10,
  });
  return NextResponse.json({
    total,
    ppiu,
    pihk,
    active,
    muraMembers,
    byProvince: byProvince.map((p) => ({ province: p.province || "N/A", count: p._count._all })),
  });
}
