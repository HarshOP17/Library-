import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/auth";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
      <pre className="mt-4 text-sm bg-gray-50 p-3 rounded">{JSON.stringify(session, null, 2)}</pre>
    </div>
  );
}
