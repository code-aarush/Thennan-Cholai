# Design System — Thennan Cholai (தென்னஞ்சோலை)

> **Status:** **ADAPTED BRAND SYSTEM** — Combines the approved **Enter the Grove** coconut-canopy identity (`04d666a`) with the official Thennan Cholai logo (`public/brand/thennan-cholai-logo.jpg`) and researched Ivory-Peach / Temple Red / Obsidian-Crimson tokens (`docs/research/rameshwaram-cafe/THEME_CONTEXT.md`). See [`docs/BRAND_ADAPTATION.md`](./BRAND_ADAPTATION.md) for provenance.

---

## 1. Creative Direction
**Premium Rustic South Indian Dining — Enter the Grove**  
An editorial hospitality experience uniting Coimbatore's coconut-grove ambience (`#18362B` / `#11261E`) with the restaurant's official **Temple Red (`#80210D`), Saffron Gold (`#EA9044`), and Warm Cream-Peach (`#FFE8C2` / `#FDF5EC`)** brand identity.

---

## 2. Final Adopted Colour Palette (`src/app/globals.css`)

| Token | Role | HEX | Usage Notes |
| :--- | :--- | :--- | :--- |
| `--color-forest` | Coconut Canopy Dark | `#18362B` | Act 03 dining room band, scrolled header overlay |
| `--color-forest-deep` | Deep Canopy | `#11261E` | Act 01 evening garden scrims, mobile drawer backdrop |
| `--color-obsidian` | Deep Obsidian-Crimson | `#120705` | Footer, reservation banner, video lightbox (`18.6:1` with ivory) |
| `--color-cream` | Primary Light Canvas | `#FDF5EC` | Ivory-peach editorial canvas (Act 02A, Act 05 location) |
| `--color-sand` | Secondary Surface | `#F5E6D6` | Warm sand-peach (Act 02B tents, Act 04 gallery, form info) |
| `--color-sand-strong` | Elevated Sand-Peach | `#EAD6C0` | Hover states on sand-peach |
| `--color-sand-border` | Hairline Divider | `#E2CBB5` | Subtle `1px` borders & editorial dividers |
| `--color-burgundy` | Official Temple Red | `#80210D` | Official logo background; primary accents, active tabs, icons (`> 8.8:1` on light) |
| `--color-burgundy-hover` | Temple Red Hover | `#661909` | Hover state for Temple Red buttons |
| `--color-gold` | Official Saffron Gold | `#EA9044` | Official logo wordmark; dark-surface CTAs, progress bar, eyebrow accents |
| `--color-gold-hover` | Saffron Hover | `#D47E35` | Hover state for Saffron CTAs |
| `--color-peach-glow` | Official Cream Peach | `#FFE8C2` | Official logo palms/tagline; luminous accents on dark surfaces |
| `--color-charcoal` | Primary Teakwood Ink | `#23130E` | High-contrast body/heading ink on light surfaces (`> 16:1`) |
| `--color-muted` | Secondary Stone Ink | `#5E473E` | Captions, metadata, helper text (`> 7.5:1` AA on `#FDF5EC`) |
| `--color-ivory` | Text on Dark Surfaces | `#FFFDF9` | Crisp ivory text on `#18362B` / `#11261E` / `#120705` |
| `--color-ivory-muted` | Muted Text on Dark | `#D6C3B6` | Secondary copy on dark surfaces (`11.2:1` AA on `#120705`) |
| `--color-veg` | Vegetarian Indicator | `#276238` | Dietary badge only |

---

## 3. Typography Pairing & Scale (Retained)
- **Display / Headings (`--font-display`):** `Cormorant Garamond` (`500`, `600`, `700`, normal & italic)
- **Body / UI (`--font-sans`):** `Plus Jakarta Sans` (`400`, `500`, `600`)
- **Tamil Script (`--font-tamil`):** `Noto Sans Tamil` (`400`, `500`, `600`) for `தென்னஞ்சோலை`

*(Spacing, container widths `max-w-7xl` / `max-w-3xl`, crisp `4px`–`8px` border radii, image ratios, and GSAP/CSS 3D motion principles remain unchanged from the approved foundation.)*
