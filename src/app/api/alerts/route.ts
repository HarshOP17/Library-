import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/auth";
import { prisma } from "../../../lib/prisma";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || (session as any).role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const orgId = (session as any).organizationId as string;
  const body = await req.json();
  const { title, body: content, audience } = body || {};
  if (!title || !content) return NextResponse.json({ error: "title and body are required" }, { status: 400 });
  try {
    const alert = await prisma.alert.create({ data: { organizationId: orgId, title, body: content, audience: audience || "ALL", sentAt: new Date() } });
    return NextResponse.json(alert, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
