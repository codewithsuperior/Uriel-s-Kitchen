# Uriel Cuisine

*A Taste of Haven · Cooked with Passion, Served with Love*

Marketing website for Uriel Cuisine (meal plans, weekday lunch delivery in Agbara, and premium catering). This is phase 1. Online ordering, subscriptions and the native app come later.

Built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Where things live

| What | File |
| --- | --- |
| Phone, WhatsApp, email, socials, location | `lib/site.ts` |
| All page copy (menu, services, testimonials, …) | `lib/content.ts` |
| Brand colours and fonts | `app/globals.css`, `app/layout.tsx` |
| Pages | `app/page.tsx`, `app/our-story`, `app/menu`, `app/services`, `app/contact` |

## Before launch (TODO)

- [x] Contact details (phone, WhatsApp, catalogue, email, Threads) in `lib/site.ts`.
- [ ] Confirm the location in `lib/site.ts`, and add Instagram/Facebook to `site.socials` if wanted.
- [ ] Add photos to `public/images/` and set the `src` on the matching `image` entries in `lib/content.ts`. Until a `src` is set, each slot shows a branded placeholder.
- [ ] Replace the sample testimonials in `lib/content.ts` with real reviews.
- [ ] Add the logo file (a text wordmark is used for now in `components/Wordmark.tsx`).

## Deploy

Import the repo in Vercel. The default Next.js settings work as-is.
