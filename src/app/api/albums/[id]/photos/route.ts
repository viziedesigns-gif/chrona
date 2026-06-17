import { z } from "zod";
import { addPhotoToAlbum } from "@/lib/albums";
import { apiError, requireUser } from "@/lib/permissions";

const schema = z.object({ photoId: z.string().min(1) });

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await context.params;
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Photo is required." }, { status: 400 });
    const albumPhoto = await addPhotoToAlbum(user.id, id, parsed.data.photoId);
    return Response.json({ albumPhoto });
  } catch (error) {
    return apiError(error);
  }
}
