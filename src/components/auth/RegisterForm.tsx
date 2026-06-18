"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(formData: FormData) {
    setBusy(true);
    setError("");
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    };
    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      setError(body?.error ?? "Registration failed.");
      setBusy(false);
      return;
    }
    setBusy(false);
    router.push("/login?registered=1");
    router.refresh();
  }

  return (
    <form action={submit} className="glass w-full max-w-md space-y-4 rounded-2xl p-5 sm:p-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Start your timeline</h1>
        <p className="mt-2 text-sm text-slate-400">Create your Chroma account.</p>
      </div>
      {error ? <p className="rounded-md border border-white/20 bg-white/10 p-3 text-sm text-white">{error}</p> : null}
      <input name="name" placeholder="Name" className="focus-ring min-h-12 w-full rounded-md border border-white/10 bg-white/5 px-3 text-base text-white placeholder:text-slate-500" />
      <input name="email" type="email" required placeholder="Email" className="focus-ring min-h-12 w-full rounded-md border border-white/10 bg-white/5 px-3 text-base text-white placeholder:text-slate-500" />
      <input name="password" type="password" required minLength={8} placeholder="Password" className="focus-ring min-h-12 w-full rounded-md border border-white/10 bg-white/5 px-3 text-base text-white placeholder:text-slate-500" />
      <Button type="submit" disabled={busy} className="w-full">{busy ? "Creating account..." : "Create Account"}</Button>
      <p className="text-center text-sm text-slate-400">
        Already have an account? <Link href="/login" className="text-white hover:text-white">Sign in</Link>
      </p>
    </form>
  );
}
