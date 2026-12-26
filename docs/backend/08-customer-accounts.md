PHASE 8 — Visitor accounts, favourites, compare, documents

Paste this into Claude Code. It relies on docs/backend/SPEC.md.

Before anything else:
1. Read docs/backend/SPEC.md completely (the single source of truth) and docs/backend/PROGRESS.md (create it if missing).
2. Work in the foreground: no background tasks, no subagents.
3. If PROGRESS.md shows this phase as partial, verify what exists (code compiles AND works), repair half-finished work, and continue from the first unfinished step. Never redo finished steps, never drop data, never reset the remote database.
4. Commit after every step ("phase-N: <step>") and update PROGRESS.md (step, status, commit hash, open issues).
5. Do not change the public site's design, except for the new UI this phase explicitly lists (it must follow SPEC section 9 and look native).
6. At the end: run `npm run build`, `npx tsc --noEmit`, `npm run lint` (all clean), then report what was done, what I must do manually (dashboard steps, accounts, env vars), and the acceptance checks below with pass/fail.

GOAL
Visitors can create accounts (Google or email magic link), save favourites, compare units, see their enquiries/bookings, and download documents staff share with them.

BEFORE CODING, TELL ME TO DO: Supabase → Authentication → Email: enable email OTP/magic link; customise the magic-link email template with the Pinnacle name.

STEPS
1. Migration: favorites, compare_lists, customer_documents per SPEC 5.7 + RLS (customers own rows only; staff read).
2. /login: add the email magic-link form under the Google button (Turnstile protected). Account icon in the Navbar (SPEC 9) → /login or /account.
3. Account area (site styling, inside the (site) layout): /account (profile name/phone, sign out, delete-account request that emails admins), /account/favorites, /account/enquiries (their leads + bookings with status and manage links), /account/documents, /account/payments (empty state until Phase 10).
4. Favourites: heart button on project cards and project details; signed-out click → /login?next=…; optimistic UI.
5. Compare: "Compare" checkbox on units (max 3, localStorage, sticky compare bar) → /compare page side by side; signed-in users can save the list.
6. Leads and bookings created while signed in link to the customer; on first sign-in, link earlier leads with the same verified email.
7. Customer documents: staff share a document with a customer from the admin (Customers page + lead detail); GET /api/documents/:id returns a 5-minute signed URL after ownership check; access logged in audit_log; revoke supported.
8. Admin Customers page: list, search, detail (profile, favourites, enquiries, bookings, documents, payments).

ACCEPTANCE
- Sign in with Google and with a magic link; favourites and compare persist per user.
- A customer can download only their own documents; URLs expire; another customer gets 404.
- RLS tests for every new table.
