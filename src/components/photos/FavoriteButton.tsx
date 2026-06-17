"use client";

import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function FavoriteButton({ photoId, initial }: { photoId: string; initial: boolean }) {
  const [favorite, setFavorite] = useState(initial);
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function toggle() {
    setBusy(true);
    const previous = favorite;
    setFavorite(!favorite);
    const response = await fetch(`/api/photos/${photoId}/favorite`, { method: "POST" });
    if (!response.ok) setFavorite(previous);
    setBusy(false);
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={busy}
      className={cn("focus-ring inline-flex size-9 items-center justify-center rounded-md bg-black/45 text-white backdrop-blur transition hover:bg-black/65", favorite && "text-rose-300")}
      title={favorite ? "Remove favorite" : "Favorite"}
    >
      <Heart size={18} fill={favorite ? "currentColor" : "none"} />
    </button>
  );
}
