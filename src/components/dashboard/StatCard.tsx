import { ReactNode } from "react";

export function StatCard({ icon, label, value, helper }: { icon: ReactNode; label: string; value: string | number; helper?: string }) {
  return (
    <div className="glass rounded-lg p-5">
      <div className="flex items-center justify-between gap-4">
        <div className="text-sm text-slate-400">{label}</div>
        <div className="text-cyan-200">{icon}</div>
      </div>
      <div className="mt-4 text-3xl font-semibold text-white">{value}</div>
      {helper ? <p className="mt-2 text-xs text-slate-500">{helper}</p> : null}
    </div>
  );
}
