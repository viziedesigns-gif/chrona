"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { CheckCircle2, ImagePlus, Loader2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

type UploadItem = {
  file: File;
  preview: string;
  status: "ready" | "uploading" | "done" | "error";
  message?: string;
};

export function PhotoUploadDropzone() {
  const [items, setItems] = useState<UploadItem[]>([]);
  const [busy, setBusy] = useState(false);

  const onDrop = useCallback((files: File[]) => {
    setItems((current) => [
      ...current,
      ...files.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
        status: "ready" as const,
      })),
    ]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { "image/*": [".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"] }, multiple: true });

  async function upload() {
    setBusy(true);
    for (let index = 0; index < items.length; index += 1) {
      if (items[index].status !== "ready") continue;
      setItems((current) => current.map((item, i) => (i === index ? { ...item, status: "uploading" } : item)));
      const form = new FormData();
      form.append("files", items[index].file);
      const response = await fetch("/api/photos/upload", { method: "POST", body: form });
      const payload = await response.json().catch(() => null);
      const result = payload?.results?.[0];
      setItems((current) =>
        current.map((item, i) =>
          i === index
            ? {
                ...item,
                status: response.ok && result?.ok ? "done" : "error",
                message: result?.error ?? payload?.error ?? "Upload failed",
              }
            : item,
        ),
      );
    }
    setBusy(false);
  }

  return (
    <div className="space-y-5">
      <div {...getRootProps()} className={`glass cursor-pointer rounded-lg p-6 text-center transition sm:p-10 ${isDragActive ? "ring-2 ring-white" : ""}`}>
        <input {...getInputProps()} />
        <ImagePlus className="mx-auto text-white" size={42} />
        <h2 className="mt-4 text-xl font-semibold text-white sm:text-2xl">Drop photos into your timeline</h2>
        <p className="mt-2 text-sm text-slate-400">JPG, PNG, WebP, HEIC, and HEIF. Each photo is stored once to avoid duplicate storage charges.</p>
      </div>

      {items.length ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <div key={`${item.file.name}-${index}`} className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
                <img src={item.preview} alt={item.file.name} className="aspect-[4/3] w-full object-cover" />
                <div className="flex items-center justify-between gap-3 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-white">{item.file.name}</p>
                    <p className="text-xs text-slate-500">{(item.file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                  {item.status === "uploading" ? <Loader2 className="animate-spin text-white" size={18} /> : null}
                  {item.status === "done" ? <CheckCircle2 className="text-white" size={18} /> : null}
                  {item.status === "error" ? <XCircle className="text-white" size={18} /> : null}
                </div>
                {item.message ? <p className="px-3 pb-3 text-xs text-white/75">{item.message}</p> : null}
              </div>
            ))}
          </div>
          <Button className="w-full sm:w-auto" onClick={upload} disabled={busy || items.every((item) => item.status !== "ready")}>
            {busy ? "Uploading..." : "Upload Photos"}
          </Button>
        </>
      ) : null}
    </div>
  );
}
