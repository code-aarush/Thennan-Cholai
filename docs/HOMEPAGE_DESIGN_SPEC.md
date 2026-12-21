# Homepage Design & UX Specification — Thennan Cholai (தென்னஞ்சோலை)

> **Scope:** Design & UX specification only (Phase 2). No application code or components are implemented in this document.  
> **Strategic Goal:** Sell the **experience** of *Premium Rustic South Indian Dining*—coconut-grove outdoor ambience, private tent dining, and authentic South Indian & non-vegetarian cuisine—while clearly distinguishing demonstration placeholders from confirmed business facts.

---

## 1. Full-Page Narrative Flow & Wireframe

### Desktop Composition (`1280px+`)
```text
+-----------------------------------------------------------------------------+
| [1. NAV]  Thennan Cholai (தென்னஞ்சோலை)     Menu  Gallery  Contact  [Reserve] |
+-----------------------------------------------------------------------------+
| [2. CINEMATIC HERO — Full-bleed 01-garden-at-night.webp + Forest Scrim]     |
|     COIMBATORE · OUTDOOR GARDEN & PRIVATE TENT DINING                       |
|     Thennan Cholai                                                          |
|     தென்னஞ்சோலை · Suvaiyin Sorgam                                           |
|     [ Explore the Menu ]   [ Reserve a Table ]                              |
+-----------------------------------------------------------------------------+
| [3. RESTAURANT INTRODUCTION — #F9F6ED Cream Canvas, Narrow Centered]        |
|     THE SPIRIT OF THENNAN CHOLAI                                            |
|     A quiet coconut grove where traditional banana-leaf meals meet          |
|     warmly lit evening gatherings.                                          |
+-----------------------------------------------------------------------------+
| [4. GARDEN & PRIVATE TENT EXPERIENCE — #EFE9D8 Sand, Asymmetric 6/6 Split]   |
|  +---------------------------+   PRIVATE TENT & GARDEN DINING               |
|  | 03-tent-dining.webp (3:4) |   Dine Beneath the Palms                     |
|  |   + inset 06-tent-view    |   • Outdoor Garden Lawn  • Private Tents     |
|  +---------------------------+   [ Request Private Tent (Demo) -> ]         |
+-----------------------------------------------------------------------------+
| [5. SIGNATURE FOOD SHOWCASE — #18362B Deep Forest Band]                     |
|     FROM THE KITCHEN · VEGETARIAN & NON-VEGETARIAN                          |
|  +--------------------+  +--------------------+  +--------------------+     |
|  | 02-banana-leaf     |  | Stills/dragon-     |  | 04-curry.webp      |     |
|  | -meal.webp         |  | chicken.jpg        |  |                    |     |
|  | Traditional Meals  |  | Dragon Chicken     |  | House Curries      |     |
|  +--------------------+  +--------------------+  +--------------------+     |
+-----------------------------------------------------------------------------+
| [6. FEATURED MENU CATEGORIES — #F9F6ED Cream, Editorial 2x2 / 4-Col Grid]   |
|     OBSERVED OFFERINGS (Demo Preview · Pricing Pending Client Confirmation) |
|     [ Traditional Meals ] [ Biryani & Non-Veg ] [ Grill & Wok ] [ Juices ]  |
|     [ View Full Digital Menu -> ]                                           |
+-----------------------------------------------------------------------------+
| [7. PHOTO & VIDEO GALLERY — #EFE9D8 Sand, Reels 9:16 Strip + Photo Grid]    |
|     CAPTURED MOMENTS · @thennancholai                                       |
|     [ 9:16 Tour ]  [ 9:16 Dragon Chicken ]  [ 9:16 Payasam ]  [ 9:16 Betel ]|
|     [ 05-garden-daylight ]  [ 08-evening-palms ]  [ 07-entrance ]           |
|     [ Explore Full Gallery -> ]                                             |
+-----------------------------------------------------------------------------+
| [8. RESERVATION CTA — #11261E Deep Canopy + 08-evening-palms.webp Backdrop] |
|     PLAN YOUR EVENING (DEMONSTRATION BOOKING PREVIEW)                       |
|     Reserve a Garden Table or Private Tent                                  |
|     [ Reserve a Table -> ]                                                  |
+-----------------------------------------------------------------------------+
| [9. LOCATION & CONTACT — #F9F6ED Cream, 2-Column Split]                     |
|  +---------------------------+   FIND US IN COIMBATORE                      |
|  | 07-entrance.webp (3:2)    |   Address: Pending Client Confirmation       |
|  +---------------------------+   Hours / Phone / WhatsApp: Pending Input    |
|                                  [ Open in Google Maps -> ]                 |
+-----------------------------------------------------------------------------+
| [10. FOOTER — #11261E Deep Canopy]                                          |
|     Thennan Cholai · தென்னஞ்சோலை · Suvaiyin Sorgam · Demo Notice · Links   |
+-----------------------------------------------------------------------------+
```

