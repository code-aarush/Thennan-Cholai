# Rameshwaram Cafe Reference Analysis & Architecture Blueprint — Thennan Cholai (`தென்னஞ்சோலை`)

> **Primary Reference Video (Committed in Repo):** [`reference-media/rameshwaramcafe-walkthrough.mp4`](../../../reference-media/rameshwaramcafe-walkthrough.mp4) (`00:00.000` – `03:06.470`, `1600x850`, 30 fps)  
> **Live Site Audited:** `https://therameshwaramcafe.org/` (computed styles, layout grid telemetry, and stylesheets `post-6.css`, `post-12.css`, `post-1813.css`, `post-1468.css`)  
> **Brand Business & Verified Facts Reference:** [`THENNAN_CHOLAI_RESEARCH_AND_REPO_ANALYSIS.md`](./sources/THENNAN_CHOLAI_RESEARCH_AND_REPO_ANALYSIS.md) & [`context.md`](../../../context.md)  
> **Target Status:** Ready-to-execute architectural & visual blueprint for continuing development on the next computer. Current `src/` ships a clean, building baseline while this document defines the complete Rameshwaram-inspired redesign specification.

---

## 1. Executive Summary: Why Pivot & What Must Change

### Feedback & Audit of the Current WIP (`src/`)
Reviewing our initial White, Peach, and Red build (`v1`) directly beside the `therameshwaramcafe.org` reference walkthrough identified four specific visual gaps to fix during the next development sprint:
1. **Boxy Containers & Heavy Card Chrome:** Cards, highlighted bars, buttons, and image frames currently use rectangular `border-peach-border` outlines, `bg-peach-soft` boxes, and stacked button bars. By contrast, `therameshwaramcafe.org` lets crisp sharp-edged imagery (`border-radius: 0px`) and airy typography breathe directly over open `#FAF5EF` / `#020202` planes with `100px–150px` vertical padding.
2. **Jumbled & Dense Text Blocks:** Multiple bullet specs, metric rows, pill tags, and explanatory blocks are clustered inside small boxes. The target aesthetic spreads one clear focal thought per horizontal/vertical scroll band (`<= 35–45` words per callout).
3. **Heavy Footer & Color Contrast Mud:** Putting light peach/muted-tan text on `#80210D -> #4D1106` red over repeating pulli dots reduces visual clarity and makes `#EA9044` borderline (`4.00:1`) against `#80210D`. Moving dark structural sections and the footer to a crisp **Deep Obsidian-Crimson (`#120705`)** restores `18.6:1` Ivory text contrast and clean `15.6:1` Cream Peach (`#FFE8C2`) / `7.3:1` Saffron (`#EA9044`) accents.
4. **Lack of Bilateral Header & Footer Symmetry:** Both desktop header navigation and the 3-column footer should mirror symmetrically around a centered Thennan Cholai crest emblem (`Home · About · Gallery` — `[Logo]` — `Menu · Reserve · Contact`).

### Assets Already Staged Inside This Repository for Execution
Everything outside the original repo has now been cleaned and packaged inside `Thennan-Cholai/`:
- **Reference Walkthrough Video:** `reference-media/rameshwaramcafe-walkthrough.mp4` (`45.31 MB`, crisp `1600x850` full `03:06` walkthrough).
- **Scraped External Photos & Menu Card Scans:** `reference-media/internet-assets/` (`menu-cards/`, `photos/`, `video-thumbnails/`).
- **Hero Portal Looping Kitchen Video (Pre-Extracted):** `public/media/videos/hero-portal.mp4` (`4.4 MB`, `1080x720` text-free open-flame wok toss & finishing drizzle extracted from `02-dragon-chicken.mp4` `18.3s–32.6s`).
- **Hero Portal 8-Petal Mask Vector (Pre-Created):** `public/media/brand/lotus-mask.svg` (`1000x1000` symmetric South Indian 8-petal floral alpha mask ready for CSS `mask-image`).
- **Official Brand Logos:** `public/media/brand/logo.webp` (`447x447`) and `public/media/brand/logo-original.jpg` (lossless client original).
- **Production Photos, Stills & Reels:** `public/media/photos/01..18` (`.webp`), `public/media/stills/` (4 `.jpg`), `public/media/videos/01..04` (`.mp4`).

---

## 2. Timestamped Breakdown (`rameshwaramcafe-walkthrough.mp4`, `00:00` – `03:06`)

