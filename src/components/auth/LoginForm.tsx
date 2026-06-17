"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(formData: FormData) {
    setBusy(true);
    setError("");
    const result = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
      callbackUrl: params.get("callbackUrl") ?? "/dashboard",
    });
    setBusy(false);
    if (result?.error) {
      setError("Invalid email or password.");
      return;
    }
    router.push(result?.url ?? "/dashboard");
    router.refresh();
  }

  return (
    <form action={submit} className="glass w-full max-w-md space-y-4 rounded-lg p-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Sign in</h1>
        <p className="mt-2 text-sm text-slate-400">Continue building your private timeline.</p>
      </div>
      {error ? <p className="rounded-md border border-rose-400/30 bg-rose-500/10 p-3 text-sm text-rose-100">{error}</p> : null}
      <input name="email" type="email" required placeholder="Email" className="focus-ring min-h-11 w-full rounded-md border border-white/10 bg-white/5 px-3 text-white placeholder:text-slate-500" />
      <input name="password" type="password" required placeholder="Password" className="focus-ring min-h-11 w-full rounded-md border border-white/10 bg-white/5 px-3 text-white placeholder:text-slate-500" />
      <Button type="submit" disabled={busy} className="w-full">{busy ? "Signing in..." : "Sign In"}</Button>
      <p className="text-center text-sm text-slate-400">
        New here? <Link href="/register" className="text-cyan-200 hover:text-cyan-100">Create an account</Link>
      </p>
    </form>
  );
}
