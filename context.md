# Project Context — Thennan Cholai (தென்னஞ்சோலை)

> **Canonical Project Memory:** Read this document before undertaking any significant work. Every fact is explicitly tagged as **CONFIRMED**, **PROPOSED**, **UNKNOWN**, or **PENDING CLIENT INPUT**.

---

## 1. Project Identity
- **Business Name:** Thennan Cholai (**CONFIRMED**)
- **Tamil Branding:** தென்னஞ்சோலை (**CONFIRMED**)
- **Tagline:** Suvaiyin Sorgam (**CONFIRMED**)
- **Category:** Restaurant — Vegetarian & Non-Vegetarian Dining (**CONFIRMED**)
- **City / Region:** Coimbatore, Tamil Nadu (observed in `Thennan_Cholai_Media/Source.txt` and `Gallery.html` — **CONFIRMED** as observed location context; exact street address **PENDING CLIENT INPUT**)
- **Google Maps Place ID:** `ChIJUY8mFQD3qDsRn8zwotZ7H-k` (from `Thennan_Cholai_Media/Source.txt` — **CONFIRMED** as observed reference; client verification recommended)
- **Official Instagram Handle (observed in reels):** `@thennancholai` (**CONFIRMED** as observed in `Gallery.html`)

## 2. Business Background
Thennan Cholai is a Coimbatore restaurant offering traditional South Indian meals alongside non-vegetarian specialties, fresh juices, and desserts. Its physical setting is a key differentiator:
- Outdoor garden dining surrounded by tropical landscaping and coconut trees (**CONFIRMED**)
- Private tent-style dining areas on a lawn (**CONFIRMED**)
- Warmly illuminated evening and night-time dining ambience (**CONFIRMED**)

## 3. Project Objective
This is a **DEMONSTRATION PROJECT** built to showcase our ability to craft a bespoke, high-end digital presence for Thennan Cholai and persuade the prospective client to commission the full production website (**CONFIRMED**).

## 4. Target Audience
- **Primary (Client Pitch):** Thennan Cholai owners / decision-makers evaluating our agency's craft and hospitality UX sensibility.
- **Secondary (End-User Simulation):** Families, groups, and food enthusiasts in Coimbatore seeking outdoor/tent dining, traditional banana-leaf meals, and non-vegetarian South Indian dishes.

## 5. Website Feature Scope (Demo)
The eventual demo website will showcase four principal capabilities (**PROPOSED**):
1. **Digital Menu:** Categorised showcase highlighting confirmed dishes (`Meals`, `Biryani`, `Nallampatti Naatukozhi`, `Mutton Chukka`, `Fresh Juice`, `Falooda`, `Dragon Chicken`, `Elaneer Payasam`, `Betel Drink`) with clear `Vegetarian` / `Non-Vegetarian` / `Beverage & Dessert` indicators and honest `Price on Request` / `Pending Client Pricing` labels where prices are unknown.
2. **Table Reservation Interface:** Interactive, simulated booking request UI (date, time, party size, dining zone preference such as Garden Lawn vs. Private Tent) with clear demonstration-mode notice (no real backend persistence).
3. **Photography & Video Gallery:** Curated showcase of genuine client photography and vertical 9:16 restaurant reels (`01-restaurant-tour.mp4`, `02-dragon-chicken.mp4`, `03-elaneer-payasam.mp4`, `04-betel-drink.mp4`).
4. **Location & Contact Information:** Coimbatore context, Google Maps link/directions placeholder, and structured slots for phone, WhatsApp, and operating hours.

