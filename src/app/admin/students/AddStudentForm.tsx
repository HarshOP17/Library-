"use client";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function AddStudentForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [enrollmentNo, setEnrollmentNo] = useState("");
  const [status, setStatus] = useState("ACTIVE");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, enrollmentNo, status }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Failed to add student");
      return;
    }
    setName("");
    setEmail("");
    setEnrollmentNo("");
    setStatus("ACTIVE");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-2">
      <input className="border rounded px-2 py-2" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
      <input className="border rounded px-2 py-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="border rounded px-2 py-2" placeholder="Enrollment No" value={enrollmentNo} onChange={e=>setEnrollmentNo(e.target.value)} required />
      <select className="border rounded px-2 py-2" value={status} onChange={e=>setStatus(e.target.value)}>
        <option value="ACTIVE">ACTIVE</option>
        <option value="INACTIVE">INACTIVE</option>
      </select>
      <button type="submit" className="md:col-span-4 bg-black text-white rounded px-3 py-2">Add Student</button>
      {error && <p className="text-sm text-red-600 md:col-span-4">{error}</p>}
    </form>
  );
}
