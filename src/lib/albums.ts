import { prisma } from "@/lib/prisma";

export async function createAlbum(userId: string, data: { name: string; description?: string }) {
  return prisma.album.create({ data: { userId, ...data } });
}

export async function getAlbums(userId: string) {
  return prisma.album.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    include: { photos: { take: 4, include: { photo: true } } },
  });
}

export async function getAlbumById(userId: string, albumId: string) {
  return prisma.album.findFirst({
    where: { id: albumId, userId },
    include: { photos: { include: { photo: { include: { tags: { include: { tag: true } } } } } } },
  });
}

export async function updateAlbum(userId: string, albumId: string, data: { name?: string; description?: string }) {
  await prisma.album.findFirstOrThrow({ where: { id: albumId, userId } });
  return prisma.album.update({ where: { id: albumId }, data });
}

export async function deleteAlbum(userId: string, albumId: string) {
  await prisma.album.findFirstOrThrow({ where: { id: albumId, userId } });
  return prisma.album.delete({ where: { id: albumId } });
}

export async function addPhotoToAlbum(userId: string, albumId: string, photoId: string) {
  await Promise.all([
    prisma.album.findFirstOrThrow({ where: { id: albumId, userId } }),
    prisma.photo.findFirstOrThrow({ where: { id: photoId, userId } }),
  ]);

  return prisma.albumPhoto.upsert({
    where: { albumId_photoId: { albumId, photoId } },
    create: { albumId, photoId },
    update: {},
  });
}

export async function removePhotoFromAlbum(userId: string, albumId: string, photoId: string) {
  await prisma.album.findFirstOrThrow({ where: { id: albumId, userId } });
  return prisma.albumPhoto.delete({ where: { albumId_photoId: { albumId, photoId } } });
}
