# Reference Storyboard — `rameshwaramcafe-walkthrough.mp4` (`00:00` – `03:06`)

> **Controlling Visual Specification** for the 15-phase Thennan Cholai recreation roadmap ([`implementation_plan.md`](../../implementation_plan.md)).  
> **Primary Reference Video:** `reference-media/rameshwaramcafe-walkthrough.mp4` (`47,511,133 B` / `45.3 MB`, `186.47s` / `03:06`, `1600×850`, `30.00 fps`, `avc1`, `5,594` frames).  
> **Companion Phase 00 Specs:** [`REFERENCE_INTERACTION_SPEC.md`](./REFERENCE_INTERACTION_SPEC.md) · [`REFERENCE_GAP_ANALYSIS.md`](./REFERENCE_GAP_ANALYSIS.md).  
> **Inspection Methodology:** Verified via two complete visual passes (`Pass 1` continuous `00:00–03:06` + transcript check; `Pass 2` segmented scene analysis `00:00–00:48`, `00:48–01:54`, and `01:53–03:06`).

---

## 1. Scene-by-Scene 13-Point Storyboard

Every scene documents all 13 required attributes: timestamps, route/section identity, visual composition, background colours, typography/hierarchy, image positioning/dimensions, container proportions, whitespace, navigation behaviour, animation/scroll behaviour *(Initial → Intermediate → Final states)*, section transition, interactive elements, and responsive observations.

### Scene 01 — Hero Preloader & Notice Modal Landing (`00:00 – 00:05`)
- **Timestamp Range:** `00:00.000 – 00:05.000`
- **Page & Section Identity:** `/` (`Home`) — Hero Arrival & Preloader State
- **Visual Composition:** Minimalist open canvas centered on a compact 8-petal dark floral aperture flanked asymmetrically by generous empty space; brief translucent copper-orange background display watermark (`THE RAMESHWARAM`) fades behind the crest during initialization. At `00:04`, a centered dark alert popup overlays the screen.
- **Background Colours:** Pale warm cream canvas (`#FAF5EF`), central `#020202` floral mask fill prior to full video paint, modal overlay `#020202` bordered `1px solid #D97200`.
- **Typography & Hierarchy:** Centered editorial serif stack (`Welcome to` small intro line → `~80px` Display H1 `The Rameshwaram Cafe` → italic subtitle `A taste of south indian soul!`), anchored at bottom-center by `SCROLL TO EXPLORE` (`~11–12px` uppercase tracked UI sans).
- **Image Positioning & Dimensions:** Central floral aperture spans `~42–45%` of viewport width (`1600×850` desktop canvas), vertically centered below header.
- **Container Proportions & Whitespace:** Full `100svh` viewport height (`min-h-screen`); outer left/right cream flanks retain `>27%` clear negative space on each side.
- **Navigation Behaviour:** Fixed `~84px` transparent bilateral header sitting flush at `top: 0` (`Home · About` on left | centered lotus crest | `Menu · Contact` on right); `Home` highlighted in accent `#D97200`.
- **Animation & Scroll Behaviour:**
  - *Initial:* Faded copper crest/wordmark centered on `#FAF5EF`; floral video aperture visible cleanly at `scale(1)`.
  - *Intermediate:* Emblem watermark fades out as culinary batter/kitchen motion plays inside floral petals.
  - *Final:* Static modal (`00:04–00:09`) holds attention until closed via `X` button.
- **Section Transition:** Stays locked on Hero until scrolled past modal dismiss.
- **Interactive Elements:** Nav route links, popup close `X` icon (`top-right` inside `#D97200` border box), mouse scroll wheel.
- **Responsive Observations:** On narrow viewports (`375px`), centered silhouette widens proportionally (~75–85% width) while side cream margins compress; header collapses to toggle + centered crest + compact link/drawer access.

