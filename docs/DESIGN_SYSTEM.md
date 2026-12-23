# Design System — Thennan Cholai (தென்னஞ்சோலை)

> **Status:** **PROPOSED** (Provisional creative direction for the demonstration project; not yet confirmed as official client brand guidelines.)

---

## 1. Creative Direction
**Premium Rustic South Indian Dining** — an editorial, hospitality-first aesthetic inspired by Coimbatore's coconut groves, warm evening tent lighting, and traditional banana-leaf dining. The design prioritises genuine restaurant photography, generous negative space, and calm editorial pacing over generic restaurant templates or dashboard-style cards.

---

## 2. Final Proposed Colour Palette

### Brand, Surface & Text Tokens
| Token | Role | HEX | Usage Notes |
| :--- | :--- | :--- | :--- |
| `--color-forest` | Primary Brand / Dark Surface | `#18362B` | Deep coconut-canopy green for dark bands, primary buttons, brand wordmark |
| `--color-forest-deep` | Deepest Canopy | `#11261E` | Footer, hero scrim base, high-contrast dark cards |
| `--color-cream` | Primary Light Canvas | `#F9F6ED` | Main editorial page background |
| `--color-sand` | Secondary Surface | `#EFE9D8` | Alternating sections, subtle cards, form surfaces |
| `--color-sand-strong` | Elevated Sand / Hover | `#E4DAC2` | Hover states on sand, active chip fills |
| `--color-sand-border` | Hairline Divider | `#DCD3BC` | `1px` borders, subtle rules, card outlines |
| `--color-burgundy` | Primary Accent | `#7A2E3A` | Reservation CTA accent, active nav underline, non-veg indicator |
| `--color-burgundy-hover` | Accent Hover | `#63232D` | Hover state for burgundy CTAs |
| `--color-gold` | Warm Lighting Accent | `#C89B54` | Evening ambience highlights, eyebrow rules, subtle dark-surface accents |
| `--color-charcoal` | Primary Body Text | `#1F2421` | High-contrast body copy on cream/sand (`> 12:1` on `#F9F6ED`) |
| `--color-muted` | Secondary Text | `#4E5953` | Captions, metadata, helper text (`> 6.5:1` on `#F9F6ED`) |
| `--color-ivory` | Text on Dark Surfaces | `#F9F6ED` | Primary text on `#18362B` / `#11261E` |
| `--color-ivory-muted` | Muted Text on Dark | `#C9D3CD` | Secondary copy/captions on dark forest surfaces |
| `--color-veg` | Vegetarian Indicator | `#2E6F40` | Dietary badge only |

### Overlay & Scrim Tokens
- **Hero Scrim (Desktop/Mobile):** `linear-gradient(180deg, rgba(17, 38, 30, 0.55) 0%, rgba(17, 38, 30, 0.35) 45%, rgba(17, 38, 30, 0.82) 100%)`
- **Card Bottom Scrim:** `linear-gradient(180deg, transparent 40%, rgba(17, 38, 30, 0.85) 100%)`

---

## 3. Typography Pairing & Scale (PROPOSED)

### Font Families (`next/font/google`)
- **Display / Headings (`--font-display`):** `Cormorant Garamond` — weights `500`, `600`, `700` (plus `500 italic` for editorial accents).
- **Body / UI (`--font-sans`):** `Plus Jakarta Sans` — weights `400`, `500`, `600`.
- **Tamil Script (`--font-tamil`):** `Noto Sans Tamil` — weight `500`, `600` for `தென்னஞ்சோலை` and Tamil accents.

### Type Scale
| Role | Font | Size (`mobile → desktop`) | Line Height | Tracking | Weight |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display H1 (Hero)** | Display | `clamp(2.5rem, 5.5vw, 4.75rem)` (`40px → 76px`) | `1.05` | `-0.02em` | `500` |
| **Section H2** | Display | `clamp(2rem, 3.5vw, 3rem)` (`32px → 48px`) | `1.12` | `-0.015em` | `500` |
| **Subsection H3** | Display | `clamp(1.375rem, 2vw, 1.75rem)` (`22px → 28px`) | `1.2` | `-0.01em` | `600` |
| **Card Title H4** | Sans | `1.0625rem–1.125rem` (`17px–18px`) | `1.35` | `0` | `600` |
| **Body Lead** | Sans | `1.0625rem–1.125rem` (`17px–18px`) | `1.65` | `0` | `400` |
| **Body Default** | Sans | `1rem` (`16px`) | `1.6` | `0` | `400` |
| **Caption / Meta** | Sans | `0.875rem` (`14px`) | `1.5` | `0.01em` | `400` |
| **Eyebrow Label** | Sans | `0.75rem` (`12px`) | `1.2` | `0.2em` | `600` (Uppercase) |

---

