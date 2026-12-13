import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const certs = await db.certification.findMany({
    include: { steps: { orderBy: { step: "asc" } }, requirements: true },
    orderBy: { order: "asc" },
  });
  return NextResponse.json({ certifications: certs });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const cert = await db.certification.create({
    data: {
      code: body.code,
      name: body.name ?? "{}",
      fullName: body.fullName ?? "{}",
      shortDesc: body.shortDesc ?? "{}",
      description: body.description ?? "{}",
      regulator: body.regulator ?? "{}",
      legalBasis: body.legalBasis ?? "{}",
      validity: body.validity ?? "{}",
      icon: body.icon ?? "badge-check",
      color: body.color ?? "emerald",
      order: body.order ?? 0,
    },
  });
  return NextResponse.json({ certification: cert });
}