| Timestamp | Route / Section | Visual, Layout & Motion Anatomy |
| :--- | :--- | :--- |
| `00:00 – 00:05` | **Preloader Modal + Hero Landing** | Warm ivory-cream `#FAF5EF` viewport with expansive negative space. Fixed `84px` transparent top header (`Home · About` \| centered lotus emblem \| `Menu · Contact`). Dead-center 8-petal floral cutout renders an autoplaying culinary video (`ghee-pouring`). Display H1 (`Welcome to / The Rameshwaram Cafe / A taste of south indian soul!`) overlaps both video and pale flanks; bottom centered micro-copy reads `SCROLL TO EXPLORE`. |
| `00:06 – 00:25` | **Hero Portal Pinned Scroll Expansion** | Scrolling down pins the hero (`GSAP ScrollTrigger pin: true, scrub: true`) while scaling the central floral SVG mask from ~45% medallion width outward until the culinary video fills the viewport edge-to-edge, then releases upward into Section 2. |
| `00:26 – 00:29` | **Asymmetric Culinary Collage** | `#FAF5EF` background, zero boxes (`border-radius: 0px`). Left: `Tradition on a Plate, Memories in Every Bite.` (`48px` serif, `"Tradition"` in accent `#D97200`) + secondary 8-petal lotus-masked dish photo (`Butter-Masala.png`). Center: tall crisp portrait plate photo. Right: negative-margin overlapping secondary dish photo (`margin-left: -150px`), 4 lines of clean `Manrope` body copy (`16px`, `300`), and signature `( ↗ ) About Us` circular outline CTA. |
| `00:30 – 00:36` | **Rooted Identity & Scenic Horizon Blend** | `#FAF5EF` section anchored by a subtle low-opacity architectural watermark (`Root-BG` line art cropped along left edge). Features an unboxed portrait resting cleanly on cream + giant uppercase serif title with highlighted keyword. Flows via `margin-top: -100px` into a panoramic bridge vista (`Bridge1`) whose painted/torn top and bottom edges melt smoothly from `#FAF5EF` above into `#020202` obsidian below. |
| `00:36 – 00:39` | **Dark Heritage Vision Band** | Solid dark `#020202` section layered over faint bottom-aligned carved temple relief (`Vision-BG`). Left: white uppercase headline (`48px`) + ash-gray body copy (`#B9B9B9`, `max-width: 490px`). Right: cutout founders portrait anchored flush bottom-right (`80vh`). |
| `00:39 – 00:43` | **Centered Interactive Dish Carousel** | Spacious `#FAF5EF` band, centered heading (`A Taste of Tradition`), crisp 2-line subtitle. Interactive 5-slide carousel featuring: top-left floating italic flavor phrase (`56px` italic serif), centered transparent dish plated over an 8-petal stone lotus medallion framed by a subtle `#F6EFE5` circular halo, clean left/right circular `<` and `>` outline buttons, bottom-right italic phrase (`Just the Way You Love It`), dish name + concise copy + `( ↗ ) View All Menu`. |
| `00:44 – 00:48` | **Masonry Photo Mosaic Strip** | Sharp-cornered `0px`-radius photography collage (`4x2` grid on desktop, converts to swipeable slide track on `<=767px` mobile) sitting flush beside editorial heading (`Recognition Beyond Borders`), smooth gentle image zoom on hover. |
| `00:48 – 01:52` | **Horizontal Scroll-Pinned Journey & Locations** | Dark `#020202` chapter starting with centered `A Journey Rooted in Tradition`, then entering a **GSAP Horizontal Pinned Scroll Track**: huge `200px` white serif milestone numerals (`2012`, `2014`, `2021`) + `100px` `Where We Serve` anchor heading, connected by a continuous horizontal `1px` rule carrying dark circular node badges with rotating mandala icons (`Timeline-icon`), paired with staggered multi-photo groups and `( ↗ ) Get Direction` buttons. |
| `01:52 – 02:01` | **Staggered Dual-Column Guest Voices** | Warm cream `#FAF5EF` section: central fixed/sticky `"Voices of Our Guests"` + `( ↗ ) View All Testimonials` flanked by two vertical columns of borderless `#F6EFE5` card planes displaying `28px` serif `#6E6E6E` quotes and attributions. |
| `02:02 – 02:04` | **Symmetrical 3-Column Dark Footer** | `#020202` backdrop, `150px` top padding. Top-left vertical serif menu links (`24px`, `24px` spacing, `#FFFFFF` -> `#D97200`) \| Centered stacked crest emblem & 4 `36px` circular social icons \| Bottom-right right-aligned serif links (`self-end` diagonal symmetry). Bottom `1px solid #3E3E3E` hairline above 3-column utility/copyright strip. |
| `02:15 – 02:35` | **`/about` Page Architecture** | Giant centered serif opening headline, full-bleed hero exterior photograph, unboxed manifesto paragraphs, interactive **`R · A · M · E · S · H · W · A · R · A · M` Monogram Pillars Rotator** over `#020202` displaying large framed initials beside crisp value headlines, sustainability grid, ending in symmetrical Footer. |
| `02:36 – 02:56` | **`/menu` Page Architecture** | Giant centered serif header (`Warning: Cravings Ahead`) floating over subtle giant mandala watermark, full-bleed culinary strip, airy category sections arranged in unboxed **3-column dish rows** with ample negative space instead of boxed list cards. |
| `02:57 – 03:06` | **`/contact` Page Architecture** | Giant centered serif title (`Got Questions?`), minimal unboxed 2-column icon blocks (`Phone`, `Email`, `Hours`, `Addresses`) next to architectural photo, followed by a seamless full-width dark `#020202` inquiry form band (`1px solid rgba(255,255,255,0.2)` bottom-border/subtle inputs) above the Footer. |

