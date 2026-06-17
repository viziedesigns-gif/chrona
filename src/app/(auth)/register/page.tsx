import { RegisterForm } from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_30%_0%,rgba(168,85,247,0.16),transparent_32%),#05070d] px-5">
      <RegisterForm />
    </main>
  );
}