### Scene 02 — Pinned Hero Floral Portal Scroll Expansion (`00:05 – 00:25`)
- **Timestamp Range:** `00:05.000 – 00:25.000`
- **Page & Section Identity:** `/` (`Home`) — Pinned Scroll-Driven Video Expansion
- **Visual Composition:** Full-bleed viewport transition where looping South Indian culinary footage (batter pouring → idli steam → banana-leaf ghee podi idli) expands through the center floral cutout to overtake the entire screen while centered display typography floats uninterrupted over the center.
- **Background Colours:** Starts `#FAF5EF` flanks around video mask → transitions progressively to warm steam/golden ghee podi footage filling `100vw × 100svh`.
- **Typography & Hierarchy:** Centered headline retains exact scale during pin. **Observed Blend-Mode Defect (`00:14`, `00:23–00:24`):** Native site uses `mix-blend-mode: difference`, turning white display text bright periwinkle-blue (`#5C7CFF`) over orange/cream food frames. *(Thennan Cholai Phase 04 substitutes crisp `#FFFDF9`/`#FFE8C2` inks over a localized center contrast scrim.)*
- **Image Positioning & Dimensions:** Video frame fills the CSS/SVG-masked square/wide portal container (`object-cover`), expanding symmetrically about viewport center.
- **Container Proportions & Whitespace:** `100vw × 100svh` pinned ScrollTrigger stage; left/right whitespace yields progressively to continuous motion.
- **Navigation Behaviour:** Header starts transparent (`00:06`), shows a subtle frosted cream strip during initial scroll (`00:16–00:18`), then translates upward out of sight (`-translate-y-full`) cleanly around `00:25` so nothing clips top-edge footage.
- **Animation & Scroll Behaviour:**
  - *Initial (`00:05–00:10`):* Mask at `scale(1)` centered (~42% width) while video plays calmly inside petals.
  - *Intermediate (`00:11–00:21`):* GSAP `ScrollTrigger` (`pin: true, scrub: true`) scales mask outward (`~2.2x` → `~3.0x`), revealing rising steam and idli platter inside curved petal openings.
  - *Final (`00:22–00:25`):* Mask scales `~3.8x+` past viewport corners (`100vw × 100svh` full bleed), unpins, and scrolls seamlessly upward into Section 2.
- **Section Transition:** Direct full-bleed bottom-to-top scroll release onto open `#FAF5EF` cream canvas (`00:25–00:26`).
- **Interactive Elements:** Continuous scroll-linked playback scrub (and modal dismiss at `00:09`).
- **Responsive Observations:** Pinned multi-hundred-pixel scrub must degrade via `gsap.matchMedia()` to non-pinned / gentler touch presentation below `1024px` (`mobile/tablet`) and instantaneous full bleed or static silhouette under `prefers-reduced-motion`.

### Scene 03 — Asymmetric Culinary Collage (`00:26 – 00:29`)
- **Timestamp Range:** `00:26.000 – 00:29.000`
- **Page & Section Identity:** `/` (`Home`) — Section 2 Culinary Story Collage
- **Visual Composition:** Three-image asymmetrical magazine spread on open cream canvas without frames, borders, cards, or drop shadows (`0px` sharp corners on rectilinear photos, one floral-masked inset dish lower-left).
- **Background Colours:** Solid `#FAF5EF` canvas, accent keyword `"Tradition"` in `#D97200`, dark ink `#2B2825` / `#6E6E6E`.
- **Typography & Hierarchy:** Top-left `48px` serif H2 (`Tradition on a Plate, Memories in Every Bite.`, `1.25` line-height); right lower column `16px` light sans copy (`<= 40` words); sentence-case medium `( ↗ ) About Us` CTA.
- **Image Positioning & Dimensions:**
  1. Bottom-left: Floral-masked circular dish photograph sitting below editorial headline (`~260–320px`).
  2. Center: Dominant tall portrait vertical food photograph (`0px` corners, spans height of section).
  3. Right: Horizontal/square dish photograph pulled leftward across the center photo's right edge (`margin-left: -150px` / `-ml-24` to `-ml-36`).
- **Container Proportions & Whitespace:** `max-width: ~1280px`; `120px–150px` generous vertical breathing room top and bottom (`~25%` negative space above right text).
- **Navigation Behaviour:** Header hidden during downward scroll.
- **Animation & Scroll Behaviour:**
  - *Initial:* Clean staggered vertical offset (`y: ~20px, opacity: 0`).
  - *Intermediate / Final:* Gentle upward settle (`power3.out`), negative overlap remains static without jumpy parallax collision.
- **Section Transition:** Clean airy cream continuation straight into Section 3 (`#FAF5EF` → `#FAF5EF`).
- **Interactive Elements:** `( ↗ ) About Us` circular `40px` `1px`-bordered outline CTA (stroke & text transition to accent with subtle diagonal arrow nudge on hover), linking to `/about`.
- **Responsive Observations:** On `<= 1023px`, remove negative left margin so the 3 images stack sequentially (`heading → center plate → overlapping/secondary pair → concise copy → CTA`) without truncating text.