---

## 3. Exact Measured CSS Tokens & Typography (Live Site Reference)

- **Reference Color Palette (`post-6.css`):**
  - Canvas Light BG: `#FAF5EF`
  - Subtle Tonal Plane: `#F6EFE5`
  - Canvas Dark BG & Footer: `#020202`
  - Primary Accent: `#D97200` (Footer emblem in burnt copper `#9F4D1D`)
  - Primary Text (Light): `#2B2825` | Secondary Text (Light): `#6E6E6E`
  - Primary Text (Dark): `#FFFFFF` | Secondary Text (Dark): `#B9B9B9`
  - Footer Top Hairline: `#3E3E3E`
- **Reference Typography (`post-6.css` & Google/Custom Font Mapping):**
  - Display Normal & Italic: **`Ivy Ora Medium`** (`500`) + **`Ivy Ora Light Italic`** (`300`, italic) -> Map cleanly to Next.js Google Font **`Cormorant Garamond`** (`400`, `500`, `600`, `700`, `normal` & `italic`), paired with **`Noto Serif Tamil`** (`400`–`700`) for Tamil heritage accents.
  - UI & Body Sans: **`Manrope`** (`300` body, `500` nav/buttons) -> Map cleanly to **`Plus Jakarta Sans`** (`300`, `400`, `500`, `600`).
- **Desktop Scale:** `h1`: `80px` (`line-height: 1.25`), `h2`: `48px` (`1.25`), Carousel italic mood: `56px`, Timeline years: `200px`, Quote text: `28px`, Footer nav items: `24px`, Body: `16px` (`line-height: 1.4–1.6`). Container max-width: `1280px`; section padding `120px–150px` top/bottom on desktop (`75px` mobile).

---

## 4. Glossary of Technical Jargon, Layout Mechanics & Animations

