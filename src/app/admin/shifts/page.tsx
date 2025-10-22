import { prisma } from "../../../lib/prisma";
import AddShiftForm from "./AddShiftForm";
import DeleteShiftButton from "./DeleteShiftButton";

export default async function ShiftsPage() {
  const [shifts, students] = await Promise.all([
    prisma.shift.findMany({ include: { student: true }, take: 50, orderBy: { weekday: "asc" } }),
    prisma.student.findMany({ select: { id: true, name: true, enrollmentNo: true }, orderBy: { name: "asc" } }),
  ]);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Shifts</h1>
      <div className="mt-4">
        <AddShiftForm students={students as any} />
      </div>
      <ul className="mt-4 space-y-2">
        {shifts.map((sh: any) => (
          <li key={sh.id} className="border rounded p-3">
            <div className="font-medium">{sh.student.name}</div>
            <div className="text-sm text-gray-600">Weekday {sh.weekday} • {sh.startTime}-{sh.endTime}</div>
            <div className="mt-2"><DeleteShiftButton id={sh.id} /></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