### Scene 04 — Heritage Story & Panoramic Horizon Transition (`00:30 – 00:36`)
- **Timestamp Range:** `00:30.000 – 00:36.000`
- **Page & Section Identity:** `/` (`Home`) — Section 3 Heritage Identity & Scenic Horizon Blend
- **Visual Composition:** Left-anchored architectural temple line-art watermark (`~8–12%` opacity) fills left/center whitespace; an unboxed portrait stands at lower-left (`flat baseline`), giant serif heading commands upper-right, flowing downward via `-100px` negative margin into a warm sunlit bridge/sea aerial panorama with torn/feathered top & bottom masks.
- **Background Colours:** Upper half `#FAF5EF` fading through warm sand wash and deckled horizon silhouette into aerial water/bridge tones, then dark brush mask transitioning into `#020202` below.
- **Typography & Hierarchy:** Giant uppercase serif display statement top-right (highlighting keyword in orange accent), paired with crisp centered-right white serif tribute text floating over the calm panoramic sky/sea (`00:33–00:35`).
- **Image Positioning & Dimensions:** Unboxed portrait at left-bottom of cream sub-band; full-width panoramic horizon photograph (`100vw`) immediately beneath overlapping `-100px` upward; feathered edge contours at both top and bottom borders.
- **Container Proportions & Whitespace:** Full-bleed horizontal panorama span beneath centered `1280px` heritage split.
- **Navigation Behaviour:** Header stays hidden on downward scroll.
- **Animation & Scroll Behaviour:**
  - *Initial:* Heritage portrait & serif statement settle into viewport (`y: 24 -> 0, opacity: 0 -> 1`).
  - *Intermediate:* Subtle vertical parallax between foreground portrait and wide panoramic vista (`00:32–00:35`).
  - *Final:* Organic dark brush edge carries eye cleanly into solid obsidian vision band (`00:36`).
- **Section Transition:** Seamless organic deckled/feathered multi-stop light-to-dark continuity (zero horizontal hard seam lines).
- **Interactive Elements:** Static storytelling band (no interactive buttons).
- **Responsive Observations:** Portrait scales proportionally left/top above panorama on mobile; ensure white serif quote over panorama keeps localized dark scrim so bright sunlight highlights never reduce contrast on `375px`.

### Scene 05 — Dark Heritage Vision Band (`00:36 – 00:39`)
- **Timestamp Range:** `00:36.000 – 00:39.000`
- **Page & Section Identity:** `/` (`Home`) — Section 4 Dark Philosophy / Craftsmanship Vision
- **Visual Composition:** Deep obsidian editorial chapter anchored bottom-left by a subtle carved temple-relief watermark (`Vision-BG`), balancing white headline + ash-grey body paragraph on the left against a tall cutout portrait flush along the bottom-right viewport edge.
- **Background Colours:** Solid `#020202`, text `#FFFFFF` heading and `#B9B9B9` secondary body (`max-width: ~490px`).
- **Typography & Hierarchy:** Bold uppercase/editorial `48px` white display H2 stacked over concise `16px` light ash paragraph (`line-height: 1.5`).
- **Image Positioning & Dimensions:** Tall dark-lit cutout portrait aligned flush bottom-right (`~75–80vh` height, `object-contain/cover`, zero borders or box background).
- **Container Proportions & Whitespace:** Generous dark breathing room separating left typography column (`~42%`) from right visual subject (`~45%`) + tall upper dark margin.
- **Navigation Behaviour:** Header stays hidden on downward scroll.
- **Animation & Scroll Behaviour:**
  - *Initial → Final:* Subtle reveal fade/rise on left text; static grounded composition anchoring before carousel switch.
- **Section Transition:** Crisp dark-to-light tonal shift returning to `#FAF5EF` below (`00:39`).
- **Interactive Elements:** Static editorial band.
- **Responsive Observations:** Stacks cleanly left-text then bottom-aligned cutout portrait on `< 1024px`.

