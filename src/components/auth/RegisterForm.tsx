"use client";

import { signIn } from "next-auth/react";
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
    await signIn("credentials", { email: payload.email, password: payload.password, redirect: false });
    setBusy(false);
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form action={submit} className="glass w-full max-w-md space-y-4 rounded-lg p-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Start your timeline</h1>
        <p className="mt-2 text-sm text-slate-400">Create your MemoryLine account.</p>
      </div>
      {error ? <p className="rounded-md border border-rose-400/30 bg-rose-500/10 p-3 text-sm text-rose-100">{error}</p> : null}
      <input name="name" placeholder="Name" className="focus-ring min-h-11 w-full rounded-md border border-white/10 bg-white/5 px-3 text-white placeholder:text-slate-500" />
      <input name="email" type="email" required placeholder="Email" className="focus-ring min-h-11 w-full rounded-md border border-white/10 bg-white/5 px-3 text-white placeholder:text-slate-500" />
      <input name="password" type="password" required minLength={8} placeholder="Password" className="focus-ring min-h-11 w-full rounded-md border border-white/10 bg-white/5 px-3 text-white placeholder:text-slate-500" />
      <Button type="submit" disabled={busy} className="w-full">{busy ? "Creating account..." : "Create Account"}</Button>
      <p className="text-center text-sm text-slate-400">
        Already have an account? <Link href="/login" className="text-cyan-200 hover:text-cyan-100">Sign in</Link>
      </p>
    </form>
  );
}