## 6. Brand Identity & Visual Direction
- **Controlling Visual & UX Objective:** Recreate the editorial layout architecture, section sequencing, motion choreography, and multi-page UX demonstrated in `reference-media/rameshwaramcafe-walkthrough.mp4` ([`docs/architecture/REFERENCE_STORYBOARD.md`](./docs/architecture/REFERENCE_STORYBOARD.md)), executed via the 15-phase programme in [`implementation_plan.md`](./implementation_plan.md) (**CONFIRMED** programme directive).
- **Current Implemented Code Baseline (`src/`):** The repository currently renders a single-route `/` 5-act *Enter the Grove* prototype (`HeroArrivalSection`, `GroveJourneySection`, `SpatialTableSection`, `FireGallerySection`, `InvitationSection`) preserved as the technical baseline while executing Phases 00–14.
- **Official Brand Logo:** `public/brand/thennan-cholai-logo.jpg` (`447×447` JPEG copied losslessly from owner-supplied `reference-media/Logo/logo..jpg`) — features two cream coconut palms, serif `Thennan Cholai` wordmark, `SUVAIYIN SORGAM`, and a Tamil *sikku kolam* border on `#80210D` Temple Red (**CONFIRMED**).
- **Target Adapted Palette (`docs/design/DESIGN_SYSTEM.md` & `src/app/globals.css`):**
  - Ivory-Peach Canvas (`#FDF5EC`) · Borderless Sand-Peach Plane (`#F5E6D6`) · Ivory Highlight Ink (`#FFFDF9`)
  - Temple Red Accent (`#80210D`) · Obsidian-Crimson Dark Bands & Footer (`#120705`)
  - Saffron Gold Accent (`#EA9044`) · Cream Peach Glow (`#FFE8C2`)
  - Teakwood Ink (`#23130E`) & Stone Ink (`#5E473E`)
  - *(Note: Forest Canopy `#18362B` / `#11261E` remains in `globals.css` for the existing `/` baseline until Phase 02–06 recreation replaces those sections.)*
- **Typography:** `Cormorant Garamond` (display normal & italic), `Plus Jakarta Sans` (UI & body), and `Noto Serif Tamil` / `Noto Sans Tamil` (`தென்னஞ்சோலை`).
- **Editorial Craft Guardrails:** Sharp `0px` photography framing, generous whitespace, single focal thought per scroll band, genuine client media only, zero Rameshwaram Cafe brand/photo/copy leakage.

## 7. Actual Client Media Inventory Summary
All 13 expected photographs and 4 expected videos are present in `Thennan_Cholai_Media/` (**CONFIRMED**):
- `Originals/` (8 full-res `.jpg` photos, 1518×1365 to 5120×3635)
- `Web/` (8 web-optimised `.webp` counterparts of the 8 originals, 1200×1600 to 1920×1440)
- `Stills/` (5 vertical 9:16 `.jpg` frames extracted from Instagram reels — note: stored as `.jpg`, not `.webp`)
- `Videos/` (4 vertical 9:16 `.mp4` Instagram reels, 17.81s to 35.99s)
- **Important Legal/Rights Note:** `Source.txt` and `Gallery.html` state that photographer and music permissions must be confirmed with the client before public production launch (**PENDING CLIENT INPUT**).

See [`docs/operations/ASSET_INVENTORY.md`](./docs/operations/ASSET_INVENTORY.md) for complete dimensions, file sizes, aspect ratios, governance policy, and placement details.

## 8. Confirmed Business Information
- Business name: **Thennan Cholai** (`தென்னஞ்சோலை`)
- Tagline: **Suvaiyin Sorgam**
- Offering: Vegetarian and non-vegetarian dining
- Physical environment: Outdoor garden dining, private tent-style dining, coconut palms, illuminated evening/night ambience
- Signage-advertised items: `Meals`, `Biryani`, `Nallampatti Naatukozhi`, `Mutton Chukka`, `Fresh Juice`, `Falooda`
- Reel-featured items: `Dragon Chicken`, `Elaneer Payasam`, `Betel Drink` (after-dinner refreshment)

## 9. Unknown or Unverified Information (PENDING CLIENT INPUT)
- Complete menu, item descriptions, and prices (**UNKNOWN**)
- Exact street address & landmarks (**UNKNOWN**)
- Phone number & WhatsApp booking number (**UNKNOWN**)
- Operating hours & peak/weekend dining policies (**UNKNOWN**)
- Private tent reservation rules, capacity, and minimum spend (**UNKNOWN**)
- Official approved transparent SVG vector logo (**PENDING CLIENT INPUT** — raster `447×447` JPEG logo already supplied at `public/brand/thennan-cholai-logo.jpg`)
- Photographer/reel copyright & music licensing clearance (**PENDING CLIENT INPUT**)

