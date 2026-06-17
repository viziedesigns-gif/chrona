import { Suspense } from "react";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_30%_0%,rgba(34,211,238,0.15),transparent_32%),#05070d] px-5">
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}
