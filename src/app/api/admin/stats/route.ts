import { prisma } from "@/lib/prisma";
import { apiError, requireAdmin } from "@/lib/permissions";

export async function GET() {
  try {
    await requireAdmin();
    const [users, photos, albums, storage] = await Promise.all([
      prisma.user.count(),
      prisma.photo.count(),
      prisma.album.count(),
      prisma.storageUsage.aggregate({ _sum: { totalBytes: true } }),
    ]);

    return Response.json({
      users,
      photos,
      albums,
      totalStorageBytes: storage._sum.totalBytes?.toString() ?? "0",
    });
  } catch (error) {
    return apiError(error);
  }
}
