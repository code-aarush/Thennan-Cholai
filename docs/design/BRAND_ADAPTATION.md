# Brand Identity Adaptation — Thennan Cholai (தென்னஞ்சோலை)

> **Historical Provenance Note:** Documents how the official Thennan Cholai logo (`public/brand/thennan-cholai-logo.jpg`) and researched colour tokens (`docs/research/rameshwaram-cafe/THEME_CONTEXT.md`) were initially integrated into the `/` prototype (`9a3a148`). Under the 15-phase roadmap ([`implementation_plan.md`](../../implementation_plan.md)), Phases 02–12 preserve these adapted brand colours while transitioning the layout architecture, hero portal, horizontal timeline, and multi-page routes to match `reference-media/rameshwaramcafe-walkthrough.mp4` ([`REFERENCE_STORYBOARD.md`](../architecture/REFERENCE_STORYBOARD.md)).

---

## 1. Classification of Brand & Research Inputs
- **Official Thennan Cholai Branding (Verified from `reference-media/Logo/logo..jpg`):**
  - Square emblem + wordmark (`Thennan Cholai` / `SUVAIYIN SORGAM`) with two coconut palms inside a *sikku kolam* border.
  - Dominant colours: Temple Red `#80210D`, Saffron Gold `#EA9044`, Warm Cream `#FFE8C2` / `#FBE0B8`.
- **Research-Derived Design Inspiration (`docs/research/rameshwaram-cafe/THEME_CONTEXT.md`):**
  - Warm Ivory-Peach light canvas (`#FDF5EC`) & borderless soft Sand-Peach (`#F5E6D6`)
  - Deep Obsidian-Crimson dark anchor (`#120705`) for high-contrast (`18.6:1`) dark sections/footer
  - Teakwood primary ink (`#23130E`) and Stone secondary ink (`#5E473E`)
- **Historical `9a3a148` Scope vs. Current Recreation Programme:**
  - Commit `9a3a148` temporarily retained Forest Canopy (`#18362B` / `#11261E`) and the single-page 5-act baseline while adapting tokens. Phases 02–12 of [`implementation_plan.md`](../../implementation_plan.md) now execute the full walkthrough layout, original Thennan *sikku kolam* video portal (`Hero`), mosaic, horizontal timeline, and multi-page architecture (`/about`, `/menu`, `/gallery`, `/contact`, `/reserve`, `/inquiries`).
  - **Still Excluded (Never Adopted):** Competitor Rameshwaram logos/photos/copy, boxed borders/dot-tile clutter, and unapproved co-branded liquor menu promotion without client confirmation.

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
