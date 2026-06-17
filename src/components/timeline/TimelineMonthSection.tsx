import { PhotoGrid } from "@/components/photos/PhotoGrid";
import { monthName } from "@/lib/utils";

export function TimelineMonthSection({ month, photos }: { month: number; photos: Parameters<typeof PhotoGrid>[0]["photos"] }) {
  return (
    <section className="mt-8">
      <h3 className="mb-4 text-lg font-semibold text-cyan-100">{monthName(month)}</h3>
      <PhotoGrid photos={photos} />
    </section>
  );
}
