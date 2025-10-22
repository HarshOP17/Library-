import { prisma } from "../../../lib/prisma";
import AddAlertForm from "./AddAlertForm";

export default async function AlertsPage() {
  const alerts = await prisma.alert.findMany({ orderBy: { createdAt: "desc" }, take: 20 });
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Alerts</h1>
      <div className="mt-4">
        <AddAlertForm />
      </div>
      <ul className="mt-4 space-y-2">
        {alerts.map((a: any) => (
          <li key={a.id} className="border rounded p-3">
            <div className="font-medium">{a.title}</div>
            <div className="text-sm text-gray-600">{a.body}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
