# Leadflow Marketing Site

The public marketing website for **Leadflow** — a product of **Inferaform**.

> **This is a separate repository from the Leadflow app.** The app (chat-guided
> outreach planning, Apollo enrichment, campaigns, inbox, calendar) lives in
> its own repo/deployment. This project is the public-facing `leadflow.inferaform.com`
> site: landing page, pricing, features, about, contact/waitlist, legal pages,
> and a small blog. It has no database, no auth, and no dependency on the app's
> codebase — the only thing that connects them is the `NEXT_PUBLIC_APP_URL` env
> var (used for the header's "Sign in" link and the waitlist form's POST target).

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v4
- Fonts: Fraunces (display) + DM Sans (body) via `next/font/google`, matching the app's login aesthetic
- No CMS — content lives directly in `.tsx` page files, on purpose (see [Constraints](#constraints))

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Landing: hero, problem/solution, how it works, feature teaser, social proof, CTA |
| `/features` | Deep dive on Studio, Apollo enrich, Campaigns, Inbox AI, Calendar, Team |
| `/pricing` | Illustrative Starter / Growth / Scale tiers with Apollo/AI credit framing |
| `/about` | Inferaform + Leadflow product story |
| `/contact` | Contact info + waitlist form |
| `/blog` | Blog index |
| `/blog/[post]` | Two starter posts (static routes, not a CMS) |
| `/privacy` | Starter privacy policy (**not lawyer-reviewed** — see disclaimer on the page) |
| `/terms` | Starter terms of service (**not lawyer-reviewed** — see disclaimer on the page) |

Shared chrome: `src/components/site-header.tsx` (with mobile nav) and
`src/components/site-footer.tsx`. Brand mark: `src/components/leadflow-brand.tsx`.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

See `.env.example`. Both are optional — the site works with sensible defaults
if unset.

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_URL` | Where "Sign in" links to, and where the waitlist form POSTs `{ name, email, useCase }` as JSON to `${NEXT_PUBLIC_APP_URL}/api/waitlist` | `https://app.leadflow.inferaform.com` |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used for metadata, Open Graph tags, `sitemap.xml`, and `robots.txt` | `https://leadflow.inferaform.com` |

### About the waitlist form

The waitlist form (`src/components/waitlist-form.tsx`) POSTs directly to the
Leadflow app's `/api/waitlist` endpoint (cross-origin, using `NEXT_PUBLIC_APP_URL`).
That endpoint must allow cross-origin requests from this site's domain for the
form to succeed in production — if it doesn't, or the app isn't reachable, the
form shows a friendly error with a `mailto:hello@inferaform.com` fallback
instead of failing silently.

## Deploying on Vercel

1. Push this repo to GitHub (see below).
2. In Vercel, **Add New Project** → import the GitHub repo.
3. Framework preset: **Next.js** (auto-detected).
4. Add environment variables from `.env.example` (`NEXT_PUBLIC_APP_URL`,
   `NEXT_PUBLIC_SITE_URL`) in **Project Settings → Environment Variables** —
   set `NEXT_PUBLIC_SITE_URL` to your real production domain once you have one.
5. Deploy. Point your domain (e.g. `leadflow.inferaform.com`) at the Vercel
   project in **Project Settings → Domains**.

No build steps beyond the Next.js default (`next build`) — there's no
database migration, ORM, or server-side secret required for this site.

## Project structure

```
src/
  app/            App Router pages (one folder per route)
  components/     Shared UI: header, footer, brand mark, waitlist form, icons
  lib/            Site config (nav links, APP_URL) and blog post metadata
public/
  leadflow-logo.svg   Wordmark (copied from the app repo)
  leadflow-mark.svg   Icon-only mark (copied from the app repo)
```

## Relationship to the Leadflow app repo

This repo is intentionally standalone:

- No shared `node_modules`, no monorepo tooling, no Prisma.
- The Leadflow logo SVGs were copied here once from the app repo's `public/`
  folder — they're not symlinked or synced, so if the app's brand assets
  change, re-copy them here manually.
- If you need this site to reflect live app data in the future (e.g. real
  testimonials, usage stats), that would need a small public API on the app
  side — nothing here calls into the app's database directly.
