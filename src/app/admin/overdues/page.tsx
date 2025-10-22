import { prisma } from "../../../lib/prisma";

export default async function OverduesPage() {
  const now = new Date();
  // Auto-mark overdue where dueDate is past and status still PENDING
  await prisma.feeInvoice.updateMany({ where: { status: "PENDING", dueDate: { lt: now } }, data: { status: "OVERDUE" } });
  const all = await prisma.feeInvoice.findMany({ where: { status: "OVERDUE" }, include: { student: true }, orderBy: { dueDate: "asc" } });
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Overdues</h1>
      <ul className="mt-4 space-y-2">
        {all.map((inv: any) => (
          <li key={inv.id} className="border rounded p-3">
            <div className="font-medium">{inv.student.name} • {(inv.amountCents/100).toFixed(2)}</div>
            <div className="text-sm text-gray-600">Due {new Date(inv.dueDate).toLocaleDateString()} • {inv.status}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
