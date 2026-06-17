import Link from "next/link";
import { Images } from "lucide-react";

export function AlbumCard({ album }: { album: { id: string; name: string; description: string | null; photos: { photo: { thumbnailUrl: string | null; displayUrl: string | null } }[] } }) {
  const cover = album.photos[0]?.photo.thumbnailUrl ?? album.photos[0]?.photo.displayUrl;

  return (
    <Link href={`/albums/${album.id}`} className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] transition hover:bg-white/[0.07]">
      <div className="aspect-[4/3] bg-slate-900">
        {cover ? <img src={cover} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center text-slate-600"><Images size={36} /></div>}
      </div>
      <div className="p-4">
        <h2 className="font-semibold text-white">{album.name}</h2>
        <p className="mt-1 line-clamp-2 text-sm text-slate-400">{album.description ?? "A curated collection of memories."}</p>
        <p className="mt-3 text-xs text-slate-500">{album.photos.length} photos</p>
      </div>
    </Link>
  );
}
