PHASE 1 — Supabase setup and foundations

Paste this into Claude Code. It relies on docs/backend/SPEC.md.

Before anything else:
1. Read docs/backend/SPEC.md completely (the single source of truth) and docs/backend/PROGRESS.md (create it if missing).
2. Work in the foreground: no background tasks, no subagents.
3. If PROGRESS.md shows this phase as partial, verify what exists (code compiles AND works), repair half-finished work, and continue from the first unfinished step. Never redo finished steps, never drop data, never reset the remote database.
4. Commit after every step ("phase-N: <step>") and update PROGRESS.md (step, status, commit hash, open issues).
5. Do not change the public site's design, except for the new UI this phase explicitly lists (it must follow SPEC section 9 and look native).
6. At the end: run `npm run build`, `npx tsc --noEmit`, `npm run lint` (all clean), then report what was done, what I must do manually (dashboard steps, accounts, env vars), and the acceptance checks below with pass/fail.

GOAL
Connect the project to the Supabase dev project and lay the foundations every later phase uses. No tables except profiles yet.

STEPS
1. Audit: Next.js/React versions, current src/data and src/lib/api functions with their callers, any leftover backend code (there should be none). Report briefly.
2. Install: @supabase/supabase-js, @supabase/ssr, server-only, zod (if missing), libphonenumber-js. Dev: supabase (CLI), vitest.
3. Supabase CLI without Docker (SPEC 1.3): `npx supabase init` (config only), then tell me to run `npx supabase login` and `npx supabase link --project-ref <dev-ref>` myself if not yet linked; wait for confirmation only if the link is missing.
4. Clients in src/lib/supabase/ (server.ts, browser.ts, admin.ts with "server-only") exactly as SPEC section 2.
5. proxy.ts (Next 16) or middleware.ts (Next 15) for session refresh, matching /admin, /account, /auth only.
6. src/env.ts: zod validation of SPEC section 10, split public/server; optional providers allowed to be missing in development, required in production builds only where marked. .env.example with every variable and a one-line comment on where to get it.
7. Route groups: move public pages into src/app/(site)/ with the existing layout (Navbar, main, Footer); create empty src/app/(auth)/ and src/app/(admin)/admin/ groups with their own layouts (admin layout: no site Navbar/Footer, robots noindex). Root layout keeps html/body/fonts only. The public site must render exactly as before.
8. First migration (`npx supabase migration new foundations`): extensions (citext, btree_gist, pg_cron, pg_net, pgcrypto), shared updated_at trigger function, profiles table + signup trigger, staff_invites, audit_log, notification_log, helper functions current_role()/is_staff()/has_role() (security definer, search_path ''), RLS enabled with policies per SPEC 4/6. Push with `npx supabase db push`.
9. Generate types (`npm run db:types` script → src/types/database.ts). Add scripts: db:new, db:push, db:types, db:lint.
10. src/lib/audit.ts (writeAudit), src/lib/money.ts (kobo helpers, NGN/USD format) with vitest tests.
11. Create docs/backend/PROGRESS.md listing phases 1–11 with their steps.

ACCEPTANCE
- Public pages unchanged; build/tsc/lint clean.
- `npx supabase db lint --linked` clean; Security Advisor shows no errors for the new tables.
- Types generated; money helpers tested.
