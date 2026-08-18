# Guard Roster — SF Security Guard Marketplace

A React + Tailwind marketplace demo for finding and booking licensed
security guards in San Francisco. Built as a self-contained frontend demo
(no backend required) with search/filtering, guard profiles, a booking
flow, reviews, and an admin dashboard.

## Design concept

Every security guard in California must carry a state-issued **BSIS Guard
Card**. The whole visual identity is built around that credential/badge
idea rather than generic shield-and-padlock security imagery — guards are
displayed as ID-badge cards (photo, name, license number in monospace,
a verification seal) consistently across search results, profile pages,
and the admin roster.

- **Palette:** Ink Navy `#14213D`, Fog White `#F6F5F1`, Brass `#B08D57`,
  Slate `#5C6470`, Verified Green `#3A7D5C`
- **Type:** Space Grotesk (headings), Inter (body), IBM Plex Mono
  (license numbers — reinforces the "official credential" feel)

## Features

- **Search & filter** — by keyword, specialty, neighborhood, armed-only,
  sorted by rating/price/experience
- **Guard profiles** — license info, bio, specialties, reviews
- **Booking flow** — a modal request form with a live cost estimate,
  submitted requests flow straight into the admin dashboard
- **Admin dashboard** — pending/confirmed booking queue with
  confirm/decline actions, plus a full guard roster with verification
  status

## Data

All guard profiles, license numbers, reviews, and bookings are
**fictional demo data** (`src/data/guards.js`) — not real people or
businesses. State is held in React (`useState`), so it resets on page
refresh; there's no backend or database in this version.

## Run it

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

## Deploying

This is a static Vite build, so it deploys for free on **Vercel** or
**Netlify** — connect the GitHub repo, framework preset "Vite", and it
builds automatically.

## Possible next steps (not built here)

- A real backend (Node/Express or similar) + database for persistent
  bookings and guard accounts
- Auth for guards vs. clients vs. admins
- Real payment processing for bookings
- Guard-side onboarding flow (license upload, background check status)

## Tools used

React · Vite · Tailwind CSS v4 · JavaScript (no external state library —
plain `useState`/props)
