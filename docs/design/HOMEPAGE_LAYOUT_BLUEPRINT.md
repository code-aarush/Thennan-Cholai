# Homepage Layout Blueprint (`Phase 02` — All 9 Reference Sections)

> **Purpose:** Comprehensive desktop & mobile composition blueprint translating every homepage band of `reference-media/rameshwaramcafe-walkthrough.mp4` (`00:00–02:04`) into authentic Thennan Cholai sections using verified media (`ASSET_MAPPING.md`), editorial typography (`EDITORIAL_DESIGN_SYSTEM.md`), and zero unapproved competitor artifacts.

---

## Band 1 — Signature Coconut Canopy Hero (`Phase 04`, Ref `00:00–00:25`)
- **Content Hierarchy:** Small serif eyebrow (`Welcome to`), large Display H1 (`Thennan Cholai`), Tamil + tagline (`தென்னஞ்சோலை · Suvaiyin Sorgam`), bottom micro-scroll cue (`SCROLL TO EXPLORE`), Pause/Play video toggle corner button. Zero promotional pill badges (`No <Sparkles />`).
- **Assets:** `hero-portal.mp4` (`1080×720`, fallback poster `01-garden-at-night.webp`) masked inside original `public/brand/coconut-canopy-mask.svg`.
- **Layout:** `100svh` centered single-column typography floating inside `aspect-square` (`380px–560px`) canopy window on wide empty `#FDF5EC` cream flanks.
- **Typography & Colours:** Cream canvas `#FDF5EC`, localized radial scrim (`rgba(18,7,5,0.46)`) protecting crisp `#FFFDF9` H1 (`clamp(3.25rem, 5.5vw, 5rem)`) and `#FFE8C2` italic tagline.
- **Spacing & Motion:** Edge-to-edge ScrollTrigger pinned canopy scale (`1 → ~4.8x`) releasing cleanly upward after `150%` scroll span (`COCONUT_CANOPY_MOTION_SPEC.md`).
- **Mobile (`375px`):** Unpinned `min-h-[85svh]`, compact `260px–340px` canopy window above concise scroll prompt, zero horizontal overflow.

---

## Band 2 — Asymmetric Culinary Collage (`Phase 05`, Ref `00:26–00:29`)
- **Content Hierarchy:** Asymmetric editorial H2 (`"Tradition on a Banana Leaf, Warmth Beneath the Palms"` — `"Tradition"` highlighted in `#80210D`), concise 3–4 line body paragraph (`<= 40` words highlighting Coimbatore open-air meals and cold-pressed chekku-oil hospitality), `( ↗ ) Our Story` link (`/about`).
- **Assets:**
  - *Bottom-Left Masked Accent:* `04-curry.webp` clipped in subtle *sikku kolam* contour.
  - *Center Dominant Portrait (`0px` radius):* `stills/dragon-chicken.jpg` or `03-tent-dining.webp`.
  - *Right Overlapping Frame (`0px` radius):* `16-pallipalayam-chicken.webp` (or `02-banana-leaf-meal.webp`) pulled left via `lg:-ml-28 xl:-ml-36`.
- **Layout & Spacing:** `max-w-[1280px]`, `py-28 lg:py-36`, `12-column` asymmetrical spread: Col 1–4 (Heading + bottom masked dish), Col 5–8 (tall full-height center plate), Col 9–12 (overlapping dish top + open copy & Ghost CTA bottom).
- **Typography & Colours:** `#FDF5EC` BG, H2 `48px` `#23130E` + `#80210D`, body `16px` `#5E473E`.
- **Animation & Interactions:** Gentle entrance fade/translate (`y: 20 → 0`, `once: true`); interactive `( ↗ )` Ghost CTA (`hover` shift + underline accent).
- **Mobile (`375px`):** Single vertical stack (`py-16`): Headline → center plate + 2-up balanced sub-images (zero negative margin collision) → paragraph → `( ↗ ) Our Story`.

---

## Band 3 — Heritage Story & Panoramic Horizon Blend (`Phase 06A`, Ref `00:30–00:36`)
- **Content Hierarchy:** Left-cropped faint *sikku kolam* architectural watermark (`9%` opacity); giant uppercase display statement (`"Rooted in Coimbatore"` with `#80210D` emphasis); crisp floating panoramic quote (`"Under swaying palms, every meal unfolds without rush."`).
- **Assets:** `public/brand/kolam-watermark.svg` (`left: 0, opacity: 0.09`), unboxed foreground frame (`06-tent-view.webp` or `13-tent-dusk-row.webp`), full-bleed `09-lawn-golden-hour.webp` panorama (`1920×1281`) overlapped upward (`-mt-16 lg:-mt-24`) with feathered cream top + `organic-horizon-blend.svg` obsidian bottom edge.
- **Layout & Spacing:** Top `max-w-[1280px]` split (`5-col` unboxed visual bottom-left | `7-col` large uppercase title top-right), melting smoothly into full `100vw` panoramic grove strip (`h-[52vh] lg:h-[68vh]`).
- **Typography & Colours:** Upper cream `#FDF5EC` with `#23130E`/`#80210D`; panorama overlay `#FFFDF9` serif `clamp(1.75rem, 2.8vw, 2.5rem)` protected by gradient dark scrim (`rgba(18,7,5,0.55)`).
- **Animation:** Subtle background parallax scrub (`yPercent: -6 → +6`) on panorama inside `overflow-hidden`.
- **Mobile (`375px`):** Stacks title above clean `3:2` feature frame, then full-width panorama (`aspect-[4/3]`) tapering smoothly into `#120705` below.

