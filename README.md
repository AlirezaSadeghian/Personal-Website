# Portfolio CMS

Nuxt 3 portfolio website with bilingual Persian/English content management.

## Setup

1. Copy `.env.example` to `.env`.
2. Set the Reverhost PostgreSQL `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and a long `SESSION_SECRET`.
3. Install dependencies: `npm ci`
4. Generate Prisma Client: `npx prisma generate`
5. Create/update database tables: `npx prisma db push`
6. Create the administrator and initial content: `npm run db:seed`
7. Start locally: `npm run dev`

The administrator is available at `/administrator`; its login page is `/administrator/login`.
The old `/admin` and `/admin/login` routes are intentionally not defined.

Uploaded media is stored under `public/uploads` during development and under `.output/public/uploads` in production.