## 4. Spacing System & Container Widths
- **Base Unit:** `4px` (`0.25rem`).
- **Section Vertical Rhythm:** `py-16 md:py-24 lg:py-28` (`64px → 96px → 112px`).
- **Grid Gaps:** `gap-6 md:gap-8` (`24px → 32px`) for cards; `gap-10 lg:gap-16` (`40px → 64px`) for editorial split layouts.
- **Containers:**
  - `--container-max`: `1280px` (`max-w-7xl`) with horizontal padding `px-5 sm:px-8 lg:px-12`.
  - `--container-narrow`: `820px` (`max-w-3xl`) for editorial prose and reservation forms.
  - Full-bleed sections (`Hero`, `Reservation CTA`) span `100vw` with inner content constrained to `--container-max`.

---

## 5. Borders, Radius & Elevation
- **Radius:** Crisp editorial corners — `4px` (`rounded-sm`) for buttons/inputs, `6px` (`rounded-md`) for photography frames, `8px` (`rounded-lg`) for feature cards and video reel frames.
- **Elevation:** Flat tonal hierarchy (`#F9F6ED` vs `#EFE9D8` vs `#18362B`) with `1px` hairline borders (`#DCD3BC`). Avoid heavy drop shadows; reserve subtle `shadow-sm` only for floating/sticky navigation or modal lightboxes.

---

## 6. Button Styles
| Variant | Background | Text | Border | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Dark** | `#18362B` (hover `#11261E`) | `#F9F6ED` | None | Primary actions on light surfaces |
| **Accent (Reserve)** | `#7A2E3A` (hover `#63232D`) | `#F9F6ED` | None | Table reservation CTAs |
| **Warm Gold (On Dark)** | `#C89B54` (hover `#B88A42`) | `#11261E` | None | Primary CTA over dark hero / forest bands |
| **Outline Light/Dark** | Transparent | `#18362B` / `#F9F6ED` | `1px solid currentColor` | Secondary navigation & "View Full Menu" links |
| **Text Link** | Transparent | `#18362B` / `#C89B54` | Bottom `1px` animated rule | Inline editorial links |

All buttons require a minimum `44px` touch target height (`min-h-[44px]`), `px-6 py-3`, and a `2px` visible `:focus-visible` ring (`#C89B54` or `#7A2E3A`).

---

## 7. Image Ratios & Framing Rules
Match container aspect ratios to the verified client media in `docs/ASSET_INVENTORY.md`:
- **Widescreen Hero / Full-Bleed:** `16:9` or `4:3` (`05-garden-daylight.webp` at `1920×1080`, `01-garden-at-night.webp` at `1920×1440`).
- **Editorial Landscape Cards:** `4:3` (`01-garden-at-night.webp`, `08-evening-palms.webp`, `02-banana-leaf-meal.webp`) or `3:2` (`06-tent-view.webp`, `07-entrance.webp`).
- **Portrait Feature Frames:** `3:4` (`03-tent-dining.webp` at `1200×1600`).
- **Square-ish Dish Card:** `1:1` or `4:3` (`04-curry.webp` at `1518×1365` — keep in medium cards only, never full-bleed hero).
- **Vertical Reels & Stills:** `9:16` (`aspect-[9/16]`) for all 4 MP4 reels and 5 `Stills/*.jpg` frames.

---

## 8. Navigation Behaviour
- **Desktop (`lg:` / `1024px+`):** Transparent overlay over the hero at `y = 0`, transitioning smoothly (`250ms`) to a solid `#18362B/95` backdrop with `backdrop-blur-sm` and a `1px` `#C89B54/20` bottom border on scroll (`> 48px`).
- **Mobile (`< 1024px`):** Compact `64px` sticky bar with brand wordmark + "Reserve" quick link + accessible hamburger drawer (`#11261E` full-height slide-over).

---

## 9. Responsive Breakpoints (Mobile-First)
- **Base (`320px–639px`):** Single-column stacked flow, `px-5`, horizontal-scroll or 2-column reel strip.
- **`sm` (`640px+`):** 2-column dish/category grids.
- **`md` (`768px+`):** 2-column editorial splits, expanded footer grid.
- **`lg` (`1024px+`):** Full desktop navigation, asymmetric 5/7 or 6/6 editorial splits, 4-column reel row.
- **`xl` (`1280px+`):** `1280px` container cap with generous outer whitespace.

---

## 10. Motion Principles
- **Pacing:** Calm, unhurried hospitality rhythm (`300ms–500ms`, `cubic-bezier(0.22, 1, 0.36, 1)`).
- **Permitted Motion:** Subtle scroll-reveal fade-up (`translateY(12px) → 0`, `opacity: 0 → 1`), gentle image scale (`1 → 1.03` on hover), header background transition, and underline expansion.
- **Accessibility:** Wrap all transitions in `@media (prefers-reduced-motion: no-preference)` or Tailwind `motion-safe:`.
