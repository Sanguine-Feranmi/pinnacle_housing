# PINNACLE BACKEND SPEC (single source of truth)

Place this file at `docs/backend/SPEC.md`. Every phase prompt refers to it. If a phase prompt and this spec disagree, the phase prompt wins for that phase; then update this spec so they match.

---

## 0. Project context

- Frontend: Next.js App Router (TypeScript, Tailwind, shadcn/ui on Base UI, lucide-react). Currently frontend-only: content comes from `src/data/*`, read through `src/lib/api/*`; forms open a `mailto:` link.
- Pages: `/`, `/about`, `/services` (redirect) + `/services/[slug]`, `/projects` + `/projects/[slug]`, `/news` + `/news/[slug]`, `/contact`, `/privacy`, `/terms`, 404.
- Site name used everywhere (emails, legal, metadata): **Pinnacle**.
- Business: a Nigerian real estate developer that **sells units in estates (off-plan and completed), rents properties, and offers construction services**.
- Language: English only. Currency: **NGN canonical**, USD shown as a conversion.
- Existing design must stay visually identical. New UI (section 9) must reuse the existing tokens and components so it looks native.

## 1. Stack and services

| Concern | Choice | Notes |
|---|---|---|
| Database, auth, storage | **Supabase** (cloud) | Two projects: `pinnacle-dev`, `pinnacle-prod`. Free plan for now (see 1.1). |
| Server logic | Next.js Route Handlers + Server Actions | Node runtime. |
| Scheduled jobs | Supabase **pg_cron** (+ **pg_net** for jobs that must call the app) | Host-agnostic. No Vercel crons. |
| Email | **Resend** + React Email | Until a domain is verified, emails are logged to the console in dev and only reach the Resend account owner (see 1.2). |
| WhatsApp alerts and auto-replies | Provider interface, **Termii** implementation | Disabled automatically when its env vars are missing. Templates need approval. |
| Spam protection | Cloudflare **Turnstile** + honeypot | |
| Rate limiting | **Upstash** Redis (`@upstash/ratelimit`) | In-memory fallback in dev only. |
| Maps | **Mapbox GL JS** via `react-map-gl` | Dark custom style matching the site. Token URL-restricted. |
| Payments | **Paystack** (reservation fees, NGN only) | Inline popup + server verification + signed webhook. |
| Newsletter | Resend Audiences/Broadcasts | Campaigns composed in the admin. |
| Images | Supabase Storage, variants generated with **sharp** on upload | Free plan has no image transformations. |
| Validation | **zod** (shared client/server) | |
| Phone numbers | `libphonenumber-js` | Default country NG (+234). |
| Analytics | Decided in Phase 10 (depends on hosting) | |
| Tests | vitest | |

### 1.1 Supabase Free plan limits (design for them)
- Pauses after ~7 days with no API activity, no automatic backups, 500 MB database, 1 GB storage, 50k monthly active users, 2 projects max.
- Therefore: compress all images to WebP variants; keep originals ≤ 2400 px; documents ≤ 15 MB; never store files in the database.
- README must state: **upgrade the production project to Pro before launch** (pausing and no backups are unacceptable for a live client site). Until then, a weekly manual export (`supabase db dump`) is documented.

### 1.2 No domain yet (design for it)
Everything that needs a domain is built and switched on by env vars later:
- Email: `EMAIL_FROM` unset → dev mode (log to console + store in `notification_log` with status `skipped`). Resend without a verified domain can only send to the account owner's address.
- Google OAuth production consent screen, Paystack live mode, Mapbox token restriction and WhatsApp sender verification all need the final URL. README lists these as launch steps.

### 1.3 Development environment
- Windows laptop, **no Docker**. Do NOT use `supabase start` or any local Supabase stack.
- Use the Supabase CLI through `npx supabase` (or a global install) against the cloud **dev** project:
  - `npx supabase login`, `npx supabase link --project-ref <dev-ref>`
  - new migration: `npx supabase migration new <name>` → write SQL → `npx supabase db push`
  - types: `npx supabase gen types typescript --linked > src/types/database.ts`
- Never run `supabase db reset` against a remote project. Never edit a pushed migration; add a new one.
- Seed and scripts use the service-role key against the dev project.

## 2. Code structure

