export const APP_NAME = "MemoryLine";

export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
];

export const PLAN_LIMITS = {
  FREE: {
    maxPhotos: 500,
    maxStorageBytes: 2 * 1024 * 1024 * 1024,
  },
  PRO: {
    maxPhotos: 10000,
    maxStorageBytes: 100 * 1024 * 1024 * 1024,
  },
  FAMILY: {
    maxPhotos: 50000,
    maxStorageBytes: 500 * 1024 * 1024 * 1024,
  },
} as const;

export const MAX_UPLOAD_SIZE_MB = Number(process.env.MAX_UPLOAD_SIZE_MB ?? 15);
export const MAX_UPLOAD_SIZE_BYTES = MAX_UPLOAD_SIZE_MB * 1024 * 1024;
