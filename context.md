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
- **Creative Direction:** *Premium Rustic South Indian Dining — Enter the Grove* (**CONFIRMED** base composition)
- **Official Brand Logo:** `public/brand/thennan-cholai-logo.jpg` (`447×447` JPEG copied losslessly from owner-supplied `reference-media/Logo/logo..jpg`) — features two cream coconut palms, serif `Thennan Cholai` wordmark, `SUVAIYIN SORGAM`, and a Tamil *sikku kolam* border on `#80210D` Temple Red (**CONFIRMED**).
- **Adopted Brand Palette (Harmonised in `docs/BRAND_ADAPTATION.md` & `src/app/globals.css`):**
  - Temple Red (Official Logo BG / Primary Accent): `#80210D`
  - Saffron Gold (Official Logo Wordmark / Dark CTAs): `#EA9044`
  - Cream Peach (Official Logo Palms / Luminous Accent): `#FFE8C2`
  - Ivory-Peach Canvas: `#FDF5EC` · Sand-Peach Surface: `#F5E6D6`
  - Forest Canopy (`#18362B` / `#11261E`) for nocturnal garden hero & Act 03 canopy dining room
  - Obsidian-Crimson (`#120705`) for high-contrast footer, modals & dark invitation banner
  - Teakwood Ink (`#23130E`) & Stone Ink (`#5E473E`)
- **Typography:** `Cormorant Garamond`, `Plus Jakarta Sans`, and `Noto Sans Tamil`.
- **Anti-Patterns to Avoid:** Generic restaurant templates, heavy gradients, unnecessary glassmorphism, overly rounded dashboard cards, AI-generated or generic stock food photography.

## 7. Actual Client Media Inventory Summary
All 13 expected photographs and 4 expected videos are present in `Thennan_Cholai_Media/` (**CONFIRMED**):
- `Originals/` (8 full-res `.jpg` photos, 1518×1365 to 5120×3635)
- `Web/` (8 web-optimised `.webp` counterparts of the 8 originals, 1200×1600 to 1920×1440)
- `Stills/` (5 vertical 9:16 `.jpg` frames extracted from Instagram reels — note: stored as `.jpg`, not `.webp`)
- `Videos/` (4 vertical 9:16 `.mp4` Instagram reels, 17.81s to 35.99s)
- **Important Legal/Rights Note:** `Source.txt` and `Gallery.html` state that photographer and music permissions must be confirmed with the client before public production launch (**PENDING CLIENT INPUT**).

See `docs/ASSET_INVENTORY.md` for complete dimensions, file sizes, aspect ratios, and placement recommendations.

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
- Official approved logo vector/file (**UNKNOWN**)
- Photographer/reel copyright & music licensing clearance (**PENDING CLIENT INPUT**)

## 10. Technical Stack & Architectural Decisions
- **Framework:** Next.js (App Router) with React & TypeScript (**CONFIRMED** — initialised)
- **Styling:** Tailwind CSS v4 (**CONFIRMED** — initialised)
- **Icons:** `lucide-react` (**CONFIRMED**)
- **Package Manager:** `npm` (**CONFIRMED**)
- **Motion:** Native CSS transitions by default; Framer Motion deferred unless justified (**PROPOSED**)
- **Data Layer:** Static TypeScript modules under `src/data/` with strict interfaces in `src/types/` (**PROPOSED**)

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
- **Brand Identity Adaptation (`design/brand-identity-adaptation`):** **Completed** — Official logo (`reference-media/Logo/logo..jpg` → `public/brand/thennan-cholai-logo.jpg`) and harmonised Temple Red / Saffron Gold / Ivory-Peach / Obsidian-Crimson / Forest Canopy tokens integrated across `Header`, `MobileNav`, `Footer`, `ReservationModal`, and 5-act sections while preserving the approved **Enter the Grove** layout (`docs/BRAND_ADAPTATION.md`, `docs/LOGO_ASSET_AUDIT.md`).
- **Preserved Research Knowledge Base (`21340cf`):** All Rameshwaram Cafe reference analysis, teammate theme observations, business/menu research, and reference media have been preserved separately under [`docs/RESEARCH_KNOWLEDGE_INDEX.md`](./docs/RESEARCH_KNOWLEDGE_INDEX.md), [`docs/research/rameshwaram-cafe/`](./docs/research/rameshwaram-cafe/), and `reference-media/`.
- **Design Governance:** The Rameshwaram Cafe material is **design research and inspiration only**. It does **not** automatically supersede the approved **Enter the Grove** Thennan Cholai design. Any future integration requires deliberate, separate owner approval.
- **Collaboration Setup:** `CONTRIBUTING.md`, `docs/TEAM_ONBOARDING.md`, and `.github/PULL_REQUEST_TEMPLATE.md` remain active (`https://github.com/code-aarush/Thennan-Cholai.git`).
- **Phases 4–9:** Standalone subpages (`/menu`, `/reserve`, `/gallery`, `/contact`) and final client deployment remain pending.

## 14. Next Development Milestones
1. Review and merge `restore/approved-thennan-design` into `main` via Pull Request.
2. Perform live Chrome visual QA of the restored 5-act homepage across desktop and mobile viewports.
3. Decide deliberately whether to adopt any verified business facts or design ideas from [`docs/RESEARCH_KNOWLEDGE_INDEX.md`](./docs/RESEARCH_KNOWLEDGE_INDEX.md).