### Mobile Composition (`375px` Stacked Flow)
```text
+-----------------------------------+
| Thennan Cholai       [Reserve][=] |  <- Sticky 64px Header
+-----------------------------------+
| [Full-bleed Hero 85svh]           |
| COIMBATORE · GARDEN & TENT DINING |
| Thennan Cholai                    |
| தென்னஞ்சோலை · Suvaiyin Sorgam     |
| [ Explore Menu ]                  |
| [ Reserve a Table ]               |
+-----------------------------------+
| [Intro — Centered Editorial]      |
+-----------------------------------+
| [Tent Dining 3:4 Photo]           |
| Private Tent & Garden Dining      |
| [ Request Private Tent -> ]       |
+-----------------------------------+
| [Dark Forest: Signature Dishes]   |
| Stacked 4:3 / 3:4 Cards           |
+-----------------------------------+
| [Menu Categories — 2-Col / Stack] |
+-----------------------------------+
| [9:16 Reels — Horizontal Snap]    |
| [Photo Highlights — 1-Col Stack]  |
+-----------------------------------+
| [Reservation CTA Banner]          |
+-----------------------------------+
| [07-entrance.webp]                |
| Coimbatore · Maps Link · Pending  |
+-----------------------------------+
| [Footer — Stacked Columns]        |
+-----------------------------------+
```

---

## 2. Section-by-Section Specification

### Section 1: Navigation & Brand Identity
- **Purpose:** Establish immediate brand recognition and provide effortless access to the four core demo capabilities (Menu, Gallery, Reserve, Contact).
- **Layout:** Single-row `72px` (`md:80px`) container (`max-w-7xl`). Left: Brand lockup (`Thennan Cholai` + subtle `தென்னஞ்சோலை` sub-label). Center/Right: 4 primary links (`Menu`, `Gallery`, `Location`, `Reserve a Table` button).
- **Content Hierarchy:** Brand identity → Primary routes → `Reserve a Table` accent CTA (`#7A2E3A` or `#C89B54` on dark).
- **Asset Selection:** Text + typographic lockup (no invented logo; official logo marked **Pending Client Input**).
- **Typography:** Brand wordmark in `Cormorant Garamond` `600` (`22px–24px`); nav links in `Plus Jakarta Sans` `500` (`14px`, tracking `0.04em`).
- **Background Treatment:** Transparent over Hero at scroll `0`, transitioning to `#18362B/95` with `1px` `#C89B54/25` bottom border on scroll.
- **Desktop vs. Mobile:** Desktop shows inline links + CTA button; Mobile (`< 1024px`) shows wordmark, compact `Reserve` link, and hamburger button opening a `#11261E` full-screen drawer with focus trap and `Esc` close.
- **Interaction & Motion:** `250ms` background fade on scroll; `1px` gold underline expand on link hover.

---

### Section 2: Cinematic Hero Section
- **Purpose:** Capture the emotional essence of Thennan Cholai within 3 seconds—illuminated evening coconut-garden dining in Coimbatore.
- **Layout:** Full-bleed `min-h-[85svh] md:min-h-[92svh]` edge-to-edge photography with bottom-left aligned editorial typography inside `max-w-7xl`.
- **Content Hierarchy:**
  1. Eyebrow: `COIMBATORE · OUTDOOR GARDEN & PRIVATE TENT DINING`
  2. H1: `Thennan Cholai`
  3. Subtitle: `தென்னஞ்சோலை — Suvaiyin Sorgam`
  4. Supporting line: `Traditional South Indian meals, signature non-vegetarian dishes, and serene evening dining beneath the palms.`
  5. Primary CTA (`#C89B54` fill): `Reserve a Table` → `/reserve`
  6. Secondary CTA (`#F9F6ED` outline): `Explore Digital Menu` → `/menu`
