# Kora Roasters

Single-page specialty coffee store for Vyonex Winter Cohort 2026 (Task WC26-01).
Live: https://koraroasters.vercel.app · Stack: Vite, React, Tailwind CSS

## Features
- Roast-level filter (All / Light / Medium / Dark)
- Slide-out cart drawer: add/remove, quantity controls, live subtotal, free-shipping progress, empty state, scroll lock, localStorage persistence
- Newsletter form with validation, responsive at 375 / 768 / 1440

## Design system
Fraunces, Plus Jakarta Sans, JetBrains Mono. Colors: #F6F1E9, #2C1E1A, #C85A32, #7A8B74.

## AI tools used & what I changed manually
- Tools: Antigravity (phase-by-phase build from specs in `/docs`)
- Adjusted Hero H1 lower clamp from `2.75rem` to `2.25rem` and added `flex-wrap` to `EstateStrip` so `320px` viewports have zero horizontal overflow
- Enforced `44px` minimum tap targets and `focus-visible` outlines on `TastingRoom` and `Footer` links
- Fixed focus-return in `CartDrawer` and `MobileMenu` to use `focus({ preventScroll: true })` so closing via anchor/browse buttons does not fight `scrollIntoView`
- Removed the cohort assessment note from the footer after reviewing the live Vercel deployment

## Run locally
```bash
npm install
npm run dev
```
