"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Album, BarChart3, Clock3, Grid3X3, Home, Images, Settings, Shield, Upload } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/library", label: "Library", icon: Grid3X3 },
  { href: "/upload", label: "Upload", icon: Upload },
  { href: "/timeline", label: "Timeline", icon: Clock3 },
  { href: "/timeline/immersive", label: "Immersive", icon: Images },
  { href: "/albums", label: "Albums", icon: Album },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/admin", label: "Admin", icon: Shield },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-72 border-r border-white/10 bg-[#060916]/90 p-5 lg:block">
      <Link href="/dashboard" className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-md bg-cyan-300 text-slate-950">
          <BarChart3 size={20} />
        </span>
        <span>
          <span className="block text-lg font-semibold">{APP_NAME}</span>
          <span className="text-xs text-slate-400">Private memory vault</span>
        </span>
      </Link>
      <nav className="mt-10 space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "focus-ring flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/8 hover:text-white",
                active && "bg-white/10 text-white ring-1 ring-white/10",
              )}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
