---
trigger: always_on
---

# Design Guidelines — Thennan Cholai

## Planned Target Direction (`RAMESHWARAM_CAFE_REFERENCE_ANALYSIS.md`)
- **Primary Blueprint:** Follow [`RAMESHWARAM_CAFE_REFERENCE_ANALYSIS.md`](../../RAMESHWARAM_CAFE_REFERENCE_ANALYSIS.md) and [`reference-media/rameshwaramcafe-walkthrough.mp4`](../../reference-media/rameshwaramcafe-walkthrough.mp4) when iterating UI on the next machine: bilateral centered-logo header & diagonal 3-column `#120705` footer, lotus-mask video portal, non-boxy `0px`-radius imagery, feathered transitions, and open `#FDF5EC` whitespace.
- **Colour & Contrast:** Keep `#FFFDF9` / `#FFE8C2` / `#EA9044` strictly high-contrast on `#120705` (`>= 7:1` WCAG AA) and `#80210D` / `#23130E` strictly crisp on `#FDF5EC` (`>= 9:1`). Never place `#EA9044` body text directly on medium `#80210D`.
- **Media Discipline:** Always serve genuine Thennan Cholai photos, stills, `hero-portal.mp4`, and reels from `public/media/`. Keep `preload="none"` on gallery reels.
- **Accessibility & Anti-Slop:** No `<Sparkles />`, no em dashes (`—`), cap `backdrop-blur` to sticky scrolled header (`<= 1`), provide Pause/Play on looping hero motion, keep verified data strictly in `src/data/`, and respect `prefers-reduced-motion: reduce`.
