import { prisma } from "@/lib/prisma";

const build = {
  app: "chroma",
  build: "dashboard-native-runtime-fix",
  deployedAt: "2026-06-17T16:12:00-04:00",
};

export async function GET() {
  const checks = {
    databaseUrl: Boolean(process.env.DATABASE_URL),
    authSecret: Boolean(process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET),
    authUrl: Boolean(process.env.AUTH_URL || process.env.NEXTAUTH_URL),
    r2Bucket: Boolean(process.env.R2_BUCKET_NAME),
    r2Endpoint: Boolean(process.env.R2_ENDPOINT),
    database: false,
  };

  try {
    await prisma.$queryRaw`SELECT 1`;
    checks.database = true;
  } catch (error) {
    return Response.json(
      {
        ...build,
        ok: false,
        checks,
        databaseError: error instanceof Error ? error.message : "Database check failed",
      },
      { status: 500 },
    );
  }

  return Response.json({ ...build, ok: true, checks });
}
