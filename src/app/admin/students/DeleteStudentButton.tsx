"use client";
import { useRouter } from "next/navigation";

export default function DeleteStudentButton({ id }: { id: string }) {
  const router = useRouter();
  async function onDelete() {
    if (!confirm("Delete this student?")) return;
    const res = await fetch(`/api/students/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      alert(data.error || "Failed to delete");
      return;
    }
    router.refresh();
  }
  return (
    <button onClick={onDelete} className="text-sm text-red-600 hover:underline">Delete</button>
  );
}