1. **Split Centered-Logo Bilateral Header (`grid-template-columns: 1fr auto 1fr`):** Splits nav links symmetrically left and right around a 50% X-axis brand crest without right-hand CTA buttons squeezing symmetry out of alignment.
2. **Directional Scroll-Hide Header (`Smart Sticky Reveal`):** Transparent and static-feeling (`bg-transparent`) over the Hero at `scrollY === 0`, translates cleanly upward (`translateY(-100%)`) on scroll-down so pinned ScrollTrigger choreography remains unobstructed, and glides back smoothly (`translateY(0)`) on scroll-up with a subtle `backdrop-blur-sm` frosted parchment bar (`#FDF5EC/92`).
3. **CSS `mask-image` 8-Petal Floral Aperture:** Clips autoplaying video or circular dish cuts using `-webkit-mask-image` / `mask-image: url('/media/brand/lotus-mask.svg')` so silhouettes meld softly with surrounding canvas whitespace.
4. **GSAP `ScrollTrigger` Pinned Mask-Scale Portal (`pin: true, scrub: true`):** Locks the hero container vertically while scroll delta smoothly interpolates `scale(1)` -> `scale(3.8)` on the masked video portal, opening cleanly to edge-to-edge bleed. *(Must support `prefers-reduced-motion: reduce` fallback.)*
5. **Lenis-Style Inertia Smooth Scroll:** Optional subtle wheel momentum smoothing layered under GSAP `ScrollTrigger.scrollerProxy` or native smooth inertia, disabled cleanly when OS prefers reduced motion.
6. **`mix-blend-mode: difference` Crossover & Safety Rule:** Inverts white serif typography dynamically across both pale cream canvas flanks and darker video centers. **Critical Observation from Mobile Capture (`375x812`):** Applying `mix-blend-mode: difference` over saturated yellow/orange food footage turns white text periwinkle-blue (`#5C7CFF`). *Fix for Thennan Cholai:* Keep `#FFFDF9` / `#FFE8C2` crisp ink inside the masked media with a soft directional dark radial scrim (`rgba(18,7,5,0.42)`), or limit `difference` strictly to desktop outer-flank contrast tests verified via live screenshots.
7. **Negative-Margin Editorial Overlap (`-ml-24` / `-mt-24`):** Allows secondary unboxed photography or horizon vistas to break container columns intentionally without drop shadows or hard dividers.
8. **Zero-Radius Sharp Editorial Framing (`rounded-none`):** Uses clean `0px` edges for story photography, relying on generous spacing (`gap-10`, `py-28`) rather than pill corners or `1px` gray box borders.
9. **Deckled / Feathered Organic Section Blend (`OrganicEdgeBlend`):** Replaces razor-straight horizontal dark/light color switches with organic deckled SVG brush contours + multi-stop linear alpha washes between `#FDF5EC` cream and `#120705` obsidian sections.
10. **Ambient Architectural Watermark (`Ghost Motif Background`):** Low-opacity (`0.08–0.12`) oversized single Sikku Kolam / Temple emblem placed organically behind whitespace (`KolamWatermark`), avoiding repetitive dot-tile clutter.
11. **Ghost Circular Stroke CTA (`( ↗ ) Label`):** Unfilled `border: 1px solid` circular `40px` badge with `ArrowUpRight` (`16px`) beside sentence-case medium link label; both stroke and label shift into `#80210D` / `#EA9044` on hover with subtle diagonal icon nudge (`translate-x-0.5 -translate-y-0.5`).
12. **Lotus-Halo Dish Showcase Carousel:** Transparent/cleanly cropped dish plates floating over a dark crimson-stone 8-petal floral silhouette and pale outer halo ring (`#F5E6D6`), framed by italic upper-left/lower-right typography and outer circular prev/next buttons.
13. **Horizontal Pinned Scrub Timeline (`xPercent` GSAP ScrollTrigger Track):** Vertical scroll advances a wide dark horizontal journey strip carrying `200px` numerals, rotating Sikku Kolam node markers sitting atop a continuous `1px` axis, staggered gallery groupings, and responsive mobile swipe stack (`gsap.matchMedia()`).
14. **Staggered Sticky Masonry Voices:** Two offset scrolling columns of borderless tonal blocks flanking a centered sticky editorial headline + CTA.
15. **Interactive Monogram Pillars Stepper (`T · H · E · N · N · A · N`):** Horizontal clickable/animated initial tiles stepping sequentially through restaurant principles on the `/about` dark section.
16. **Diagonal Mirror-Balanced 3-Column Footer:** `self-start` top-left vertical serif menu \| dead-center oversized crest + circular social icons \| `self-end` bottom-right vertical serif menu over `#120705`, closed by a subtle `1px` hairline and 3-way legal/location strip.

---

## 5. Complete Redesign Plan for Next-Computer Execution

> **Goal:** Merge the **calm, airy, non-boxy luxury of The Rameshwaram Cafe** with **Thennan Cholai's official `logo.jpg` heritage (White, Peach & Temple Red + Obsidian-Crimson)** while keeping **100% genuine data (`src/data/`) and interactive booking/menu tray functionality**.

