"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Eye, EyeOff } from "lucide-react";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function submit(formData: FormData) {
    setBusy(true);
    setError("");
    try {
      const csrfResponse = await fetch("/api/auth/csrf");
      if (!csrfResponse.ok) {
        throw new Error("Unable to start sign in.");
      }

      const { csrfToken } = (await csrfResponse.json()) as { csrfToken: string };
      const callbackUrl = params.get("callbackUrl") ?? "/settings";
      const response = await fetch("/api/auth/callback/credentials", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          csrfToken,
          email: String(formData.get("email") ?? ""),
          password: String(formData.get("password") ?? ""),
          callbackUrl,
          json: "true",
        }),
      });

      setBusy(false);
      if (response.url.includes("/api/auth/error") || response.url.includes("error=CredentialsSignin")) {
        setError("Invalid email or password.");
        return;
      }

      if (!response.ok) {
        setError("Sign in failed. Check your email and password, then try again.");
        return;
      }

      router.push(callbackUrl);
      router.refresh();
    } catch {
      setBusy(false);
      setError("Sign in failed. Check your email and password, then try again.");
    }
  }

  return (
    <form action={submit} className="glass w-full max-w-md space-y-4 rounded-2xl p-5 sm:p-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Sign in</h1>
        <p className="mt-2 text-sm text-slate-400">Continue building your private timeline.</p>
      </div>
      {params.get("registered") ? <p className="rounded-md border border-white/20 bg-white/10 p-3 text-sm text-white">Account created. Sign in to continue.</p> : null}
      {error ? <p className="rounded-md border border-white/20 bg-white/10 p-3 text-sm text-white">{error}</p> : null}
      <input name="email" type="email" required placeholder="Email" className="focus-ring min-h-12 w-full rounded-md border border-white/10 bg-white/5 px-3 text-base text-white placeholder:text-slate-500" />
      <div className="relative">
        <input
          name="password"
          type={showPassword ? "text" : "password"}
          required
          placeholder="Password"
          className="focus-ring min-h-12 w-full rounded-md border border-white/10 bg-white/5 px-3 pr-12 text-base text-white placeholder:text-slate-500"
        />
        <button
          type="button"
          onClick={() => setShowPassword((visible) => !visible)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-pressed={showPassword}
          className="focus-ring absolute inset-y-0 right-0 flex w-12 items-center justify-center text-slate-400 transition hover:text-white"
        >
          {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      </div>
      <Button type="submit" disabled={busy} className="w-full">{busy ? "Signing in..." : "Sign In"}</Button>
      <p className="text-center text-sm text-slate-400">
        New here? <Link href="/register" className="text-white hover:text-white">Create an account</Link>
      </p>
    </form>
  );
}
