import { apiError, requireUser } from "@/lib/permissions";
import { createPhotoFromUpload } from "@/lib/photos";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const form = await request.formData();
    const files = form.getAll("files").filter((file): file is File => file instanceof File);

    if (!files.length) {
      return Response.json({ error: "No files were provided." }, { status: 400 });
    }

    const results = [];
    for (const file of files) {
      try {
        const photo = await createPhotoFromUpload(user.id, file);
        results.push({ ok: true, photo });
      } catch (error) {
        results.push({ ok: false, filename: file.name, error: error instanceof Error ? error.message : "Upload failed" });
      }
    }

    return Response.json({ results });
  } catch (error) {
    return apiError(error);
  }
}
