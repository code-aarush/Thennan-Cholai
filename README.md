# Thennan Cholai (தென்னஞ்சோலை) — Official Restaurant Website

> **Tagline:** *Suvaiyin Sorgam*  
> **Location:** Chinnavedampatti / Saravanampatti, Coimbatore  
> **Legal Entity:** Thennancholai Hotel Private Limited (`U56104TZ2025PTC034660`)

---

## Project Overview & Next-Computer Handoff

Static-first editorial restaurant website for **Thennan Cholai**, an open-air coconut-grove and private tent-dining restaurant on Saravanampatti to Thudiyalur Road, Chinnavedampatti, Coimbatore.

- **Current State (`src/`):** Verified compiling White, Peach & Temple Red baseline (`npm run lint`, `npm run typecheck`, `npm run build` all pass).
- **Primary Redesign Reference & Plan:** Read [`RAMESHWARAM_CAFE_REFERENCE_ANALYSIS.md`](./RAMESHWARAM_CAFE_REFERENCE_ANALYSIS.md) and review [`reference-media/rameshwaramcafe-walkthrough.mp4`](./reference-media/rameshwaramcafe-walkthrough.mp4) (`00:00–03:06`) before modifying UI components. All research specs, extracted photos/reels, Lotus mask SVG, and kitchen hero loop (`public/media/videos/hero-portal.mp4`) are committed inside this repository.

## Technology Stack
- **Framework:** Next.js `16.5.3` (App Router, `cacheComponents`, `partialPrefetching`)
- **UI Library:** React `19.3.1`
- **Language:** TypeScript `^5` (strict mode)
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Motion & Depth:** GSAP (`ScrollTrigger`) + native CSS transforms & masks
- **Icons:** `lucide-react`

## Current Baseline Routes
- **`/` (Homepage):** 5-act interactive courtyard & culinary overview.
- **`/menu` (Digital Menu):** Searchable & filterable full menu with verified INR pricing across 11 categories plus interactive Dish Inquiry List (`Copy` / `Send via WhatsApp`).
- **`/reserve` (Reservations):** Table & private tent booking form with WhatsApp (`+91 93637 72939`), clipboard copy, direct call, and optional webhook dispatch.
- **`/inquiries` (Business, Events & Catering):** Inquiry forms for private/corporate lawn events (including outdoor projector wall option), catering trays, and group bookings.
- **`/gallery` (Media Gallery):** Curated photography with keyboard-accessible lightbox, `9:16` MP4 reels (`preload="none"`), and YouTube creator features.
- **`/contact` (Location & Hours):** Verified address, map embed, operating & happy hours, parking/accessibility details, Google Maps & District ratings, and general inquiry form.

## Getting Started
```bash
npm ci
npm run dev
```
Open `http://localhost:3000`.

## Verification Commands
```bash
npm run lint
npm run typecheck
npm run build
```

## Key Reference & Planning Documents
- [RAMESHWARAM_CAFE_REFERENCE_ANALYSIS.md](./RAMESHWARAM_CAFE_REFERENCE_ANALYSIS.md) — **Main focus:** complete feature breakdown, motion/CSS jargon glossary, color contrast fix, and redesign plan inspired by `therameshwaramcafe.org`
- [docs/THENNAN_CHOLAI_RESEARCH_AND_REPO_ANALYSIS.md](./docs/THENNAN_CHOLAI_RESEARCH_AND_REPO_ANALYSIS.md) — Complete external research, ratings, legal corporate records, and transcribed dine-in menus
- [context.md](./context.md) — Verified business identity, address, hours, and ratings
- [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) — Active color tokens, typography, and WCAG AA contrast matrix
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — App Router structure and inquiry dispatch
- [docs/TEAM_ONBOARDING.md](./docs/TEAM_ONBOARDING.md) — Developer onboarding guide
- [docs/ASSET_INVENTORY.md](./docs/ASSET_INVENTORY.md) — Photo, still, and video asset metadata
