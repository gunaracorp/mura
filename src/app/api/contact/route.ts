import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  // In production this would send an email / store to DB.
  console.log("Contact form submission:", body);
  return NextResponse.json({ ok: true });
}
