import { TimelineMonthSection } from "@/components/timeline/TimelineMonthSection";

export function TimelineYearSection({ group }: { group: { year: number; months: { month: number; photos: Parameters<typeof TimelineMonthSection>[0]["photos"] }[] } }) {
  return (
    <section className="glass rounded-lg p-4 sm:p-5">
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">{group.year}</h2>
      {group.months.map((month) => (
        <TimelineMonthSection key={month.month} month={month.month} photos={month.photos} />
      ))}
    </section>
  );
}
