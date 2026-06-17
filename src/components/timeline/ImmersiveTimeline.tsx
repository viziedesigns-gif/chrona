import { ButtonLink } from "@/components/ui/Button";
import { ImmersivePhotoCard } from "@/components/timeline/ImmersivePhotoCard";
import { TimelineProgress } from "@/components/timeline/TimelineProgress";
import { monthName } from "@/lib/utils";

type Groups = { year: number; months: { month: number; photos: Parameters<typeof ImmersivePhotoCard>[0]["photo"][] }[] }[];

export function ImmersiveTimeline({ groups }: { groups: Groups }) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_30%_0%,rgba(34,211,238,0.2),transparent_32%),#03050b] text-white">
      <header className="fixed left-0 right-0 top-0 z-30 flex items-center justify-between p-5">
        <div className="font-semibold">MemoryLine</div>
        <ButtonLink href="/timeline" variant="secondary">Exit</ButtonLink>
      </header>
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/80">Your Story</p>
        <h1 className="mt-4 text-5xl font-semibold md:text-7xl">From the beginning to now</h1>
        <p className="mt-6 text-slate-400">Scroll to begin.</p>
      </section>
      <div className="mx-auto flex max-w-7xl gap-8 px-5 pb-24">
        <TimelineProgress />
        <div className="flex-1 space-y-24">
          {groups.map((group) => (
            <section key={group.year} className="space-y-8">
              <div className="sticky top-20 z-10 rounded-lg border border-white/10 bg-black/45 p-5 backdrop-blur">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/70">Chapter</p>
                <h2 className="text-5xl font-semibold">{group.year}</h2>
              </div>
              {group.months.map((month) => (
                <div key={month.month} className="space-y-5">
                  <h3 className="text-xl text-slate-300">{monthName(month.month)}</h3>
                  {month.photos.map((photo) => (
                    <ImmersivePhotoCard key={photo.id} photo={photo} />
                  ))}
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <h2 className="text-5xl font-semibold">Present Day</h2>
        <p className="mt-4 text-slate-400">Your story continues.</p>
        <ButtonLink href="/upload" className="mt-8">Upload More Photos</ButtonLink>
      </section>
    </main>
  );
}
