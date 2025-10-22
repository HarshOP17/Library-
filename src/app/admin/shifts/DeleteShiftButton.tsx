"use client";
import { useRouter } from "next/navigation";

export default function DeleteShiftButton({ id }: { id: string }) {
  const router = useRouter();
  async function onDelete() {
    if (!confirm("Delete this shift?")) return;
    const res = await fetch(`/api/shifts/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      alert(data.error || "Failed to delete shift");
      return;
    }
    router.refresh();
  }
  return (
    <button onClick={onDelete} className="text-sm text-red-600 hover:underline">Delete</button>
  );
}