### Scene 06 — Centered Signature Dish Carousel (`00:39 – 00:43`)
- **Timestamp Range:** `00:39.000 – 00:43.000`
- **Page & Section Identity:** `/` (`Home`) — Section 5 Signature Dish Spotlight Carousel
- **Visual Composition:** Symmetrical, tranquil centered stage: centered dish plate (`Ghee Pudi Idli`, etc.) floating inside an `8`-petal dark silhouette medallion and large pale concentric circular halo (`#F6EFE5`), bracketed diagonally by oversized italic editorial phrases and flanked on extreme outer margins by circular prev/next arrows.
- **Background Colours:** Solid `#FAF5EF` canvas, `#F6EFE5` outer circular halo disc, deep medallion motif fill (`#020202` / `#2B2825`), `#D97200` keyword accent.
- **Typography & Hierarchy:** Centered H2 (`A Taste of Tradition`) + 2-line subtitle; floating `~56px` italic serif mood phrases top-left (`Soft, Spicy, Buttery`) and bottom-right (`Just the Way You Love It`); centered lower dish title (`24–28px` serif) + concise 2-line description (`no price displayed in carousel`); `( ↗ ) View All Menu` CTA.
- **Image Positioning & Dimensions:** Centered circular dish presentation (`~360–440px` diameter platter inside `~500px` outer `#F6EFE5` halo disc).
- **Container Proportions & Whitespace:** Wide horizontal whitespace between central halo and outer `<` / `>` arrow buttons; `120–140px` top/bottom padding.
- **Navigation Behaviour:** Header stays hidden on downward scroll.
- **Animation & Scroll Behaviour:**
  - *Initial (`00:39–00:40`):* Active plate rests centered inside floral medallion.
  - *Intermediate (`00:41`):* Clicking `>` fades/glides next dish slide & updates diagonal italic phrases + lower caption.
  - *Final (`00:42–00:43`):* New slide settles cleanly inside medallion halo.
- **Section Transition:** Clean open `#FAF5EF` transition into Photo Mosaic (`00:43`).
- **Interactive Elements:** Left/right `44–48px` circular hairline `<` and `>` controls + centered `( ↗ ) View All Menu` ghost CTA.
- **Responsive Observations:** On mobile (`375px`), italic phrases move cleanly above/below medallion at smaller clamp (`~28–32px`), swipe/arrow buttons sit symmetrically below plate alongside `( ↗ )` CTA without overlapping plate.

### Scene 07 — Photography Mosaic (`00:43 – 00:48`)
- **Timestamp Range:** `00:43.000 – 00:48.000`
- **Page & Section Identity:** `/` (`Home`) — Section 6 `Recognition Beyond Borders` Mosaic
- **Visual Composition (`2 + 4 + 4` = `10` Tiles):** Exact video geometry: **Row 1** places `2` vertical/square tiles on the left `50%` paired with an open empty editorial block on the right `50%` displaying headline & subtitle; **Row 2** renders `4` uniform sharp tiles across full width; **Row 3** renders `4` uniform sharp tiles across full width (`border-radius: 0px` everywhere).
- **Background Colours:** `#FAF5EF` canvas, `#2B2825` serif + `#D97200` orange accent words (`Beyond Borders`).
- **Typography & Hierarchy:** Editorial H2 (`~42–48px` serif) + concise 2-line subtitle left-aligned inside upper-right quadrant (`gap-6`).
- **Image Positioning & Dimensions:** `10` rectilinear tiles in `~16px` grid gutters (`aspect-[4/5]` or `aspect-square`, `0px` corners).
- **Container Proportions & Whitespace:** Full `max-w-7xl` width (`1280px–1360px`); empty breathing zone dominates Row 1 right quadrant.
- **Navigation Behaviour:** Header stays hidden on downward scroll.
- **Animation & Scroll Behaviour:**
  - *Initial → Final:* Clean crisp fade-in across rows; gentle `scale(1.03)` zoom strictly inside sharp frame clip on pointer hover.
- **Section Transition:** Shifts crisply from `#FAF5EF` light mosaic into `#020202` dark Journey chapter (`00:48`).
- **Interactive Elements:** Hover zoom interaction on tiles (and touch horizontal swipe carousel on mobile `<= 767px`).
- **Responsive Observations:** Converts on `<= 767px` into an editorial headline block followed by a horizontal touch swipe strip showing 1.2–1.5 cards at a time.

