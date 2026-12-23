# Architecture Overview — Thennan Cholai Website

## 1. Framework & Runtime
- **Next.js `16.5.3` (App Router)** with React `19.3.1` and TypeScript (`strict: true`).
- **Static-first Prerendering (`○ Static`):** All public routes render statically at build time (`cacheComponents: true`, `partialPrefetching: true`), while interactive `'use client'` leaf components handle menu filtering, photo lightbox, `9:16` reel playback, mobile nav, and reservation/business inquiry forms.

## 2. Directory Responsibilities
```text
src/
├── app/
│   ├── page.tsx               # / — 5-act interactive narrative
│   ├── menu/page.tsx          # /menu — Searchable & filterable full menu
│   ├── reserve/page.tsx       # /reserve — Dedicated table & private tent booking
│   ├── inquiries/page.tsx     # /inquiries — Private events, projector lawn & catering inquiries
│   ├── gallery/page.tsx       # /gallery — Photography lightbox, 9:16 reels & YouTube links
│   ├── contact/page.tsx       # /contact — Chinnavedampatti location, hours, reviews & form
│   ├── layout.tsx             # Fonts, JSON-LD Restaurant schema, Header, Footer, ReservationProvider
│   └── globals.css            # Tailwind CSS v4 tokens
├── components/
│   ├── layout/                # Header, Footer, MobileNav
│   ├── ui/                    # Container, Button, Badge, SectionHeading, Reveal
│   ├── sections/              # Homepage 5-act sections
│   ├── menu/                  # MenuExplorer (category tabs, dietary filters, search)
│   ├── gallery/               # GalleryExperience (photo filter grid, lightbox, video modal)
│   ├── reservation/           # ReservationContext, ReservationModal, ReservationForm
│   └── inquiries/             # BusinessInquiryForm (events, catering, corporate, general)
├── data/                      # Typed static business, menu, and media truth (src/data/*.ts)
├── lib/                       # Pure formatters & WhatsApp/email/webhook inquiry helpers
├── hooks/                     # usePointerParallax, useReducedMotion
└── types/                     # Strict TypeScript domain interfaces
```

## 3. Static-Frontend Inquiry & Reservation Dispatch (`src/lib/inquiries.ts`)
Because the site operates as a static frontend without a dedicated database:
1. Forms validate all required fields cleanly on the client with accessible error messages.
2. On submit, the visitor receives an instant **Formatted Inquiry Summary** with real actionable dispatch options:
   - **Send via WhatsApp** (`https://wa.me/919363772939?text=...` prefilled with structured request details)
   - **Copy Inquiry Details** (clipboard copy with live confirmation)
   - **Call Directly** (`tel:+919363772939`)
   - **Optional Webhook Dispatch:** If `NEXT_PUBLIC_INQUIRY_ENDPOINT` is configured in environment variables, submits via `POST` (`Accept: application/json`) automatically.

## 4. Media Strategy
- **Originals:** `Thennan_Cholai_Media/` (outside git / ignored) stays untouched.
- **Runtime Serving:** Optimised `.webp` photography, brand logo, `.jpg` reel posters, and `.mp4` reels live in `public/media/`. Hero photo uses Next.js 16 `<Image preload fetchPriority="high">`; videos strictly use `preload="none"`.
