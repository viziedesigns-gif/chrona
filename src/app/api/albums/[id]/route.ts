import { z } from "zod";
import { apiError, requireUser } from "@/lib/permissions";
import { deleteAlbum, getAlbumById, updateAlbum } from "@/lib/albums";

const schema = z.object({
  name: z.string().min(1).max(120).optional(),
  description: z.string().max(1000).optional(),
});

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await context.params;
    const album = await getAlbumById(user.id, id);
    if (!album) return Response.json({ error: "Album not found" }, { status: 404 });
    return Response.json({ album });
  } catch (error) {
    return apiError(error);
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await context.params;
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Invalid album update." }, { status: 400 });
    const album = await updateAlbum(user.id, id, parsed.data);
    return Response.json({ album });
  } catch (error) {
    return apiError(error);
  }
}

export async function DELETE(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await context.params;
    await deleteAlbum(user.id, id);
    return Response.json({ ok: true });
  } catch (error) {
    return apiError(error);
  }
}
