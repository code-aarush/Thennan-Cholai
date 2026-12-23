# Architecture Overview — Thennan Cholai Website Demo

## 1. Framework & Runtime
- **Next.js `16.5.3` (App Router)** with React `19.3.1` and TypeScript (`strict: true`).
- **Static-first rendering:** Server Components by default (`layout.tsx`, `page.tsx`, `Footer.tsx`, `Container`, `Badge`, `SectionHeading`, `BrandLogo`, `DemoWatermark`); `'use client'` leaf components handle interactive UI (`Header`, `MobileNav`, `ReservationModal`, `HeroArrivalSection`, `GroveJourneySection`, `SpatialTableSection`, `FireGallerySection`, `InvitationSection`).

## 2. Directory Responsibilities
```text
public/
├── brand/               # Official Thennan Cholai logo (thennan-cholai-logo.jpg)
└── media/               # Optimised runtime photos (.webp), reel stills (.jpg), and reels (.mp4)
src/
├── app/                 # App Router page.tsx, layout.tsx, globals.css, favicon.ico
├── components/
│   ├── layout/          # Header, MobileNav, Footer
│   ├── reservation/     # ReservationContext, ReservationModal (simulated booking)
│   ├── sections/        # Acts 01–05 homepage editorial bands
│   └── ui/              # Badge, BrandLogo, Button, Container, DemoWatermark, Reveal, SectionHeading
├── data/                # Centralised restaurant, menu, and media truth (src/data/*.ts)
├── hooks/               # useDialogLifecycle, usePointerParallax, useReducedMotion
└── types/               # Strict TypeScript domain interfaces (src/types/*.ts)
```

## 3. Data & Presentation Separation
- All restaurant metadata, observed menu items (`MENU_ITEMS`, `MENU_SPOTLIGHTS`), and media descriptors (`MEDIA_ASSETS`, `VIDEO_REELS`) live in `src/data/` typed against `src/types/`.
- Missing client fields (`streetAddress`, `phone`, `whatsappNumber`, `operatingHours`, `priceInr`, `description`) remain explicitly `null` until client confirmation.

## 4. Media Handling Strategy
- **Source Archive:** `Thennan_Cholai_Media/` (local gitignored archive) and `reference-media/Logo/logo..jpg` remain untouched.
- **Runtime Serving:** Served from `public/media/` and `public/brand/` via Next.js `<Image>` (`priority` only on hero/header logo) and `<video preload="none" playsInline controls>`.

## 5. Routing Strategy
- **Active Route:** `/` — 5-act interactive **Enter the Grove** demonstration (`#act-arrival`, `#act-grove`, `#act-table`, `#act-fire`, `#act-invitation`) + interactive `ReservationModal`.
- **Planned Future Routes (Phases 4–7):** `/menu`, `/reserve`, `/gallery`, `/contact` once full client content is confirmed.
