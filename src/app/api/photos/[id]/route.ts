import { z } from "zod";
import { apiError, requireUser } from "@/lib/permissions";
import { deletePhoto, getPhotoById, updatePhoto } from "@/lib/photos";

const updateSchema = z.object({
  title: z.string().max(180).nullable().optional(),
  description: z.string().max(5000).nullable().optional(),
  dateTaken: z.string().nullable().optional(),
});

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await context.params;
    const photo = await getPhotoById(user.id, id);
    if (!photo) return Response.json({ error: "Photo not found" }, { status: 404 });
    return Response.json({ photo });
  } catch (error) {
    return apiError(error);
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await context.params;
    const parsed = updateSchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Invalid photo update." }, { status: 400 });

    const photo = await updatePhoto(user.id, id, {
      title: parsed.data.title,
      description: parsed.data.description,
      dateTaken: parsed.data.dateTaken ? new Date(parsed.data.dateTaken) : parsed.data.dateTaken,
    });

    return Response.json({ photo });
  } catch (error) {
    return apiError(error);
  }
}

export async function DELETE(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await context.params;
    await deletePhoto(user.id, id);
    return Response.json({ ok: true });
  } catch (error) {
    return apiError(error);
  }
}
