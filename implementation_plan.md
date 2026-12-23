# Implementation Plan — Thennan Cholai Website Demo

> Status Legend: `[x]` Completed | `[ ]` Pending | `[-]` In Progress

---

## Phase 0: Repository and Project Foundation
- **Objective:** Inspect existing repository and media, initialise the Next.js TypeScript + Tailwind CSS foundation, and establish documentation and AI agent governance.
- **Tasks:**
  - [x] Inspect repository, directory structure, git state, and available runtimes (`node`, `npm`, `python`).
  - [x] Audit all client media in `Thennan_Cholai_Media/` (dimensions, aspect ratios, file sizes, video durations).
  - [x] Initialise Next.js (App Router, TypeScript, Tailwind CSS, ESLint) and install `lucide-react`.
  - [x] Create `AGENTS.md`, `context.md`, `implementation_plan.md`, `README.md`, `.env.example`, and `public/media/README.md`.
  - [x] Create `.agents/rules/` (`frontend-quality.md`, `design-guidelines.md`, `content-integrity.md`).
  - [x] Create `docs/` (`ASSET_INVENTORY.md`, `DESIGN_SYSTEM.md`, `ARCHITECTURE.md`, `CONTENT_REQUIREMENTS.md`, `DECISIONS.md`).
  - [x] Verify `npm run lint`, `npm run typecheck`, and `npm run build` pass cleanly.
- **Dependencies:** None.
- **Expected Deliverables:** Clean Next.js project scaffold, full documentation suite, verified build/lint/typecheck.
- **Acceptance Criteria:** Zero lint/type/build errors; all 13 photos and 4 videos documented accurately; original media untouched.
- **Status:** Completed.

---

## Phase 1: Requirements and Content Finalisation
- **Objective:** Prepare structured TypeScript data schemas and centralise all confirmed restaurant information while tracking pending client inputs.
- **Tasks:**
  - [x] Define TypeScript types in `src/types/` (`menu.ts`, `media.ts`, `restaurant.ts`, `index.ts`).
  - [x] Create centralised data modules in `src/data/` (`restaurant.ts`, `menu.ts`, `media.ts`) using only verified facts and explicit null placeholders for unknown fields.
  - [x] Copy web-optimised media from `Thennan_Cholai_Media/` (`Web/*.webp`, `Stills/*.jpg`, `Videos/*.mp4`) into `public/media/`.
  - [ ] Share `docs/CONTENT_REQUIREMENTS.md` checklist with client (or prepare demo-safe fallbacks).
- **Dependencies:** Phase 0.
- **Expected Deliverables:** Type-safe `src/types/` and `src/data/`, populated `public/media/`.
- **Acceptance Criteria:** Strict separation of data and UI; zero fabricated prices, reviews, or contact info.
- **Status:** Completed (client content items tracked in `docs/CONTENT_REQUIREMENTS.md`).

---

## Phase 2: Design System and Wireframes
- **Objective:** Specify and implement the *Premium Rustic South Indian Dining* visual system and establish reusable layout and UI primitives.
- **Tasks:**
  - [x] Finalise design system tokens, typography scale, image ratios, and motion rules in `docs/DESIGN_SYSTEM.md`.
  - [x] Create complete 10-section homepage visual & UX specification with ASCII wireframes in `docs/HOMEPAGE_DESIGN_SPEC.md`.
  - [x] Create modular component architecture specification in `docs/COMPONENT_SPEC.md`.
  - [x] Configure Google Fonts (`Cormorant Garamond`, `Plus Jakarta Sans`, `Noto Sans Tamil`) in `src/app/layout.tsx`.
  - [x] Configure colour tokens, spacing, and typography utilities in `src/app/globals.css`.
  - [x] Build core UI primitives in `src/components/ui/` (`Button`, `SectionHeading`, `Container`).
  - [x] Build shared layout shell (`Header`, `Footer`, `MobileNav`) in `src/components/layout/`.
- **Dependencies:** Phase 0, Phase 1.
- **Expected Deliverables:** Design & component specs, styled typography/colour tokens, accessible navigation shell, reusable UI primitives.
- **Acceptance Criteria:** Consistent token usage, WCAG AA contrast, responsive mobile-first header/footer.
- **Status:** Completed.

---

## Phase 3: Homepage and Navigation
- **Objective:** Deliver a compelling, editorial homepage showcasing Thennan Cholai's identity, outdoor garden & tent dining, and signature culinary highlights.
- **Tasks:**
  - [ ] Hero section featuring `01-garden-at-night.webp` or `05-garden-daylight.webp` with Tamil/English branding (`Thennan Cholai` / `தென்னஞ்சோலை`) and clear CTAs (Explore Menu, Reserve a Table).
  - [ ] Dining Experience section highlighting Outdoor Garden & Private Tent Dining (`03-tent-dining.webp`, `06-tent-view.webp`, `tent-lawn.jpg`).
  - [ ] Culinary Highlights preview featuring `02-banana-leaf-meal.webp`, `dragon-chicken.jpg`, `04-curry.webp`.
  - [ ] Ambience & Reels teaser linking to Gallery and Contact/Reservation sections.
