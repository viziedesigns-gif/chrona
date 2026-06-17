import { EmptyState } from "@/components/ui/EmptyState";
import { ButtonLink } from "@/components/ui/Button";
import { ImmersiveTimeline } from "@/components/timeline/ImmersiveTimeline";
import { getTimelineGroups } from "@/lib/photos";
import { requireUser } from "@/lib/permissions";

export default async function ImmersivePage() {
  const user = await requireUser();
  const groups = await getTimelineGroups(user.id);
  if (!groups.length) {
    return <EmptyState title="Your timeline is waiting." text="Upload your first photos and start building a visual story from beginning to present day." action={<ButtonLink href="/upload">Upload Photos</ButtonLink>} />;
  }
  return <ImmersiveTimeline groups={groups} />;
}
