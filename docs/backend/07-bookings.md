PHASE 7 — Site visit and call booking

Paste this into Claude Code. It relies on docs/backend/SPEC.md.

Before anything else:
1. Read docs/backend/SPEC.md completely (the single source of truth) and docs/backend/PROGRESS.md (create it if missing).
2. Work in the foreground: no background tasks, no subagents.
3. If PROGRESS.md shows this phase as partial, verify what exists (code compiles AND works), repair half-finished work, and continue from the first unfinished step. Never redo finished steps, never drop data, never reset the remote database.
4. Commit after every step ("phase-N: <step>") and update PROGRESS.md (step, status, commit hash, open issues).
5. Do not change the public site's design, except for the new UI this phase explicitly lists (it must follow SPEC section 9 and look native).
6. At the end: run `npm run build`, `npx tsc --noEmit`, `npm run lint` (all clean), then report what was done, what I must do manually (dashboard steps, accounts, env vars), and the acceptance checks below with pass/fail.

GOAL
Visitors book site inspections, office visits or video calls from real availability; staff manage availability and bookings.

STEPS
1. Migration: availability_rules, availability_exceptions, bookings per SPEC 5.6 incl. the btree_gist exclusion constraint; RLS.
2. Slot engine (src/lib/bookings): compute slots in Africa/Lagos from rules − exceptions − existing bookings − min notice − max days ahead; unit-tested (DST-free zone, edge cases at midnight, exceptions).
3. GET /api/bookings/slots and POST /api/bookings (same protections as leads; creates a lead of type booking + the booking in one transaction; conflict → 409 with fresh slots).
4. Booking dialog (SPEC 9): opened by every "Schedule a Call" / "Schedule a free call" / "Book a site visit" button (project pages pre-select the project and type site_visit). Steps: type → date → slot → details (name, email, phone, note, consent, Turnstile) → confirmation. Matches site styling.
5. Manage link: /bookings/manage?token= to cancel or reschedule (POST /api/bookings/manage), within policy (no changes less than 2 h before).
6. Notifications: confirmation (email + WhatsApp + .ics calendar attachment), staff alert, reminders 24 h and 2 h before via POST /api/jobs/booking-reminders (pg_cron every 15 min), cancellation notices.
7. Admin Bookings: week calendar + list, filters, assign agent, change status (confirmed/completed/no_show/cancelled), availability rules editor and exceptions (holidays). Dashboard KPI: bookings this week.

ACCEPTANCE
- Two people cannot book the same slot (race test with parallel requests).
- Booking, reschedule and cancel flows work end to end with notifications logged.
- Agent sees only their bookings + unassigned.
