# Brand Identity Adaptation — Thennan Cholai (தென்னஞ்சோலை)

> **Purpose:** Documents how the official Thennan Cholai logo (`public/brand/thennan-cholai-logo.jpg`) and researched colour direction (`docs/research/rameshwaram-cafe/THEME_CONTEXT.md`) were integrated into the approved 5-act **Enter the Grove** homepage without redesigning its layout, composition, or interactions.

---

## 1. Classification of Brand & Research Inputs
- **Official Thennan Cholai Branding (Verified from `reference-media/Logo/logo..jpg`):**
  - Square emblem + wordmark (`Thennan Cholai` / `SUVAIYIN SORGAM`) with two coconut palms inside a *sikku kolam* border.
  - Dominant colours: Temple Red `#80210D`, Saffron Gold `#EA9044`, Warm Cream `#FFE8C2` / `#FBE0B8`.
- **Research-Derived Design Inspiration (`docs/research/rameshwaram-cafe/THEME_CONTEXT.md`):**
  - Warm Ivory-Peach light canvas (`#FDF5EC`) & borderless soft Sand-Peach (`#F5E6D6`)
  - Deep Obsidian-Crimson dark anchor (`#120705`) for high-contrast (`18.6:1`) dark sections/footer
  - Teakwood primary ink (`#23130E`) and Stone secondary ink (`#5E473E`)
- **Approved Foundation Retained (`04d666a` — Enter the Grove):**
  - Coconut-canopy Forest Green (`#18362B` / `#11261E`) preserved for the nocturnal garden hero scrim and Act 03 canopy dining room so night-garden photography integrates naturally.
  - Full 5-act homepage layout, GSAP entrance & pinned Day-to-Dusk transition, CSS 3D tilt, Dish Detail Modal, 9:16 video gallery + lightbox, `ReservationModal`, `DemoWatermark`, and `Cormorant Garamond` / `Plus Jakarta Sans` / `Noto Sans Tamil` typography.
- **Rejected Reference Elements (Preserved in `docs/research/`, not applied to `src/`):**
  - Rameshwaram-style 8-petal lotus video portal replacement of the hero
  - Multi-page split replacing the 5-act narrative flow
  - Co-branded *Ribu Social Welfare Club* liquor menu assets
  - Rectangular boxy card borders or dot-tile overlays behind dark red text (`THEME_CONTEXT.md` contrast fix)

---

## 2. Theme Comparison: Original Provisional vs. Researched vs. Final Adopted

| Role | Original Provisional (`04d666a`) | Researched Theme (`THEME_CONTEXT.md`) | Final Adopted Palette (`src/app/globals.css`) | Rationale |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Light Canvas** | `#F9F6ED` (Cream) | `#FDF5EC` (Ivory-Peach) | **`#FDF5EC`** | Harmonises cream parchment with warm peach from the official logo. |
| **Secondary Light Surface** | `#EFE9D8` (Sand) | `#F5E6D6` (Peach Tint) | **`#F5E6D6`** (hover `#EAD6C0`) | Soft warm transition for Act 02 tents & Act 04 gallery. |
| **Hairline Border** | `#DCD3BC` | `#E5C2A4` | **`#E2CBB5`** | Subtle editorial dividers without boxy contrast. |
| **Primary Brand Accent** | `#7A2E3A` (Muted Burgundy) | `#80210D` (Logo Temple Red) | **`#80210D`** (hover `#661909`) | Official brand colour directly from `logo..jpg` (`> 8.8:1` AA on light). |
| **Warm Gold / Saffron** | `#C89B54` (Antique Gold) | `#EA9044` (Logo Saffron) | **`#EA9044`** (hover `#D47E35`) | Directly matches logo wordmark (`7.3:1` AA on `#120705` / `#18362B`). |
| **Luminous Cream Accent** | `#F9F6ED` | `#FFE8C2` (Logo Cream Peach) | **`#FFE8C2`** | Matches coconut palms & tagline in official logo. |
| **Grove Canopy Dark** | `#18362B` / `#11261E` | — | **`#18362B` / `#11261E`** | Preserved for Act 01 Hero & Act 03 Forest Canopy dining band. |
| **Brand Deep Anchor** | `#11261E` | `#120705` (Obsidian-Crimson) | **`#120705`** | High-contrast footer, modals & dark reservation banner harmonising with `#80210D` logo. |
| **Primary Ink** | `#1F2421` | `#23130E` (Teakwood Ink) | **`#23130E`** (`#5E473E` muted) | Richer warm espresso-teak ink (`> 16:1` on `#FDF5EC`). |
| **Watermark Tone** | `#AAA69C` (35% opacity) | — | **`#8C7769`** (`35%` opacity) | Warm stone-grey calibrated for `#FDF5EC` cream-peach whitespace. |
