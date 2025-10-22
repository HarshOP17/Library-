"use client";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

type Student = { id: string; name: string; enrollmentNo: string };

export default function AddInvoiceForm({ students }: { students: Student[] }) {
  const router = useRouter();
  const [studentId, setStudentId] = useState("");
  const [amount, setAmount] = useState("0.00");
  const [dueDate, setDueDate] = useState<string>(() => new Date(Date.now() + 7*24*60*60*1000).toISOString().slice(0,10));
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const amountCents = Math.round(parseFloat(amount) * 100);
    const res = await fetch("/api/fees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentId, amountCents, dueDate }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Failed to create invoice");
      return;
    }
    setStudentId("");
    setAmount("0.00");
    setDueDate(new Date(Date.now() + 7*24*60*60*1000).toISOString().slice(0,10));
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-2">
      <select className="border rounded px-2 py-2" value={studentId} onChange={e=>setStudentId(e.target.value)} required>
        <option value="">Select student</option>
        {students.map(s => (
          <option key={s.id} value={s.id}>{s.name} ({s.enrollmentNo})</option>
        ))}
      </select>
      <input type="number" step="0.01" min="0" className="border rounded px-2 py-2" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Amount" />
      <input type="date" className="border rounded px-2 py-2" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
      <div className="md:col-span-2 flex items-center">
        <button type="submit" className="bg-black text-white rounded px-3 py-2">Create Invoice</button>
      </div>
      {error && <p className="text-sm text-red-600 md:col-span-5">{error}</p>}
    </form>
  );
}
