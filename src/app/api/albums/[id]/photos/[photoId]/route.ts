import { removePhotoFromAlbum } from "@/lib/albums";
import { apiError, requireUser } from "@/lib/permissions";

export async function DELETE(_: Request, context: { params: Promise<{ id: string; photoId: string }> }) {
  try {
    const user = await requireUser();
    const { id, photoId } = await context.params;
    await removePhotoFromAlbum(user.id, id, photoId);
    return Response.json({ ok: true });
  } catch (error) {
    return apiError(error);
  }
}
