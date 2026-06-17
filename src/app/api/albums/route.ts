import { z } from "zod";
import { apiError, requireUser } from "@/lib/permissions";
import { createAlbum, getAlbums } from "@/lib/albums";

const schema = z.object({
  name: z.string().min(1).max(120),
  description: z.string().max(1000).optional(),
});

export async function GET() {
  try {
    const user = await requireUser();
    return Response.json({ albums: await getAlbums(user.id) });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Album name is required." }, { status: 400 });
    const album = await createAlbum(user.id, parsed.data);
    return Response.json({ album }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