### Scene 08 — Horizontal Pinned Storytelling Timeline (`00:48 – 01:52`)
- **Timestamp Range:** `00:48.000 – 01:52.000` *(~64 seconds of continuous horizontal scrub in walkthrough)*
- **Page & Section Identity:** `/` (`Home`) — Section 7 Pinned Horizontal Journey & Locations
- **Visual Composition:** Dark `#020202` horizontal chapter opening briefly with centered serif heading (`A Journey Rooted in Tradition`, `00:49`) before pinning the viewport and translating horizontally along a **continuous `1px solid #3E3E3E` center spine**. Milestones and photo clusters alternate dynamically above and below the spine:
  - `2012` (numeral above, node ON axis, text below) → tall vertical portrait + staggered dual-photo stack
  - `2014` (numeral above, node ON axis, text below) → large horizontal frame + bottom-right overlapping square accent
  - `2021` (*The Rameshwaram Cafe* — **inverted**: text ABOVE spine, rotating node ON axis, giant `2021` BELOW spine) → tall + stacked photos
  - `Where We Serve` (`~100px` heading ABOVE spine, `Indiranagar` + `( ↗ ) Get Direction` BELOW spine) → `JP Nagar` (ABOVE spine, empty bottom) → `Whitefield` (BELOW spine, empty top) + paired outlet photo groups across remaining outlets (`01:02–01:51`).
- **Background Colours:** Solid `#020202`, `1px solid #3E3E3E` horizontal hairline, dark circular node discs holding bright `#D97200` / `#EA9044` 8-petal icons, white `#FFFFFF` & ash `#B9B9B9` text.
- **Typography & Hierarchy:** Giant `200px` serif numerals (`2012`, `2014`, `2021`), `100px` chapter title (`Where We Serve`), `28–36px` milestone/location names, `15–16px` concise paragraphs.
- **Image Positioning & Dimensions:** Mixed tall full-bleed-height portrait (`~65vh`), staggered landscape (`4:3` / `3:2`), and overlapping inset squares (`border-radius: 0px`).
- **Container Proportions & Whitespace:** `h-[100svh]` pinned desktop track (`w-max` multi-viewport flex strip) with generous dark horizontal spacing between clusters.
- **Navigation Behaviour:** Header stays cleanly hidden throughout the `64s` horizontal scrub so `200px` top numerals are never clipped.
- **Animation & Scroll Behaviour:**
  - *Initial (`00:48–00:50`):* Centered dark intro text fades into timeline start.
  - *Intermediate (`00:51–01:48`):* Vertical wheel scroll pins wrapper (`GSAP ScrollTrigger pin: true, scrub: true`) and translates horizontal track (`xPercent` / `-scrollWidth`), while central circular node floral icons rotate gently.
  - *Final (`01:49–01:52`):* End of track unpins smoothly downward into Cream section below.
- **Section Transition:** Dark `#020202` to light `#FAF5EF` reveal (`01:52–01:53`).
- **Interactive Elements:** Multiple `( ↗ ) Get Direction` circular hairline CTAs inside the location stops.
- **Responsive Observations:** On `< 1024px` tablet/mobile and `prefers-reduced-motion`, GSAP horizontal pin **disables** via `gsap.matchMedia()`, unfolding cleanly into vertically stacked dark milestone/location cards without horizontal page overflow.

### Scene 09 — Staggered Dual-Column Guest Voices (`01:52 – 02:01`)
- **Timestamp Range:** `01:52.000 – 02:01.000`
- **Page & Section Identity:** `/` (`Home`) — Section 8 `Voices of Our Guests`
- **Visual Composition:** Warm cream band pairing a **centered sticky editorial block** (`Voices of Our Guests` + `( ↗ ) View All Testimonials`) flanked on left and right by two offset staggered vertical columns of borderless `#F6EFE5` rectangular quote cards. *Observed spacing quirk at `01:55`:* narrow center gutter lets adjacent quote cards graze close to sticky centered headline text — Thennan Phase 10 enforces wide explicit center clearance (`>= 64px` gap).
- **Background Colours:** `#FAF5EF` canvas, `#F6EFE5` tonal borderless quote cards (`0px` radius, `0` shadows/borders), `#6E6E6E` muted serif quote text.
- **Typography & Hierarchy:** Centered H2 (`~44–48px` serif), `28px` light/italic editorial quotes (`#6E6E6E`), concise `- Author` attribution (`14–16px`).
- **Image Positioning & Dimensions:** Text/card-only editorial showcase (zero avatars or star-rating widgets).
- **Container Proportions & Whitespace:** `max-w-7xl`; vertical column stagger (`mt-20` offset on right column) creates asymmetrical cadence.
- **Navigation Behaviour:** Header hidden on downward scroll.
- **Animation & Scroll Behaviour:**
  - *Initial → Final:* Middle text pins gently via CSS `position: sticky` (requires `overflow-x: clip` rather than `hidden` on section parent!) while outer left/right columns scroll naturally past it.
