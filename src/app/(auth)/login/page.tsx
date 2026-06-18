import { Suspense } from "react";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-black px-4 py-8 sm:px-5">
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}
