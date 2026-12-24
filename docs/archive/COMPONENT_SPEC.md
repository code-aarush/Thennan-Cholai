# Component Architecture Specification — Thennan Cholai

> **Scope:** Planning & architecture specification (no code implemented yet). Follows `AGENTS.md` and `.agents/rules/frontend-quality.md`.

---

## 1. Data & Type Layer (`src/types/` & `src/data/`)

### `src/types/`
- `restaurant.ts`: `RestaurantInfo` (name, tamilName, tagline, city, googleMapsUrl, instagramHandle, pendingFields), `PendingField` (`status: 'pending'`, `label: string`).
- `menu.ts`: `DietaryType` (`'veg' | 'non-veg' | 'beverage-dessert'`), `MenuCategory`, `MenuItem` (id, name, category, dietary, source: `'signage' | 'reel'`, priceLabel: `'Price on Request'`).
- `media.ts`: `PhotoAsset` (id, title, src, alt, width, height, aspectRatio, category), `VideoReelAsset` (id, title, src, poster, durationSeconds, width, height, creatorHandle, instagramUrl).
- `reservation.ts`: `SeatingPreference` (`'garden-lawn' | 'private-tent' | 'no-preference'`), `ReservationFormValues`, `ReservationSubmissionResult`.

### `src/data/`
- `restaurant.ts`: Centralised verified business identity & Coimbatore Google Maps URL (`ChIJUY8mFQD3qDsRn8zwotZ7H-k`) + explicit pending placeholders.
- `menu.ts`: The 9 observed items (`Meals`, `Biryani`, `Nallampatti Naatukozhi`, `Mutton Chukka`, `Fresh Juice`, `Falooda`, `Dragon Chicken`, `Elaneer Payasam`, `Betel Drink`) grouped into 4 categories.
- `media.ts`: Metadata for all 8 `.webp` photos, 5 `Stills/*.jpg`, and 4 `Videos/*.mp4` served from `/media/...`.

---

## 2. UI Primitives (`src/components/ui/`)
All primitives are Server Components unless noted.

| Component | Purpose | Key Props |
| :--- | :--- | :--- |
| `Container.tsx` | Centered `max-w-7xl` / `max-w-3xl` wrapper with responsive padding | `size?: 'default' | 'narrow'`, `className?`, `children` |
| `SectionHeading.tsx` | Consistent Eyebrow + H2 + optional lead copy | `eyebrow`, `title`, `description?`, `align?: 'left' | 'center'`, `theme?: 'light' | 'dark'` |
| `Button.tsx` | Accessible button/link primitive (`min-h-[44px]`, focus ring) | `variant: 'primary' | 'accent' | 'gold' | 'outline'`, `href?`, `children` |
| `Badge.tsx` | Dietary (`Veg`, `Non-Veg`) & status (`Demo Preview`) tags | `variant: 'veg' | 'non-veg' | 'gold' | 'neutral'`, `children` |
| `Reveal.tsx` *(Client)* | Subtle IntersectionObserver fade-up (`prefers-reduced-motion` safe) | `children`, `delayMs?` |

---

## 3. Layout Components (`src/components/layout/`)

| Component | Type | Responsibilities |
| :--- | :--- | :--- |
| `Header.tsx` | Client | Sticky/overlay header; scroll state listener (`> 48px`); desktop nav links (`Menu`, `Gallery`, `Location`, `Reserve a Table`); triggers `MobileNav`. |
| `MobileNav.tsx` | Client | Accessible slide-over drawer (`#11261E`) for `< 1024px`; focus management, `Esc` key handler, body scroll lock, clear close button (`aria-label`). |
| `Footer.tsx` | Server | Deep Canopy (`#11261E`) 3-column layout: brand identity, route links, `@thennancholai` attribution, and explicit demo/permissions disclaimer. |

---

## 4. Homepage Section Components (`src/components/sections/`)

| Section # | Component | Type | Assets Used |
| :--- | :--- | :--- | :--- |
| 2 | `HeroSection.tsx` | Server | `/media/photos/01-garden-at-night.webp` (`priority`) |
| 3 | `IntroSection.tsx` | Server | Typographic editorial block (`#F9F6ED`) |
| 4 | `DiningExperienceSection.tsx` | Server | `/media/photos/03-tent-dining.webp`, `/media/photos/06-tent-view.webp` |
| 5 | `SignatureShowcaseSection.tsx` | Server | `/media/photos/02-banana-leaf-meal.webp`, `/media/stills/dragon-chicken.jpg`, `/media/photos/04-curry.webp` |
| 6 | `MenuPreviewSection.tsx` | Server | Data from `src/data/menu.ts` + `lucide-react` icons |
| 7 | `GalleryPreviewSection.tsx` | Client | 4 `VideoReelCard`s (`preload="none"`, `Stills/*.jpg` posters) + 3 photo highlights |
| 8 | `ReservationCtaSection.tsx` | Server | `/media/photos/08-evening-palms.webp` |
| 9 | `LocationPreviewSection.tsx` | Server | `/media/photos/07-entrance.webp` + `src/data/restaurant.ts` |

### Reusable Media Subcomponents (`src/components/gallery/`)
- `VideoReelCard.tsx` *(Client)*: `aspect-[9/16]` card with `poster`, custom accessible play/pause toggle (`aria-label="Play reel: ..."`), duration badge, `@handle` attribution, and fallback error state if video fails to load.
- `PhotoLightbox.tsx` *(Client)*: Keyboard-navigable (`Esc`, `ArrowLeft`, `ArrowRight`) modal for `/gallery` (and optional homepage photo preview).

---

## 5. Accessibility, States & Performance Checklist
- **Heading Hierarchy:** Exactly one `<h1>` per page (`HeroSection`), sequential `<h2>` per section, `<h3>` for cards.
- **Contrast:** Minimum WCAG AA (`4.5:1` body, `3:1` large text) verified across `#F9F6ED`, `#EFE9D8`, `#18362B`, and `#11261E`.
- **Media Performance:** Only the Hero image uses `priority`; all other `<Image>` components lazy-load with explicit `width`/`height` or `aspect-*` containers to prevent CLS; all `<video>` elements use `preload="none"`.
- **Error/Empty States:** Video cards handle `onError` gracefully by showing the poster still and Instagram link; interactive filters (Phase 4/6) handle zero-match states cleanly.

