import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { TimelineYearSection } from "@/components/timeline/TimelineYearSection";
import { getTimelineGroups } from "@/lib/photos";
import { requireUser } from "@/lib/permissions";

export default async function TimelinePage() {
  const user = await requireUser();
  const groups = await getTimelineGroups(user.id).catch((error) => {
    console.error("[timeline] returning empty result after photo query failure", error);
    return [];
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-white/60 sm:text-sm sm:tracking-[0.25em]">Timeline</p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Year by year</h1>
        </div>
        <ButtonLink href="/timeline/immersive" variant="secondary" className="w-full sm:w-auto">Open Immersive</ButtonLink>
      </div>
      {groups.length ? groups.map((group) => <TimelineYearSection key={group.year} group={group} />) : <EmptyState title="No memories found." text="Try changing your filters or uploading more photos." action={<ButtonLink href="/upload">Upload Photos</ButtonLink>} />}
    </div>
  );
}
