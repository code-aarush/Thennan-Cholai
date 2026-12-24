# Editorial Design System (`Phase 02` — Visual Foundations & Global UI)

> **Status:** Complete architectural specification for **Phases 02–14**, aligning the spatial rhythm and UI geometry of `reference-media/rameshwaramcafe-walkthrough.mp4` (`REFERENCE_STORYBOARD.md`) with Thennan Cholai's official brand tokens.  
> **Companion Specs:** [`COCONUT_CANOPY_DESIGN_SPEC.md`](./COCONUT_CANOPY_DESIGN_SPEC.md) · [`COCONUT_CANOPY_MOTION_SPEC.md`](./COCONUT_CANOPY_MOTION_SPEC.md) · [`HOMEPAGE_LAYOUT_BLUEPRINT.md`](./HOMEPAGE_LAYOUT_BLUEPRINT.md) · [`RESPONSIVE_DESIGN_SPEC.md`](./RESPONSIVE_DESIGN_SPEC.md).

---

## Part A — Visual Foundations

### A.1 Final Adapted Brand Palette & Contrast Matrix

| Semantic Token | CSS Variable (`globals.css`) | HEX | Measured Contrast Pairs (`WCAG AA >= 4.5:1 body, >= 3:1 large`) |
| :--- | :--- | :--- | :--- |
| **Cream Peach** | `--color-cream` | `#FDF5EC` | Primary light canvas (`16.4:1` with `#23130E`; `7.8:1` with `#5E473E`; `9.1:1` with `#80210D`) |
| **Peach Tint** | `--color-sand` | `#F5E6D6` | Borderless tonal cards (`Guest Voices`, Dish Carousel outer halo; `14.5:1` with `#23130E`, `7.1:1` with `#5E473E`) |
| **Ivory White** | `--color-ivory` | `#FFFDF9` | Primary display/body ink on dark sections & inside Hero vignette (`18.6:1` on `#120705`) |
| **Temple Red** | `--color-burgundy` | `#80210D` | Official logo ground; editorial keyword highlights, active light nav, icons (`hover #661909`; `9.1:1` on `#FDF5EC`) |
| **Obsidian Crimson** | `--color-obsidian` | `#120705` | Dark storytelling chapters (`Vision`, `Timeline`, `/about Values`, `/menu Dark Band`, `/contact Form`, `Footer`, `MobileNav`) |
| **Saffron Peach** | `--color-gold` | `#EA9044` | Official logo wordmark accent; active dark-surface nav, footer crest/hover icons, timeline nodes (`7.3:1` on `#120705`) |
| **Peach Glow** | `--color-peach-glow` | `#FFE8C2` | Official logo twin palms color; luminous soft dark-band labels & highlights (`15.6:1` on `#120705`) |
| **Teakwood Ink** | `--color-charcoal` | `#23130E` | Primary serif headings & strong body ink on light surfaces |
| **Stone Ink** | `--color-muted` | `#5E473E` | Secondary editorial copy & voice quotes on light canvas/tint (`>= 7.1:1` AA on `#F5E6D6`) |
| **Support Hairline / Dark Secondary** | `--color-sand-border` (`#E2CBB5`)<br>`--color-ivory-muted` (`#D6C3B6`)<br>`--color-hairline-dark` (`#3E3E3E`) | `#E2CBB5` / `#D6C3B6` / `#3E3E3E` | Subtle `1px` axis rules, footer top hairline (`#3E3E3E`), & secondary ash text on dark (`11.2:1` `#D6C3B6` on `#120705`). |

*(Legacy `#18362B` / `#11261E` Forest tokens remain only during the pre-Phase-06 baseline and are retired from homepage editorial bands as Phases 04–07 replace them cleanly.)*

### A.2 Typography & Editorial Scale Matrix

