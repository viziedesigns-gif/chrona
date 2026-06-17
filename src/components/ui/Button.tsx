import Link from "next/link";
import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const styles = {
  primary: "bg-cyan-300 text-slate-950 hover:bg-cyan-200",
  secondary: "border border-white/15 bg-white/8 text-white hover:bg-white/12",
  ghost: "text-slate-300 hover:bg-white/10 hover:text-white",
  danger: "border border-rose-400/40 bg-rose-500/10 text-rose-100 hover:bg-rose-500/20",
};

type Props = {
  variant?: keyof typeof styles;
  children: ReactNode;
  className?: string;
};

export function Button({ variant = "primary", className, ...props }: Props & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn("focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition", styles[variant], className)}
      {...props}
    />
  );
}

export function ButtonLink({ variant = "primary", className, ...props }: Props & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <Link
      className={cn("focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition", styles[variant], className)}
      {...props}
    />
  );
}
