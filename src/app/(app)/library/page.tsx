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
  }).catch((error) => {
    console.error("[library] returning empty result after photo query failure", error);
    return { photos: [], total: 0, page: 1, pageSize: 36 };
  });

  return (
    <div>
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-white/60 sm:text-sm sm:tracking-[0.25em]">Library</p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">All photos</h1>
        </div>
        <ButtonLink href="/upload" className="w-full sm:w-auto">Upload Photos</ButtonLink>
      </div>
      <PhotoFilters searchParams={params} />
      {result.photos.length ? <PhotoGrid photos={result.photos} /> : <EmptyState title="No memories found." text="Try changing your filters or uploading more photos." action={<ButtonLink href="/upload">Upload Photos</ButtonLink>} />}
    </div>
  );
}