---

## Band 4 — Dark Obsidian-Crimson Vision Band (`Phase 06B`, Ref `00:36–00:39`)
- **Content Hierarchy:** Left white uppercase/editorial manifesto (`"Crafted in Coconut Groves, Served Fresh Everyday"`), concise `#D6C3B6` paragraph (`max-w-[490px]` highlighting private tent hospitality & fresh ingredients — `0` unverified stats).
- **Assets:** Subtle bottom-left carved *kolam*/palm relief SVG (`opacity-[0.07]`) + tall unboxed right portrait (`10-night-entrance.webp` or `03-tent-dining.webp`, flush bottom-right anchor `lg:h-[76vh]`).
- **Layout & Spacing:** Solid `#120705` background, `pt-24 lg:pt-32 pb-0` (`flush bottom edge` anchoring right portrait visually). `12-column` split: Col 1–6 (Text aligned vertically center-left with generous dark space) | Col 7–12 (Flush-bottom atmospheric photograph).
- **Mobile (`375px`):** Stacked text (`py-16`) followed cleanly by sharp full-width bottom-anchored portrait (`aspect-[4/5]`).

---

## Band 5 — Signature Dish Carousel (`Phase 07`, Ref `00:39–00:43`)
- **Content Hierarchy:** Centered H2 (`"Signature Offerings"` / `"Flavours of the Grove"`), concise 2-line subtitle; centered plated slide flanked by two giant italic serif captions (Top-Left: `"Slow-Roasted Kongu Spice"` · Bottom-Right: `"Served Warm Under Palms"`); active Dish Name, concise verified summary (honest INR price only if confirmed in Phase 01), `( ↗ ) Explore Full Menu` CTA (`/menu`).
- **Assets:** Verified spotlight dishes (`02-banana-leaf-meal.webp`, `16-pallipalayam-chicken.webp`, `04-curry.webp`, `stills/dragon-chicken.jpg`, `stills/evening-refreshment.jpg`) plated cleanly over dark `#80210D`/`#120705` *sikku kolam* rosette SVG centered inside an outer `#F5E6D6` halo disc (`~480px`).
- **Layout & Spacing:** `bg-cream (#FDF5EC)`, `py-28 lg:py-36`. Wide centered stage (`max-w-[1280px]`) placing circular `<` and `>` hairline buttons (`48×48px`) near extreme left/right track bounds.
- **Animation & Interactions:** Prev/Next button click, `ArrowLeft`/`ArrowRight` keyboard keys, mobile swipe gesture, `aria-live="polite"` slide status, smooth `400ms` crossfade/slide (`opacity` + `translateX`).
- **Mobile (`375px`):** Italic phrases sit cleanly above/below smaller centered halo (`240px`) at `28px`, flanked by bottom `<` `>` controls beside `( ↗ ) Explore Full Menu`.

---

## Band 6 — Photography Mosaic (`Phase 08`, Ref `00:43–00:48`)
- **Content Hierarchy:** Top-right Row 1 editorial H2 (`"Moments Across the Courtyard"`, `"Across the Courtyard"` in `#80210D`) + crisp 2-line summary.
- **Assets (`2 + 4 + 4` = `10` sharp `0px` tiles, `gap-4`):**
  - Row 1 Left (`2` cols of `4`): `01-garden-at-night.webp`, `02-banana-leaf-meal.webp` | Row 1 Right (`2` cols): Empty cream canvas holding heading & subtitle.
  - Row 2 (`4` cols): `03-tent-dining.webp`, `14-tent-interior-setup.webp`, `06-tent-view.webp`, `12-tent-sunlit-lawn.webp`.
  - Row 3 (`4` cols): `15-group-tent-dining.webp`, `16-pallipalayam-chicken.webp`, `stills/wok.jpg`, `18-tent-pavilion-front.webp`.
- **Layout & Animation:** `#FDF5EC` ground, `max-w-[1360px] mx-auto px-5 lg:px-12 py-24 lg:py-32`. Uniform `aspect-square` or `aspect-[4/5]` `rounded-none` `overflow-hidden` cells with subtle `@media (hover: hover)` `scale-[1.03]` internal image zoom.
- **Mobile (`<= 767px`):** Heading top → single horizontal swipe track (`flex gap-4 overflow-x-auto snap-x snap-mandatory`) showing `78vw` crisp `0px` tiles.

