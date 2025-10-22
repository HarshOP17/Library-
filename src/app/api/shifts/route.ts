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
  const { studentId, weekday, startTime, endTime } = body || {};
  if (!studentId || weekday === undefined || !startTime || !endTime) {
    return NextResponse.json({ error: "studentId, weekday, startTime, endTime are required" }, { status: 400 });
  }
  // Verify student belongs to org
  const student = await prisma.student.findUnique({ where: { id: studentId } });
  if (!student || student.organizationId !== orgId) {
    return NextResponse.json({ error: "Invalid student" }, { status: 400 });
  }
  try {
    const shift = await prisma.shift.create({
      data: { organizationId: orgId, studentId, weekday: Number(weekday), startTime, endTime },
    });
    return NextResponse.json(shift, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
