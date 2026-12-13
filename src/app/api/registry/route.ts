import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { Prisma } from "@prisma/client";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const province = searchParams.get("province");
  const status = searchParams.get("status");
  const search = searchParams.get("search");

  const where: Prisma.OfficialRegistryWhereInput = {};
  if (type && type !== "all") where.type = type;
  if (province && province !== "all") where.province = province;
  if (status && status !== "all") where.status = status;
  if (search) {
    where.OR = [
      { name: { contains: search } },
      { licenseNumber: { contains: search } },
      { city: { contains: search } },
    ];
  }

  const items = await db.officialRegistry.findMany({
    where,
    orderBy: [{ type: "asc" }, { name: "asc" }],
  });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const item = await db.officialRegistry.create({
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
      status: body.status ?? "active",
      licenseYear: body.licenseYear ?? null,
      isMuraMember: body.isMuraMember ?? false,
    },
  });
  await logActivity("created", "registry", item.id, `Added ${item.name}`);
  return NextResponse.json({ item });
}

async function logActivity(action: string, entity: string, entityId: string, detail?: string) {
  try {
    await db.activityLog.create({ data: { action, entity, entityId, detail } });
  } catch {}
}