- **Section Transition:** Flows cleanly from `#FAF5EF` into `#020202` Footer (`02:01–02:02`).
- **Interactive Elements:** Centered `( ↗ ) View All Testimonials` CTA.
- **Responsive Observations:** On `< 1024px`, un-sticks center block to top intro, followed cleanly by single-column stacked tonal cards.

### Scene 10 — Symmetrical 3-Column Dark Footer & Scroll-Up Reveal (`02:02 – 02:14`)
- **Timestamp Range:** `02:02.000 – 02:14.000`
- **Page & Section Identity:** Global Footer (`02:02–02:04`) + Scroll-Up Header Demo (`02:05–02:14`)
- **Visual Composition:** Deep `#020202` architectural footer with `120–150px` top padding. Three **top-aligned** columns: **Left** (`Home`, `About`, `Menu`, `Franchise`, `Contact`), **Center** (oversized copper/saffron lotus emblem + stacked uppercase serif brand title + 4 circular hairline icon links), **Right** (`md:text-right`: `Testimonials`, `Awards & Recognition`, `Join Our Team`, `Gallery`). Full-width `1px solid #3E3E3E` hairline divides bottom 3-column copyright/links strip.
- **Background Colours:** `#020202`, burnt copper/saffron `#9F4D1D`/`#D97200` emblem, `#FFFFFF` links (`hover`/`active` `#D97200`), `#B9B9B9` legal bar.
- **Typography & Hierarchy:** `24px` vertical navigation items (`24px` vertical spacing), `13–14px` bottom legal copy.
- **Container Proportions & Whitespace:** `pt-36 pb-10` generous vertical breathing above emblem.
- **Navigation Behaviour (`02:05–02:14`):** Scrolling UP mid-page immediately reveals fixed header (`translateY(0)`) over translucent frosted cream backdrop (`bg-[#FAF5EF]/90 backdrop-blur-sm`); clicking `About` fades smoothly into `/about` (`02:14–02:15`).
- **Responsive Observations:** Mobile stacks centered crest + icons above centered nav lists and centered utility strip.

### Scene 11 — `/about` Page Architecture (`02:15 – 02:36`)
- **Timestamp Range:** `02:15.000 – 02:36.000`
- **Page & Section Identity:** `/about` — Heritage & Values Page
- **Visual Composition:** (1) Giant centered serif H1 (`South Indian Soul, Modern Bite`) over `#FAF5EF` → (2) Full-bleed crisp (`0px`) wide restaurant exterior hero photograph → (3) Unboxed story columns → (4) **Full `#020202` Dark Interactive Monogram Band** (`"Our Values"` + horizontally sliding 11-letter track `R·A·M·E·S·H·W·A·R·A·M` centering inside an ornamental golden double-diamond frame with dynamic value subtitle e.g. `Reliable`, `Attention To Details`, `Mindful Work Ethics`, `Efficient Management System`, `Sustainable Practises`, `Heart-Warming Meals`, `Authenticity At Every Step`, `Rooted In Our Flavours`) → (5) Light **Sustainability Carousel** (`16:10` photo left + `"Sourcing Local Ingredients"` + pagination dots + `<`/`>` circles right, `02:31`) → (6) Sustainability pillars grid → (7) Symmetrical Footer (`02:32–02:34`).
- **Navigation Behaviour:** Header active state moves cleanly to `About` (`#D97200`); hides scrolling down, reveals frosted on scroll up (`02:34–02:36`).

### Scene 12 — `/menu` Page Architecture (`02:37 – 02:57`)
- **Timestamp Range:** `02:37.000 – 02:57.000`
- **Page & Section Identity:** `/menu` — Digital Menu Showcase Page
- **Visual Composition:** (1) Giant centered H1 (`Warning: Cravings Ahead`) over low-opacity concentric geometric diamond/floral watermark → (2) Crisp full-bleed wide food hero banner (`02:39` crispy dosa close-up) → (3) **Alternating Cream (`#FAF5EF`) & Dark (`#020202`) Culinary Category Strips** (`Butter Idli / Open Butter Masala / Dosa`, `Bite-Sized Blockbusters` cream, `Grand Finale & Comfort Classics` dark `#020202`) each showing left title + right subtitle above horizontal edge-bleeding **3-column dish photo rows** (`0px` corners, partial 4th peek, zero grey card outlines) separated by full-bleed culinary divider photos (`02:41` poori banner) → (4) Full-bleed twilight restaurant exterior (`02:46`) → (5) `"Hungry for More?"` editorial block + **`9 Outlets | 2 Cities | 120+ Menu Items` large serif metrics strip (`02:47`)** → (6) `3`-column showcase grid (`02:48–02:52`: rounded status tag + heading + address + `( ↗ ) Get Direction`) → (7) Symmetrical Footer (`02:53–02:54`).