## 10. Technical Stack & Architectural Decisions
- **Framework:** Next.js (App Router) with React & TypeScript (**CONFIRMED** — initialised)
- **Styling:** Tailwind CSS v4 (**CONFIRMED** — initialised)
- **Icons:** `lucide-react` (**CONFIRMED**)
- **Package Manager:** `npm` (**CONFIRMED**)
- **Motion:** **GSAP + ScrollTrigger** (`HeroArrivalSection`, `GroveJourneySection`) paired with CSS 3D transforms, CSS-variable `usePointerParallax`, and `IntersectionObserver` (`Reveal`) (**CONFIRMED**)
- **Data Layer:** Static TypeScript modules under `src/data/` with strict interfaces in `src/types/` (**CONFIRMED**)

## 11. Project Constraints
- Frontend-only demonstration; **no** database, authentication, payment gateway, online ordering, or admin dashboard.
- Original files in `Thennan_Cholai_Media/` must remain untouched.
- Zero fabricated business data (no fake prices, reviews, ratings, or contact numbers).

## 12. Demo vs. Production Distinctions
| Capability | Demonstration Scope | Production Scope (Future) |
| :--- | :--- | :--- |
| Menu & Pricing | Curated observed items + client-pending pricing labels | Full verified menu, prices, dietary tags, seasonal specials |
| Table Reservations | Interactive simulated form with confirmation preview | Live availability, WhatsApp/SMS/POS integration |
| Media Gallery | Local optimised copies of supplied media | Client-approved & licensed media + CDN/video streaming |
| Contact & Map | Coimbatore reference + structured placeholders | Verified address, click-to-call, WhatsApp deep-links, embedded map |

## 13. Current Development Status
- **15-Phase Recreation Programme (`implementation_plan.md`):** **`Phase 00 COMPLETE`** (`REFERENCE_STORYBOARD.md`, `REFERENCE_INTERACTION_SPEC.md`, `REFERENCE_GAP_ANALYSIS.md`) · **`Phase 01 IN PROGRESS`** (`ASSET_MAPPING.md`, `VIDEO_ASSET_ANALYSIS.md`, `COCONUT_CANOPY_DESIGN_SPEC.md` complete; awaiting SVG creation & owner sign-offs) · **`Phase 02 BLOCKED`** by Phase 01 exit gate (`EDITORIAL_DESIGN_SYSTEM.md`, `COCONUT_CANOPY_MOTION_SPEC.md`, `HOMEPAGE_LAYOUT_BLUEPRINT.md`, `RESPONSIVE_DESIGN_SPEC.md` written; token application & geometric test gated) · **`Phases 03–14 NOT STARTED`**.
- **Design Governance:** `reference-media/rameshwaramcafe-walkthrough.mp4` and the Phase 00–02 specification suite govern the visual layout, sequencing, Coconut Canopy reveal, motion choreography, navigation, and multi-page recreation for Thennan Cholai. External factual directories and competitor research in [`docs/research/RESEARCH_KNOWLEDGE_INDEX.md`](./docs/research/RESEARCH_KNOWLEDGE_INDEX.md) must never override verified Thennan Cholai ownership boundaries or introduce competitor assets/copy.
- **Repository Cleanup (Operations Clean Slate 2.0–2.2):** Cleaned `docs/` structure (`design/`, `architecture/`, `operations/`, `research/`, `archive/`), fixed `usePointerParallax` GSAP transform separation & stale rAF handling, `FireGallerySection` video/keyboard resilience, `ReservationModal` Escape reset, and verified clean `lint`/`typecheck`/`build`.
- **Current Code Baseline:** Active `/` prototype reflects the pre-recreation 5-act *Enter the Grove* build until Phases 01–02 pass exit gates and Phases 03–14 execute sequentially.

## 14. Next Development Milestones
1. Complete remaining **Phase 01** actions (`implementation_plan.md`): author original `public/brand/*.svg` vectors per `COCONUT_CANOPY_DESIGN_SPEC.md`, approve staged `09..18.webp` & `hero-portal.mp4` promotion, and lock CTA/public-data policy.
2. Unblock & complete **Phase 02**: apply updated `globals.css`/`layout.tsx` tokens, `GhostCtaButton`/`KolamWatermark`/`OrganicBlend` primitives, and test `coconut-canopy-mask.svg` geometry across desktop & mobile ratios.
3. Progress sequentially through **Phase 03** (Navigation) → **Phase 04** (Coconut Canopy Hero) → **Phases 05–14**.

