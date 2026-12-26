PHASE 6 — Lead capture, CRM, notifications

Paste this into Claude Code. It relies on docs/backend/SPEC.md.

Before anything else:
1. Read docs/backend/SPEC.md completely (the single source of truth) and docs/backend/PROGRESS.md (create it if missing).
2. Work in the foreground: no background tasks, no subagents.
3. If PROGRESS.md shows this phase as partial, verify what exists (code compiles AND works), repair half-finished work, and continue from the first unfinished step. Never redo finished steps, never drop data, never reset the remote database.
4. Commit after every step ("phase-N: <step>") and update PROGRESS.md (step, status, commit hash, open issues).
5. Do not change the public site's design, except for the new UI this phase explicitly lists (it must follow SPEC section 9 and look native).
6. At the end: run `npm run build`, `npx tsc --noEmit`, `npm run lint` (all clean), then report what was done, what I must do manually (dashboard steps, accounts, env vars), and the acceptance checks below with pass/fail.

GOAL
Real lead capture from every form, a mini-CRM for staff, email + WhatsApp notifications and auto-replies, UTM tracking, gated brochures.

BEFORE CODING, TELL ME WHICH ACCOUNTS I NEED (I can add the keys later; the code must work without them): Cloudflare Turnstile (site + secret key), Upstash Redis (REST URL + token), Resend (API key), Termii (API key + sender ID, WhatsApp channel).

STEPS
1. Migration: leads, lead_notes, lead_activities, follow_ups per SPEC 5.5 + RLS (agents: assigned or unassigned; customers: own, read-only).
2. Shared security utilities: origin check, body-size limit, Upstash rate limiter (in-memory fallback in dev), Turnstile verification, honeypot, ip_hash (sha256 ip + IP_HASH_SALT), masked logging.
3. UTM capture script (first touch, 30-day cookie) included on every page; forms send it.
4. POST /api/leads: inquiry forms (Services, Contact) replace the mailto behaviour; same UI plus the Turnstile widget (managed, dark, under the consent checkbox) and hidden honeypot; server-side validation incl. phone → E.164 (default NG), live option lists; insert with service role; link customer_id if signed in; lead_activity 'created'; optional round-robin assignment.
5. Notifications (src/lib/notify): email via Resend + React Email (dev mode per SPEC 1.2), WhatsApp via Termii behind a provider interface (skipped and logged when not configured). Templates: new-lead alert to recipients (with admin link), auto-reply to the customer by email + WhatsApp (only if they gave a phone and consented). Every send recorded in notification_log; a failure never fails the request.
6. Gated brochures: "Download brochure" button on project details (only when a brochure exists) → dialog (name, email, phone optional, consent) → POST /api/leads (type brochure) → GET /api/brochures/:slug returns a 10-minute signed URL → download starts; brochure link also emailed.
7. Admin Leads: Kanban by stage (drag to change stage) + table view, filters (stage, type, source, agent, date, UTM), lead detail (contact info, project/unit, UTM, timeline of activities, notes, follow-ups with due dates, assign, stage, lost reason, estimated value), CSV export (admin, server-side). Dashboard KPIs wired (new leads, by stage, by source).
8. Follow-up reminders: job route POST /api/jobs/follow-up-reminders (Bearer JOBS_SECRET) emails assignees for due follow-ups; pg_cron + pg_net schedule (every 15 min) created but pointed at NEXT_PUBLIC_SITE_URL; for local dev add `npm run job <name>` and an admin "Run now" button.

ACCEPTANCE
- Submitting each form creates a lead visible in the admin, logs/sends the alert and auto-reply, records UTM data; spam paths (honeypot, bad Turnstile, rate limit, wrong origin) are blocked (vitest for the handler).
- Agent sees only assigned + unassigned leads; customer cannot read other leads (RLS test).
- Brochure download works only after lead capture; the signed URL expires.
