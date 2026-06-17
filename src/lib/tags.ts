import { prisma } from "@/lib/prisma";

export async function createTag(userId: string, name: string, color?: string) {
  return prisma.tag.upsert({
    where: { userId_name: { userId, name } },
    create: { userId, name, color },
    update: { color },
  });
}

export async function getTags(userId: string) {
  return prisma.tag.findMany({
    where: { userId },
    orderBy: { name: "asc" },
    include: { _count: { select: { photos: true } } },
  });
}

export async function addTagToPhoto(userId: string, photoId: string, tagId: string) {
  await Promise.all([
    prisma.photo.findFirstOrThrow({ where: { id: photoId, userId } }),
    prisma.tag.findFirstOrThrow({ where: { id: tagId, userId } }),
  ]);

  return prisma.photoTag.upsert({
    where: { photoId_tagId: { photoId, tagId } },
    create: { photoId, tagId },
    update: {},
  });
}

export async function removeTagFromPhoto(userId: string, photoId: string, tagId: string) {
  await prisma.photo.findFirstOrThrow({ where: { id: photoId, userId } });
  return prisma.photoTag.delete({ where: { photoId_tagId: { photoId, tagId } } });
}
