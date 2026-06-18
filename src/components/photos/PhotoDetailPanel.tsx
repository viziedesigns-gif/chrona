"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function PhotoDetailPanel({ photo }: { photo: { id: string; title: string | null; description: string | null; dateTaken: Date | string | null } }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function save(formData: FormData) {
    setBusy(true);
    await fetch(`/api/photos/${photo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: formData.get("title") || null,
        description: formData.get("description") || null,
        dateTaken: formData.get("dateTaken") || null,
      }),
    });
    setBusy(false);
    router.refresh();
  }

  async function remove() {
    if (!confirm("Delete this photo and remove its R2 objects?")) return;
    setBusy(true);
    await fetch(`/api/photos/${photo.id}`, { method: "DELETE" });
    router.push("/library");
    router.refresh();
  }

  const dateValue = photo.dateTaken ? new Date(photo.dateTaken).toISOString().slice(0, 10) : "";

  return (
    <form action={save} className="glass space-y-4 rounded-lg p-4 sm:p-5">
      <label className="block">
        <span className="text-sm text-slate-300">Title</span>
        <input name="title" defaultValue={photo.title ?? ""} className="focus-ring mt-2 min-h-10 w-full rounded-md border border-white/10 bg-white/5 px-3 text-white" />
      </label>
      <label className="block">
        <span className="text-sm text-slate-300">Description</span>
        <textarea name="description" defaultValue={photo.description ?? ""} rows={5} className="focus-ring mt-2 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-white" />
      </label>
      <label className="block">
        <span className="text-sm text-slate-300">Date taken</span>
        <input name="dateTaken" type="date" defaultValue={dateValue} className="focus-ring mt-2 min-h-10 w-full rounded-md border border-white/10 bg-white/5 px-3 text-white" />
      </label>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={busy} className="flex-1 sm:flex-none">Save Details</Button>
        <Button type="button" variant="danger" onClick={remove} disabled={busy} className="flex-1 sm:flex-none">
          <Trash2 size={16} />
          Delete
        </Button>
      </div>
    </form>
  );
}
