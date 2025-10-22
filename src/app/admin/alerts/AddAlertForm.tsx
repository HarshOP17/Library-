"use client";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function AddAlertForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [audience, setAudience] = useState("ALL");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/alerts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body, audience }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Failed to create alert");
      return;
    }
    setTitle("");
    setBody("");
    setAudience("ALL");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-2">
      <input className="border rounded px-2 py-2" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
      <input className="border rounded px-2 py-2 md:col-span-2" placeholder="Body" value={body} onChange={e=>setBody(e.target.value)} required />
      <select className="border rounded px-2 py-2" value={audience} onChange={e=>setAudience(e.target.value)}>
        <option value="ALL">All</option>
        <option value="OVERDUE">Overdue</option>
      </select>
      <div>
        <button type="submit" className="bg-black text-white rounded px-3 py-2">Create Alert</button>
      </div>
      {error && <p className="text-sm text-red-600 md:col-span-5">{error}</p>}
    </form>
  );
}
