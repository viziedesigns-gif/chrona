import { notFound } from "next/navigation";
import { FavoriteButton } from "@/components/photos/FavoriteButton";
import { PhotoDetailPanel } from "@/components/photos/PhotoDetailPanel";
import { TagPill } from "@/components/tags/TagPill";
import { getPhotoById } from "@/lib/photos";
import { requireUser } from "@/lib/permissions";
import { formatDate } from "@/lib/utils";

export default async function PhotoPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const photo = await getPhotoById(user.id, id);
  if (!photo) notFound();
  const image = photo.displayUrl ?? photo.thumbnailUrl;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <section className="overflow-hidden rounded-lg border border-white/10 bg-black">
        {image ? <img src={image} alt={photo.title ?? photo.filename} className="max-h-[78vh] w-full object-contain" /> : null}
      </section>
      <aside className="space-y-4">
        <div className="glass rounded-lg p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm text-slate-400">{formatDate(photo.dateTaken ?? photo.dateUploaded)}</p>
              <h1 className="mt-2 break-words text-xl font-semibold text-white sm:text-2xl">{photo.title || photo.filename}</h1>
            </div>
            <FavoriteButton photoId={photo.id} initial={photo.isFavorite} />
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {photo.tags.map(({ tag }) => <TagPill key={tag.id} label={tag.name} color={tag.color} />)}
          </div>
          <dl className="mt-5 space-y-2 text-sm text-slate-400">
            <div className="flex justify-between gap-3"><dt className="shrink-0">Camera</dt><dd className="min-w-0 break-words text-right">{[photo.cameraMake, photo.cameraModel].filter(Boolean).join(" ") || "Unknown"}</dd></div>
            <div className="flex justify-between gap-3"><dt className="shrink-0">Dimensions</dt><dd className="text-right">{photo.width && photo.height ? `${photo.width} x ${photo.height}` : "Unknown"}</dd></div>
            <div className="flex justify-between gap-3"><dt className="shrink-0">Filename</dt><dd className="min-w-0 truncate text-right">{photo.filename}</dd></div>
          </dl>
        </div>
        <PhotoDetailPanel photo={photo} />
      </aside>
    </div>
  );
}
