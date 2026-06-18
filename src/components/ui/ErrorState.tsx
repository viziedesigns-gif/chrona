export function ErrorState({ title = "Something went wrong", text }: { title?: string; text?: string }) {
  return (
    <div className="rounded-lg border border-white/20 bg-white/10 p-6">
      <h2 className="font-semibold text-white">{title}</h2>
      {text ? <p className="mt-2 text-sm text-white/75">{text}</p> : null}
    </div>
  );
}
