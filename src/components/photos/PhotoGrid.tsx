import { PhotoCard } from "@/components/photos/PhotoCard";

export function PhotoGrid({ photos }: { photos: Parameters<typeof PhotoCard>[0]["photo"][] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {photos.map((photo) => (
        <PhotoCard key={photo.id} photo={photo} />
      ))}
    </div>
  );
}
