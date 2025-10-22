import { prisma } from "../../../lib/prisma";
import AddStudentForm from "./AddStudentForm";
import DeleteStudentButton from "./DeleteStudentButton";

export default async function StudentsPage() {
  const students = await prisma.student.findMany({ take: 20, orderBy: { createdAt: "desc" } });
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Students</h1>
      <div className="mt-4">
        <AddStudentForm />
      </div>
      <ul className="mt-4 space-y-2">
        {students.map((s: any) => (
          <li key={s.id} className="border rounded p-3">
            <div className="font-medium">{s.name} ({s.enrollmentNo})</div>
            <div className="text-sm text-gray-600">{s.email ?? "no email"} • {s.status}</div>
            <div className="mt-2"><DeleteStudentButton id={s.id} /></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
