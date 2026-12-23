# Thennan Cholai (தென்னஞ்சோலை) — Repository Audit & Internet Research Dossier

**Prepared:** December 23, 2026  
**Workspace Root:** `D:\Projects\Websites\Thennan\`  
**Cloned Repository:** `D:\Projects\Websites\Thennan\Thennan-Cholai\` (`https://github.com/code-aarush/Thennan-Cholai`, branch `main`, commit `04d666a`)  
**Extracted Client Archive:** `D:\Projects\Websites\Thennan\Thennan_Cholai_Media\` (extracted from `Thennan_Cholai_Media.zip`)  
**Official Brand Logo:** `D:\Projects\Websites\Thennan\logo.jpg` (`447x447` JPEG)  
**External Internet Assets Directory:** `D:\Projects\Websites\Thennan\internet-assets\`  
**Anti-Slop Reference:** `https://github.com/miqdadbadjuber/anti-slop`

> This document sits **outside** the cloned GitHub repository so `Thennan-Cholai/` remains clean (`git status` untouched) while consolidating (1) a full technical, architectural, and anti-slop audit of your friend's codebase and (2) all publicly verifiable facts, menus, pricing, reviews, links, and media gathered from the internet for **Thennan Cholai**.

---

## Part 1 — Repository Audit: Tech Stack, System Design & Codebase Gaps

### 1.1 Current Workspace & Repository Status
- **Git state:** Single initial commit `04d666a` (`feat: initialise Thennan Cholai immersive website`), 79 files committed, branch `main` clean.
- **Dependencies:** `node_modules` is **not installed yet** locally (run `npm ci` inside `Thennan-Cholai/` before running `dev`, `lint`, `typecheck`, or `build`).
- **Media archive note:** `.gitignore`, `context.md`, and `public/media/README.md` reference `Thennan_Cholai_Media/` at repo root, which is gitignored and therefore absent from the cloned repo; web-optimised copies already live inside `public/media/` (`8` `.webp` photos, `5` `.jpg` stills, `4` `.mp4` videos totaling ~57.4 MB).

### 1.2 Tech Stack (`package.json`, `next.config.ts`, `tsconfig.json`)
| Layer | Package / Tool | Version / Configuration | Notes |
| :--- | :--- | :--- | :--- |
| Framework | `next` | `16.5.3` (App Router) | `next.config.ts` enables `cacheComponents: true`, `partialPrefetching: true`, and Turbopack CSS loader rule |
| UI Runtime | `react`, `react-dom` | `19.3.1` | Strict TypeScript (`tsconfig.json`, `strict: true`, `@/*` -> `./src/*`) |
| Styling | `tailwindcss`, `@tailwindcss/turbopack` | `4.3.3` | Tokens defined via `@theme inline` in `src/app/globals.css` |
| Animation | `gsap` (`ScrollTrigger`) | `^3.15.1` | Used in `HeroArrivalSection.tsx` and `GroveJourneySection.tsx` |
| Icons | `lucide-react` | `^1.94.0` | UI icons (`Sparkles`, `Trees`, `Tent`, `Utensils`, `Calendar`, etc.) |
| Fonts | `next/font/google` | Built-in | `Cormorant Garamond` (display), `Plus Jakarta Sans` (body), `Noto Sans Tamil` (Tamil script) |
| Linting | `eslint`, `eslint-config-next` | `^10`, `16.5.3` | Flat config (`eslint.config.mjs`) with Core Web Vitals + TypeScript presets |
| Backend / DB | None | Static frontend only | Simulated client-side `ReservationModal`; zero database, API routes, or form backend |

### 1.3 System Design & Component Architecture
The application currently implements a **single-route static editorial landing page** (`/`) structured as a 5-act narrative (`Enter the Grove`), wrapped in a global client-side `ReservationProvider`:

```text
RootLayout (Server Component — src/app/layout.tsx)
└── ReservationProvider ('use client' — React Context + ReservationModal)
    ├── Header ('use client' — fixed overlay/solid on scroll, IntersectionObserver active nav, scroll progress bar, MobileNav drawer)
    ├── Home (Server Component — src/app/page.tsx)
    │   ├── Act 01: HeroArrivalSection ('use client' — GSAP entrance/scrub, pointer parallax, 01-garden-at-night.webp, Reserve CTA)
    │   ├── Act 02: GroveJourneySection ('use client' — DemoWatermark, GSAP ScrollTrigger pinned Day->Dusk transition + Tent split)
    │   ├── Act 03: SpatialTableSection ('use client' — interactive tab selector, 3D hover tilt card, Dish Detail Modal)
    │   ├── Act 04: FireGallerySection ('use client' — horizontal drag/snap 9:16 reel strip, preload="none", 9:16 Video Lightbox)
    │   └── Act 05: InvitationSection ('use client' — Evening Palms CTA banner + Coimbatore location/entrance card & Maps link)
    └── Footer (Server Component — 3-column summary, anchor links, demo/rights disclaimers)
```

#### Data & Type Layer
- `src/types/`: Clean strict TypeScript interfaces (`restaurant.ts`, `menu.ts`, `media.ts`, `index.ts`).
- `src/data/`:
  - `restaurant.ts`: Stores `RESTAURANT_PROFILE`, `PRIMARY_NAV_LINKS`, `FOOTER_LINKS`. Leaves `streetAddress`, `phone`, `whatsappNumber`, `email`, `operatingHours`, and `logoUrl` as `null` pending client confirmation.
  - `menu.ts`: Defines `MENU_CATEGORIES` (4 categories) and `MENU_ITEMS` (9 signage/reel items with `priceInr: null`, `description: null`).
  - `media.ts`: Defines `MEDIA_ASSETS` (17 local files) and `GALLERY_ITEMS` (13 gallery descriptors).
