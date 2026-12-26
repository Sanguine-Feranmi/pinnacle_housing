PHASE 9 — Map, units display, currency, calculator, media embeds, WhatsApp

Paste this into Claude Code. It relies on docs/backend/SPEC.md.

Before anything else:
1. Read docs/backend/SPEC.md completely (the single source of truth) and docs/backend/PROGRESS.md (create it if missing).
2. Work in the foreground: no background tasks, no subagents.
3. If PROGRESS.md shows this phase as partial, verify what exists (code compiles AND works), repair half-finished work, and continue from the first unfinished step. Never redo finished steps, never drop data, never reset the remote database.
4. Commit after every step ("phase-N: <step>") and update PROGRESS.md (step, status, commit hash, open issues).
5. Do not change the public site's design, except for the new UI this phase explicitly lists (it must follow SPEC section 9 and look native).
6. At the end: run `npm run build`, `npx tsc --noEmit`, `npm run lint` (all clean), then report what was done, what I must do manually (dashboard steps, accounts, env vars), and the acceptance checks below with pass/fail.

GOAL
Add the premium property features to the public site (SPEC 9), styled to match the existing design.

BEFORE CODING, TELL ME TO DO: create a Mapbox account and a public token (restrict it to http://localhost:3000 now, the real domain later) and put it in .env.local.

STEPS
1. Projects page: replace the static map image with a Mapbox map (react-map-gl, lazy-loaded, same size/radius/position, dark style matching the site, orange markers with the existing glass label style, click → project page); falls back to the old static image if no token. Filters add Offering (Buy/Rent), Bedrooms, Price range; URL query sync.
2. Project details: gallery (lightbox optional only if tiny), Units section (cards on mobile, table on desktop: name, beds, baths, size, price, availability badge, Compare checkbox, Reserve button placeholder for Phase 10), "from ₦…" in the hero, small location map, YouTube embed (privacy-enhanced youtube-nocookie domain, lazy) and Matterport embed (lazy, consent-free iframe with title), Download brochure + Book a site visit buttons already built.
3. Currency toggle NGN/USD (segmented control near prices, localStorage, "≈ $" with the settings rate and a small "rate updated" tooltip).
4. Payment plan calculator card on project details: choose unit + plan → down payment, installment amount per period, total, schedule preview; shareable via query string.
5. Floating WhatsApp button (wa.me with prefilled message from settings), hidden on /admin, not covering footer buttons or the cookie/consent UI.
6. Project cards: "from ₦…" price line and heart button (from Phase 8).
7. Performance: map and embeds load only when in view; Lighthouse performance on /projects and a project page ≥ 85 mobile.

ACCEPTANCE
- Map, filters, units, currency toggle, calculator, embeds and WhatsApp button work on mobile, tablet and desktop with no layout shift or horizontal scroll.
- Without a Mapbox token the old static map still appears.