```
src/
  app/
    (site)/            public pages (existing), layout with Navbar/Footer
    (site)/account/    visitor account pages (Phase 7)
    (auth)/            /login, /auth/callback, /auth/confirm (shared by visitors and staff)
    (admin)/admin/     staff dashboard, own layout, noindex
    api/               route handlers
  lib/
    supabase/server.ts   createServerClient (@supabase/ssr, cookies) — RLS applies
    supabase/browser.ts  createBrowserClient — only where needed
    supabase/admin.ts    service-role client — starts with `import "server-only"`
    api/                 public data functions (same names the pages already use)
    auth/                getSession, requireStaff(roles), requireCustomer
    validation/          zod schemas
    notify/              email.ts, whatsapp.ts (provider interface), templates
    payments/paystack.ts
    media/               sharp pipeline, upload helpers
    audit.ts             writeAudit()
    money.ts             kobo helpers, NGN/USD formatting
  emails/                React Email templates
  types/database.ts      generated
supabase/
  migrations/            SQL
scripts/
  seed.ts
docs/backend/            SPEC.md, phase prompts, PROGRESS.md
```
- Session refresh: `proxy.ts` (Next.js 16) or `middleware.ts` (Next.js 15), matching `/admin/:path*`, `/account/:path*`, `/auth/:path*`.
- Link-styled buttons use `buttonVariants` on `<Link>` (Base UI Button must not render links).

## 3. Conventions

- Money: integers in **kobo** (`bigint`), columns end in `_kobo`. Display with `Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' })`. USD = NGN ÷ `site_settings.usd_rate`, rounded, labelled "≈ $".
- All tables: `id uuid pk default gen_random_uuid()`, `created_at`, `updated_at` (shared trigger), snake_case, CHECK constraints for enums, indexes on FKs/slugs/sort/status columns.
- Slugs: unique, `^[a-z0-9]+(-[a-z0-9]+)*$`.
- Publishable content has `status` (`draft` | `scheduled` | `published`), `publish_at timestamptz`, `published_at timestamptz`. pg_cron publishes due `scheduled` rows every 5 minutes.
- Placeholder content has `is_placeholder boolean default false`; the seed sets it true; editing a record in the admin clears it. The admin dashboard shows a "Replace placeholder content" checklist.
- Every staff mutation writes an `audit_log` row.
- jsonb fields are validated by zod on write (admin) and on read (public), with safe fallbacks.
- No `dangerouslySetInnerHTML`. No `any`.
- Server Actions and route handlers: verify session/role on the server every time, zod-validate, return typed results.

## 4. Roles and access

`profiles.role`: `admin` | `editor` | `agent` | `customer`.

| Capability | admin | editor | agent | customer |
|---|---|---|---|---|
| Manage staff, roles, settings, audit log | ✓ | | | |
| Content (projects, units, plans, posts, pages, media, services, testimonials, team, FAQs, campaigns) | ✓ | ✓ | read | |
| Leads, bookings, follow-ups | all | | assigned to them + unassigned pool | own enquiries/bookings only |
| Payments | ✓ | | read for their leads | own |
| Customer documents | ✓ | | share for their leads | own (signed links) |
| Delete anything | ✓ | | | |

- Staff sign in with **Google only**, invite-only: an email must exist in `staff_invites` before first sign-in; a trigger on `auth.users` insert sets the role from the invite. Anyone else signing in with Google becomes a `customer`. A customer can never reach `/admin`. Staff are asked to enable Google 2-Step Verification (README).
- Visitors sign in with **Google or email magic link** (Supabase OTP).
- SQL helpers (security definer, `set search_path = ''`): `current_role()`, `is_staff()`, `has_role(text[])`.

## 5. Data model

### 5.1 Identity and system
- `profiles`: id (pk → auth.users, cascade), email, full_name, avatar_url, phone_e164, role, created_at, updated_at. Trigger creates it on signup.
- `staff_invites`: email (pk, citext), role (`admin`|`editor`|`agent`), invited_by, accepted_at.
- `audit_log`: actor_id, action, entity, entity_id, diff jsonb (before/after of changed fields; never secrets), created_at. Insert only via `writeAudit()`; admins read; nobody updates/deletes.
- `notification_log`: channel (`email`|`whatsapp`), template, to_masked, lead_id, status (`sent`|`failed`|`skipped`), error, created_at.

### 5.2 Media and documents
- `media` (public bucket `media`): path, alt (required), width, height, variants jsonb `{thumb, card, hero, full}`, mime_type, size_bytes, uploaded_by, is_placeholder.
- `documents` (private bucket `documents`): path, title, kind (`brochure`|`floor_plan`|`contract`|`allocation_letter`|`receipt`|`other`), mime_type, size_bytes, uploaded_by.

