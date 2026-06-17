# MemoryLine

MemoryLine is a dark, image-first SaaS foundation for private photo uploads, albums, favorites, filtering, and immersive timelines.

## Stack

- Next.js App Router, React, TypeScript, Tailwind CSS
- Auth.js credentials auth with Prisma adapter
- Prisma with Hostinger MySQL
- Cloudflare R2 through the S3-compatible AWS SDK
- Sharp image processing and EXIF extraction
- Framer Motion and Lucide icons

## Setup

1. Install Node.js LTS so `node` and `npm` are on PATH.
2. Copy `.env.example` to `.env`.
3. Fill in `DATABASE_URL`, `AUTH_SECRET`, `AUTH_URL`, `R2_*`, and `MAX_UPLOAD_SIZE_MB`.
4. Generate Prisma Client:

```bash
npm run prisma:generate
```

5. Create the MySQL tables:

```bash
npm run prisma:migrate
```

6. Start the app:

```bash
npm run dev
```

## Hostinger Deployment

Use Hostinger's Node.js Web App flow, not File Manager `public_html`.

The GitHub repository root must contain `package.json`, `package-lock.json`, `next.config.mjs`, `src`, `prisma`, and `public` directly at the top level. Do not put those files inside an extra folder in the repository.

Suggested build command:

```bash
npm install && npx prisma generate && npm run build
```

Suggested start command:

```bash
npm run start
```

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## MVP Notes

- Photos are private by default and scoped to the authenticated user.
- Uploads are backend-mediated: original, display WebP, and thumbnail WebP are written to R2.
- AI fields are reserved inside `Photo.metadata.ai`, but AI features are intentionally not implemented.
- Billing is subscription-ready through plan constants and subscription models, but Stripe is intentionally not implemented yet.
