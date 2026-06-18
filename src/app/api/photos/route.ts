import { apiError, requireUser } from "@/lib/permissions";
import { getUserPhotos } from "@/lib/photos";

export async function GET(request: Request) {
  try {
    const user = await requireUser();
    const { searchParams } = new URL(request.url);
    const data = await getUserPhotos(user.id, {
      search: searchParams.get("search"),
      year: searchParams.get("year"),
      month: searchParams.get("month"),
      favorite: searchParams.get("favorite"),
      albumId: searchParams.get("albumId"),
      tagId: searchParams.get("tagId"),
      uploadedAfter: searchParams.get("uploadedAfter"),
      sort: searchParams.get("sort"),
      page: searchParams.get("page"),
    });
    return Response.json(data);
  } catch (error) {
    const response = apiError(error);
    if (response.status === 401 || response.status === 403) return response;
    console.error("[photos:list] returning empty result after failure", error);
    return Response.json({ photos: [], total: 0, page: 1, pageSize: 36 });
  }
}