### Phase A — Calibrated Color Palette & Tokens (`src/app/globals.css`)
Avoid saturated maroon boxes and washed contrast; implement high-contrast verified pairings:
```css
--color-cream-peach: #FDF5EC;      /* Primary sunlit canvas (16.4:1 with #23130E) */
--color-peach-tint: #F5E6D6;       /* Borderless tonal surfaces / halo (14.5:1) */
--color-ivory-white: #FFFDF9;      /* Crisp bright ink on dark (18.6:1 on #120705) */
--color-temple-red: #80210D;       /* Official logo red: keyword highlights, active states (9.1:1 on #FDF5EC) */
--color-obsidian-crimson: #120705; /* Dark vision/timeline bands & Footer BG (clean obsidian-crimson) */
--color-peach-accent: #EA9044;     /* Logo saffron peach: dark-mode links/icons (7.3:1 on #120705) */
--color-peach-glow: #FFE8C2;       /* Logo cream peach: luminous light accent (15.6:1 on #120705) */
--color-teak-ink: #23130E;         /* Primary body/heading ink on light */
--color-stone-ink: #5E473E;        /* Editorial body/quotes on light (7.8:1 AA PASS) */
--color-peach-silver: #D6C3B6;     /* Secondary/copyright ink on #120705 (11.2:1 AA PASS) */
```
*(Zero `—` em dashes anywhere in UI text; zero repeating CSS grid dots behind dark text.)*

### Phase B — Symmetrical Chrome (`Header.tsx`, `MobileNav.tsx`, `Footer.tsx`)
1. **Desktop Grid Header (`grid-cols-[1fr_auto_1fr]`):**
   - Left (`justify-self-end`): `Home` (`/`), `About` (`/about`), `Gallery` (`/gallery`)
   - Center: Framed `logo.webp` circular crest (`52x52px`) linking cleanly to `/`
   - Right (`justify-self-start`): `Menu` (`/menu`), `Reserve` (`/reserve`), `Contact` (`/contact`)
   - Behavior: Transparent over Hero top; hides smoothly on downward scroll (`-translate-y-full`); reveals with `bg-cream-peach/92 backdrop-blur-sm` on scroll-up.
   - Mobile (`<1024px`): Symmetrical bar (`Menu Drawer Trigger` \| `Centered Crest` \| `Reserve Icon Link`), keeping all 7 routes one tap away in a `#120705` drawer.
2. **Symmetrical 3-Column Footer (`Footer.tsx`):**
   - Background `#120705`, `pt-24 sm:pt-36 pb-10`.
   - Left column (`self-start`): `Home`, `About`, `Menu`, `Reserve` (`Cormorant Garamond` `24px`, `#FFFDF9` hover `#EA9044`).
   - Center column (`items-center gap-8`): Oversized official `logo.webp` crest inside soft Kolam ring + Tamil/English wordmark (`தென்னஞ்சோலை · THENNAN CHOLAI`), plus 4 circular `40px` outline icon buttons (Instagram `@thennancholai`, Google Maps, Direct Phone `+91 93637 72939`, WhatsApp).
   - Right column (`md:text-right self-end`): `Gallery`, `Events & Catering` (`/inquiries`), `Directions & Hours` (`/contact`), `Call Now`.
   - Bottom `border-t border-white/15 pt-8`: 3-part utility bar (`Thennancholai Hotel Private Limited` \| `Chinnavedampatti, Coimbatore · Open 11:00 AM - 11:00 PM` \| `Suvaiyin Sorgam · 100% Chekku Oil`).

### Phase C — Homepage Composition (`src/app/page.tsx` & `src/components/sections/`)
1. **Act 1 — Hero Portal (`HeroArrivalSection.tsx`):**
   - Backdrop `#FDF5EC`. Centered `public/media/brand/lotus-mask.svg` mask containing `<video src="/media/videos/hero-portal.mp4" autoPlay muted loop playsInline>` + subtle warm contrast scrim + accessible corner Pause/Play toggle (`R-39` compliance).
   - Centered serif titles (`Welcome to` / `Thennan Cholai` / italic `Suvaiyin Sorgam`) + bottom `S C R O L L   T O   E X P L O R E` anchor (`letter-spacing: 0.38em`).
   - GSAP `ScrollTrigger` pins hero and expands mask cleanly edge-to-edge on scroll (no-op clean layout under `prefers-reduced-motion`).
