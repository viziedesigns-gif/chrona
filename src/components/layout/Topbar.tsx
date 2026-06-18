import { LogOut, Upload } from "lucide-react";
import { signOut } from "@/lib/auth";
import { ButtonLink } from "@/components/ui/Button";

export function Topbar({ name }: { name?: string | null }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#05070d]/75 px-4 py-3 backdrop-blur md:px-8">
      <div className="flex min-w-0 items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[10px] uppercase tracking-[0.18em] text-white/60 sm:text-xs sm:tracking-[0.22em]">Memory workspace</p>
          <h1 className="truncate text-base font-semibold text-white sm:text-lg">{name ? `Welcome back, ${name}` : "Welcome back"}</h1>
        </div>
        <div className="flex items-center gap-2">
          <ButtonLink href="/upload" className="hidden sm:inline-flex">
            <Upload size={16} />
            Upload
          </ButtonLink>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
          >
            <button aria-label="Sign out" className="focus-ring inline-flex min-h-10 items-center justify-center rounded-md border border-white/15 bg-white/8 px-3 text-slate-200 transition hover:bg-white/12" title="Sign out">
              <LogOut size={17} />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