### 5.3 Catalogue
- `locations`: name, slug, city, state, sort_order, is_placeholder.
- `price_ranges` (search filter "Project Cost"): label, min_kobo, max_kobo (null = open-ended), sort_order.
- `projects`: title, slug, short_description (≤ 200), intro, category (chip text), project_type (`residential`|`commercial`|`mixed-use`), offering (`sale`|`rent`|`both`), location_id, address, latitude, longitude, tag (card badge), card_image_id, hero_image_id, gallery media_ids uuid[], amenities text[], sections jsonb (blocks, see 5.8), video_url (YouTube), virtual_tour_url (Matterport), brochure_document_id (gated download), featured_on_home, sort_order, seo jsonb, status/publish_at/published_at, is_placeholder.
  - Generated `search tsvector` (title, short_description, address) + GIN index.
- `units`: project_id, name (e.g. "3-Bed Terrace Duplex"), offering (`sale`|`rent`), bedrooms, bathrooms, size_sqm, price_kobo, rent_period (`month`|`year`, rent only), availability (`available`|`reserved`|`sold`|`rented`|`unavailable`), quantity_total, quantity_available (≥ 0, ≤ total), reservation_fee_kobo (null = not reservable online), floor_plan_media_id, sort_order.
  - Project card/detail "from ₦…" = min price of its available units.
- `payment_plans`: unit_id, name, down_payment_percent (0–100), duration_months, frequency (`monthly`|`quarterly`), interest_percent (default 0), notes, sort_order.

### 5.4 Editorial
- `post_categories`: name, slug, filter_group (`home-design`|`sustainability`|`renovation`).
- `authors`: name, avatar_id, bio.
- `posts`: title, slug, excerpt (≤ 300), intro, category_id, author_id, card_image_id, hero_image_id, featured, sections jsonb, reading_time (computed on save, 200 wpm, min 1), seo jsonb, status/publish_at/published_at, is_placeholder.
- `services`: title, slug, sort_order, hero jsonb, cta_label, intro, home_tab_label, sub_services jsonb, seo, status/published_at, is_placeholder.
- `testimonials`: quote, name, role, company, avatar_id, rating, sort_order, show_on_home, show_on_about, is_placeholder.
- `team_members`: name, role, bio, photo_id, sort_order, is_placeholder.
- `faqs`: question, answer, sort_order, is_placeholder.
- `page_content`: key pk (`home`|`about`|`projects`|`blog`|`contact`|`privacy`|`terms`|`refund`|`not-found`), content jsonb (zod schema per key in `src/lib/validation/page-content.ts`), updated_by, is_placeholder.
- `site_settings` (single row, id = 1): contact jsonb, socials jsonb, lead_email_recipients text[] (default `{feranmibayeri@gmail.com}`), lead_whatsapp_recipients text[] (E.164), whatsapp_button_number, whatsapp_button_message, usd_rate numeric (NGN per USD), usd_rate_updated_at, booking jsonb (timezone `Africa/Lagos`, slot_minutes, buffer_minutes, max_days_ahead, min_notice_hours), budgets text[], copyright_text. Public read through view `public_site_settings` (excludes recipients).

### 5.5 Leads and CRM
- `leads`: type (`inquiry`|`booking`|`brochure`|`reservation`), name, email, phone_e164, message, budget, location_id, service_slug, project_id, unit_id, customer_id (profile if signed in), stage (`new`|`contacted`|`qualified`|`site_visit`|`negotiation`|`won`|`lost`), assigned_to, lost_reason, estimated_value_kobo, source (`services-page`|`contact-page`|`project-page`|`booking`|`brochure`|`checkout`|`other`), source_path, utm_source, utm_medium, utm_campaign, utm_term, utm_content, referrer, landing_page, consent (must be true), consent_at, ip_hash, user_agent, created_at.
- `lead_notes`: lead_id, author_id, body.
- `lead_activities`: lead_id, actor_id (null = system), type (`created`|`stage_changed`|`assigned`|`note`|`email`|`whatsapp`|`booking`|`payment`|`document_shared`), meta jsonb.
- `follow_ups`: lead_id, assigned_to, due_at, note, done_at. Reminder email to the assignee at due time (pg_cron job).
- Lead assignment: manual by admin; optional round-robin across active agents (setting in `site_settings.crm` jsonb: `auto_assign boolean`).

