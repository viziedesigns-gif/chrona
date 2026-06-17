import { LogOut, Upload } from "lucide-react";
import { signOut } from "@/lib/auth";
import { ButtonLink } from "@/components/ui/Button";

export function Topbar({ name }: { name?: string | null }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#05070d]/75 px-4 py-3 backdrop-blur md:px-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-cyan-200/70">Memory workspace</p>
          <h1 className="text-lg font-semibold text-white">{name ? `Welcome back, ${name}` : "Welcome back"}</h1>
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
            <button className="focus-ring inline-flex min-h-10 items-center justify-center rounded-md border border-white/15 bg-white/8 px-3 text-slate-200 transition hover:bg-white/12" title="Sign out">
              <LogOut size={17} />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
