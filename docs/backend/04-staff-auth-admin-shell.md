PHASE 4 — Staff sign-in (Google), roles, admin shell

Paste this into Claude Code. It relies on docs/backend/SPEC.md.

Before anything else:
1. Read docs/backend/SPEC.md completely (the single source of truth) and docs/backend/PROGRESS.md (create it if missing).
2. Work in the foreground: no background tasks, no subagents.
3. If PROGRESS.md shows this phase as partial, verify what exists (code compiles AND works), repair half-finished work, and continue from the first unfinished step. Never redo finished steps, never drop data, never reset the remote database.
4. Commit after every step ("phase-N: <step>") and update PROGRESS.md (step, status, commit hash, open issues).
5. Do not change the public site's design, except for the new UI this phase explicitly lists (it must follow SPEC section 9 and look native).
6. At the end: run `npm run build`, `npx tsc --noEmit`, `npm run lint` (all clean), then report what was done, what I must do manually (dashboard steps, accounts, env vars), and the acceptance checks below with pass/fail.

GOAL
Staff can sign in with Google (invite-only), see an admin dashboard shell filtered by role, and admins can manage staff and read the audit log.

BEFORE CODING, TELL ME TO DO (and wait until I confirm):
- Google Cloud Console: create an OAuth client (Web), authorized redirect URI = the Supabase callback URL shown in Supabase → Authentication → Providers → Google; paste the client ID/secret into Supabase; enable the Google provider.
- Supabase → Authentication → URL Configuration: Site URL http://localhost:3000, redirect URLs http://localhost:3000/auth/callback.

STEPS
1. src/app/(auth)/login: one page used by staff and visitors (Google button now; the magic-link form is added in Phase 8). /auth/callback route exchanges the code and redirects: staff → /admin, customers → /account (placeholder page for now), honouring a safe `next` param (same-origin paths only).
2. Signup trigger behaviour per SPEC 4: email in staff_invites → that role (mark accepted_at), otherwise customer.
3. Seed: SEED_ADMIN_EMAIL inserted into staff_invites as admin (idempotent) so I can sign in first.
4. src/lib/auth: getSession, requireStaff(roles[]) (server-side check in every admin page and action), requireCustomer. Customers hitting /admin get a 404-style "not found", unauthenticated users go to /login?next=.
5. Admin layout: sidebar navigation filtered by role (SPEC 8 sections; links to sections not built yet show "Coming soon"), top bar with user menu and sign-out, environment banner (dev/prod) and "provider not configured" banners.
6. Dashboard page: placeholder KPI cards (wired in later phases) + "Replace placeholder content" checklist counting is_placeholder rows per table.
7. Staff page (admin only): invite by email + role, list staff, change role, deactivate (remove role → customer), cannot demote/remove yourself; all audited.
8. Audit log page (admin only): filterable table.
9. README section: staff must enable Google 2-Step Verification.

ACCEPTANCE
- I can sign in with the seed admin Google account and reach /admin; a non-invited Google account becomes a customer and cannot open /admin.
- Editor and agent see only their sections.
- Every staff change appears in the audit log.
