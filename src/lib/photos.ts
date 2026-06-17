import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { createDisplayImage, createThumbnailImage, extractExifMetadata, fileToBuffer, getImageDimensions, safeFileName, validateImage } from "@/lib/image-processing";
import { deleteFromR2, getPublicUrl, getSignedReadUrl, uploadToR2 } from "@/lib/r2";
import { updateStorageUsage } from "@/lib/storage";

export type PhotoFilters = {
  search?: string | null;
  year?: string | null;
  month?: string | null;
  favorite?: string | null;
  albumId?: string | null;
  tagId?: string | null;
  uploadedAfter?: string | null;
  sort?: string | null;
  page?: string | null;
};

export async function createPhotoFromUpload(userId: string, file: File) {
  const validationError = validateImage(file);
  if (validationError) {
    throw new Error(validationError);
  }

  const original = await fileToBuffer(file);
  const [display, thumbnail, dimensions, exif] = await Promise.all([
    createDisplayImage(original),
    createThumbnailImage(original),
    getImageDimensions(original),
    extractExifMetadata(original),
  ]);

  const photoId = crypto.randomUUID();
  const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const originalKey = `users/${userId}/photos/${photoId}/original.${extension}`;
  const displayKey = `users/${userId}/photos/${photoId}/display.webp`;
  const thumbnailKey = `users/${userId}/photos/${photoId}/thumb.webp`;

  await Promise.all([
    uploadToR2(originalKey, original, file.type),
    uploadToR2(displayKey, display.buffer, display.contentType),
    uploadToR2(thumbnailKey, thumbnail.buffer, thumbnail.contentType),
  ]);

  const photo = await prisma.photo.create({
    data: {
      id: photoId,
      userId,
      originalKey,
      displayKey,
      thumbnailKey,
      originalUrl: getPublicUrl(originalKey),
      displayUrl: getPublicUrl(displayKey),
      thumbnailUrl: getPublicUrl(thumbnailKey),
      filename: safeFileName(file.name),
      mimeType: file.type,
      fileSize: file.size,
      width: dimensions.width,
      height: dimensions.height,
      title: file.name.replace(/\.[^.]+$/, ""),
      dateTaken: exif.dateTaken,
      latitude: exif.latitude,
      longitude: exif.longitude,
      cameraMake: exif.cameraMake,
      cameraModel: exif.cameraModel,
      metadata: {
        exif: exif.raw,
        ai: {
          summary: null,
          objects: [],
          ocrText: null,
          mood: null,
          people: [],
          processedAt: null,
        },
      },
    },
  });

  await updateStorageUsage(userId, {
    originalBytes: original.byteLength,
    optimizedBytes: display.bytes + thumbnail.bytes,
    photoCount: 1,
  });

  return photo;
}

export function photoInclude() {
  return {
    albums: { include: { album: true } },
    tags: { include: { tag: true } },
  } satisfies Prisma.PhotoInclude;
}

export async function attachPhotoUrls<T extends { displayKey: string; thumbnailKey: string; originalKey: string; displayUrl?: string | null; thumbnailUrl?: string | null; originalUrl?: string | null }>(photo: T) {
  if (photo.displayUrl && photo.thumbnailUrl) return photo;

  return {
    ...photo,
    displayUrl: photo.displayUrl ?? (await getSignedReadUrl(photo.displayKey)),
    thumbnailUrl: photo.thumbnailUrl ?? (await getSignedReadUrl(photo.thumbnailKey)),
    originalUrl: photo.originalUrl ?? (await getSignedReadUrl(photo.originalKey)),
  };
}

function dateRange(year?: string | null, month?: string | null) {
  if (!year) return undefined;
  const y = Number(year);
  if (!Number.isFinite(y)) return undefined;
  const monthIndex = month ? Number(month) - 1 : 0;
  const start = new Date(Date.UTC(y, month ? monthIndex : 0, 1));
  const end = month ? new Date(Date.UTC(y, monthIndex + 1, 1)) : new Date(Date.UTC(y + 1, 0, 1));
  return { gte: start, lt: end };
}