- **Asset Selection:** `Web/01-garden-at-night.webp` (`1920×1440`, `4:3`) as primary hero image (`priority` preload). *(Alternative daylight option: `Web/05-garden-daylight.webp` `1920×1080`.)*
- **Typography:** H1 `clamp(2.5rem, 5.5vw, 4.75rem)` `Cormorant Garamond`; Tamil + tagline in `20px–24px`; body line `17px` `#F9F6ED/90`.
- **Background Treatment:** Full-bleed `object-cover` image + directional dark forest scrim (`rgba(17, 38, 30, 0.55)` top → `0.82` bottom) ensuring WCAG AA contrast.
- **Desktop vs. Mobile:** Desktop places copy in lower-left `max-w-2xl` with side-by-side CTAs; Mobile stacks CTAs full-width (`min-h-[48px]`) for thumb reach.
- **Interaction & Motion:** Subtle `opacity 0 → 1` entrance on text (`motion-safe`); zero parallax jitter.

---

### Section 3: Restaurant Introduction
- **Purpose:** Transition from atmospheric hero into clear brand storytelling—who Thennan Cholai is and what makes its setting special.
- **Layout:** Centered narrow editorial block (`max-w-3xl mx-auto`) with generous vertical padding (`py-16 md:py-24`).
- **Content Hierarchy:**
  1. Eyebrow: `SUVAIYIN SORGAM`
  2. H2: `Where Coconut Groves Meet South Indian Hospitality`
  3. Short 2-sentence editorial paragraph introducing vegetarian & non-vegetarian dining in an open-air garden and private tent setting.
  4. Subtle horizontal divider (`#DCD3BC`) with 3 concise factual pillars: `Outdoor Garden Lawn` · `Private Tent Seating` · `Veg & Non-Veg Dining`.
- **Asset Selection:** Typographic-only breathing room (no image, letting Section 2 and Section 4 photography shine).
- **Typography:** H2 `Cormorant Garamond` `32px–44px`; body `17px–18px` `#4E5953`.
- **Background Treatment:** `#F9F6ED` (Warm Cream).
- **Desktop vs. Mobile:** Centered single column on both; pillars wrap cleanly from 3-across on desktop to stacked/2-up on mobile.
- **Interaction & Motion:** Gentle fade-up on scroll into view.

---

### Section 4: Garden & Private Tent Dining Experience
- **Purpose:** Highlight Thennan Cholai's strongest differentiator—intimate, illuminated private tent dining and lush garden seating.
- **Layout:** Asymmetric 12-column editorial split (`lg:grid-cols-12`, `gap-10 lg:gap-16`): 6 columns imagery, 6 columns narrative.
- **Content Hierarchy:**
  1. Eyebrow: `THE DINING EXPERIENCE`
  2. H2: `Dine Beneath the Palms, or Inside a Private Tent`
  3. Short description of both environments (open-air garden lawn for families/groups, sheltered tent pavilions for private evenings).
  4. Two compact highlight rows (with `lucide-react` `Trees` and `Tent` icons): `Open-Air Garden Seating` & `Private Tent Pavilions`.
  5. CTA link: `Preview Table & Tent Booking ->` (`/reserve`).
- **Asset Selection:**
  - Primary portrait frame (`3:4`): `Web/03-tent-dining.webp` (`1200×1600`).
  - Secondary overlapping/paired frame (`3:2`): `Web/06-tent-view.webp` (`1920×1281`).
- **Typography:** H2 `Cormorant Garamond`; feature titles `Plus Jakarta Sans` `600`.
- **Background Treatment:** `#EFE9D8` (Warm Sand) to create a clear tonal shift from Section 3.
- **Desktop vs. Mobile:** Desktop places portrait + secondary photo on the left and copy on the right; Mobile stacks primary `03-tent-dining.webp` above copy, with `06-tent-view.webp` neatly below or side-by-side in a 2-up strip.
- **Interaction & Motion:** Subtle `scale(1.02)` image hover; zero layout shift.

---

### Section 5: Signature Food Showcase
- **Purpose:** Demonstrate food quality and variety across traditional banana-leaf meals, signature non-vegetarian dishes, and house curries.
- **Layout:** Dark forest editorial band (`#18362B`) with section header + 3-column showcase grid (`lg:grid-cols-3`, `gap-8`).
- **Content Hierarchy:**
  1. Eyebrow (`#C89B54`): `FROM THE KITCHEN`
  2. H2 (`#F9F6ED`): `Traditional Meals & Signature Specialties`
  3. 3 Dish Cards (Image + Category Tag + Dish Title + 1-line factual note, **no invented prices**):
     - Card 1: `Traditional Banana Leaf Meals` (`Vegetarian`) — `Web/02-banana-leaf-meal.webp` (`4:3` crop)
     - Card 2: `Dragon Chicken` (`Non-Vegetarian · Featured Reel`) — `Stills/dragon-chicken.jpg` (`4:3` or `3:4` careful center crop)
     - Card 3: `House Curries & Gravies` (`Non-Vegetarian`) — `Web/04-curry.webp` (`1518×1365`, kept at medium card width)