### 5.6 Bookings (site inspections and calls)
- `availability_rules`: weekday (0–6), start_time, end_time, booking_type (`site_visit`|`office`|`video_call`), active.
- `availability_exceptions`: date, closed boolean, start_time, end_time, note.
- `bookings`: lead_id, project_id, booking_type, starts_at, ends_at, status (`pending`|`confirmed`|`cancelled`|`completed`|`no_show`), assigned_to, customer_id, manage_token (random, for cancel/reschedule links), notes.
  - No double booking: `btree_gist` exclusion constraint on `tstzrange(starts_at, ends_at)` per booking_type where status in (`pending`,`confirmed`).
  - Slots are computed server-side from rules − exceptions − existing bookings − min notice, in Africa/Lagos time.
  - Reminder 24 h and 2 h before (email + WhatsApp).

### 5.7 Customers, payments, newsletter
- `favorites`: customer_id, project_id or unit_id (exactly one), unique per customer+target.
- Compare: client-side (up to 3 units, localStorage); signed-in users can save it (`compare_lists`: customer_id, unit_ids uuid[] ≤ 3).
- `customer_documents`: customer_id, document_id, project_id, unit_id, title, shared_by, shared_at, revoked_at. Downloads only through a server route that checks ownership and returns a **5-minute signed URL**.
- `payments`: reference (unique), customer_id (required: must be signed in to pay), lead_id, unit_id, amount_kobo, currency `NGN`, purpose `reservation`, status (`initialized`|`success`|`failed`|`abandoned`|`refunded`), paystack_transaction_id, channel, paid_at, verified_at, raw jsonb (sanitized, no card data).
  - On verified success: set unit `quantity_available − 1` (and availability `reserved` when it hits 0) in one transaction; create/advance the lead to `negotiation`; email receipt.
- `subscribers`: email (unique citext), status (`subscribed`|`unsubscribed`), consent_at, source, unsubscribe_token, resend_contact_id.
- `campaigns`: subject, preheader, body jsonb (blocks), status (`draft`|`scheduled`|`sending`|`sent`|`failed`), scheduled_at, sent_at, resend_broadcast_id, recipient_count, created_by.

### 5.8 Content blocks (jsonb)
`sections: [{ id, heading?: string, blocks: Block[], images?: { layout: 'none'|'single'|'pair-wide'|'pair-equal', media_ids: uuid[] } }]`
`Block = { type: 'paragraph', text } | { type: 'list', ordered: boolean, items: string[] } | { type: 'h2'|'h3'|'h4', text } (legal only)`
Inline links in legal/paragraph text use a small markup: `[label](https://url)` parsed into safe `<a>` elements (http/https/mailto only).

## 6. Row Level Security (every table, no exceptions)

- Public (anon + any user): select published rows of projects/posts/services (+ their units, plans, published media), option lists, testimonials, team, FAQs, page_content, `public_site_settings`, media.
- Staff by role per section 4. Agents: leads where `assigned_to = auth.uid() or assigned_to is null`; same for related notes/activities/follow-ups/bookings.
- Customers: own profile (cannot change role), own favorites/compare lists, own leads (read), own bookings (read + cancel via action), own customer_documents (read metadata), own payments (read).
- `leads`, `bookings` (public flow), `subscribers`, `payments`: **no anon insert policy**; inserted by server code with the service-role client after validation.
- Storage: `media` public read, staff write (editor+), admin delete. `documents` **private**: no public read; staff write; reads only via signed URLs created server-side.
- After every schema phase: run Supabase **Security Advisor** and **Performance Advisor** (dashboard) and `npx supabase db lint --linked`; fix all warnings.

## 7. Public endpoints (route handlers)

All: Node runtime, 16 KB body limit, zod, origin check against `NEXT_PUBLIC_SITE_URL`, Upstash rate limits, Turnstile on form posts, honeypot, JSON `{ ok, error? }`, correct status codes, masked logs.
- `POST /api/leads` (inquiry, brochure)
- `GET /api/bookings/slots?type=&date=` · `POST /api/bookings` · `POST /api/bookings/manage` (token: cancel/reschedule)
- `GET /api/brochures/:projectSlug` → after lead capture returns a 10-minute signed URL
- `GET /api/projects` (filters: q, location, type, offering, price, bedrooms, page) · `GET /api/posts`
- `POST /api/newsletter` · `GET /api/newsletter/unsubscribe`
- `POST /api/payments/initialize` (signed-in customer) · `GET /api/payments/verify?reference=` · `POST /api/webhooks/paystack` (HMAC SHA-512 signature check, idempotent)
- `GET /api/documents/:id` (customer or staff, ownership check, 5-minute signed URL)
- `POST /api/jobs/:job` (called by pg_net from pg_cron with `Authorization: Bearer JOBS_SECRET`): `follow-up-reminders`, `booking-reminders`, `send-campaign`, `cleanup`
- UTM capture: a small client script stores first-touch UTM/referrer/landing page in a cookie (30 days) and every lead form sends it.