---

## Band 7 — Horizontal Pinned Storytelling Timeline (`Phase 09`, Ref `00:48–01:52`)
- **Content Hierarchy (Truthful Coimbatore Milestones & Zones):**
  - Opening beat: `"A Sanctuary Under the Palms"` (`2025` Founding context)
  - Stop 01 (**Above axis** / photo right): `2025` · `"Chinnavedampatti"` (Origin & Welcome signage) + `07-entrance.webp` / `11-storefront-plaque.webp`
  - Stop 02 (**Above axis** / photo stack): `01` · `"The Coconut Grove Lawn"` (Open-air garden dining beneath swaying palms) + `05-garden-daylight.webp` & `09-lawn-golden-hour.webp`
  - Stop 03 (**Inverted — Title above / Numeral `02` BELOW axis**): `"Private Tent Pavilions"` (Sheltered bamboo & gauze sanctuary seating for families) + `03-tent-dining.webp` & `12/13/14.webp`
  - Chapter Switch (**`100px` Heading ABOVE axis / Details BELOW**): `"Spaces We Host"` · `"Group Gatherings & Evenings"` + `( ↗ ) Plan Your Visit` CTA (`/reserve` or `/contact`) + `15-group-tent-dining.webp` & `08-evening-palms.webp` (`object-[75%_50%]`).
- **Layout & Spine (`#120705`):** Desktop `h-[100svh]` pinned via GSAP `ScrollTrigger` (`scrub: 1`); continuous `1px solid #3E3E3E` horizontal axis line across middle with `44px` circular dark `#120705` node badges housing slowly rotating `#EA9044` *sikku kolam* SVGs. Zero rounded corners (`0px`) on all photos.
- **Mobile (`< 1024px`) & Reduced Motion:** GSAP horizontal pin disabled (`gsap.matchMedia()`); unfolds vertically into well-spaced editorial clusters paired with subtle `20px` left border/numeral accent.

---

## Band 8 — Staggered Dual-Column Guest Voices (`Phase 10`, Ref `01:52–02:01`)
- **Content Hierarchy:** Sticky centered editorial block (`"Voices & Highlights"`, `( ↗ ) Reserve a Table` / `/contact`) flanked asymmetrically by `2` borderless `#F5E6D6` columns (`rounded-none`, `0` borders/shadows, `28px` Cormorant quotes in `#5E473E`).
  - *Truthful Content Rule:* Populated strictly with verified review quotes (`Mahesh Ramachandran`, `sunder s.m`, `Neeraj Prakash`, `Divakar`, `Kanna`, `4.3 / 5 · 1,207 Google reviews`) **if cleared in Phase 01**, OR factual **Guest Experience Pillars** (*Coconut Garden Seating*, *100% Chekku Oil Kitchen*, *Private Bamboo Tents*, *Free Family Parking & Lawn*, *Signature Banana Leaf & Nallampatti Specials*) without fabricated testimonials if unapproved.
- **Layout & Spacing:** `#FDF5EC` container with **`overflow-x-clip`** (`never overflow-hidden`, preserving CSS `position: sticky` center column!), `grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12` (`4 cols` left | `4 cols` sticky center with generous gutter | `4 cols` staggered `lg:mt-24` right).
- **Mobile (`375px`):** Sticky disabled; center intro renders first, followed by single-column `gap-5` `#F5E6D6` cards.

---

## Band 9 — Symmetrical 3-Column Dark Footer (`Phase 11`, Ref `02:02–02:04`)
- **Layout & Spacing:** `#120705`, `pt-24 sm:pt-36 pb-10`. Top-aligned `grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-start gap-12`:
  - **Left Column (`text-left`):** `Home`, `About`, `Menu`, `Gallery`, `Contact` (`24px` Cormorant, `gap-5`).
  - **Center Column (`items-center text-center`):** Oversized crest emblem (`~88px`) + `Thennan Cholai` / `தென்னஞ்சோலை` + `4` circular `40px` hairline buttons (Instagram `@thennancholai`, Google Maps, Reservations/Inquiries, Phone/Hours link).
  - **Right Column (`md:text-right`):** Symmetrical route/info links (`Private Tents`, `Our Story`, `Reserve`, `Location & Directions`) keeping vertical line count balanced (`4–5` links per side).
- **Bottom Utility Bar (`border-t border-[#3E3E3E] mt-16 pt-7`):** 3 columns in `#D6C3B6` (`Thennan Cholai · Demo Preview` \| `Chinnavedampatti, Coimbatore · Veg & Non-Veg` \| `Permissions & Content Pending Client Sign-Off`).
- **Mobile (`375px`):** Centered single-column order: Crest + social buttons → balanced 2-column link grid → stacked utility legal strip.
