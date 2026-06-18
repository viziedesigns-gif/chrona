import { Album, Clock3, Images, Star } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { ButtonLink } from "@/components/ui/Button";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/permissions";

export default async function DashboardPage() {
  const user = await requireUser();
  const [photos, favorites, albums] = await Promise.all([
    prisma.photo.count({ where: { userId: user.id } }),
    prisma.photo.count({ where: { userId: user.id, isFavorite: true } }),
    prisma.album.count({ where: { userId: user.id } }),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-white/60 sm:text-sm sm:tracking-[0.25em]">
            Home
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
            Your memory vault
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
            A quick look at the story you have saved so far.
          </p>
        </div>
        <ButtonLink href="/upload" className="w-full sm:w-auto">
          Add Photos
        </ButtonLink>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        <StatCard label="Photos" value={photos} icon={<Images size={18} />} />
        <StatCard label="Favorites" value={favorites} icon={<Star size={18} />} />
        <div className="col-span-2 lg:col-span-1">
          <StatCard label="Albums" value={albums} icon={<Album size={18} />} />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <ButtonLink
          href="/timeline"
          variant="secondary"
          className="min-h-24 justify-between rounded-2xl px-5 text-base"
        >
          Explore your timeline
          <Clock3 size={20} />
        </ButtonLink>
        <ButtonLink
          href="/timeline/immersive"
          variant="secondary"
          className="min-h-24 justify-between rounded-2xl px-5 text-base"
        >
          Enter immersive mode
          <Images size={20} />
        </ButtonLink>
      </div>
    </div>
  );
}
