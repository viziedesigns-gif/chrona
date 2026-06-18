import { requireUser } from "@/lib/permissions";

export async function GET() {
  try {
    const user = await requireUser();
    const { getUserPhotos } = await import("@/lib/photos");
    const result = await getUserPhotos(user.id, { page: "1" });
    return Response.json({
      ok: true,
      userId: user.id,
      total: result.total,
      count: result.photos.length,
    });
  } catch (error) {
    return Response.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : null,
      },
      { status: 500 },
    );
  }
}