## 8. Admin dashboard (/admin)

Dark, existing tokens, shadcn components, desktop-first, usable on tablet, noindex, never linked publicly.
Sections by role: Dashboard (KPIs: new leads, leads by stage, bookings this week, placeholder checklist), Leads (Kanban pipeline + table, filters, detail with timeline/notes/follow-ups/assign/stage, CSV export), Bookings (calendar week view + list, availability rules and exceptions), Projects (with Units and Payment plans as nested tabs, map coordinate picker, gallery, video/tour URLs, brochure), Posts (scheduling), Services, Testimonials, Team, FAQs, Pages (forms generated from page_content zod schemas), Media library, Documents (upload private files, share with customers), Customers (list, their favorites/enquiries/payments/documents), Payments, Newsletter (subscribers + campaigns), Settings (contact, socials, lead recipients, WhatsApp, USD rate, booking rules, CRM auto-assign), Staff (invites, roles), Audit log.
Every list: search, filters, pagination, sort. Every form: zod validation, unsaved-changes warning, toasts. Every mutation: audit log + `revalidateTag`.

## 9. New public UI (not in the Figma file — must look native)

Reuse existing tokens, card styles, chips, buttons and typography. Keep additions minimal.
- Navbar: account icon button (lucide `UserRound`) before "Contact us" → `/login` or `/account`.
- Project cards: favourite heart button (lucide `Heart`) top-right of the image; "from ₦…" price line.
- Projects page: Mapbox map replaces the static map image (same size and rounding; dark style; orange markers with the same glass label style); filters add Offering (Buy/Rent), Bedrooms, Price range.
- Project details: Units table/cards (name, beds, baths, size, price NGN + "≈ $", availability badge, Compare checkbox, "Reserve" if reservable), Payment plans + calculator card, gallery, YouTube embed, Matterport embed, "Download brochure" (gated dialog), "Book a site visit" (booking dialog), small map.
- Currency toggle NGN/USD (small segmented control near prices; remembered in localStorage).
- Floating WhatsApp button (bottom-right, `wa.me` link from settings), not overlapping the footer social buttons.
- Booking dialog: type → date → time slot → details → confirmation; manage page `/bookings/manage?token=`.
- Compare page `/compare` (up to 3 units side by side).
- Account: `/login`, `/account` (profile), `/account/favorites`, `/account/enquiries` (leads + bookings), `/account/documents`, `/account/payments`.
- Reservation checkout: confirm unit + fee → Paystack popup → `/account/payments` with status.
- Legal: `/privacy`, `/terms`, `/refund-policy` (needed for Paystack), all drafts.

## 10. Environment variables

Public: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or publishable key), `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `NEXT_PUBLIC_MAPBOX_TOKEN`, `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY`.
Server: `SUPABASE_SERVICE_ROLE_KEY` (or secret key), `TURNSTILE_SECRET_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `RESEND_API_KEY`, `EMAIL_FROM`, `RESEND_AUDIENCE_ID`, `TERMII_API_KEY`, `TERMII_SENDER_ID`, `PAYSTACK_SECRET_KEY`, `JOBS_SECRET`, `IP_HASH_SALT`, `SEED_ADMIN_EMAIL`.
Validated with zod in `src/env.ts` (public and server split). Optional providers (Resend, Termii, Paystack, Mapbox, Upstash) may be missing in dev: features degrade gracefully with a clear admin banner ("WhatsApp not configured").

## 11. Legal (drafts)

Draft `privacy`, `terms` and `refund` page_content for **Pinnacle**, written for the Nigeria Data Protection Act 2023 (lawful basis, purposes, retention: leads 24 months, rights of data subjects, contact for data requests, processors listed: Supabase, Resend, Termii, Paystack, Mapbox, Cloudflare, Upstash, hosting provider). Every draft starts with an admin-only note "DRAFT — must be reviewed by a Nigerian lawyer before launch". Seeded as `is_placeholder = true`.

## 12. Progress tracking

Every phase updates `docs/backend/PROGRESS.md`: phase, step, status (done/partial/todo), commit hash, open issues. Commit after every step with message `phase-N: <step>`. If a session is interrupted, the next session reads PROGRESS.md and continues.
