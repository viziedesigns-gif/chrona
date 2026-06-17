export function ErrorState({ title = "Something went wrong", text }: { title?: string; text?: string }) {
  return (
    <div className="rounded-lg border border-rose-400/30 bg-rose-500/10 p-6">
      <h2 className="font-semibold text-rose-100">{title}</h2>
      {text ? <p className="mt-2 text-sm text-rose-100/75">{text}</p> : null}
    </div>
  );
}
