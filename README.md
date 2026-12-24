This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Database (Supabase Postgres)

Payload CMS uses `@payloadcms/db-postgres` against a Supabase Postgres project. Supabase is used purely as a Postgres host — the app never uses `supabase-js`, Supabase Auth, or the Supabase Data API.

### One-time setup per Supabase project (dev and prod each need their own project)

1. Create the project at [supabase.com](https://supabase.com).
2. Project Settings -> Database -> Connection string: copy the **Transaction pooler** (port 6543) URL into `DATABASE_URL`, and the **Session pooler** (port 5432) URL into `DATABASE_MIGRATE_URL`. Do not use the direct `db.<ref>.supabase.co` host — it's IPv6-only and unreachable from Vercel.
3. Download the connection panel's CA certificate and base64-encode it into `SUPABASE_DB_CA_CERT` (see `.env.example` for the exact command).
4. Run `npm run migrate` to create the `payload` schema and apply migrations, then `npm run generate:types`.
5. **Lock the schema down** (required — Supabase exposes tables over a public REST API by default):
   - Dashboard: Project Settings -> Data API -> Exposed schemas — remove `payload` (or disable the Data API entirely if nothing else uses it).
   - SQL editor: run [`src/payload/supabase-lockdown.sql`](src/payload/supabase-lockdown.sql) to revoke `anon`/`authenticated` privileges on the `payload` schema.
   - Check the dashboard's Security Advisor afterwards and resolve any remaining warnings.
6. Optionally run `npm run seed` to create the first admin user (uses `DATABASE_MIGRATE_URL`).

### Day to day

- The running app (`npm run dev` / `npm start` / Vercel) reads `DATABASE_URL` (transaction pooler). Schema changes always go through a committed migration (`npm run migrate:create` + `npm run migrate`) — push mode is off by default, since its concurrent per-table introspection can exceed a hosted pooler's connection limit. Set `PAYLOAD_PUSH=true` only against a genuinely local Postgres.
- `npm run migrate`, `npm run migrate:create`, `npm run migrate:status`, and `npm run seed` all run against `DATABASE_MIGRATE_URL` (session pooler) via `src/scripts/with-migrate-env.mjs`, since migrations and the seed script need session state the transaction pooler doesn't support.
- In production, migrations must be applied (`npm run migrate`) before/as part of deploy — the app does not auto-migrate at boot.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
