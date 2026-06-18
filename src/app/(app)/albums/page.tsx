import { AlbumCard } from "@/components/albums/AlbumCard";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { getAlbums } from "@/lib/albums";
import { requireUser } from "@/lib/permissions";

export default async function AlbumsPage() {
  const user = await requireUser();
  const albums = await getAlbums(user.id);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-white/60 sm:text-sm sm:tracking-[0.25em]">Albums</p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Collections</h1>
        </div>
        <form action="/api/albums" className="hidden" />
      </div>
      {albums.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{albums.map((album) => <AlbumCard key={album.id} album={album} />)}</div> : <EmptyState title="Create your first collection." text="Group memories by family, events, trips, milestones, or seasons." action={<ButtonLink href="/library">Choose Photos</ButtonLink>} />}
    </div>
  );
}
