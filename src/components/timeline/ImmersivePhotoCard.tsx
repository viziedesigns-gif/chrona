"use client";

import {
  motion,
  type MotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { Heart } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

type Photo = {
  id: string;
  title: string | null;
  filename: string;
  displayUrl: string | null;
  thumbnailUrl: string | null;
  dateTaken: Date | string | null;
  dateUploaded: Date | string;
  isFavorite: boolean;
};

export function ImmersivePhotoCard({
  photo,
  index,
  total,
  timelineProgress,
  speedScale,
}: {
  photo: Photo;
  index: number;
  total: number;
  timelineProgress: MotionValue<number>;
  speedScale: MotionValue<number>;
}) {
  const image = photo.displayUrl ?? photo.thumbnailUrl;
  const prefersReducedMotion = useReducedMotion();
  const center = total <= 1 ? 0.5 : index / (total - 1);
  const imageX = useTransform(
    timelineProgress,
    [Math.max(0, center - 0.22), center, Math.min(1, center + 0.22)],
    prefersReducedMotion ? ["0%", "0%", "0%"] : ["-9%", "0%", "9%"],
  );

  return (
    <motion.article
      style={{ scale: speedScale }}
      className={`group relative aspect-[4/5] w-[72vw] max-w-[520px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-950 shadow-[0_30px_100px_rgba(0,0,0,0.65)] sm:w-[52vw] lg:w-[38vw] ${
        index % 2 === 0 ? "-translate-y-[8vh]" : "translate-y-[8vh]"
      }`}
    >
      {image ? (
        <motion.img
          src={image}
          alt={photo.title ?? photo.filename}
          style={{ x: imageX, scale: 1.16 }}
          className="absolute -inset-x-[12%] inset-y-0 h-full w-[124%] max-w-none object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-violet-950 via-zinc-950 to-black" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/5 to-black/25 transition-colors duration-500 group-hover:via-black/10" />
      <div className="absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/10" />
      <Link
        href={`/photos/${photo.id}`}
        className="absolute inset-0 flex flex-col justify-end p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80 sm:p-7"
      >
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-white/60">
          {photo.isFavorite ? <Heart size={13} fill="currentColor" /> : null}
          {formatDate(photo.dateTaken ?? photo.dateUploaded)}
        </div>
        <h3 className="mt-3 line-clamp-2 text-2xl font-medium tracking-[-0.035em] text-white sm:text-3xl">
          {photo.title || photo.filename}
        </h3>
        <div className="mt-5 h-px w-0 bg-white/65 transition-all duration-500 group-hover:w-16" />
      </Link>
    </motion.article>
  );
}
