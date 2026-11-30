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
| Pages | `app/page.tsx`, `app/our-story`, `app/menu`, `app/meal-plans`, `app/services`, `app/contact` |
| Subscription packages, prices, comparison, payment, weekend bowls, 4-week menu | `subscriptionPlans`, `planComparison`, `paymentOptions`, `weekendBowls`, `monthlyRotation` in `lib/content.ts` |

## Before launch (TODO)

- [x] Contact details (phone, WhatsApp, catalogue, email, Threads) in `lib/site.ts`.
- [x] Address: Plot 23, Block 2A, Golden City Estate, Petedo, Agbara.
- [x] Socials: Instagram, Facebook, Threads (@urielcuisine). Instagram confirmed; check the Facebook URL opens the right page.
- [x] Chef photo (`public/images/chef-uriel.jpg`).
- [ ] Confirm the TikTok URL (`tiktok.com/@urielcuisine`).
- [ ] Top-down dish photo for the spinning hero plate: set `hero.plate.src` in `lib/content.ts`.
- [ ] Add photos to `public/images/` and set the `src` on the matching `image` entries in `lib/content.ts`. Until a `src` is set, each slot shows a branded placeholder.
- [x] Replace the sample testimonials in `lib/content.ts` with real reviews.
- [x] Logo (`public/images/logo.jpg`; also used as the favicon and social preview via `app/icon.jpg`, `app/apple-icon.jpg`, `app/opengraph-image.jpg`).

## Deploy

Import the repo in Vercel. The default Next.js settings work as-is.
