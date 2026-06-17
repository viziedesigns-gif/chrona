import { prisma } from "@/lib/prisma";
import { apiError, requireAdmin } from "@/lib/permissions";

export async function GET() {
  try {
    await requireAdmin();
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        _count: { select: { photos: true, albums: true } },
      },
    });
    return Response.json({ users });
  } catch (error) {
    return apiError(error);
  }
}
