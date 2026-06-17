import { prisma } from "@/lib/prisma";

type StorageDelta = {
  originalBytes: number;
  optimizedBytes: number;
  photoCount: number;
};

export async function updateStorageUsage(userId: string, delta: StorageDelta) {
  return prisma.storageUsage.upsert({
    where: { userId },
    create: {
      userId,
      totalBytes: BigInt(delta.originalBytes + delta.optimizedBytes),
      originalBytes: BigInt(delta.originalBytes),
      optimizedBytes: BigInt(delta.optimizedBytes),
      photoCount: delta.photoCount,
    },
    update: {
      totalBytes: { increment: BigInt(delta.originalBytes + delta.optimizedBytes) },
      originalBytes: { increment: BigInt(delta.originalBytes) },
      optimizedBytes: { increment: BigInt(delta.optimizedBytes) },
      photoCount: { increment: delta.photoCount },
    },
  });
}

export async function getStorageUsage(userId: string) {
  return prisma.storageUsage.upsert({
    where: { userId },
    create: { userId },
    update: {},
  });
}