| Role | Font Family (`next/font/google`) | Weights / Style | Desktop Size (`>= 1024px`) | Tablet (`768px`) | Mobile (`<= 640px`) | Line Height / Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero / Page Display H1** | `Cormorant Garamond` | `500` Normal | `clamp(3.25rem, 5.5vw, 5rem)` (`80px` ref) | `3.5rem` (`56px`) | `2.5rem` (`40px`) | `1.10–1.20`, `-0.02em` |
| **Timeline Mega Heading** | `Cormorant Garamond` | `500` Normal | `clamp(4.5rem, 7vw, 6.25rem)` (`100px` ref) | `3.25rem` | `2.5rem` | `1.02`, `-0.025em` |
| **Timeline Year Numerals** | `Cormorant Garamond` | `400`–`500` | `clamp(7.5rem, 13.5vw, 12.5rem)` (`200px` ref) | `5.5rem` | `4rem` | `0.90`, `-0.03em` |
| **Carousel Italic Mood Phrase** | `Cormorant Garamond` | `400` *Italic* | `clamp(2.5rem, 3.8vw, 3.5rem)` (`56px` ref) | `2.25rem` | `1.75rem` | `1.15`, `0em` |
| **Section Display H2** | `Cormorant Garamond` | `500` Normal | `clamp(2.25rem, 3.4vw, 3rem)` (`48px` ref) | `2.25rem` | `1.875rem` (`30px`) | `1.20–1.25`, `-0.015em` |
| **Editorial Quote (`Guest Voices`)** | `Cormorant Garamond` | `400` Normal/Italic | `1.75rem` (`28px` ref) | `1.5rem` | `1.25rem` (`20px`) | `1.38` |
| **Footer Column Links** | `Cormorant Garamond` | `400`–`500` | `1.5rem` (`24px` ref) | `1.375rem` | `1.25rem` | `1.35`, `gap-6` (`24px`) |
| **Tamil Script Accents** | `Noto Serif Tamil` (`--font-tamil`) | `400`–`600` | Pairs proportionally (`0.9em–1.1em` relative scale) | Same | Same | `1.45`, normal tracking |
| **Body Copy** | `Plus Jakarta Sans` | `300`–`400` | `1rem` (`16px`) · `max-w-[490px]` (`<= 45` words/callout) | `1rem` | `0.9375rem` (`15px`) | `1.55–1.65` |
| **Nav, Buttons & Ghost CTAs** | `Plus Jakarta Sans` | `500` | `0.875rem`–`0.9375rem` (`14–15px`) | `0.875rem` | `0.875rem` | `0.02em` |
| **Micro Indicator (`SCROLL TO EXPLORE`)** | `Plus Jakarta Sans` | `500` Uppercase | `0.75rem` (`12px`) | `0.75rem` | `0.6875rem` | `0.38em` letter-spacing |

### A.3 Spacing, Grid, Container Widths & Whitespace Cadence
- **Standard Content Container:** `max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12` (`Container.tsx` updated from generic `max-w-7xl` padding alignment to match walkthrough `1280px` proportions alongside `1440px` Mosaic option).
- **Vertical Section Rhythm:**
  - Desktop (`>= 1024px`): `py-28 lg:py-36` (`112px–144px`, honoring `120–150px` walkthrough negative space).
  - Mobile (`< 768px`): `py-16 md:py-24` (`64px–96px`, honoring `75px` mobile walkthrough cadence).
- **Grid Systems:**
  - Desktop: `12-column` asymmetrical editorial grid (`gap-6 lg:gap-10`); `4-column` mosaic (`2+4+4` rows, `gap-4`); bilateral Header `grid-cols-[1fr_auto_1fr]`; Footer `grid-cols-[1fr_auto_1fr]`.
  - Mobile: Single-column editorial flow (`px-5`), `4-column` minor spacing base, horizontal snap tracks where specified.

### A.4 Zero-Radius Framing, Negative Overlaps, Watermarks & Organic Blends
1. **Strict Sharp Photography Rule (`rounded-none`):** All architectural, culinary, mosaic, and timeline photographs have **`0px` border radius**, **`0` heavy drop shadows**, and **`0` rectangular bordered boxes**. Rounded clipping occurs **exclusively** inside circular dish halo masks, Timeline circular node markers, circular `<`/`>` controls, and circular Ghost `( ↗ )` buttons.
2. **Negative-Margin Overlap Rule:** Only intentional asymmetrical overlaps (`Culinary Collage` `lg:-ml-28 xl:-ml-36`, `Panoramic Horizon` `-mt-16 lg:-mt-24`) may pull elements across columns, guarded cleanly with `z-index` separation so text blocks never become occluded.
3. **Watermark & Motif Restraint:** Ambient *sikku kolam* watermarks sit at `8%–12%` visual opacity (`opacity-[0.09]`) anchored flush inside large negative-space corners/headers. **Zero** repeating dot-tile CSS patterns, zero `<Sparkles />` icons, zero `1px` grey boxy borders around voice cards.
4. **Organic Light ↔ Dark Transitions (`#FDF5EC ↔ #120705`):** Panoramic scene transitions apply a soft feathered cream top wash blending into photography above and a torn/deckled `#120705` SVG horizon contour below (`>= 2px` vertical overlap bleed eliminating crisp pixel seams).

