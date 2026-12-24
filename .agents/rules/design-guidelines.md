---
trigger: always_on
---

# Design Guidelines — Editorial Reference Recreation (Thennan Cholai)

> Target direction governed by `implementation_plan.md` (Phases 00–14) and `docs/architecture/REFERENCE_STORYBOARD.md`.

## Aesthetic Direction
- **Theme:** Editorial South Indian Hospitality — recreating the airy spacing, dark/light dramatic cadence, horizontal motion choreography, and calm visual restraint of `reference-media/rameshwaramcafe-walkthrough.mp4`, adapted authentically for **Thennan Cholai**.
- **Prioritise Genuine Photography & Motifs:** Use verified client photographs/reels and original Thennan Cholai *sikku kolam* / coconut-palm vector motifs. Never use competitor logos, competitor media, AI-generated imagery, or stock food photos.

## Colour Tokens (Adapted Brand Palette)
- **Official Logo Temple Red (Primary Accent):** `#80210D` (hover `#661909`)
- **Official Logo Saffron Gold (Warm Accent / Dark Links):** `#EA9044` (cream glow `#FFE8C2`)
- **Obsidian-Crimson (Dark Bands, Timeline & Footer):** `#120705` (with `#3E3E3E` hairline dividers)
- **Ivory-Peach / Sand-Peach (Light Canvas & Borderless Tonal Cards):** `#FDF5EC` / `#F5E6D6` (hairline `#E2CBB5`)
- **Ivory Ink (Primary Text on Dark):** `#FFFDF9` (secondary dark `#D6C3B6`)
- **Teakwood Ink (Primary Body Text on Light):** `#23130E` (secondary `#5E473E`)

## Typography & Hierarchy
- Pair **`Cormorant Garamond`** (`400`–`700`, normal & italic) for expressive editorial display headings, oversized timeline numerals, and floating italic phrases with **`Plus Jakarta Sans`** (`300`–`600`) for navigation and concise body copy, and **`Noto Serif Tamil`** / **`Noto Sans Tamil`** for Tamil accents.
- Ensure readable contrast without relying on `mix-blend-mode: difference` over saturated orange/cream video frames.

## Layout, Framing & Motion
- Use crisp sharp-edged editorial photography (`0px` radius / `rounded-none`), negative-margin overlaps, generous negative space (`120–150px` desktop section rhythm), organic light-to-dark section transitions, and `( ↗ )` ghost circular outline CTAs.
- Avoid boxed grey rectangular borders, repeating dot-tile backgrounds behind text, heavy drop shadows, gratuitous glassmorphism (limit blur cleanly to scrolled sticky header / modals), and generic card-heavy layouts.
- Drive pinned hero portal scaling and horizontal timeline tracks with `GSAP + ScrollTrigger` (`gsap.context()` + `gsap.matchMedia()`), always providing clean `<1024px` vertical stacking and `prefers-reduced-motion` alternatives.

