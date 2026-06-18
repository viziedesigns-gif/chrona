import { consolidateDuplicatePhotoObjects } from "@/lib/photos";
import { apiError, requireUser } from "@/lib/permissions";

export async function POST() {
  try {
    const user = await requireUser();
    return Response.json(await consolidateDuplicatePhotoObjects(user.id));
  } catch (error) {
    return apiError(error);
  }
}
