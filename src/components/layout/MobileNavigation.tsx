"use client";

import {
  Album,
  Clock3,
  Grid3X3,
  Home,
  Images,
  Menu,
  Settings,
  Shield,
  Upload,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { APP_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

const primaryItems = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/library", label: "Library", icon: Grid3X3 },
  { href: "/upload", label: "Upload", icon: Upload, prominent: true },
  { href: "/timeline", label: "Timeline", icon: Clock3 },
];

const allItems = [
  ...primaryItems,
  { href: "/timeline/immersive", label: "Immersive", icon: Images },
  { href: "/albums", label: "Albums", icon: Album },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/admin", label: "Admin", icon: Shield },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#070a12]/95 px-2 pb-[max(0.45rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-16px_48px_rgba(0,0,0,0.5)] backdrop-blur-xl lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 items-end">
          {primaryItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "focus-ring relative flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-medium text-slate-400 transition",
                  active && "text-white",
                  item.prominent && "-mt-5",
                )}
              >
                <span
                  className={cn(
                    "flex size-8 items-center justify-center rounded-lg",
                    item.prominent &&
                      "size-12 rounded-2xl bg-white text-black shadow-[0_10px_28px_rgba(255,255,255,0.2)]",
                    active && !item.prominent && "bg-white/10",
                  )}
                >
                  <Icon size={item.prominent ? 21 : 19} />
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="focus-ring flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-medium text-slate-400 transition hover:text-white"
          >
            <span className="flex size-8 items-center justify-center rounded-lg">
              <Menu size={19} />
            </span>
            <span>More</span>
          </button>
        </div>
      </nav>

      <div
        className={cn(
          "fixed inset-0 z-[60] lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!open}
      >
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity",
            open ? "opacity-100" : "opacity-0",
          )}
        />
        <aside
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className={cn(
            "absolute inset-x-3 bottom-3 max-h-[85dvh] overflow-y-auto rounded-[1.75rem] border border-white/10 bg-[#0b0e17] p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl transition duration-300",
            open ? "translate-y-0 opacity-100" : "translate-y-[110%] opacity-0",
          )}
        >
          <div className="flex items-center justify-between px-2 pb-4">
            <div>
              <p className="font-semibold text-white">{APP_NAME}</p>
              <p className="text-xs text-slate-500">Private memory vault</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="focus-ring flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white"
            >
              <X size={19} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {allItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "focus-ring flex min-h-20 flex-col justify-between rounded-2xl border border-white/8 bg-white/[0.035] p-3 text-sm text-slate-300 transition",
                    active && "border-white/20 bg-white/10 text-white",
                  )}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </aside>
      </div>
    </>
  );
}
