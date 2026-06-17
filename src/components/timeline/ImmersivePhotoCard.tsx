"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

export function ImmersivePhotoCard({ photo }: { photo: { id: string; title: string | null; filename: string; displayUrl: string | null; thumbnailUrl: string | null; dateTaken: Date | string | null; dateUploaded: Date | string; isFavorite: boolean } }) {
  const image = photo.displayUrl ?? photo.thumbnailUrl;

  return (
    <motion.article
      initial={{ opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className="relative min-h-[64vh] overflow-hidden rounded-lg border border-white/10 bg-slate-950"
    >
      {image ? <img src={image} alt={photo.title ?? photo.filename} className="absolute inset-0 h-full w-full object-cover" /> : null}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
      <Link href={`/photos/${photo.id}`} className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <div className="flex items-center gap-2 text-sm text-cyan-100">
          {photo.isFavorite ? <Heart size={16} fill="currentColor" /> : null}
          {formatDate(photo.dateTaken ?? photo.dateUploaded)}
        </div>
        <h3 className="mt-2 max-w-3xl text-3xl font-semibold text-white md:text-5xl">{photo.title || photo.filename}</h3>
      </Link>
    </motion.article>
  );
}