- `src/hooks/`:
  - `usePointerParallax.ts` — `requestAnimationFrame`-throttled cursor offset (fine-pointer + reduced-motion safe).
  - `useReducedMotion.ts` — tracks `(prefers-reduced-motion: reduce)`.
  - `useScrollProgress.ts` — implemented, **currently unused** anywhere in `src/`.

#### Visual System (`src/app/globals.css` & `docs/DESIGN_SYSTEM.md`)
- Palette: Deep Forest `#18362B`, Deep Canopy `#11261E`, Cream `#F9F6ED`, Sand `#EFE9D8`, Burgundy `#7A2E3A`, Gold `#C89B54`, Charcoal `#1F2421`, Muted `#4E5953`, Veg `#2E6F40`.
- Radii & Rhythm: `4px` (`rounded-sm`) controls, `8px` (`rounded-lg`) media frames, `1px` `#DCD3BC` hairline dividers.

### 1.4 Codebase Issues, Spec Drift & Anti-Slop (`miqdadbadjuber/anti-slop`) Audit
1. **Documentation vs. Implementation Drift:**
   - `implementation_plan.md` still shows **Phase 3 (Homepage)** as `[ ] Pending`, whereas `README.md`, `context.md`, and `src/app/page.tsx` already have the 5-act homepage built.
   - `docs/MOTION_SYSTEM.md` and `docs/DECISIONS.md` state *"Zero external animation libraries... Framer Motion deferred"*, yet `gsap` (`^3.15.1`) is installed and powers `HeroArrivalSection` and `GroveJourneySection`.
   - `docs/ARCHITECTURE.md` and `docs/HOMEPAGE_DESIGN_SPEC.md` describe a 10-section homepage plus dedicated `/menu`, `/reserve`, `/gallery`, and `/contact` routes, whereas only `/` exists (`ReservationModal` handles booking and all nav links are `/#act-*` anchors).
   - **Broken Doc Link:** `README.md` and `CONTRIBUTING.md` reference `docs/TEAM_ONBOARDING.md`, which does not exist in `docs/`.
