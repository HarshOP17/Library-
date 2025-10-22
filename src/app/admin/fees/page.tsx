import { prisma } from "../../../lib/prisma";
import AddInvoiceForm from "./AddInvoiceForm";
import AddPaymentForm from "./AddPaymentForm";

export default async function FeesPage() {
  const [invoices, students] = await Promise.all([
    prisma.feeInvoice.findMany({ include: { student: true, payments: true }, take: 50, orderBy: { dueDate: "asc" } }),
    prisma.student.findMany({ select: { id: true, name: true, enrollmentNo: true }, orderBy: { name: "asc" } }),
  ]);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Fees</h1>
      <div className="mt-4">
        <AddInvoiceForm students={students as any} />
      </div>
      <ul className="mt-4 space-y-2">
        {invoices.map((inv: any) => (
          <li key={inv.id} className="border rounded p-3">
            <div className="font-medium">{inv.student.name} • {(inv.amountCents/100).toFixed(2)}</div>
            <div className="text-sm text-gray-600">Due {new Date(inv.dueDate).toLocaleDateString()} • {inv.status}</div>
            <div className="mt-2 text-sm">
              Paid: {((inv.payments?.reduce((s: number, p: any) => s + p.amountCents, 0) || 0)/100).toFixed(2)}
            </div>
            <div className="mt-2">
              <AddPaymentForm invoiceId={inv.id} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