export async function getUserPhotos(userId: string, filters: PhotoFilters = {}) {
  const page = Math.max(Number(filters.page ?? 1), 1);
  const take = 36;
  const range = dateRange(filters.year, filters.month);
  const search = filters.search?.trim();

  const where: Prisma.PhotoWhereInput = {
    userId,
    isArchived: false,
    ...(filters.favorite === "true" ? { isFavorite: true } : {}),
    ...(filters.uploadedAfter ? { dateUploaded: { gte: new Date(filters.uploadedAfter) } } : {}),
    ...(range ? { OR: [{ dateTaken: range }, { dateTaken: null, dateUploaded: range }] } : {}),
    ...(search
      ? {
          OR: [
            { title: { contains: search } },
            { description: { contains: search } },
            { filename: { contains: search } },
          ],
        }
      : {}),
    ...(filters.albumId ? { albums: { some: { albumId: filters.albumId } } } : {}),
    ...(filters.tagId ? { tags: { some: { tagId: filters.tagId } } } : {}),
  };

  const orderBy: Prisma.PhotoOrderByWithRelationInput =
    filters.sort === "taken_asc"
      ? { dateTaken: "asc" }
      : filters.sort === "uploaded_asc"
        ? { dateUploaded: "asc" }
        : filters.sort === "uploaded_desc"
          ? { dateUploaded: "desc" }
          : { dateTaken: "desc" };

  const [photos, total] = await Promise.all([
    prisma.photo.findMany({
      where,
      orderBy,
      skip: (page - 1) * take,
      take,
      include: photoInclude(),
    }),
    prisma.photo.count({ where }),
  ]);

  return {
    photos: await Promise.all(photos.map(attachPhotoUrls)),
    total,
    page,
    pageSize: take,
  };
}

export async function getPhotoById(userId: string, photoId: string) {
  const photo = await prisma.photo.findFirst({
    where: { id: photoId, userId },
    include: photoInclude(),
  });
  return photo ? attachPhotoUrls(photo) : null;
}

export async function updatePhoto(userId: string, photoId: string, data: Prisma.PhotoUpdateInput) {
  await prisma.photo.findFirstOrThrow({ where: { id: photoId, userId } });
  return prisma.photo.update({
    where: { id: photoId },
    data,
    include: photoInclude(),
  });
}

export async function toggleFavorite(userId: string, photoId: string) {
  const photo = await prisma.photo.findFirstOrThrow({ where: { id: photoId, userId } });
  return prisma.photo.update({
    where: { id: photoId },
    data: { isFavorite: !photo.isFavorite },
  });
}

export async function deletePhoto(userId: string, photoId: string) {
  const photo = await prisma.photo.findFirstOrThrow({ where: { id: photoId, userId } });

  await Promise.allSettled([
    deleteFromR2(photo.originalKey),
    deleteFromR2(photo.displayKey),
    deleteFromR2(photo.thumbnailKey),
  ]);

  await prisma.photo.delete({ where: { id: photoId } });
  await updateStorageUsage(userId, {
    originalBytes: -photo.fileSize,
    optimizedBytes: 0,
    photoCount: -1,
  });
}

export async function getDashboardStats(userId: string) {
  const [totalPhotos, totalAlbums, favorites, recentUploads, storage] = await Promise.all([
    prisma.photo.count({ where: { userId, isArchived: false } }),
    prisma.album.count({ where: { userId } }),
    prisma.photo.count({ where: { userId, isFavorite: true } }),
    prisma.photo.findMany({
      where: { userId, isArchived: false },
      orderBy: { dateUploaded: "desc" },
      take: 6,
      include: photoInclude(),
    }),
    prisma.storageUsage.upsert({ where: { userId }, create: { userId }, update: {} }),
  ]);

  return {
    totalPhotos,
    totalAlbums,
    favorites,
    storage,
    recentUploads: await Promise.all(recentUploads.map(attachPhotoUrls)),
  };
}

export async function getTimelineGroups(userId: string) {
  const { photos } = await getUserPhotos(userId, { sort: "taken_asc" });
  const groups = new Map<number, Map<number, typeof photos>>();

  for (const photo of photos) {
    const date = photo.dateTaken ?? photo.dateUploaded;
    const year = date.getFullYear();
    const month = date.getMonth();
    if (!groups.has(year)) groups.set(year, new Map());
    const months = groups.get(year)!;
    months.set(month, [...(months.get(month) ?? []), photo]);
  }

  return Array.from(groups.entries()).map(([year, months]) => ({
    year,
    months: Array.from(months.entries()).map(([month, items]) => ({ month, photos: items })),
  }));
}
