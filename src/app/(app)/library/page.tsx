import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { PhotoFilters } from "@/components/photos/PhotoFilters";
import { PhotoGrid } from "@/components/photos/PhotoGrid";
import { getUserPhotos } from "@/lib/photos";
import { requireUser } from "@/lib/permissions";

export default async function LibraryPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireUser();
  const params = await searchParams;
  const result = await getUserPhotos(user.id, {
    search: params.search as string,
    year: params.year as string,
    month: params.month as string,
    favorite: params.favorite as string,
    sort: params.sort as string,
    page: params.page as string,
  });

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-200/70">Library</p>
          <h1 className="mt-2 text-4xl font-semibold text-white">All photos</h1>
        </div>
        <ButtonLink href="/upload">Upload Photos</ButtonLink>
      </div>
      <PhotoFilters searchParams={params} />
      {result.photos.length ? <PhotoGrid photos={result.photos} /> : <EmptyState title="No memories found." text="Try changing your filters or uploading more photos." action={<ButtonLink href="/upload">Upload Photos</ButtonLink>} />}
    </div>
  );
}
