import { z } from "zod";
import { apiError, requireUser } from "@/lib/permissions";
import { createTag, getTags } from "@/lib/tags";

const schema = z.object({
  name: z.string().min(1).max(48),
  color: z.string().max(32).optional(),
});

export async function GET() {
  try {
    const user = await requireUser();
    return Response.json({ tags: await getTags(user.id) });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Tag name is required." }, { status: 400 });
    const tag = await createTag(user.id, parsed.data.name, parsed.data.color);
    return Response.json({ tag }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
