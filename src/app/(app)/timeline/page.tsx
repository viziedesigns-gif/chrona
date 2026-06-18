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
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-white/60">Timeline</p>
          <h1 className="mt-2 text-4xl font-semibold text-white">Year by year</h1>
        </div>
        <ButtonLink href="/timeline/immersive" variant="secondary">Open Immersive</ButtonLink>
      </div>
      {groups.length ? groups.map((group) => <TimelineYearSection key={group.year} group={group} />) : <EmptyState title="No memories found." text="Try changing your filters or uploading more photos." action={<ButtonLink href="/upload">Upload Photos</ButtonLink>} />}
    </div>
  );
}
