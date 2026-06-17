export function TagPill({ label, color }: { label: string; color?: string | null }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 px-2.5 py-1 text-xs text-slate-200" style={{ backgroundColor: color ?? "rgba(255,255,255,0.06)" }}>
      {label}
    </span>
  );
}
