import { notFound } from "next/navigation";
import { PhotoGrid } from "@/components/photos/PhotoGrid";
import { EmptyState } from "@/components/ui/EmptyState";
import { getAlbumById } from "@/lib/albums";
import { requireUser } from "@/lib/permissions";

export default async function AlbumDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const album = await getAlbumById(user.id, id);
  if (!album) notFound();
  const photos = album.photos.map((item) => ({ ...item.photo, albums: [], tags: item.photo.tags }));

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.22em] text-white/60 sm:text-sm sm:tracking-[0.25em]">Album</p>
      <h1 className="mt-2 break-words text-3xl font-semibold text-white sm:text-4xl">{album.name}</h1>
      <p className="mb-6 mt-3 max-w-2xl text-slate-400">{album.description ?? "A curated Chroma collection."}</p>
      {photos.length ? <PhotoGrid photos={photos} /> : <EmptyState title="No photos in this album yet." text="Add memories from the library to start shaping this collection." />}
    </div>
  );
}
