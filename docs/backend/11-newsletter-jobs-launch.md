PHASE 11 — Newsletter campaigns, jobs, legal, analytics, security, launch readiness

Paste this into Claude Code. It relies on docs/backend/SPEC.md.

Before anything else:
1. Read docs/backend/SPEC.md completely (the single source of truth) and docs/backend/PROGRESS.md (create it if missing).
2. Work in the foreground: no background tasks, no subagents.
3. If PROGRESS.md shows this phase as partial, verify what exists (code compiles AND works), repair half-finished work, and continue from the first unfinished step. Never redo finished steps, never drop data, never reset the remote database.
4. Commit after every step ("phase-N: <step>") and update PROGRESS.md (step, status, commit hash, open issues).
5. Do not change the public site's design, except for the new UI this phase explicitly lists (it must follow SPEC section 9 and look native).
6. At the end: run `npm run build`, `npx tsc --noEmit`, `npm run lint` (all clean), then report what was done, what I must do manually (dashboard steps, accounts, env vars), and the acceptance checks below with pass/fail.

GOAL
Finish the remaining features and make the project production-ready.

STEPS
1. Newsletter: POST /api/newsletter (footer form, protections, upsert without revealing existence, syncs to the Resend audience), unsubscribe route; Admin Newsletter: subscribers (search, export, unsubscribe) and campaigns (block editor, preview, test send to myself, schedule) → POST /api/jobs/send-campaign via pg_cron sends with Resend Broadcasts, records status and counts. Campaign emails include the unsubscribe link and the company address.
2. Jobs review: list every pg_cron job (publish-scheduled, follow-up-reminders, booking-reminders, send-campaign, cleanup) in an admin "System" page with last run and "Run now". Cleanup job: delete leads and related rows older than 24 months, unsubscribed subscribers older than 24 months, expired tokens.
3. Legal: make sure privacy, terms and refund drafts (SPEC 11) render on /privacy, /terms, /refund-policy with the DRAFT note visible only to staff; footer links them.
4. Analytics: ask me which host I chose. If Vercel, add Vercel Analytics; otherwise add Umami (self-hostable) or Plausible, whichever I pick, without a cookie banner if it is cookieless; otherwise add a minimal consent banner that blocks analytics until accepted.
5. SEO: sitemap.ts (published content, updated_at), robots.ts (disallow /admin, /api, /account), JSON-LD (Organization, RealEstateListing/Residence for projects where valid, Article for posts, BreadcrumbList), Open Graph images from hero images.
6. Security hardening: security headers + CSP (self, Supabase URL, Mapbox, Paystack, Turnstile, YouTube-nocookie, Matterport, fonts), confirm the service-role key is absent from client bundles (search .next/static), npm audit (no critical), Supabase Security + Performance Advisor clean, all RLS tests passing, rate limits on every public POST.
7. README: architecture overview, local setup on Windows without Docker, env vars and where each comes from, migrations workflow, seed, jobs, how staff use the admin, how the client replaces placeholder content, and a LAUNCH CHECKLIST: buy domain → verify Resend domain (SPF/DKIM/DMARC) → set EMAIL_FROM → Google OAuth production consent screen with the domain and privacy URL → Mapbox token restricted to the domain → Termii WhatsApp sender approval → Paystack live keys + live webhook URL → create the prod Supabase project, push migrations, run seed with --force or migrate real content → upgrade prod to Supabase Pro → set all env vars on the host → lawyer reviews legal drafts → replace placeholders.
8. Final full verification across every page and role.

ACCEPTANCE
- Newsletter subscribe/unsubscribe and a scheduled test campaign work.
- All jobs visible and runnable; cleanup deletes only what it should (test).
- Build, tsc, lint, vitest all green; security checks reported.