- **Dependencies:** Phase 2.
- **Expected Deliverables:** Complete `/` homepage route with responsive editorial layout.
- **Acceptance Criteria:** Smooth mobile-to-desktop layout, genuine photography only, Lighthouse-friendly image sizing.
- **Status:** Completed (Restored to approved **Enter the Grove** baseline `04d666a` on `restore/approved-thennan-design`; Rameshwaram Cafe research preserved separately in `docs/RESEARCH_KNOWLEDGE_INDEX.md`).

---

## Phase 4: Digital Menu
- **Objective:** Build an interactive, filterable digital menu demonstrating vegetarian, non-vegetarian, and beverage/dessert offerings.
- **Tasks:**
  - [ ] Implement `/menu` route (or dedicated interactive section + `/menu` page).
  - [ ] Add category & dietary filters (`All`, `Veg`, `Non-Veg`, `Beverages & Desserts`).
  - [ ] Display confirmed items (`Meals`, `Biryani`, `Nallampatti Naatukozhi`, `Mutton Chukka`, `Dragon Chicken`, `Fresh Juice`, `Falooda`, `Elaneer Payasam`, `Betel Drink`) with honest pricing notice (`Menu & pricing subject to seasonal confirmation`).
- **Dependencies:** Phase 1, Phase 2.
- **Expected Deliverables:** Interactive digital menu component and page.
- **Acceptance Criteria:** Keyboard-accessible filters, zero fabricated prices or descriptions, clear dietary badges.
- **Status:** Pending.

---

## Phase 5: Reservation Interface
- **Objective:** Build a polished, simulated table reservation experience highlighting garden and private tent dining options.
- **Tasks:**
  - [ ] Implement `/reserve` route (or modal/page) with date, time slot, party size, seating preference (`Garden Lawn`, `Private Tent`, `No Preference`), and guest contact fields.
  - [ ] Add client-side validation and accessible error/success states.
  - [ ] Display a clear demonstration notice on confirmation (explaining that this is a frontend demo and no real booking was transmitted).
- **Dependencies:** Phase 1, Phase 2.
- **Expected Deliverables:** Interactive reservation form with simulated confirmation state.
- **Acceptance Criteria:** Full form accessibility, validation feedback, explicit demo disclaimer.
- **Status:** Pending.

---

## Phase 6: Gallery and Media Experience
- **Objective:** Showcase Thennan Cholai's photography and vertical 9:16 Instagram reels in a refined, performant gallery.
- **Tasks:**
  - [ ] Implement `/gallery` route with category filters (`All`, `Ambience & Garden`, `Private Tents`, `Food & Drinks`, `Video Reels`).
  - [ ] Build accessible image lightbox for photography.
  - [ ] Build clean 9:16 video reel player cards with poster stills (`Stills/*.jpg`), play/pause controls, and creator attribution (`@thennancholai`, `@thefoodiechefff`).
- **Dependencies:** Phase 1, Phase 2.
- **Expected Deliverables:** Responsive photo & video gallery with lightbox and reel playback.
- **Acceptance Criteria:** Lazy-loaded media (`preload="none"` for videos), no layout shift, clean 9:16 framing.
- **Status:** Pending.

---

## Phase 7: Contact and Location
- **Objective:** Make it effortless for guests to find Thennan Cholai in Coimbatore and see how direct contact/WhatsApp integration will work.
- **Tasks:**
  - [ ] Implement `/contact` route (and footer summary) with Coimbatore location details, Google Maps link (`place_id=ChIJUY8mFQD3qDsRn8zwotZ7H-k`), and structured placeholders for phone, WhatsApp, and hours.
  - [ ] Ensure missing client details are clearly marked as pending confirmation.
- **Dependencies:** Phase 1, Phase 2.
- **Expected Deliverables:** Contact & location page with map link and structured info blocks.
- **Acceptance Criteria:** Zero fabricated phone numbers or street addresses; working external Google Maps link.
- **Status:** Pending.

---

## Phase 8: Responsive Optimisation and Quality Assurance
- **Objective:** Audit responsiveness, accessibility, performance, and cross-browser polish across all routes.
- **Tasks:**
  - [ ] Test viewports at `375px`, `768px`, `1024px`, and `1440px`.
  - [ ] Audit semantic headings, ARIA labels, keyboard navigation, and colour contrast.
  - [ ] Verify image optimization, video lazy loading, and metadata/OpenGraph tags.
  - [ ] Run `npm run lint`, `npm run typecheck`, and `npm run build`.
- **Dependencies:** Phases 3–7.
- **Expected Deliverables:** QA checklist sign-off and clean production build.
- **Acceptance Criteria:** Zero console errors, zero build/lint/type errors, smooth mobile & desktop UX.
- **Status:** Pending.

---

## Phase 9: Demo Deployment and Presentation
- **Objective:** Prepare the demonstration build for client walkthrough and feedback collection.
- **Tasks:**
  - [ ] Verify production build locally (`npm run start`).
  - [ ] Prepare client walkthrough notes highlighting pending content items (`docs/CONTENT_REQUIREMENTS.md`).
  - [ ] Deploy demo preview (only upon explicit user instruction).
- **Dependencies:** Phase 8.
- **Expected Deliverables:** Client-ready demonstration site and feedback checklist.
- **Acceptance Criteria:** Client can review all 4 core capabilities smoothly on mobile and desktop.
- **Status:** Pending.

