# Architecture Overview — Thennan Cholai Website Demo

## 1. Framework & Runtime
- **Next.js App Router** (`src/app/`) with React and TypeScript (`strict: true`).
- **Static-first rendering:** Pages render as Server Components by default for fast initial load and clean SEO metadata; interactive leaf components (`'use client'`) handle menu filtering, gallery lightbox/video controls, mobile nav, and simulated table reservations.

## 2. Directory Responsibilities
```text
src/
├── app/                 # App Router pages, layout.tsx, globals.css, metadata
├── components/
│   ├── layout/          # Header, Footer, MobileNav
│   ├── ui/              # Reusable primitives (Button, Badge, Container, SectionHeading)
│   ├── sections/        # Homepage editorial bands (Hero, DiningExperience, CulinaryHighlights)
│   ├── menu/            # Digital menu filters and dish cards
│   ├── gallery/         # Photo grid, lightbox, 9:16 reel cards
│   └── reservation/     # Simulated reservation form and confirmation state
├── data/                # Centralised restaurant, menu, and media data modules
├── hooks/               # Reusable client hooks (e.g., useMediaQuery, useLightbox)
├── lib/                 # Pure utilities (classnames, formatters, validation)
└── types/               # TypeScript domain interfaces
```
*(Subdirectories under `src/` will be created incrementally as each phase is implemented.)*

## 3. Data & Presentation Separation
- All restaurant details, confirmed menu items, and media descriptors live in `src/data/` typed against `src/types/`.
- UI components receive typed props and never embed raw business strings or unverified claims.
- Missing client data (prices, phone, address, hours) is explicitly modelled as optional or typed `PendingClientInput` placeholders.

## 4. Media Handling Strategy
- **Archive:** `Thennan_Cholai_Media/` remains an untouched source archive.
- **Serving:** Web-optimised `.webp` photos, `.jpg` reel posters, and `.mp4` reels will be served from `public/media/` using Next.js `<Image>` (for photos/stills) and native `<video preload="none" playsInline controls>` (for reels).
- **Attribution:** Reel cards retain creator handles (`@thennancholai`, `@thefoodiechefff`) as documented in `Thennan_Cholai_Media/Gallery.html`.

## 5. Routing Strategy (Planned)
- `/` — Editorial Homepage (Identity, Garden & Tent Dining, Culinary Highlights, Reels Teaser, Location CTA)
- `/menu` — Filterable Digital Menu
- `/reserve` — Simulated Table Reservation Request
- `/gallery` — Curated Photography & 9:16 Video Reels
- `/contact` — Coimbatore Location, Map Link & Contact Placeholders

## 6. Performance & SEO
- Optimise LCP by preloading only the primary hero `.webp` image.
- Lazy-load below-the-fold images and set `preload="none"` on all MP4 reels (total video archive ~55.6 MB).
- Configure `metadata` in `src/app/layout.tsx` and per-route `Metadata` exports with accurate Coimbatore restaurant context (no fabricated claims).

## 7. Future Production Extensibility
When commissioned for production:
1. Replace `src/data/menu.ts` with client-approved menu & pricing (or a headless CMS).
2. Connect `/reserve` form submission to a serverless route handler + WhatsApp Business / email notification / booking system.
3. Add verified Google Maps embed, click-to-call `tel:` links, and confirmed photographer/music licenses.

