import { apiError, requireUser } from "@/lib/permissions";
import { removeTagFromPhoto } from "@/lib/tags";

export async function DELETE(_: Request, context: { params: Promise<{ id: string; tagId: string }> }) {
  try {
    const user = await requireUser();
    const { id, tagId } = await context.params;
    await removeTagFromPhoto(user.id, id, tagId);
    return Response.json({ ok: true });
  } catch (error) {
    return apiError(error);
  }
}
