# Design System — Thennan Cholai (தென்னஞ்சோலை)

> **Status:** **ADAPTED BRAND SYSTEM (Baseline + Recreation Target)** — Defines Thennan Cholai's official logo-derived colour tokens (`#FDF5EC` Ivory-Peach, `#F5E6D6` Sand-Peach, `#FFFDF9` Ivory, `#80210D` Temple Red, `#120705` Obsidian-Crimson, `#EA9044` Saffron Gold, `#FFE8C2` Cream Glow, `#23130E` Teakwood Ink, `#5E473E` Stone Ink). Forest Canopy tokens (`#18362B` / `#11261E`) remain in `src/app/globals.css` strictly for the pre-recreation `/` baseline until Phases 02–06 execute. See [`implementation_plan.md`](../../implementation_plan.md) and [`REFERENCE_STORYBOARD.md`](../architecture/REFERENCE_STORYBOARD.md).

---

## 1. Creative Direction
**Thennan Cholai (தென்னஞ்சோலை) — Reference-Aligned South Indian Editorial**  
An unboxed editorial hospitality system pairing the walkthrough composition, typography scale, crisp `0px` photography framing, generous spacing (`120px–150px`), and dark/light rhythm of `rameshwaramcafe-walkthrough.mp4` with the official **Temple Red (`#80210D`), Saffron Gold (`#EA9044`), and Warm Cream-Peach (`#FFE8C2` / `#FDF5EC`)** brand identity.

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

## 3. Typography & Layout Rules (Current vs. Phase 02 Recreation Target)
- **Display / Headings (`--font-display`):** `Cormorant Garamond` (`400`–`700`, normal & italic) — Target scale: `h1`: `80px`, `h2`: `48px`, floating italic phrases: `56px`, timeline numerals: `200px`, quotes: `28px`, footer links: `24px`.
- **Body / UI (`--font-sans`):** `Plus Jakarta Sans` (`300`, `400`, `500`, `600`).
- **Tamil Script (`--font-tamil`):** `Noto Serif Tamil` (editorial accents in Phase 02+) / `Noto Sans Tamil` (`தென்னஞ்சோலை`).
- **Framing & Spacing:** Existing `/` baseline uses `4px`–`8px` corners; **Phase 02–14 recreation adopts sharp `0px` (`rounded-none`) editorial photography**, borderless `#F5E6D6` quote surfaces, organic deckled light-to-dark transitions, and `( ↗ )` circular hairline CTAs.
