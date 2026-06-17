import { apiError, requireUser } from "@/lib/permissions";
import { toggleFavorite } from "@/lib/photos";

export async function POST(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await context.params;
    const photo = await toggleFavorite(user.id, id);
    return Response.json({ photo });
  } catch (error) {
    return apiError(error);
  }
}
