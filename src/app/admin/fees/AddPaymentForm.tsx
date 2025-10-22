"use client";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

type Props = { invoiceId: string };

export default function AddPaymentForm({ invoiceId }: Props) {
  const router = useRouter();
  const [amount, setAmount] = useState("0.00");
  const [method, setMethod] = useState("CASH");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const amountCents = Math.round(parseFloat(amount) * 100);
    const res = await fetch("/api/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ invoiceId, amountCents, method }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Failed to record payment");
      return;
    }
    setAmount("0.00");
    setMethod("CASH");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-wrap items-center gap-2">
      <input type="number" step="0.01" min="0" className="border rounded px-2 py-1" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Amount" />
      <select className="border rounded px-2 py-1" value={method} onChange={e=>setMethod(e.target.value)}>
        <option value="CASH">Cash</option>
        <option value="CARD">Card</option>
        <option value="ONLINE">Online</option>
      </select>
      <button type="submit" className="bg-black text-white rounded px-3 py-1 text-sm">Add Payment</button>
      {error && <span className="text-xs text-red-600">{error}</span>}
    </form>
  );
}
