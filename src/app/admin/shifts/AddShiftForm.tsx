"use client";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

type Student = { id: string; name: string; enrollmentNo: string };

export default function AddShiftForm({ students }: { students: Student[] }) {
  const router = useRouter();
  const [studentId, setStudentId] = useState("");
  const [weekday, setWeekday] = useState(1);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("10:00");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/shifts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentId, weekday, startTime, endTime }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Failed to add shift");
      return;
    }
    setStudentId("");
    setWeekday(1);
    setStartTime("09:00");
    setEndTime("10:00");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-2">
      <select className="border rounded px-2 py-2" value={studentId} onChange={e=>setStudentId(e.target.value)} required>
        <option value="">Select student</option>
        {students.map((s) => (
          <option key={s.id} value={s.id}>{s.name} ({s.enrollmentNo})</option>
        ))}
      </select>
      <select className="border rounded px-2 py-2" value={weekday} onChange={e=>setWeekday(Number(e.target.value))}>
        <option value={0}>Sun</option>
        <option value={1}>Mon</option>
        <option value={2}>Tue</option>
        <option value={3}>Wed</option>
        <option value={4}>Thu</option>
        <option value={5}>Fri</option>
        <option value={6}>Sat</option>
      </select>
      <input type="time" className="border rounded px-2 py-2" value={startTime} onChange={e=>setStartTime(e.target.value)} />
      <input type="time" className="border rounded px-2 py-2" value={endTime} onChange={e=>setEndTime(e.target.value)} />
      <button type="submit" className="bg-black text-white rounded px-3 py-2">Add Shift</button>
      {error && <p className="text-sm text-red-600 md:col-span-5">{error}</p>}
    </form>
  );
}
