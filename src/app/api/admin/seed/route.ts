import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
  const token = req.headers.get("x-seed-token");
  if (!process.env.SEED_TOKEN || token !== process.env.SEED_TOKEN) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const existing = await prisma.organization.findFirst();
  if (existing) {
    return NextResponse.json({ message: "Already seeded" }, { status: 200 });
  }

  const org = await prisma.organization.create({
    data: { name: "Demo Organization", slug: "demo-org", domain: null, orgCode: "DEMO123" },
  });
  const passwordHash = await bcrypt.hash("Admin@123", 10);
  await prisma.user.create({
    data: {
      name: "Demo Admin",
      email: "admin@demo.org",
      passwordHash,
      role: "ADMIN",
      organizationId: org.id,
    },
  });

  return NextResponse.json({ message: "Seeded", orgCode: "DEMO123", admin: "admin@demo.org / Admin@123" }, { status: 201 });
}