2. **Data-Separation & Dead-Code Violations:**
   - `SpatialTableSection.tsx` hardcodes its own local `SPOTLIGHTS` array instead of importing `MENU_ITEMS` from `src/data/menu.ts` (breaking `.agents/rules/frontend-quality.md`).
   - `GALLERY_ITEMS` in `src/data/media.ts` and `src/hooks/useScrollProgress.ts` are defined and exported but unused.
   - Starter template SVGs (`public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, `public/window.svg`) remain in `public/`.
   - No real inquiry submission backend or static form integration (Formspree/Web3Forms/EmailJS/mailto/WhatsApp deep-link): `ReservationModal` only sets local React `submitted` state (`setSubmitted(true)`).
3. **`miqdadbadjuber/anti-slop` Alignment Observations:**
   - **What already passes:** Honest `null` placeholders instead of fake reviews/prices, real client photography instead of stock/AI imagery, bespoke forest/cream/gold/burgundy palette instead of generic blue-purple gradients, explicit `DESIGN_SYSTEM.md` direction.
   - **Anti-slop tells to clean up in the next build phase:**
     - **Pill badge + Sparkles icon above Hero H1** (`HeroArrivalSection.tsx` lines 178–186: `<Sparkles />` inside a `backdrop-blur-xs` pill above `<h1>` — directly flagged by `antislop-ui` R-09). `<Sparkles />` also appears in `SpatialTableSection.tsx`.
     - **Glassmorphism dose cap exceeded (`antislop-ui` R-10):** `backdrop-blur-*` appears across 5 components (`Header`, `HeroArrivalSection`, `SpatialTableSection`, `FireGallerySection`, `ReservationModal`) instead of being capped at 1–2 intentional surfaces.
     - **Generic AI copy cadence (`antislop-copywriting`):** Phrases like *"Step beneath the coconut palms..."*, *"Where Coconut Groves Meet South Indian Hospitality"*, *"Crafted Evenings..."*, and *"captured moments"* can be rewritten with specific local Coimbatore/Kongunadu dining facts (e.g., 100% cold-pressed chekku oil, Nallampatti specialties, private lawn tents, Chinnamettupalayam Pirivu).
     - **Unwired / Demo-only actions:** All menu pricing, address, phone, and hours were `null` even though public listings exist; `ReservationModal` has no real WhatsApp/inquiry dispatch option yet.
   - *Note:* `anti-slop` is not yet installed in the repo (`Thennan-Cholai/AGENTS.md` has Next.js rules, no `antislop` pointer). It can be installed cleanly before rebuilding UI via `agy plugin install https://github.com/miqdadbadjuber/anti-slop` or `npx antislop-ai`.

---

## Part 2 — Verified Business Intelligence on Thennan Cholai

Every field that was previously marked `UNKNOWN / PENDING CLIENT INPUT` in `Thennan-Cholai/context.md` and `docs/CONTENT_REQUIREMENTS.md` was cross-checked across Google Maps, Swiggy Dineout, District (Zomato), Justdial, Wheree, Reddit (`r/Coimbatore`), YouTube, and Indian corporate registries (RoC / ZaubaCorp / Tofler).

### 2.1 Brand Identity & Corporate Registration
| Field | Verified Value | Source(s) |
| :--- | :--- | :--- |
| Brand / Display Name | **Thennan Cholai** (`தென்னஞ்சோலை` / *Thennan Cholai Restaurant* / *ThennanCholai Kitchen*) | Google Maps, District, Swiggy, Storefront signage |
| Tagline | **Suvaiyin Sorgam** (`சுவையின் சொர்கம்`) | Storefront signage (`07-entrance.webp`), Bar Menu cover |
| Cuisine Positioning | South Indian, Kongunadu / Nallampatti village-style, Indian, North Indian, Indo-Chinese, Kerala (Veg & Non-Veg) | Storefront (`சைவம் & அசைவம்`), District, Swiggy, Menus |
| Legal Company Name | **THENNANCHOLAI HOTEL PRIVATE LIMITED** | ZaubaCorp / RoC Coimbatore (`U56104TZ2025PTC034660`) |
| CIN / Reg. Number | `U56104TZ2025PTC034660` (Reg. No. `34660`, RoC Coimbatore) | ZaubaCorp, Tofler |
| Date of Incorporation | **08 May 2025** (Status: Active; Non-govt Private Company) | ZaubaCorp |
| Share Capital | Authorized: ₹15,00,000 | Paid-up: ₹5,00,000 | ZaubaCorp |
| Directors / Key Management | **Gopal Karthik**, **Ramalingaappasamy Vijayraj**, **Akshya Ramesh Abinaya** | Tofler (`search_web` verified) |
| Official Logo | **Two coconut palms emblem + serif "Thennan Cholai / SUVAIYIN SORGAM"** (gold/cream palette) | Observed on storefront plaque & District Bar Menu cover (`district-bar-menu-2.webp`) |
| Associated Club / Bar Branding | **Ribu Social Welfare Club** (co-branded on Liquor Menu cover alongside Thennan Cholai) | District Menu Catalog (`district-bar-menu-2.webp`) |
| Storefront Kiosk Banner | **Kulir — Coming Soon** (visible at entrance counter) | Storefront photos (`07-entrance.webp`, `01-gmaps-storefront.jpg`) |

### 2.2 Location, Contact, Coordinates & Hours
| Field | Verified Value | Source(s) & Discrepancy Notes |
| :--- | :--- | :--- |
| Full Street Address | **No. 6, Oor Gounder Thottam, Velappanaickanpudur, Saravanampatti to Thudiyalur Road, Chinnavedampatti (Ward 42), Coimbatore, Tamil Nadu** | District, Swiggy, ZaubaCorp, Google Maps |
| Landmark / Locality | **Chinnamettupalayam Pirivu**, Chinnavedampatti / Saravanampatti | Google Maps |
| PIN Code | **`641049`** (Swiggy Dineout & ZaubaCorp/RoC) / **`641029`** (Google Maps & Justdial) | Confirm preferred postal code (`641049` vs `641029`) with client |
| Plus Code | `3XMF+93 Coimbatore, Tamil Nadu` | Google Maps |
| GPS Coordinates | `11.0834743, 76.9726566` (Google Maps) · `11.083306, 76.9724686` (District) · `11.082496, 76.972470` (Swiggy) | Google Maps / District / Swiggy |
| Google Maps Place ID | `ChIJUY8mFQD3qDsRn8zwotZ7H-k` | Google Maps |
| Phone Number | **`+91 93637 72939`** (`093637 72939`) | Verified identically on Google Maps, Swiggy Dineout, and District |
| Website on Google Maps | **None listed** (`Add website` button currently shown) | Google Maps |
| Operating Hours | **11:00 AM – 11:00 PM daily** (Google Maps & Swiggy Dineout; District lists **12:30 PM – 10:30 PM**) | Confirm lunch/dinner vs. tiffin timing with client |
| Happy Hours | **7:00 PM – 10:30 PM daily** | Listed on Google Maps |
| Average Cost for Two | **₹500 for two** (District) / **₹600 for two** (Swiggy Dineout) | Google Maps reviews cite ₹200–₹400 and ₹400–₹600 per person (₹2,000+ for group/bar visits) |

### 2.3 Amenities, Seating Zones & Event Capabilities
- **Seating Formats:**
  - **Private Tent Pavilions:** Illuminated white & tan canvas A-frame tents on concrete plinths with woven bamboo side screens, ceiling fans, power outlets, and plastic/wood-finish 4-seater to 8+ group tables (`02-swiggy-ambience-2.jpg`, `05-swiggy-ambience-5.jpg`).
  - **Open-Air Coconut Grove Lawn:** Central green lawn with palm trees, walkway lighting, outdoor tables, and ride-on kids' toy cars (`05-garden-daylight.webp`, `01-garden-at-night.webp`).
  - **Covered Reception / Veranda Area:** Indoor/semi-open counter & table seating at the main building (`02-gmaps-night-entrance.jpg`).
- **Confirmed Facilities:**
  - **Free, ample parking lot** (Google Maps & Swiggy Dineout `"Parking available"`, Kanna review).
  - **Wheelchair-accessible entrance & seating** (Google Maps Accessibility attributes).
  - **Quiet, family-friendly noise level** (`Quiet, easy to talk`, wait time typically up to 10 min per Google Maps).
  - **Vegetarian dishes clearly labelled** (Google Maps attribute).
  - **Outdoor Event / Projector Screen Wall:** Large white projection wall at the far end of the lawn shown actively hosting a **"Welcome ... DOCTORS"** evening gathering (`08-evening-palms.webp`), proving private/corporate/community group event hosting capability — ideal for a dedicated **Events / Private Tent / Catering Inquiry** form on the website.
  - **Kitchen Quality Commitment (printed on menu):** `100% COLD-PRESSED CHEKKU OIL | NO ARTIFICIAL COLOURS | NO PRESERVATIVES`.

### 2.4 Ratings, Customer Reviews & Popular Dishes
| Platform | Rating | Review / Rating Count | Observed Highlights |
| :--- | :--- | :--- | :--- |
| **Google Maps** | **4.3 / 5** | **1,207 reviews** (`5★: 800`, `4★: 213`, `3★: 52`, `2★: 31`, `1★: 111`) | Strong rating volume since mid-2025 opening |
| **District (Zomato)** | **4.0 / 5** | **26 ratings** (2 text reviews) | Divakar (5★): *"Nallampati dishes was excellent"*; Kanna (5★): *"quick service... comfortable parking area, nice ambience"* |
| **Justdial / Directories** | **4.2–4.3 / 5** | Over 1,000 combined directory mentions | Family casual dining, biryani & Kongu specials |
| **Swiggy Dineout** | `--` | `"Too few ratings"` (newly updated Dec 2026) | Active Dineout booking & SwiggyPay (20% DineCash nudge) |

- **Google Maps Top 10 Review Topic Mentions:** `parotta` (35), `Japanese chicken` (26), `biryani` (13), `nallampatti chicken rice` (10), `elaneer payasam` (9), `kari dosa` (9), `nei podi kozhi` (6), `nool parotta` (5), `authentic kongu taste` (4), `brownie with ice cream` (3).
- **Selected Verbatim Customer Feedback:**
  - *Mahesh Ramachandran (Google, 5★):* Praised delicious food, impeccable service, and *"unique tent-like dining areas, especially at night."*
  - *sunder s.m (Google, 5★):* Highlighted attentive staff member **Murugesan** for polite service, signature dish recommendations, and hot food.
  - *Neeraj Prakash (Google, 4★):* Liked **Nei Podi Kozhi**, **Chicken & Mutton Curry Dosa**, **Nallampatti Chicken Rice**, **lemon & panneer Goli Soda**, and the tent setup; noted **Japan Chicken** felt overly sweet and **Chicken Thool Parotta** portion felt small.
  - *Google Summary Snippets:* Praised wide food variety, quick service, and parking; also flagged occasional complaints about small portions/price value and slow service during peak weekend rush.
  - *Reddit (`r/Coimbatore`):* `u/Nirmal00001` and `u/Ok_Phrase_374` praised it as a favorite family dinner spot loved by kids; `u/Fearless-Bluejay4380` rated the food `"meh"`.

### 2.5 Online Presence, Listing URLs & Social / Video Links
| Platform | Canonical URL / Handle | Access & Content Status |
| :--- | :--- | :--- |
| **Google Maps** | [Thennan Cholai (Place ID `ChIJUY8mFQD3qDsRn8zwotZ7H-k`)](https://www.google.com/maps/place/Thennan+Cholai/@11.0834743,76.9726566,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba8f70015268f51:0xe91f7bd6a2f0cc9f!8m2!3d11.0834743!4d76.9726566!16s%2Fg%2F11xcn9fhyf) | Public (`251 Photos`, Street View, hours, reviews) |
| **Swiggy Dineout** | [ThennanCholai Kitchen Dineout](https://www.swiggy.com/restaurants/coimbatore/saravanampatti/thennancholai-kitchen-1194576/dineout) | Public (Photos, 4-page Menu, Amenities, Table Booking) |
| **Swiggy Dineout Photos & Menu** | [Photos](https://www.swiggy.com/restaurants/coimbatore/chinnavedampatti/thennancholai-kitchen-1194576/dineout/photos) · [Menu](https://www.swiggy.com/restaurants/coimbatore/chinnavedampatti/thennancholai-kitchen-1194576/dineout/menu) | Public (9 gallery photos, 4 menu pages) |
| **Swiggy Order Online** | [Swiggy Delivery Menu (`rest1194576`)](https://www.swiggy.com/city/coimbatore/thennancholai-kitchen-thottam-chinnavedampatti-rest1194576) | Delivery active (search indexed items like Idli ₹70, Japan Chicken ₹345, Nallampatti Mutton ₹435) |
| **District (Zomato)** | [Thennan Cholai on District](https://www.district.in/dining/coimbatore/thennan-cholai-saravanampatty) | Public (Food/Beverages/Bar menus, ₹500 for two, offers, reviews) |
| **Justdial** | [Thennan Cholai Restaurant Chinnavedampatti](https://www.justdial.com/Coimbatore/Thennan-Cholai-Restaurant-Chinnavedampatti/0422PX422-X422-250615125041-F3P4_BZDET) | Listed directory profile |
| **Wheree** | [thennan-cholai.wheree.com](https://thennan-cholai.wheree.com/) | Listed directory summary (HTTP 403 to automated HTTP client) |
| **ZaubaCorp / Tofler** | [ZaubaCorp](https://www.zaubacorp.com/THENNANCHOLAI-HOTEL-PRIVATE-LIMITED-U56104TZ2025PTC034660) · [Tofler](https://www.tofler.in/thennancholai-hotel-private-limited/company/U56104TZ2025PTC034660) | Public corporate records (`U56104TZ2025PTC034660`) |
| **Instagram** | `@thennancholai` (`https://www.instagram.com/thennancholai/`) | Login-walled for unauthenticated browsers; 3 official reels + 1 `@thefoodiechefff` reel already in repo `public/media/videos/` |
| **Reddit (`r/Coimbatore`)** | [Family dinner discussion thread](https://www.reddit.com/r/Coimbatore/comments/1my07gz/hows_the_food_in_thennan_cholai_in_saravanampatti/) | Public thread (`5` visible comments) |
| **YouTube Short #1** | [Authentic Kongunadu Feast at Thennan Cholai Hotel (`uU1eUtdj0gM`)](https://www.youtube.com/shorts/uU1eUtdj0gM) | Trip Partners (`@trippartners`) · 60s · Jun 28, 2025 |
| **YouTube Vlog #2** | [Living a week in Coimbatore Vlog — Thennan Cholai (`1hbvpZyc8ug`)](https://www.youtube.com/watch?v=1hbvpZyc8ug) | Priyanka's Journey (`@PriyankasJourney`) · 10m 35s · Oct 31, 2025 |
| **YouTube Short #3** | [New kongu style hut restaurant thennan cholai (`szx3iz628vc`)](https://www.youtube.com/shorts/szx3iz628vc) | Thefoodiechef (`@thefoodiechefff`) · 32s · Jun 8, 2025 |
| **YouTube Short #4** | [#thennan cholai restaurant, chinnavedampatti (`Qn0alZgsemw`)](https://www.youtube.com/shorts/Qn0alZgsemw) | Tamil Nila Kolangal (`@Tamilnilakolangal`) · 27s · Jul 22, 2025 |

---

## Part 3 — Complete Menu & Pricing Catalog

Transcribed directly from the official 4-page food menu cards (`Swiggy Dineout` uploaded `2026-12-17` & `District` dining catalog), the `Sips & Coolers` beverage poster, and the `Ribu Social Welfare Club` bar menu on District. *(Menu spelling preserved where printed, e.g., `Panner`, `Varities`, `Nallapatti`, `omlette`, `Biriyani`.)*

> **Kitchen Quality Pledge (Printed on Menu Card):** `100% COLD-PRESSED CHEKKU OIL | NO ARTIFICIAL COLOURS | NO PRESERVATIVES`

### 3.1 Soups
| Dish | Price (INR) | Printed Description |
| :--- | :--- | :--- |
| Veg / Chicken Manchow Soup | ₹120 / ₹140 | Fresh veggies or tender chicken in a spicy Indo-Chinese broth, topped with crispy noodles. |
| Veg / Chicken Sweetcorn Soup | ₹120 / ₹140 | Fresh vegetables or tender chicken simmered with sweet corn in a smooth, comforting broth. |

### 3.2 Veg Starters
| Dish | Price (INR) | Printed Description |
| :--- | :--- | :--- |
| Milagu 'n Uppu Babycorn | ₹220 | Crunchy babycorn flavoured with milagu & uppu. |
| Cocktail Paneer | ₹250 | Soft paneer tossed in peppery South Indian spices. |
| Japan Paneer | ₹250 | Paneer glazed with savoury Japanese flavours. |
| Gobi / Babycorn / Paneer 65 *(printed: Panner)* | ₹150 / ₹170 / ₹210 | Fiery gobi or Babycorn or Paneer with a classic 65 kick. |
| Mushroom / Gobi Manchurian | ₹240 / ₹220 | Juicy mushroom or gobi coated in flavourful Manchurian spices. |

### 3.3 Non-Veg Starters
| Dish | Price (INR) | Printed Description |
| :--- | :--- | :--- |
| Nallampatti Chicken / Naatukozhi / Mutton | ₹235 / ₹275 / ₹320 | Rustic Nallampatti-style chicken, naatukozhi, mutton or egg with bold village flavours. |
| Pallipalayam Chicken | ₹230 | A bold Kongu-style chicken with authentic Pallipalayam flavours. |
| Chicken 65 Lollipop (4 PCS) | ₹220 | Crispy chicken lollipops tossed in flavourful spices. |
| Chilly Chicken | ₹250 | Chicken or egg stir-fried with chillies and savoury spices. |
| Nei Podi Kozhi | ₹250 | Juicy chicken tossed in aromatic ghee and spicy podi. |
| Japan Chicken | ₹270 | Japanese-style chicken bursting with umami-rich flavors. |
| Chicken Manchurian | ₹250 | A classic Indo-Chinese favorite with bold, savory flavors. |
| Kari Chukka | ₹295 | A dry-style mutton delicacy packed with bold Chettinad flavors. |
| Hot Pepper Chicken | ₹240 | Wok-tossed chicken infused with the heat of black pepper. |
| Kerala Chicken | ₹270 | Kerala-style chicken packed with rich Malabar flavors. |

### 3.4 Egg Varieties
| Dish | Price (INR) | Printed Description |
| :--- | :--- | :--- |
| Nallampatti Egg | ₹150 | Traditional country-style egg masala with bold flavors. |
| Egg Poriyal | ₹80 | Homestyle egg poriyal packed with rustic flavors. |
| Chinna Vengaya Omelette *(printed: omlette)* | ₹75 | Soft and savory omelette packed with the goodness of shallots. |
| Chilli Egg | ₹180 | Crunchy fried eggs glazed in a fiery chilli sauce. |
| Kuzhambu Kalaki | ₹45 | Creamy kalaki infused with spicy South Indian gravy. |
| Made-to-Order Eggs | *Not printed* | Freshly prepared your way — Omelette, Podimas, Half Boil, Kalakki, Boiled, or Fried. |

### 3.5 Tikka & Tandoor
| Dish | Price (INR) | Printed Description |
| :--- | :--- | :--- |
| Mushroom / Paneer Tikka | ₹180 / ₹190 | Mushrooms or paneer marinated in aromatic spices and grilled to perfection. |
| Hariyali Paneer Tikka *(printed: Panner)* | ₹210 | Paneer marinated in a vibrant blend of mint, coriander, and spices. |
| Chicken Tikka | ₹260 | Tender chicken marinated in spices and grilled to perfection. |
| Chicken Hariyali Tikka | ₹280 | Tender chicken marinated in mint, coriander, and aromatic spices. |
| Peri Peri Chicken Tikka *(listed twice on menu)* | ₹280 | A fiery fusion of peri peri heat and tandoori goodness. |
| Classic / Peri Peri / Pepper Fry / Tamki Tandoori Chicken (Half) | ₹320 / ₹340 / ₹340 / ₹340 | Half chicken marinated in your choice of signature spices and tandoor-grilled to perfection. |

### 3.6 Indian Breads
| Dish | Price (INR) | Printed Description |
| :--- | :--- | :--- |
| Naan Bread (Plain, Butter, Garlic) | ₹60 / ₹70 / ₹80 | Freshly baked naan with your choice of plain, butter, or garlic. |
| Rotti (Plain, Butter) | ₹50 / ₹60 | Traditional Indian flatbread, freshly baked and buttery. |
| Lacha Parata (Plain, Butter) | ₹80 / ₹95 | Handcrafted lached paratha cooked to golden perfection. |
| Kulcha (Plain, Butter) | ₹70 / ₹80 | Soft and fluffy kulcha baked fresh in the tandoor. |
| Pulka (Plain, Butter) | ₹30 / ₹40 | Light and fluffy phulka cooked fresh and served warm. |
| Parotta | ₹45 | A South Indian favorite with soft, buttery layers. |
| Chapatti | ₹45 | A wholesome Indian bread, light and comforting. |

### 3.7 Gravy
| Dish | Price (INR) | Printed Description |
| :--- | :--- | :--- |
| Butter Chicken Masala | ₹260 | Tender chicken simmered in a rich, creamy tomato-butter gravy. |
| Chicken Tikka Masala | ₹280 | Tender tandoori chicken in a bold and aromatic masala curry. |
| Kadai Chicken Gravy | ₹260 | Juicy chicken simmered in a bold and aromatic kadai gravy. |
| Chettinad Chicken Gravy | ₹265 | Tender chicken cooked in a spicy Chettinad-style masala. |
| Kadai Vegetable Gravy | ₹210 | Mixed vegetables tossed in a fragrant, spice-rich gravy. |
| Paneer Butter Masala *(printed: Panner)* | ₹230 | Soft paneer simmered in a rich, creamy tomato-butter gravy. |
| Paneer Tikka Masala *(printed: Panner)* | ₹260 | Smoky paneer tikka cooked in a creamy tomato-based sauce. |

### 3.8 Main Course (Biryani, Nallampatti Rice & Combos)
| Dish | Price (INR) | Printed Description |
| :--- | :--- | :--- |
| Chicken Biriyani | ₹275 | Aromatic, flavorful, and perfectly spiced chicken biryani. |
| Nallampatti Rice Chicken | ₹240 | A rustic village-style rice dish topped with flavorful chicken. |
| Nallampatti Rice Mutton *(printed: Nallapatti)* | ₹330 | A rustic village-style rice dish topped with tender mutton. |
| Thengapal Satham with Chicken Curry | ₹230 | Creamy coconut milk rice complemented by spicy chicken curry. |
| Thengapal Satham with Mutton Curry | ₹250 | Creamy coconut milk rice complemented by slow-cooked mutton curry. |
| Curd Rice With Potato Fry | ₹180 | Smooth yogurt rice complemented by crispy, spiced potatoes. |
| Curd Rice & Nallampatti Chicken Combo | ₹220 | Traditional curd rice complemented by authentic Nallampatti chicken. |

### 3.9 Fried Rice & Noodles
| Dish | Price (INR) | Printed Description |
| :--- | :--- | :--- |
| Veg Fried Rice / Schezwan Veg Fried Rice | ₹175 / ₹190 | Blend of rice, vegetables, and aromatic or Schezwan spices. |
| Egg Fried Rice / Schezwan Egg Fried Rice | ₹195 / ₹210 | Indo-Chinese egg fried rice (classic / Schezwan). |
| Chicken Fried Rice / Schezwan Chicken Fried Rice | ₹215 / ₹230 | Classic or spicy Schezwan chicken fried rice. |
| Veg Noodles / Schezwan Veg Noodles | ₹180 / ₹200 | Stir-fried noodles with fresh veggies (classic / Schezwan). |
| Egg Noodles / Schezwan Egg Noodles | ₹200 / ₹220 | Flavorful noodles tossed with eggs and spices / Schezwan sauce. |
| Chicken Noodles / Schezwan Chicken Noodles | ₹220 / ₹240 | Noodles tossed with tender chicken and aromatics / Schezwan kick. |

### 3.10 Desserts, Beverages & Coolers
- **Printed Menu Card (`swiggy-menu-page-1.jpg`):**
  - `Brownie` (₹100), `Brownie With Ice Cream` (₹170), `Choice Of Ice Cream (2 Scoop)` (₹170/₹180)
  - `Fresh Lime Soda (Sweet / Salt)` (₹60), `Fresh Lime Juice` (₹50), `Goli Soda` (₹40)
  - `Mango Mojito` (₹99), `Lemon Mint Mojito` (₹99), `Blue Mojito` (₹99), `Strawberry Mojito` (₹99), `Black Currant Mojito` (₹99)
- **`Sips & Coolers` Beverage Poster (`district-beverages-menu-1.webp`, prices not printed):**
  - **Milkshakes:** Dates, Blueberry, Strawberry, Cold Coffee, Oreo, KitKat, Butterscotch, Vanilla, Chocolate
  - **Mocktails:** Lime Mint Cooler, Litchi Blast, Spicy Guava
  - **Mojitos:** Lime Mint, Mango, Blue, Blackcurrant, Strawberry
  - **Sodas:** Fresh Lime Soda, Fresh Lime Juice, Masala Soda, Spicy Chilli Munch, Nanari Soda

### 3.11 Bar / Club Menu (`Ribu Social Welfare Club`, `district-bar-menu-1.webp`)
*(Optional / verify with client whether the restaurant website should showcase bar offerings or keep the main site strictly family-dining focused.)*
- **Beer:** Camel Premium Lager 500ml (₹550), Druk Premium Lager 500ml (₹450), King Fisher Strong (₹300), King Fisher Premium (₹300), King Fisher Ultra Max (₹350), British Empire Ultra-Premium 325ml (₹180), British Empire Strong 500ml (₹250), Godfather Super Strong (₹300).
- **Whisky (30ml):** Domestic ₹125–₹250 (1848, Signature Rare, Royal Challenge, 100 Pipers); Imported ₹380–₹500 (Jim Beam Black/Orange, Jack Daniel No.7, Teacher's Highland Cream, Johnnie Walker Black Label).
- **Brandy (30ml):** Domestic ₹125 (Morpheus XO, Hollandas VSOP, Mansion House, Louis Vernant XO); Imported: Hennessy VSOP Cognac (₹1200).
- **Rum (30ml):** Bacardi Limon/Black (₹125), Old Monk Gold Reserve/Limon (₹125).
- **Vodka (30ml):** Juno Pure / Superior Pink / Magic Moments Chocolate (₹125); Absolut Citron (₹250).
- **Gin (30ml):** Hichki Gin (₹125), Jaisalmer Craft Indian Gin (₹250).
- **Wine (150ml):** Sula Vineyards Shiraz Cabernet (₹510).

### 3.12 Additional Items Observed Outside the 4-Page Card
- **Storefront Signage & Reels (already in repo):** `Meals` (Banana Leaf), `Dragon Chicken`, `Elaneer Payasam`, `Betel Drink`, `Fresh Juice`, `Falooda`.
- **Google Maps Reviews & Swiggy Delivery Indexed Items:** `Idli (2 pcs)` (₹70 on Swiggy), `Chettinad Chicken Rice` (₹325 on Swiggy), `Veg Nallampatti Rice`, `Nallampatti Mutton` (₹435 delivery), `Japan Chicken` (₹345 delivery), `Japan Paneer` (₹299 delivery), `Chicken Lollipop 65` (₹299 delivery), `Kari Dosa` (Mutton & Chicken Curry Dosa), `Nool Parotta`, `Chicken Thool Parotta`, `Panneer Goli Soda`. *(Note: Swiggy online-delivery prices include packaging/aggregator markups and are higher than the dine-in printed card.)*

---

## Part 4 — Media Assets Inventory (Repo vs. Newly Collected Internet Assets)

### 4.1 Extracted Archive (`Thennan_Cholai_Media/`) & Official Logo (`logo.jpg`)
- **Extracted from `Thennan_Cholai_Media.zip` to `D:\Projects\Websites\Thennan\Thennan_Cholai_Media\`:**
  - `Originals/` (8 full-res `.jpg` photos, 369 KB to 10.96 MB)
  - `Web/` (8 `.webp` counterparts — exact byte-for-byte match with `Thennan-Cholai/public/media/photos/`)
  - `Stills/` (5 vertical 9:16 `.jpg` reel frames — exact match with `Thennan-Cholai/public/media/stills/`)
  - `Videos/` (4 vertical 9:16 `.mp4` Instagram reels, ~55.9 MB total — exact match with `Thennan-Cholai/public/media/videos/`)
  - `Source.txt` & `Gallery.html` (original Google Maps photo URLs, Instagram reel URLs `DKoEfO4TLSY`, `DgzvRcnxxuR`, `DSPU-3Wkc6Q`, `DQ6ajbpkbtk`, and client permission reminder)
- **Official Logo (`D:\Projects\Websites\Thennan\logo.jpg`, `447x447` JPEG):**
  - Depicts two cream coconut palm trees beside a serif **"Thennan Cholai"** wordmark and **"SUVAIYIN SORGAM"** subtitle framed inside a Tamil kolam-inspired dotted loop border.
  - **Actual Brand Colors Sampled from `logo.jpg`:** Terracotta / Deep Rust background (`#80210D`), Warm Saffron / Amber wordmark (`#EA9044` / `#E68C40`), Warm Cream palms, subtitle & border (`#FFE8C2`).
  - *Design Note:* The official logo and the printed menu cards (`#E87E2E`-style amber headers on deep dark-brown/rust) differ from the repo's provisional `DESIGN_SYSTEM.md` (`#18362B` forest green + `#7A2E3A` burgundy). In the next phase, we can either preserve the friend's Forest/Gold/Cream direction or harmonize the brand palette around the official logo (`#80210D` / `#EA9044` / `#FFE8C2`) + coconut-grove deep green.

### 4.2 Already Inside Repository (`Thennan-Cholai/public/media/`)
- **8 Photos (`.webp`):** `01-garden-at-night` (1920x1440), `02-banana-leaf-meal` (1920x1363), `03-tent-dining` (1200x1600), `04-curry` (1518x1365), `05-garden-daylight` (1920x1080), `06-tent-view` (1920x1281), `07-entrance` (1920x1281), `08-evening-palms` (1920x1440).
- **5 Reel Stills (`.jpg`):** `dragon-chicken`, `evening-refreshment`, `night-tour`, `tent-lawn` (720x1280), `wok`.
- **4 Vertical 9:16 Reels (`.mp4`, ~54.2 MB total):** `01-restaurant-tour.mp4` (32s, `@thefoodiechefff`), `02-dragon-chicken.mp4` (36s, `@thennancholai`), `03-elaneer-payasam.mp4` (28s, `@thennancholai`), `04-betel-drink.mp4` (18s, `@thennancholai`).

### 4.3 Newly Gathered Assets (`D:\Projects\Websites\Thennan\internet-assets\`)
All 29 files below were downloaded outside the repo so we can review and selectively optimize/copy only what we adopt into `Thennan-Cholai/public/media/`:

#### New & Unique Restaurant / Food Photos (`photos/`)
| Relative Path (`internet-assets/`) | Resolution & Format | Description & Website Utility |
| :--- | :--- | :--- |
| `photos/district/01-district-featured-1.webp` | `3600x2401` WEBP | **NEW — High-res golden-hour wide shot** of full lawn, palm trees, tent rows, and outdoor projector wall |
| `photos/district/02-district-featured-2.webp` | `1126x778` WEBP | **NEW — Front view** of double-table private tent pavilion with bamboo screens |
| `photos/google-maps/01-gmaps-storefront.jpg` | `1024x768` JPEG | **NEW — Close-up daytime signage** showing coconut palm logo plaque & Tamil header |
| `photos/google-maps/02-gmaps-night-entrance.jpg` | `982x1200` JPEG | **NEW — Illuminated night storefront** with glowing Tamil LED sign, reception counter & veranda tables |
| `photos/swiggy/01-swiggy-ambience-1.jpg` | `1200x800` JPEG | **NEW — Tent interior table setup** with fresh banana leaves, steel tumblers & printed menu on table |
| `photos/swiggy/03-swiggy-ambience-3.jpg` | `1200x800` JPEG | **NEW — Bright sunny lawn angle** showcasing white tent pavilions & garden walkway |
| `photos/swiggy/04-swiggy-ambience-4.jpg` | `1500x1000` JPEG | **NEW — Dusk row of tent pavilions** beneath coconut palms with timber entrance wall |
| `photos/swiggy/05-swiggy-ambience-5.jpg` | `1200x800` JPEG | **NEW — Group dining tent interior** set for 8+ guests with banana leaves |
| `photos/swiggy/07-swiggy-food-2.jpg` | `1200x800` JPEG | **NEW — Crispy Indo-Chinese starter** plated in celadon dish |
| `photos/swiggy/08-swiggy-food-3.jpg` | `1500x1000` JPEG | **NEW — Pallipalayam / Nallampatti chicken** in hammered copper bowl with red chillies & curry leaves |
| `photos/swiggy/02-swiggy-ambience-2.jpg` | `1500x1000` JPEG | Crop/landscape variant of `03-tent-dining` (night tent pavilion) |
| `photos/swiggy/06-swiggy-food-1.jpg` | `1500x1000` JPEG | Crop variant of `02-banana-leaf-meal` |
| `photos/swiggy/09-swiggy-food-4.jpg` | `1500x1000` JPEG | Crop variant of `04-curry` |
| `photos/district/03-district-featured-3.webp` | `1280x853` WEBP | Variant of `08-swiggy-food-3.jpg` |

#### Official Printed Menu Cards & Brand Graphics (`menu-cards/`)
- `menu-cards/district/district-food-menu-1.jpg` (`2380x1684` JPEG) — Soups, Veg Starters, Non-Veg Starters, Egg Varieties
- `menu-cards/district/district-food-menu-2.webp` (`2380x1684` WEBP) — Tikka, Indian Breads, Gravy
- `menu-cards/district/district-food-menu-4.webp` (`2380x1684` WEBP) — Fried Rice, Main Course, Noodles
- `menu-cards/district/district-food-menu-3.jpg` (`573x900` JPEG) + `menu-cards/swiggy/swiggy-menu-page-1.jpg` (`1130x800` JPEG, complete full-width Desserts + Mojitos + Chekku Oil pledge)
- `menu-cards/swiggy/swiggy-menu-page-2..4.jpg` (`1130x800` JPEG) — Swiggy copies of the 3 main food spreads
- `menu-cards/district/district-beverages-menu-1.webp` (`850x912` WEBP) — *Sips & Coolers* poster
- `menu-cards/district/district-bar-menu-1.webp` (`2380x1684` WEBP) — *Liquor Menu*
- `menu-cards/district/district-bar-menu-2.webp` (`2380x1684` WEBP) — **Official Gold/Cream Logo Graphic** (`Thennan Cholai — SUVAIYIN SORGAM` + `Ribu Social Welfare Club`)

#### YouTube Video Thumbnails (`video-thumbnails/youtube/`)
- `szx3iz628vc.jpg` (`1280x720`) — `@thefoodiechefff` Shorts thumbnail
- `uU1eUtdj0gM.jpg` (`1280x720`) — `@trippartners` Kongunadu Feast Shorts thumbnail
- `Qn0alZgsemw.jpg` (`1280x720`) — `@Tamilnilakolangal` Shorts thumbnail
- `1hbvpZyc8ug.webp` (`336x188`) — `@PriyankasJourney` full 10m35s Coimbatore vlog thumbnail

---

## Part 5 — Recommendations & Next Decisions

1. **Populate Real Restaurant Data:** Update `src/data/restaurant.ts` and `src/data/menu.ts` with the verified address, coordinates, phone (`+91 93637 72939`), hours (`11:00 AM – 11:00 PM`), `100% Cold-Pressed Chekku Oil` pledge, and the full categorized menu + dine-in prices.
2. **Confirm 4 Pending Client Decisions Before Launch:**
   - Preferred PIN code (`641049` vs `641029`).
   - Whether to display the **Ribu Social Welfare Club** / bar menu or keep the website strictly family dining.
   - Official WhatsApp / email destination for the **Business & Inquiry Forms** (Table/Private Tent booking, Private/Corporate Lawn Events & Projector Screen bookings, Catering inquiries — static frontend via Formspree / Web3Forms / WhatsApp prefilled URL + `mailto:` fallback).
   - Media/music permissions for existing reels & photography (and extracting/creating a crisp vector `.svg` logo from the official palm-tree mark).
3. **Architecture & Anti-Slop Cleanup:**
   - Decide between keeping the 5-act landing page or expanding to multi-page routes (`/menu`, `/reserve`, `/events`, `/gallery`, `/contact`) to match `docs/ARCHITECTURE.md`.
   - Connect `SpatialTableSection` directly to `src/data/menu.ts`, remove unused starter SVGs and dead hooks, and install `miqdadbadjuber/anti-slop` if desired so the next UI/copy iteration removes `<Sparkles />` pills, caps `backdrop-blur`, and tightens copywriting.