### Scene 13 — `/contact` Page Architecture (`02:58 – 03:06`)
- **Timestamp Range:** `02:58.000 – 03:06.000`
- **Page & Section Identity:** `/contact` — Inquiries, Contact & Featured Videos Page
- **Visual Composition:** (1) Centered serif H1 (`Got Questions? We've Got Chutney`, `#D97200` accent line) → (2) `2`-column info split (`"We'd Love to Hear From You"` + orange minimalist icons for Phone & Email over subtle ambient frame on left; tall entrance storefront photograph on right, `02:59`) → (3) **Full-width `#020202` Dark Inquiry Form Band** (`"Just Drop Your Message Here"`, 3-column `Name · Email · Phone` + full-width `Message` outline inputs `border: 1px solid rgba(255,255,255,0.2)` + submit button + italicized lighthearted response-time closing note, `03:00–03:01`) → (4) **`"Because Words Aren't Always Enough"` Video/Feature Showcase Strip** (media/creator logo strip `Curly Tales | Unbox Karnataka | History TV18 | Rapid Rashmi` + interactive wide video thumbnail carousel with centered play button & caption, `03:01–03:02`) → (5) Symmetrical Footer (`03:03–03:06`).

---

## 2. Discrepancies Reconciled Against Earlier Written Research

| Component / Area | Earlier Assumption (`REFERENCE_ANALYSIS.md` / `NAVIGATION_AND_UX.md`) | Observed Reality in `rameshwaramcafe-walkthrough.mp4` | Canonical Rule Adopted in `implementation_plan.md` |
| :--- | :--- | :--- | :--- |
| **Photo Mosaic (`00:43–00:48`)** | Assumed `4×2` grid (`8` photos) | **`2 + 4 + 4` = `10` tiles** (Row 1 places `2` tiles left + open title/subtitle right; Rows 2 & 3 render `4` full-width tiles each). | **Phase 08** adopts `2 + 4 + 4` desktop geometry + mobile swipe track. |
| **Footer Alignment (`02:02–02:04`)** | Assumed `self-end` diagonal bottom-right link stack | Both left and right navigation columns are **top-aligned** (`md:text-right` on right column) framing the taller centered crest & social row. | **Phase 11** builds top-aligned symmetrical navigation columns matching video frames. |
| **Header Navigation Links** | Assumed `3 + 3` links | Video displays **`2 + 2`** links (`Home · About` — `[Crest]` — `Menu · Contact`) with remaining pages inside Footer. | **Phase 03** enforces clean bilateral `grid-cols-[1fr_auto_1fr]` symmetry (`2+2` desktop base or balanced `3+3` pending Phase 01 final link map). |
| **`/menu` Light/Dark Alternation (`02:37–02:57`)** | Described mostly uniform unboxed cream 3-col dish rows | Explicitly **alternates `#FAF5EF` cream and `#020202` dark category bands**, intercut with full-bleed food & twilight banners + stats + showcase grid (`02:46–02:52`). | **Phase 12 (`/menu`)** adopts this alternating cream/dark band rhythm using genuine Coimbatore metrics & dining spaces. |
| **`/contact` Video Section (`03:01–03:02`)** | Omitted post-form content above Footer | Contains `"Because Words Aren't Always Enough"` creator attribution + interactive video carousel before Footer. | **Phase 12 (`/contact`)** showcases verified Thennan reels / YouTube thumbnails above Footer. |
| **`mix-blend-mode: difference` (`00:14`, `00:23–00:24`)** | Flagged only in mobile test note | Observed shifting white H1 bright blue over orange/cream food footage right on desktop walkthrough (`00:14`, `00:23`). | **Phase 04** bans raw `difference` blend distortion over media; uses crisp `#FFFDF9`/`#FFE8C2` inks + localized vignette scrim. |
