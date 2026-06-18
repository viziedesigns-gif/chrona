import { ReactNode } from "react";

export function EmptyState({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return (
    <div className="glass flex min-h-64 flex-col items-center justify-center rounded-lg p-5 text-center sm:min-h-72 sm:p-8">
      <h2 className="text-2xl font-semibold text-white">{title}</h2>
      <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">{text}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
