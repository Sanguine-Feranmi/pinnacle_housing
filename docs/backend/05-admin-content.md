PHASE 5 — Admin content management

Paste this into Claude Code. It relies on docs/backend/SPEC.md.

Before anything else:
1. Read docs/backend/SPEC.md completely (the single source of truth) and docs/backend/PROGRESS.md (create it if missing).
2. Work in the foreground: no background tasks, no subagents.
3. If PROGRESS.md shows this phase as partial, verify what exists (code compiles AND works), repair half-finished work, and continue from the first unfinished step. Never redo finished steps, never drop data, never reset the remote database.
4. Commit after every step ("phase-N: <step>") and update PROGRESS.md (step, status, commit hash, open issues).
5. Do not change the public site's design, except for the new UI this phase explicitly lists (it must follow SPEC section 9 and look native).
6. At the end: run `npm run build`, `npx tsc --noEmit`, `npm run lint` (all clean), then report what was done, what I must do manually (dashboard steps, accounts, env vars), and the acceptance checks below with pass/fail.

GOAL
Staff (admin/editor) can manage all content and media; agents can read it. Every change revalidates the public pages.

STEPS
1. Shared admin building blocks: data table (search, filters, sort, pagination), form wrapper (zod, unsaved-changes guard, toasts), slug field (auto from title, uniqueness check), media picker + uploader (uses the Phase 2 pipeline, alt required), block editor for sections (paragraph/list blocks, reorder, image layout + media selection), status control (draft / scheduled with date-time in Africa/Lagos / published) with Preview and View live buttons, SEO fields.
2. Projects: list + editor with tabs: Details, Location (Mapbox map click to set lat/lng if NEXT_PUBLIC_MAPBOX_TOKEN exists; otherwise numeric inputs), Media (card, hero, gallery), Content (sections), Units (nested CRUD with availability and quantities), Payment plans (per unit), Video & tour URLs (validate YouTube/Matterport URLs), Brochure (pick from documents), SEO.
3. Posts (categories, authors, scheduling, reading time computed on save), Services (sub-services editor), Testimonials, Team, FAQs (with reordering), Locations, Price ranges, Post categories, Authors.
4. Pages: one form per page_content key, generated from its zod schema.
5. Media library (grid, upload, edit alt, delete blocked if referenced — check all referencing columns/arrays) and Documents (private uploads, list, delete if not shared).
6. Settings (admin only): contact, socials, lead email + WhatsApp recipients, WhatsApp button, USD rate (shows last updated), booking defaults, CRM auto-assign, budgets.
7. Every mutation: requireStaff → zod → write → writeAudit → revalidateContent(tags). Editing a placeholder record clears is_placeholder.

ACCEPTANCE
- Create a project with 2 units and a payment plan, publish it, see it live without redeploying; schedule a post 10 minutes ahead and see it publish via pg_cron.
- Deleting in-use media is blocked; agent cannot edit content.
- Placeholder checklist count drops when a placeholder item is edited.
