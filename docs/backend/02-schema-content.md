PHASE 2 — Content schema, storage, seed

Paste this into Claude Code. It relies on docs/backend/SPEC.md.

Before anything else:
1. Read docs/backend/SPEC.md completely (the single source of truth) and docs/backend/PROGRESS.md (create it if missing).
2. Work in the foreground: no background tasks, no subagents.
3. If PROGRESS.md shows this phase as partial, verify what exists (code compiles AND works), repair half-finished work, and continue from the first unfinished step. Never redo finished steps, never drop data, never reset the remote database.
4. Commit after every step ("phase-N: <step>") and update PROGRESS.md (step, status, commit hash, open issues).
5. Do not change the public site's design, except for the new UI this phase explicitly lists (it must follow SPEC section 9 and look native).
6. At the end: run `npm run build`, `npx tsc --noEmit`, `npm run lint` (all clean), then report what was done, what I must do manually (dashboard steps, accounts, env vars), and the acceptance checks below with pass/fail.

GOAL
Create every content table (SPEC 5.2, 5.3, 5.4), storage buckets and policies, and seed the current placeholder content. No lead/booking/customer/payment tables yet.

STEPS
1. Migration: media, documents, locations, price_ranges, projects (with generated tsvector + GIN), units, payment_plans, post_categories, authors, posts, services, testimonials, team_members, faqs, page_content, site_settings (+ view public_site_settings). Constraints, indexes, updated_at triggers, is_placeholder columns exactly as the SPEC.
2. RLS for all of them per SPEC 6 (public reads published only; staff by role; admin delete).
3. Storage buckets: `media` (public, 8 MB, images only), `documents` (private, 15 MB, pdf/images). Storage policies per SPEC 6.
4. pg_cron job (pure SQL, every 5 minutes): publish rows where status = 'scheduled' and publish_at <= now() (projects, posts), setting published_at.
5. zod schemas: content blocks (SPEC 5.8), page_content per key, sub_services, seo, site_settings jsonb fields. Unit-test them.
6. Media pipeline (src/lib/media): sharp → WebP variants thumb 400 / card 800 / hero 1600 / full 2400 max, strip EXIF/GPS, magic-byte MIME check, upload to `media/{yyyy}/{mm}/{uuid}-{variant}.webp`, insert media row.
7. Seed script scripts/seed.ts (`npm run seed`, service role, dev project only unless --force, idempotent upserts by slug/key):
   - all images in /public/images through the media pipeline;
   - all content from src/data (projects, posts, services, testimonials, team, FAQs, page copy for every key, site_settings with lead_email_recipients = {feranmibayeri@gmail.com}, booking defaults, usd_rate placeholder 1600, budgets), all as published and is_placeholder = true;
   - create sensible placeholder units (2–3 per project, mix of sale and rent, NGN prices) and payment plans (e.g. 30% down / 12 months) for every project;
   - placeholder locations: Lekki, Ajah, Ikoyi, Victoria Island, Abuja (Maitama) with is_placeholder = true; price ranges in NGN;
   - add placeholder latitude/longitude for each project inside its location;
   - draft legal page_content for privacy, terms, refund per SPEC 11 (the DRAFT note included).
   Run it twice to prove idempotency.
8. Regenerate types.

ACCEPTANCE
- Seed runs twice with no duplicates; row counts reported.
- Anonymous Supabase client (anon key) can read published projects but NOT drafts, NOT site_settings.lead_email_recipients, and cannot upload to storage or read the documents bucket (write a vitest RLS test using the anon key against the dev project).
- Security/Performance Advisor clean (or every remaining item explained).
