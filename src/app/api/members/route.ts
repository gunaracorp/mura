import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { Prisma } from "@prisma/client";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const province = searchParams.get("province");
  const status = searchParams.get("status");
  const search = searchParams.get("search");
  const featured = searchParams.get("featured");

  const where: Prisma.MemberWhereInput = {};
  if (type && type !== "all") where.type = type;
  if (province && province !== "all") where.province = province;
  if (status && status !== "all") where.status = status;
  if (featured === "true") where.featured = true;
  if (search) {
    where.OR = [
      { name: { contains: search } },
      { city: { contains: search } },
      { licenseNumber: { contains: search } },
    ];
  }

  const members = await db.member.findMany({
    where,
    orderBy: [{ featured: "desc" }, { name: "asc" }],
  });
  return NextResponse.json({ members });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const member = await db.member.create({
    data: {
      name: body.name,
      type: body.type,
      licenseNumber: body.licenseNumber ?? null,
      city: body.city ?? null,
      province: body.province ?? null,
      address: body.address ?? null,
      phone: body.phone ?? null,
      email: body.email ?? null,
      website: body.website ?? null,
      logo: body.logo ?? null,
      description: body.description ?? "{}",
      rating: body.rating ?? 0,
      status: body.status ?? "active",
      featured: body.featured ?? false,
      joinDate: body.joinDate ? new Date(body.joinDate) : null,
    },
  });
  return NextResponse.json({ member });
}
