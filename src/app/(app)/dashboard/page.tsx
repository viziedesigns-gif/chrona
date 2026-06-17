import { Album, Database, Heart, Image as ImageIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { PhotoGrid } from "@/components/photos/PhotoGrid";
import { StatCard } from "@/components/dashboard/StatCard";
import { getDashboardStats } from "@/lib/photos";
import { requireUser } from "@/lib/permissions";
import { formatBytes } from "@/lib/utils";

export default async function DashboardPage() {
  const user = await requireUser();
  const stats = await getDashboardStats(user.id);

  return (
    <div className="space-y-8">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-200/70">Overview</p>
          <h1 className="mt-2 text-4xl font-semibold text-white">Your memory vault</h1>
        </div>
        <div className="flex gap-2">
          <ButtonLink href="/upload">Upload Photos</ButtonLink>
          <ButtonLink href="/timeline/immersive" variant="secondary">Open Immersive Timeline</ButtonLink>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-4">
        <StatCard icon={<ImageIcon size={20} />} label="Total photos" value={stats.totalPhotos} />
        <StatCard icon={<Album size={20} />} label="Albums" value={stats.totalAlbums} />
        <StatCard icon={<Database size={20} />} label="Storage used" value={formatBytes(stats.storage.totalBytes)} />
        <StatCard icon={<Heart size={20} />} label="Favorites" value={stats.favorites} />
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-semibold text-white">Recent uploads</h2>
        {stats.recentUploads.length ? (
          <PhotoGrid photos={stats.recentUploads} />
        ) : (
          <EmptyState title="Your timeline is waiting." text="Upload your first photos and start building a visual story from beginning to present day." action={<ButtonLink href="/upload">Upload Photos</ButtonLink>} />
        )}
      </section>
    </div>
  );
}
