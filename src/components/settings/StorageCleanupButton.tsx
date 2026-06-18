"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function StorageCleanupButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function consolidate() {
    setBusy(true);
    setMessage("");

    const response = await fetch("/api/storage/consolidate", { method: "POST" });
    const result = await response.json().catch(() => null);

    if (!response.ok) {
      setMessage(result?.error ?? "Storage cleanup failed.");
      setBusy(false);
      return;
    }

    const reclaimedMb = (Number(result.bytesReclaimed ?? 0) / 1024 / 1024).toFixed(1);
    setMessage(
      result.photosConsolidated
        ? `Reclaimed ${reclaimedMb} MB from ${result.photosConsolidated} photo${result.photosConsolidated === 1 ? "" : "s"}.`
        : "No duplicate photo objects were found.",
    );
    setBusy(false);
    router.refresh();
  }

  return (
    <div className="mt-5">
      <Button onClick={consolidate} disabled={busy} variant="secondary">
        {busy ? "Checking storage..." : "Reclaim Duplicate Storage"}
      </Button>
      {message ? <p className="mt-3 text-sm text-white/70">{message}</p> : null}
    </div>
  );
}
