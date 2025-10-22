"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const [orgCode, setOrgCode] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const callbackUrl = params.get("callbackUrl") || "/admin/dashboard";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await signIn("credentials", {
      orgCode,
      email,
      password,
      redirect: false,
    });
    if (res?.error) {
      setError("Invalid credentials or organization code.");
    } else {
      router.push(callbackUrl);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold">Admin Login</h1>
        <div className="space-y-1">
          <label className="block text-sm">Organization Code</label>
          <input className="w-full border rounded px-3 py-2" value={orgCode} onChange={e=>setOrgCode(e.target.value)} required />
        </div>
        <div className="space-y-1">
          <label className="block text-sm">Email</label>
          <input type="email" className="w-full border rounded px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <div className="space-y-1">
          <label className="block text-sm">Password</label>
          <input type="password" className="w-full border rounded px-3 py-2" value={password} onChange={e=>setPassword(e.target.value)} required />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" className="w-full bg-black text-white rounded px-3 py-2">Sign in</button>
        <p className="text-xs text-gray-500">Demo: org=DEMO123, admin@demo.org / Admin@123</p>
      </form>
    </div>
  );
}