---

## Part B — Global Interface Specifications

### B.1 Bilateral Centered-Crest Scroll-Hide Header (`Phase 03`)
- **Desktop Height:** `84px` (`h-[84px]`).
- **Grid Track:** `grid grid-cols-[1fr_auto_1fr] items-center gap-8`:
  - **Left Track (`justify-self-end`):** `Home` (`/`), `About` (`/about`) *(or balanced 3-link option per Phase 01 finalization; zero asymmetry)*.
  - **Center Crest:** Official Thennan crest (`~48–54px` diameter, crisp SVG crest / subtly framed `thennan-cholai-logo.jpg` until vector crest replaces square border) linking cleanly to `/`.
  - **Right Track (`justify-self-start`):** `Menu` (`/menu`), `Contact` (`/contact`).
- **Scroll Behavior States:**
  - `scrollY <= 12`: `bg-transparent border-transparent` (blends seamlessly into Hero cream flanks).
  - Scrolling Down (`deltaY > +8px`, `scrollY > 80`): `-translate-y-full pointer-events-none` (`transition-transform duration-300 ease-out`).
  - Scrolling Up (`deltaY < -8px`, `scrollY > 80`): `translate-y-0 bg-[#FDF5EC]/92 backdrop-blur-sm border-b border-sand-border/60` (`<= 1` blurred surface on screen).
- **Mobile Bar (`< 1024px`):** `h-16` (`64px`) symmetric 3-part strip (`Hamburger Menu Trigger` | `Centered Crest` | `Reserve / Action Link`), opening the full-screen `#120705` dark drawer featuring complete link inventory + Tamil tagline.

### B.2 Symmetrical Top-Aligned 3-Column Dark Footer (`Phase 11`)
- **Surface:** Solid `#120705` Obsidian-Crimson, `pt-24 sm:pt-36 pb-10`.
- **Desktop Top Grid (`grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-start gap-12`):**
  - **Left Column (`items-start text-left`):** Vertical Cormorant `24px` links (`gap-5`), active route in `#EA9044`, default `#FFFDF9` hover `#EA9044`.
  - **Center Column (`flex flex-col items-center`):** Oversized crest emblem + wordmark (`Thennan Cholai · தென்னஞ்சோலை`) above `4` horizontal `40×40px` `rounded-full` `1px solid #D6C3B6/40` social/map buttons.
  - **Right Column (`md:items-end md:text-right`):** Symmetrical **top-aligned** vertical Cormorant `24px` links balancing the left column height.
- **Bottom Bar (`mt-16 border-t border-[#3E3E3E] pt-7`):** 3-column horizontal `13px` strip in `#D6C3B6` (Brand Legal / Demo Notice | Location & Hours | Attribution / Rights Note).

### B.3 Circular Ghost CTA Primitive (`GhostCtaButton.tsx`)
- **Anatomy:** `<Link>` or `<button>` containing:
  1. Left circular indicator (`h-10 w-10 rounded-full border border-current/35 flex items-center justify-center transition-colors duration-200`) housing `ArrowUpRight` (`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5`).
  2. Sentence-case `Plus Jakarta Sans` (`font-medium text-[15px]`) label.
- **Colour States:** Light canvas (`text-charcoal hover:text-burgundy`); Dark canvas (`text-ivory hover:text-gold`). Always includes `min-h-[44px]` interactive hit area and clear `focus-visible:ring-2` ring.

### B.4 Minimal Editorial Inputs (`Reservation` / `Contact`)
- Clean `rounded-none` bottom-bordered or hairline-bordered (`1px solid #E2CBB5` on light, `1px solid rgba(255,255,255,0.22)` on `#120705`) inputs matching `/contact` (`03:00`) styling with high-contrast labels, validation error messages in `#80210D`/`#FFE8C2`, and crisp `min-h-[44px]` ergonomics.
