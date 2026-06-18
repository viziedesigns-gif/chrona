import { DeleteObjectCommand, GetObjectCommand, HeadObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

function env(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is required for Cloudflare R2 operations`);
  }
  return value;
}

export function r2Client() {
  return new S3Client({
    region: "auto",
    endpoint: env("R2_ENDPOINT"),
    credentials: {
      accessKeyId: env("R2_ACCESS_KEY_ID"),
      secretAccessKey: env("R2_SECRET_ACCESS_KEY"),
    },
  });
}

export async function uploadToR2(key: string, buffer: Buffer, contentType: string) {
  await r2Client().send(
    new PutObjectCommand({
      Bucket: env("R2_BUCKET_NAME"),
      Key: key,
      Body: buffer,
      ContentType: contentType,
    }),
  );
}

export async function deleteFromR2(key: string) {
  await r2Client().send(
    new DeleteObjectCommand({
      Bucket: env("R2_BUCKET_NAME"),
      Key: key,
    }),
  );
}

export async function getR2ObjectInfo(key: string) {
  const response = await r2Client().send(
    new HeadObjectCommand({
      Bucket: env("R2_BUCKET_NAME"),
      Key: key,
    }),
  );

  return {
    bytes: response.ContentLength ?? 0,
    etag: response.ETag?.replaceAll('"', "") ?? null,
  };
}

export async function getSignedReadUrl(key: string) {
  return getSignedUrl(
    r2Client(),
    new GetObjectCommand({
      Bucket: env("R2_BUCKET_NAME"),
      Key: key,
    }),
    { expiresIn: 60 * 10 },
  );
}

export function getPublicUrl(key: string) {
  const base = process.env.R2_PUBLIC_BASE_URL;
  if (!base) return null;
  return `${base.replace(/\/$/, "")}/${key}`;
}
