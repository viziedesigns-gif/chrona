import sharp from "sharp";
import * as exifr from "exifr";
import { ALLOWED_IMAGE_TYPES, MAX_UPLOAD_SIZE_BYTES, MAX_UPLOAD_SIZE_MB } from "@/lib/constants";

export type ProcessedImage = {
  buffer: Buffer;
  contentType: string;
  bytes: number;
};

export async function fileToBuffer(file: File) {
  return Buffer.from(await file.arrayBuffer());
}

export function validateImage(file: File) {
  if (!file.size) return "File is empty.";
  if (file.size > MAX_UPLOAD_SIZE_BYTES) return `Files must be ${MAX_UPLOAD_SIZE_MB} MB or smaller.`;
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) return "Only JPG, PNG, WebP, HEIC, and HEIF images are supported.";
  return null;
}

export async function getImageDimensions(buffer: Buffer) {
  const metadata = await sharp(buffer).metadata();
  return {
    width: metadata.width ?? null,
    height: metadata.height ?? null,
  };
}

export async function createDisplayImage(buffer: Buffer): Promise<ProcessedImage> {
  const output = await sharp(buffer)
    .rotate()
    .resize({ width: 1800, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer();

  return { buffer: output, contentType: "image/webp", bytes: output.byteLength };
}

export async function createThumbnailImage(buffer: Buffer): Promise<ProcessedImage> {
  const output = await sharp(buffer)
    .rotate()
    .resize({ width: 500, height: 500, fit: "cover", withoutEnlargement: true })
    .webp({ quality: 70 })
    .toBuffer();

  return { buffer: output, contentType: "image/webp", bytes: output.byteLength };
}

export async function extractExifMetadata(buffer: Buffer) {
  try {
    const metadata = await exifr.parse(buffer, {
      gps: true,
      tiff: true,
      exif: true,
      ifd0: true,
      pick: ["DateTimeOriginal", "CreateDate", "Make", "Model", "latitude", "longitude"],
    } as unknown as Parameters<typeof exifr.parse>[1]);

    return {
      dateTaken: metadata?.DateTimeOriginal ?? metadata?.CreateDate ?? null,
      latitude: typeof metadata?.latitude === "number" ? metadata.latitude : null,
      longitude: typeof metadata?.longitude === "number" ? metadata.longitude : null,
      cameraMake: metadata?.Make ?? null,
      cameraModel: metadata?.Model ?? null,
      raw: metadata ?? null,
    };
  } catch {
    return {
      dateTaken: null,
      latitude: null,
      longitude: null,
      cameraMake: null,
      cameraModel: null,
      raw: null,
    };
  }
}

export function safeFileName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 160);
}