- **Asset Selection:** `Web/02-banana-leaf-meal.webp`, `Stills/dragon-chicken.jpg`, `Web/04-curry.webp`.
- **Typography:** `#F9F6ED` headings, `#C9D3CD` captions, `#C89B54` category labels.
- **Background Treatment:** `#18362B` (Deep Forest Green).
- **Desktop vs. Mobile:** Desktop 3-column equal grid; Mobile single-column stack with `aspect-[4/3]` cards.
- **Interaction & Motion:** Card image subtle zoom on hover; clicking a card navigates to `/menu`.

---

### Section 6: Featured Digital Menu Categories
- **Purpose:** Surface the breadth of observed offerings from restaurant signage and reels without fabricating a full menu or prices.
- **Layout:** 4-column category card grid (`sm:grid-cols-2 lg:grid-cols-4`, `gap-6`) + honest demo pricing notice + `View Full Digital Menu` CTA.
- **Content Hierarchy:**
  1. Eyebrow: `OBSERVED OFFERINGS`
  2. H2: `A Taste of What Awaits`
  3. 4 Category Cards (each listing only confirmed items):
     - **Traditional Meals:** `Meals`
     - **Biryani & Non-Veg:** `Biryani`, `Nallampatti Naatukozhi`, `Mutton Chukka`
     - **Grill & Wok:** `Dragon Chicken`
     - **Fresh Juices & Desserts:** `Fresh Juice`, `Falooda`, `Elaneer Payasam`, `Betel Drink`
  4. Factual note: *"Selected items confirmed from signage and kitchen reels. Full menu & pricing pending client confirmation."*
  5. CTA: `Explore Interactive Menu ->` (`/menu`).
- **Asset Selection:** `lucide-react` category icons (`Utensils`, `Flame`, `ChefHat`, `CupSoda`) paired with `1px` `#DCD3BC` hairline borders on `#EFE9D8` / `#F9F6ED`.
- **Typography:** Category titles in `Cormorant Garamond` `24px`; item lists in `Plus Jakarta Sans` `15px`.
- **Background Treatment:** `#F9F6ED` (Warm Cream).
- **Desktop vs. Mobile:** 4-column grid on desktop, 2-column on tablet, 1-column on mobile.
- **Interaction & Motion:** Subtle border-colour shift (`#DCD3BC` → `#18362B`) on hover.

---

### Section 7: Restaurant Photo & Video Gallery
- **Purpose:** Let visitors experience the atmosphere, cooking energy, and beverages through genuine 9:16 Instagram reels and landscape photography.
- **Layout:** Two-tier showcase inside `max-w-7xl`:
  - **Top Row (Reels):** 4 vertical `9:16` reel cards (`grid-cols-2 lg:grid-cols-4`, `gap-4 md:gap-6`).
  - **Bottom Row (Photography):** 3-column landscape photo strip (`grid-cols-1 md:grid-cols-3`, `gap-6`).
- **Content Hierarchy:**
  1. Eyebrow: `IN MOTION & IN FRAME`
  2. H2: `Evenings at Thennan Cholai`
  3. 4 Reel Cards (`preload="none"`, poster image, play button overlay, duration & creator attribution):
     - `01-restaurant-tour.mp4` (`32s`, poster `Stills/night-tour.jpg`, `@thefoodiechefff`)
     - `02-dragon-chicken.mp4` (`36s`, poster `Stills/dragon-chicken.jpg`, `@thennancholai`)
     - `03-elaneer-payasam.mp4` (`28s`, poster `Stills/tent-lawn.jpg`, `@thennancholai`)
     - `04-betel-drink.mp4` (`18s`, poster `Stills/evening-refreshment.jpg`, `@thennancholai`)
  4. 3 Photo Highlights: `Web/05-garden-daylight.webp` (`16:9`), `Web/08-evening-palms.webp` (`4:3`), `Stills/wok.jpg` (`9:16` or `4:3` crop in gallery).
  5. CTA: `Open Full Photo & Video Gallery ->` (`/gallery`).