2. **Act 2 — Tradition & Heritage Blend (`GroveJourneySection.tsx`):**
   - Asymmetric collage (`Tradition on a Banana Leaf, Warmth Beneath the Palms`), sharp `0px`-radius `02-banana-leaf-meal.webp` + overlapping `06-tent-view.webp` (`-ml-24` desktop) + circular/lotus-masked `16-pallipalayam-chicken.webp`, concise 3-line story, `( ↗ ) Our Story` linking to `/about`.
   - Flows into watermarked `Rooted in Chinnavedampatti, Cooked in 100% Chekku Oil` section (`03-tent-dining.webp` unboxed on `#FDF5EC`), overlapping seamlessly via feathered/deckled organic edge blend into `09-lawn-golden-hour.webp` twilight grove panorama, fading cleanly into **Deep `#120705` Obsidian-Crimson Craft Section** highlighting the `100% Cold-Pressed Chekku Oil · No Artificial Colours · No Preservatives` kitchen standard alongside `14-tent-interior-setup.webp`.
3. **Act 3 — Signature Culinary Carousel (`SpatialTableSection.tsx`):**
   - `#FDF5EC` centered spotlight for `HOME_SPOTLIGHTS` (`MENU_ITEMS`), styled exactly after Rameshwaram's dish showcase: centered platter inside an 8-petal crimson-peach halo motif, top-left & bottom-right `Cormorant Garamond` italic captions (`Slow-Roasted Spice, Pure Chekku Aroma` / `Served Warm on Banana Leaf`), flanking circular `<` and `>` controls, dish price (`tabular-nums`), concise note, and `( ↗ ) View Full Menu` + `Inspect Dish`.
4. **Act 4 — Horizontal Courtyard Timeline + Reels Mosaic (`CourtyardTimelineSection.tsx` + `FireGallerySection.tsx`):**
   - Edge-to-edge `0px`-radius courtyard & reel collage (click to play any of the 4 genuine `9:16` reels in clean `#120705` lightbox, `preload="none"`).
   - Transition smoothly into `#120705` **`Where You Dine`** horizontal pinned ScrollTrigger track across 4 genuine spaces (`01 · Coconut Grove Lawn`, `02 · Private Bamboo Tents`, `03 · Group Pavilions (8+)`, `04 · Evening Lawn Projector Wall`), complete with continuous hairline axis + rotating Kolam rosette markers + `( ↗ ) Book This Space` links clicking right into `ReservationModal` pre-selected to that zone! *(Converts cleanly to stacked cards on mobile `<1024px`.)*
5. **Act 5 — Staggered Verified Guest Highlights (`VoicesSection.tsx`):**
   - Borderless staggered `#F5E6D6` editorial quote cards highlighting real verified metrics (`4.3 / 5 across 1,207 Google Maps reviews`, top praised dishes: `Parotta`, `Japanese Chicken`, `Nallampatti Chicken Rice`, `Elaneer Payasam`, `Kari Dosa`, `Free Parking & Kids Lawn`), paired cleanly with sticky centered heading + `( ↗ ) Reserve a Table`. *(Zero fabricated names or fake quotes!)*

### Phase D — Multi-Page Routes (`/about`, `/menu`, `/gallery`, `/reserve`, `/inquiries`, `/contact`)
1. **Create `src/app/about/page.tsx`:** Dedicated Rameshwaram-inspired editorial heritage page featuring Chinnavedampatti property story, `Thennancholai Hotel Private Limited` background, and the interactive **`T · H · E · N · N · A · N` Heritage Pillars Stepper** on `#120705`.
2. **Refine `src/app/menu/page.tsx` & `MenuExplorer.tsx`:** Giant centered display hero over subtle Kolam watermark, calm borderless 3-column dish showcase layout replacing chunky boxes, clean underlined search input, minimal filter pills (`Vegetarian`, `Non-Veg`, `Egg`, `Desserts & Coolers`), preserving the interactive `+ Add to Inquiry List` and floating `#120705` Dish Inquiry Tray!
3. **Refine `/gallery`, `/reserve`, `/inquiries`, `/contact`:** Unboxed photography frames, generous whitespace (`py-16 md:py-24`), and full-width `#120705` inquiry form band matching Rameshwaram's `/contact` page.

---

## 6. Execution Checklist for Next Computer

```bash
# 1. Verify current clean baseline passes
npm ci
npm run lint && npm run typecheck && npm run build

# 2. Build in small commits following Phases A -> D above
# 3. Verify zero regressions, zero em dashes, WCAG AA contrast, desktop (1440px) & mobile (375px) screenshots
npm run lint && npm run typecheck && npm run build
npm run start
```
