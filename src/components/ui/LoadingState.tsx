export function LoadingState({ label = "Loading" }: { label?: string }) {
  return (
    <div className="glass rounded-lg p-6 text-sm text-slate-300">
      <div className="h-2 w-32 animate-pulse rounded-full bg-cyan-300/40" />
      <p className="mt-4">{label}...</p>
    </div>
  );
}
