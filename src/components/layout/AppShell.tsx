import { ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { MobileNavigation } from "@/components/layout/MobileNavigation";

export function AppShell({ children, userName }: { children: ReactNode; userName?: string | null }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-black">
      <div className="flex">
        <Sidebar />
        <main className="min-h-screen min-w-0 flex-1 pb-24 lg:pb-0">
          <Topbar name={userName} />
          <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:py-8 md:px-8">{children}</div>
        </main>
      </div>
      <MobileNavigation />
    </div>
  );
}
