PHASE 10 — Paystack reservation payments

Paste this into Claude Code. It relies on docs/backend/SPEC.md.

Before anything else:
1. Read docs/backend/SPEC.md completely (the single source of truth) and docs/backend/PROGRESS.md (create it if missing).
2. Work in the foreground: no background tasks, no subagents.
3. If PROGRESS.md shows this phase as partial, verify what exists (code compiles AND works), repair half-finished work, and continue from the first unfinished step. Never redo finished steps, never drop data, never reset the remote database.
4. Commit after every step ("phase-N: <step>") and update PROGRESS.md (step, status, commit hash, open issues).
5. Do not change the public site's design, except for the new UI this phase explicitly lists (it must follow SPEC section 9 and look native).
6. At the end: run `npm run build`, `npx tsc --noEmit`, `npm run lint` (all clean), then report what was done, what I must do manually (dashboard steps, accounts, env vars), and the acceptance checks below with pass/fail.

GOAL
Signed-in customers can pay a unit's reservation fee online with Paystack; payments are verified server-side and update availability.

BEFORE CODING, TELL ME TO DO: create a Paystack account (test mode is enough now), copy the test public and secret keys into .env.local; webhooks need a public URL, so for local testing explain how to use the "verify" redirect path and, optionally, a tunnel.

STEPS
1. Migration: payments per SPEC 5.7 + RLS (customer own, staff read, no client inserts).
2. Reserve flow: "Reserve" button on units with reservation_fee_kobo and quantity_available > 0 → sign-in if needed → confirmation dialog (unit, fee in NGN, refund policy link, consent) → POST /api/payments/initialize (server creates the reference, amount from the database, never from the client) → Paystack inline popup → GET /api/payments/verify?reference= (server calls Paystack verify API) → /account/payments shows the status.
3. POST /api/webhooks/paystack: verify x-paystack-signature (HMAC SHA-512 with the secret key, timing-safe compare), idempotent by reference, handles charge.success and refunds; updates payment, unit quantity/availability in one transaction (never below zero; if sold out between init and payment, mark for refund and alert admin), lead advanced to negotiation, activity logged.
4. Emails/WhatsApp: receipt to customer, alert to staff.
5. Admin Payments page: list/filter/detail, mark refunded (manual refund done in Paystack dashboard), CSV export. Dashboard KPI: reservations this month.
6. Refund policy page /refund-policy from page_content (draft) linked in checkout and footer legal links.

ACCEPTANCE
- Test card payment succeeds end to end; amount tampering in the browser has no effect; replayed or unsigned webhooks are rejected; double webhook delivery creates no duplicates; availability decrements exactly once.
