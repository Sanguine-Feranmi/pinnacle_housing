# Pinnacle backend: how to use these files

## 1. Put the files in your project
Copy this whole folder into your project as `docs/backend/`:
```
docs/backend/SPEC.md
docs/backend/01-setup.md … 11-newsletter-jobs-launch.md
docs/backend/RESUME.md
```
Commit them before starting (`git add docs && git commit -m "docs: backend spec"`).

## 2. Run the phases in order
In Claude Code, start a new session for each phase and type:
> Read docs/backend/01-setup.md and do exactly what it says.

Change the number each time. One phase per session keeps you under the Claude Pro limits. When a phase finishes, check its "ACCEPTANCE" list yourself in the browser before moving on.

If a session cuts off, first try `claude --continue` in the terminal. If that doesn't work, start a new session and type:
> Read docs/backend/RESUME.md and do exactly what it says.

## 3. What you need, and when

| Before phase | You need | Cost |
|---|---|---|
| 1 | Supabase account + project **pinnacle-dev** (Free). Its URL, anon key and service-role key go in `.env.local` | Free |
| 4 | Google Cloud OAuth client (Claude Code walks you through it) | Free |
| 6 | Cloudflare Turnstile, Upstash Redis, Resend, Termii accounts (the site works without them; add keys when ready) | Free tiers; Termii WhatsApp is pay-per-message |
| 9 | Mapbox account + public token | Free tier |
| 10 | Paystack account (test mode) | Free; fees only on live payments |
| Launch | Domain, Supabase **Pro** for the production project, hosting plan | Client pays |

Keys come from each service's dashboard. Put them in `.env.local` only. Never paste keys into a chat.

## 4. Decisions I made from your answers
- **1d** read as: sells estate units (off-plan and completed) **and** rents properties, plus the existing construction services.
- **USD prices** are converted from NGN with a rate the admin sets in Settings (no outside exchange-rate service to break or pay for). Paystack charges in NGN only.
- **Staff sign in with Google**, invite-only. They should switch on Google 2-Step Verification, since that becomes their 2FA.
- **Visitors** sign in with Google or an email magic link.
- **No Docker:** everything runs against your cloud dev project with the Supabase CLI (`npx supabase`).
- **Scheduled jobs** (reminders, scheduled posts, campaigns, cleanup) run inside Supabase, so they work on any host.
- **Placeholder content** is seeded and flagged. The admin dashboard shows a checklist of what the client still needs to replace, and client staff replace it themselves in the admin.
- **Legal pages** (privacy, terms, refund policy) are drafted for Nigeria's data protection law and marked DRAFT until a lawyer reviews them.

## 5. Things to know
- **Supabase Free plan:** fine while building. Before launch, upgrade the production project to Pro. A free project pauses after a week without traffic and has no backups.
- **No domain yet:** emails only reach your own address until a domain is bought and verified in Resend. Google login branding, Paystack live mode, the Mapbox token and WhatsApp sending also need the final domain. Phase 11's README has the launch checklist.
- **Still open: hosting.** You chose "another host" and also Vercel Analytics, which only works on Vercel. Phase 11 asks which host you picked, so decide by then. Options: Vercel Pro (~$20/month, easiest), Netlify, or a VPS.