- **Background Treatment:** `#EFE9D8` (Warm Sand).
- **Desktop vs. Mobile:** Desktop 4-across reels; Mobile 2-column grid or horizontal snap carousel (`snap-x snap-mandatory`) so 9:16 reels remain large and legible.
- **Interaction & Motion:** Clicking play loads and plays video inline (or opens clean modal player); `preload="none"` prevents eager 55 MB download.

---

### Section 8: Reservation Call to Action
- **Purpose:** Convert interest into a simulated table or private tent booking preview.
- **Layout:** Full-width atmospheric banner (`py-20 md:py-28`) with centered `max-w-2xl` content.
- **Content Hierarchy:**
  1. Eyebrow (`#C89B54`): `TABLE & PRIVATE TENT RESERVATIONS`
  2. H2 (`#F9F6ED`): `Plan Your Evening Under the Palms`
  3. Supporting copy: *"Choose between our open-air garden lawn or a private tent pavilion. (Demonstration booking preview — live confirmation pending client setup.)"*
  4. Primary CTA (`#7A2E3A` or `#C89B54`): `Reserve a Table` → `/reserve`.
- **Asset Selection:** `Web/08-evening-palms.webp` (`1920×1440`) as subtle background with `#11261E/80` overlay.
- **Typography:** H2 `Cormorant Garamond` `36px–48px`; centered high-contrast ivory text.
- **Desktop vs. Mobile:** Centered single-column block on all viewports.
- **Interaction & Motion:** Button hover transition; direct route to `/reserve`.

---

### Section 9: Location & Contact
- **Purpose:** Show Coimbatore presence, entrance recognition, and clear placeholders for pending client contact details.
- **Layout:** 2-column split (`lg:grid-cols-12`): 6 columns entrance photograph, 6 columns location & contact card.
- **Content Hierarchy:**
  1. Eyebrow: `VISIT US`
  2. H2: `Coimbatore`
  3. Structured Info Rows (`lucide-react` icons):
     - **Location:** `Coimbatore, Tamil Nadu` (Exact street address *Pending Client Confirmation*)
     - **Hours:** *Pending Client Confirmation*
     - **Phone / WhatsApp:** *Pending Client Confirmation*
  4. External CTA: `View on Google Maps ->` (`https://www.google.com/maps/search/?api=1&query=Thennan%20Cholai%20Coimbatore&query_place_id=ChIJUY8mFQD3qDsRn8zwotZ7H-k`).
- **Asset Selection:** `Web/07-entrance.webp` (`1920×1281`, `3:2`) so guests recognise the entrance.
- **Background Treatment:** `#F9F6ED` (Warm Cream).
- **Desktop vs. Mobile:** Photo left / details right on desktop; stacked photo-first on mobile.
- **Interaction & Motion:** External link opens in new tab (`rel="noopener noreferrer"`).

---

### Section 10: Footer
- **Purpose:** Anchor the page with brand identity, navigation, social attribution, and transparent demo/rights notice.
- **Layout:** `#11261E` (Deep Canopy) 3-column grid (`Brand`, `Explore`, `Demo & Attribution Notice`) + bottom copyright/demo bar.
- **Content Hierarchy:**
  - Col 1: `Thennan Cholai` · `தென்னஞ்சோலை` · `Suvaiyin Sorgam` · `Coimbatore`
  - Col 2: Links to `Home`, `Digital Menu`, `Reserve a Table`, `Gallery`, `Contact`
  - Col 3: Instagram `@thennancholai` + explicit note: *"Website Demonstration Preview. Menu prices, contact details, and media/music permissions pending client confirmation."*
- **Desktop vs. Mobile:** 3-column grid on `md+`; cleanly stacked on mobile.

---

## 3. Content Gaps & Design Assumptions
| Item | Status | How Homepage Design Handles It |
| :--- | :--- | :--- |
| Official Logo | Pending Client Input | Clean typographic lockup (`Thennan Cholai` + `தென்னஞ்சோலை`). |
| Full Menu & Prices | Unknown | Showcases only 9 observed items/categories with explicit *"Pricing pending client confirmation"* note. |
| Street Address, Phone, WhatsApp, Hours | Unknown | Displays confirmed `Coimbatore` context + Google Maps Place ID link + explicit `Pending Client Confirmation` labels. |
| Tent Capacity & Booking Rules | Unknown | Reservation CTA & `/reserve` clearly labelled as a *Demonstration Booking Preview*. |
| Media & Music Permissions | Pending Client Input | Footer & Gallery retain creator handles (`@thennancholai`, `@thefoodiechefff`) and note pending clearance. |

