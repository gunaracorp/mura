import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const [total, active, ppiu, pihk, bpw, provinces, news] = await Promise.all([
    db.member.count(),
    db.member.count({ where: { status: "active" } }),
    db.member.count({ where: { type: "PPIU" } }),
    db.member.count({ where: { type: "PIHK" } }),
    db.member.count({ where: { type: "BPW" } }),
    db.member.findMany({ where: { status: "active" }, select: { province: true } }),
    db.news.count({ where: { status: "published" } }),
  ]);
  const provinceList = Array.from(
    new Set(provinces.map((p) => p.province).filter(Boolean))
  );
  return NextResponse.json({
    total,
    active,
    ppiu,
    pihk,
    bpw,
    provinces: provinceList.length,
    news,
  });
}
