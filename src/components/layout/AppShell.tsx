import { ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";

export function AppShell({ children, userName }: { children: ReactNode; userName?: string | null }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_20%_0%,rgba(34,211,238,0.12),transparent_32%),radial-gradient(circle_at_85%_10%,rgba(168,85,247,0.13),transparent_28%),#05070d]">
      <div className="flex">
        <Sidebar />
        <main className="min-h-screen flex-1">
          <Topbar name={userName} />
          <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
