import { apiError, requireUser } from "@/lib/permissions";
import { getStorageUsage } from "@/lib/storage";

export async function GET() {
  try {
    const user = await requireUser();
    const storage = await getStorageUsage(user.id);
    return Response.json({
      storage: {
        ...storage,
        totalBytes: storage.totalBytes.toString(),
        originalBytes: storage.originalBytes.toString(),
        optimizedBytes: storage.optimizedBytes.toString(),
      },
    });
  } catch (error) {
    return apiError(error);
  }
}
