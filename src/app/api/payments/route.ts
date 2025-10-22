import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/auth";
import { prisma } from "../../../lib/prisma";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || (session as any).role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const { invoiceId, amountCents, method } = body || {};
  if (!invoiceId || !amountCents || !method) {
    return NextResponse.json({ error: "invoiceId, amountCents, method are required" }, { status: 400 });
  }
  const invoice = await prisma.feeInvoice.findUnique({ where: { id: invoiceId }, include: { payments: true } });
  if (!invoice) return NextResponse.json({ error: "Invoice not found" }, { status: 404 });

  try {
    const payment = await prisma.payment.create({
      data: { invoiceId, amountCents: Number(amountCents), method },
    });
    const paid = (invoice.payments?.reduce((s, p) => s + p.amountCents, 0) || 0) + Number(amountCents);
    const status = paid >= invoice.amountCents ? "PAID" : invoice.status;
    await prisma.feeInvoice.update({ where: { id: invoiceId }, data: { status } });
    return NextResponse.json({ payment, status }, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
