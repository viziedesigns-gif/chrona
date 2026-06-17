import Link from "next/link";
import { Calendar } from "lucide-react";
import { FavoriteButton } from "@/components/photos/FavoriteButton";
import { TagPill } from "@/components/tags/TagPill";
import { formatDate } from "@/lib/utils";

type PhotoCardPhoto = {
  id: string;
  title: string | null;
  filename: string;
  thumbnailUrl: string | null;
  displayUrl: string | null;
  dateTaken: Date | string | null;
  dateUploaded: Date | string;
  isFavorite: boolean;
  tags?: { tag: { id: string; name: string; color: string | null } }[];
};

export function PhotoCard({ photo }: { photo: PhotoCardPhoto }) {
  const image = photo.thumbnailUrl ?? photo.displayUrl;

  return (
    <article className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
      <div className="relative aspect-[4/3] bg-slate-900">
        {image ? (
          <img src={image} alt={photo.title ?? photo.filename} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">No preview</div>
        )}
        <div className="absolute right-3 top-3">
          <FavoriteButton photoId={photo.id} initial={photo.isFavorite} />
        </div>
      </div>
      <div className="p-4">
        <Link href={`/photos/${photo.id}`} className="focus-ring block truncate text-sm font-semibold text-white hover:text-cyan-200">
          {photo.title || photo.filename}
        </Link>
        <div className="mt-2 flex items-center gap-2 text-xs text-slate-400">
          <Calendar size={14} />
          {formatDate(photo.dateTaken ?? photo.dateUploaded)}
        </div>
        {photo.tags?.length ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {photo.tags.slice(0, 3).map(({ tag }) => (
              <TagPill key={tag.id} label={tag.name} color={tag.color} />
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
