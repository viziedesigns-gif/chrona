import { z } from "zod";
import { apiError, requireUser } from "@/lib/permissions";
import { addTagToPhoto } from "@/lib/tags";

const schema = z.object({ tagId: z.string().min(1) });

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await context.params;
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Tag is required." }, { status: 400 });
    const tag = await addTagToPhoto(user.id, id, parsed.data.tagId);
    return Response.json({ tag });
  } catch (error) {
    return apiError(error);
  }
}
