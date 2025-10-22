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
  const { name, email, enrollmentNo, status } = body || {};
  if (!name || !enrollmentNo) {
    return NextResponse.json({ error: "name and enrollmentNo required" }, { status: 400 });
  }
  try {
    const student = await prisma.student.create({
      data: { organizationId: orgId, name, email: email || null, enrollmentNo, status: status || "ACTIVE" },
    });
    return NextResponse.json(student, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
