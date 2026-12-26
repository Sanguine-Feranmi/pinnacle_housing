PHASE 3 — Public site reads from Supabase

Paste this into Claude Code. It relies on docs/backend/SPEC.md.

Before anything else:
1. Read docs/backend/SPEC.md completely (the single source of truth) and docs/backend/PROGRESS.md (create it if missing).
2. Work in the foreground: no background tasks, no subagents.
3. If PROGRESS.md shows this phase as partial, verify what exists (code compiles AND works), repair half-finished work, and continue from the first unfinished step. Never redo finished steps, never drop data, never reset the remote database.
4. Commit after every step ("phase-N: <step>") and update PROGRESS.md (step, status, commit hash, open issues).
5. Do not change the public site's design, except for the new UI this phase explicitly lists (it must follow SPEC section 9 and look native).
6. At the end: run `npm run build`, `npx tsc --noEmit`, `npm run lint` (all clean), then report what was done, what I must do manually (dashboard steps, accounts, env vars), and the acceptance checks below with pass/fail.

GOAL
Every public page reads its content from Supabase instead of src/data, looking exactly the same. Existing features only (the new UI comes in later phases).

STEPS
1. Rewrite src/lib/api/* with the server Supabase client, keeping the same exported names and return shapes the pages use; add getSiteSettings, getPageContent(key), getServices, getServiceBySlug, getTestimonials({placement}), getTeamMembers, getFaqs, getLocations, getPriceRanges, getPostCategories, getProjectUnits(projectId).
2. DTO mappers (media → { url, alt, width, height } from the right variant via storage public URL). Parse jsonb with zod, fall back safely, never crash a page.
3. Caching: unstable_cache (or "use cache" if enabled) with tags (projects, project:{slug}, posts, post:{slug}, services, service:{slug}, testimonials, team, faqs, settings, page:{key}, locations, price-ranges, post-categories). Export a revalidateContent(tags) helper for later admin use.
4. generateStaticParams from published slugs; generateMetadata from seo with fallbacks; notFound() for unknown or unpublished slugs.
5. Projects search/See More and Blog filter/Load More: GET /api/projects and GET /api/posts per SPEC 7 (published only, pageSize clamped 1–24, cache headers), wired to the existing UI.
6. Navbar/Footer/contact details/socials from site settings. Footer service links from services.
7. Draft preview: /api/preview (staff session required, enables draftMode; drafts read with the user's session, cache skipped) and /api/preview/exit. (Staff sessions exist after Phase 4; build it now, test then.)
8. Delete src/data/* only after every page reads from Supabase (the content now lives in the seed).

ACCEPTANCE
- Every page renders identically from Supabase data (/, /about, /services/residential-construction, /projects, /projects/<slug>, /news, /news/<slug>, /contact, /privacy, 404).
- Changing a project title directly in the Supabase table editor and calling revalidate (temporary script) updates the page.
- No imports of src/data remain.
