export function TimelineProgress({ label = "Start to present" }: { label?: string }) {
  return (
    <div className="sticky top-24 hidden self-start lg:block">
      <div className="glass rounded-full px-3 py-5">
        <div className="mx-auto h-40 w-1 rounded-full bg-gradient-to-b from-cyan-300 via-violet-300 to-white/30" />
        <p className="mt-3 w-24 text-center text-xs text-slate-400">{label}</p>
      </div>
    </div>
  );
}
