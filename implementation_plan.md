# Implementation Plan — Thennan Cholai (தென்னஞ்சோலை) Reference Recreation Programme

> **Single Canonical Roadmap:** This document is the sole authoritative execution plan for Thennan Cholai. Do not create competing master plans.  
> **Allowed Status Values:** `NOT STARTED` | `READY` | `IN PROGRESS` | `BLOCKED` | `COMPLETE` | `ACCEPTANCE FAILED`  
> **Rule:** A phase moves to `COMPLETE` only after its validation tasks and exit criteria have been verified.

---

## 1. Single Ultimate Objective

**Recreate the website experience demonstrated in `reference-media/rameshwaramcafe-walkthrough.mp4` for Thennan Cholai (`தென்னஞ்சோலை` — *Suvaiyin Sorgam*), with maximum visual, behavioural, structural, and craft fidelity to its layouts, section sequencing, animations, interactions, navigation, and multi-page architecture — translated faithfully into Thennan Cholai's own official logo, Tamil heritage, genuine photography/reels, adapted ivory-peach/temple-red/obsidian-crimson palette, and verified restaurant information.**

*(Never copy Rameshwaram Cafe logos, photographs, videos, copy, reviews, contacts, or proprietary source code.)*

---

## 2. Reference Source Hierarchy

1. **Primary Visual & Behavioural Specification:** [`reference-media/rameshwaramcafe-walkthrough.mp4`](reference-media/rameshwaramcafe-walkthrough.mp4) (`00:00–03:06`, `47,511,133 B`, `1600×850`, `30 fps`).
2. **Phase 00 Forensics Suite:** [`REFERENCE_STORYBOARD.md`](docs/architecture/REFERENCE_STORYBOARD.md) · [`REFERENCE_INTERACTION_SPEC.md`](docs/architecture/REFERENCE_INTERACTION_SPEC.md) · [`REFERENCE_GAP_ANALYSIS.md`](docs/architecture/REFERENCE_GAP_ANALYSIS.md).
3. **Phase 01 Asset & Silhouette Forensics Suite:** [`ASSET_MAPPING.md`](docs/operations/ASSET_MAPPING.md) · [`VIDEO_ASSET_ANALYSIS.md`](docs/operations/VIDEO_ASSET_ANALYSIS.md) · [`COCONUT_CANOPY_DESIGN_SPEC.md`](docs/design/COCONUT_CANOPY_DESIGN_SPEC.md).
4. **Phase 02 Design & Experience Blueprint Suite:** [`EDITORIAL_DESIGN_SYSTEM.md`](docs/design/EDITORIAL_DESIGN_SYSTEM.md) · [`COCONUT_CANOPY_MOTION_SPEC.md`](docs/design/COCONUT_CANOPY_MOTION_SPEC.md) · [`HOMEPAGE_LAYOUT_BLUEPRINT.md`](docs/design/HOMEPAGE_LAYOUT_BLUEPRINT.md) · [`RESPONSIVE_DESIGN_SPEC.md`](docs/design/RESPONSIVE_DESIGN_SPEC.md).
5. **Supporting Research Knowledge Base:** [`docs/research/RESEARCH_KNOWLEDGE_INDEX.md`](docs/research/RESEARCH_KNOWLEDGE_INDEX.md) and [`docs/research/rameshwaram-cafe/`](docs/research/rameshwaram-cafe/). *Where earlier notes conflict with `rameshwaramcafe-walkthrough.mp4`, the walkthrough and `REFERENCE_STORYBOARD.md` govern.*
6. **Factual Brand & Content Source of Truth:** [`context.md`](context.md), [`docs/operations/ASSET_INVENTORY.md`](docs/operations/ASSET_INVENTORY.md), and [`docs/operations/CONTENT_REQUIREMENTS.md`](docs/operations/CONTENT_REQUIREMENTS.md).

---

## 3. Current Project Baseline

- **Local Workspace State:** `875dd16` + Operation Clean Slate 2.0/2.1/2.2 uncommitted working tree (`main` branch).
- **Application Runtime:** Next.js `16.5.3` (App Router), React `19.3.1`, TypeScript strict mode, Tailwind CSS `4.3.3`, `gsap` `^3.15.1`, `lucide-react` `^1.94.0`.
- **Current UI Implementation (`31` files in `src/`):** Single `/` 5-act *Enter the Grove* landing prototype (`HeroArrivalSection`, `GroveJourneySection`, `SpatialTableSection`, `FireGallerySection`, `InvitationSection`), left-aligned `Header`, `MobileNav`, `Footer`, and simulated `ReservationModal`. No `/about`, `/menu`, `/gallery`, `/contact`, `/reserve`, `/inquiries`, or `/under-construction` routes exist.
- **Confirmed Media Runtime:** `public/brand/thennan-cholai-logo.jpg` (`447×447`) and `17` client files in `public/media/` (`8` `.webp` photos, `5` `.jpg` stills, `4` `.mp4` reels). Additional staged candidates sit in `reference-media/teammate-staged-assets/`.
- **Build Gate at Baseline:** `npm run lint`, `npm run typecheck`, and `npm run build` pass cleanly (exit code `0`).

---

## 4. Phase Overview & Dependency Chain

Strict gating order for foundation & initial hero execution: **`PHASE 00 → PHASE 01 → PHASE 02 → PHASE 03 → PHASE 04`**. All three initial foundation phases (`00`, `01`, `02`) must reach `COMPLETE` acceptance before website implementation begins in `PHASE 03`.

```text
PHASE 00 (COMPLETE — Reference Forensics & Baseline)
   └── PHASE 01 (IN PROGRESS — Asset Forensics & Visual Mapping; docs written, awaiting vector SVG authoring & owner sign-offs)
          └── PHASE 02 (BLOCKED by Phase 01 exit gate — Design System & Blueprint; 4 spec docs authored, token application & geometric test gated)
                 └── PHASE 03 (NOT STARTED — Header & Global Navigation; depends on 02)
                        └── PHASE 04 (NOT STARTED — Coconut Canopy Hero Portal; depends on 00, 01, 02, 03)
                               ├── PHASE 05 (NOT STARTED — Asymmetric Culinary Collage; depends on 02, 04)
                               ├── PHASE 06 (NOT STARTED — Heritage Story & Dark Vision Band; depends on 02, 05)
                               ├── PHASE 07 (NOT STARTED — Signature Dish Carousel; depends on 02, 06)
                               ├── PHASE 08 (NOT STARTED — Photography Mosaic; depends on 02, 07)
                               ├── PHASE 09 (NOT STARTED — Horizontal Storytelling Timeline; depends on 02, 08)
                               ├── PHASE 10 (NOT STARTED — Guest Voices; depends on 02, 09)
                               ├── PHASE 11 (NOT STARTED — Global Footer; depends on 02, 03)
                               └── PHASE 12 (NOT STARTED — Additional Pages; depends on 02, 03, 11)
                                      └── PHASE 13 (NOT STARTED — Responsive, Motion & Technical Refinement; depends on 03–12)
                                             └── PHASE 14 (NOT STARTED — Reference Parity & Final Acceptance; depends on 13)
```

| Phase | Title | Reference Focus | Status | Dependencies |
| :--- | :--- | :--- | :--- | :--- |
| **PHASE 00** | Reference Forensics & Baseline | Full `00:00–03:06` + `src/` | **`COMPLETE`** | None |
| **PHASE 01** | Asset Forensics & Visual Mapping | Assets, Videos & Coconut Canopy Mask | **`IN PROGRESS`** | Phase 00 |
| **PHASE 02** | Design System & Experience Blueprint | System, Motion, Blueprint & Responsive | **`BLOCKED`** *(on Phase 01)* | Phases 00, 01 |
| **PHASE 03** | Header & Global Navigation | Bilateral crest header + dark drawer | `NOT STARTED` | Phase 02 |
| **PHASE 04** | Coconut Canopy Hero Portal | `00:00–00:25` | `NOT STARTED` | Phases 00, 01, 02, 03 |
| **PHASE 05** | Asymmetric Culinary Collage | `00:26–00:29` | `NOT STARTED` | Phases 01, 02, 04 |
| **PHASE 06** | Heritage Story & Dark Vision Band | `00:30–00:39` | `NOT STARTED` | Phases 01, 02, 05 |
| **PHASE 07** | Signature Dish Carousel | `00:39–00:43` | `NOT STARTED` | Phases 01, 02, 06 |
| **PHASE 08** | Photography Mosaic | `00:43–00:48` | `NOT STARTED` | Phases 01, 02, 07 |
| **PHASE 09** | Horizontal Storytelling Timeline | `00:48–01:52` | `NOT STARTED` | Phases 01, 02, 08 |
| **PHASE 10** | Guest Voices | `01:52–02:01` | `NOT STARTED` | Phases 01, 02, 09 |
| **PHASE 11** | Global Footer | `02:02–02:04` | `NOT STARTED` | Phases 02, 03 |
| **PHASE 12** | Additional Pages | `02:15–03:06` (`/about`, `/menu`, `/gallery`, `/contact`, `/reserve`, `/inquiries`) | `NOT STARTED` | Phases 02, 03, 11 |
| **PHASE 13** | Responsive, Motion & Technical Refinement | Cross-viewport & accessibility polish | `NOT STARTED` | Phases 03–12 |
| **PHASE 14** | Reference Parity & Final Acceptance | Full walkthrough parity comparison | `NOT STARTED` | Phase 13 |

---

## 5. Detailed Phase Specifications

### PHASE 00: Reference Forensics and Baseline
- **Phase ID:** `PHASE-00` · **Status:** `COMPLETE`
- **Reference Timestamps:** Full recording `00:00–03:06` (`186.47s`, `1600×850`, `30.00 fps`, `rameshwaramcafe-walkthrough.mp4`).
- **Objective:** Inspect the entire walkthrough video in at least two passes, produce a complete 13-attribute scene storyboard (with begin/mid/end states for animated sequences), specify all reference interactions/motions, and perform a strict feature-level gap audit across all existing `src/` files.
- **Deliverables (All Complete on Disk):**
  - [`docs/architecture/REFERENCE_STORYBOARD.md`](docs/architecture/REFERENCE_STORYBOARD.md)
  - [`docs/architecture/REFERENCE_INTERACTION_SPEC.md`](docs/architecture/REFERENCE_INTERACTION_SPEC.md)
  - [`docs/architecture/REFERENCE_GAP_ANALYSIS.md`](docs/architecture/REFERENCE_GAP_ANALYSIS.md)
- **Visual & Functional Outcome:** Unambiguous scene-by-scene visual, spatial, typography, animation, scroll, and route spec reconciling earlier research errors (`2+4+4` Mosaic vs `4×2`, top-aligned symmetrical Footer vs `self-end`, `2+2` Header links, `/menu` alternating cream/dark bands, `/contact` video strip, and `mix-blend-mode: difference` color distortion) alongside classification of all `14` reference features in `src/`.
- **Executable Tasks:**
  - [x] Verify `reference-media/rameshwaramcafe-walkthrough.mp4` exists cleanly (`47,511,133 B`, `1600×850`, `30 fps`, `186.47s`).
  - [x] Complete **Pass 1** continuous walkthrough watch (`00:00–03:06`) and **Pass 2** segmented transition/animation watch (`00:00–00:48`, `00:48–01:54`, `01:53–03:06`).
  - [x] Document all `13` scenes in `REFERENCE_STORYBOARD.md` with Initial → Intermediate → Final states covering Hero video mask, pinned scroll expansion, culinary collage, heritage/panoramic blend, dark vision, dish carousel, mosaic, horizontal timeline, guest voices, footer, and `/about`/`/menu`/`/contact`.
  - [x] Document scroll state machines, GSAP `ScrollTrigger` pinning rules, focus/ARIA traps, and CSS sticky constraints in `REFERENCE_INTERACTION_SPEC.md`.
  - [x] Categorise every feature across the existing `31` `src/` files in `REFERENCE_GAP_ANALYSIS.md` (`NOT IMPLEMENTED`, `PARTIALLY IMPLEMENTED`, `VISUALLY DIFFERENT`, `FUNCTIONALLY DIFFERENT`, `ACCEPTABLE`).
  - [x] Align workspace governance documents (`AGENTS.md`, `context.md`, `README.md`, `DECISIONS.md` `ADR-008`, `.agents/rules/design-guidelines.md`) cleanly with the walkthrough target.
- **Probable Files:** `docs/architecture/{REFERENCE_STORYBOARD,REFERENCE_INTERACTION_SPEC,REFERENCE_GAP_ANALYSIS}.md`, `implementation_plan.md`, `AGENTS.md`, `context.md`.
- **Dependencies:** None.
- **Risks:** None blocking (`Phase 00` forensics complete without needing live browser rendering of the old page).
- **Validation & Acceptance Checklist:**
  - [x] All `13` scenes documented chronologically across full `03:06` runtime with zero hallucinated claims.
  - [x] Every research discrepancy logged transparently.
  - [x] `BROKEN_MD_LINKS = 0` and zero obsolete `"inspiration only"` governance conflicts in active docs.
- **Measurable Exit Criteria:** Two-pass walkthrough analysis, 3 forensic deliverables written, and `31`-file `src/` gap audit signed off (`MET`).

---

### PHASE 01: Asset Forensics and Visual Mapping
- **Phase ID:** `PHASE-01` · **Status:** `IN PROGRESS` *(Spec docs complete; vector SVG authoring & owner sign-offs remaining)*
- **Reference Timestamps:** `00:00–03:06` mapped section-by-section against local assets.
- **Objective:** Inspect every local image, video, and branding asset physically on disk, classify all workspace media into 6 governance tiers, extract exact video/photo telemetry and crop guides, complete the twin-coconut-palm silhouette investigation, and lock every section asset + content policy decision before token/UI build starts.
- **Deliverables:**
  - [`docs/operations/ASSET_MAPPING.md`](docs/operations/ASSET_MAPPING.md) *(complete on disk)*
  - [`docs/operations/VIDEO_ASSET_ANALYSIS.md`](docs/operations/VIDEO_ASSET_ANALYSIS.md) *(complete on disk)*
  - [`docs/design/COCONUT_CANOPY_DESIGN_SPEC.md`](docs/design/COCONUT_CANOPY_DESIGN_SPEC.md) *(complete on disk)*
  - *(Pending authoring before Phase 01 exit):* `public/brand/coconut-canopy-mask.svg`, `public/brand/sikku-kolam-rosette.svg`, `public/brand/kolam-watermark.svg`, `public/brand/organic-horizon-blend.svg`, and clean transparent crest vector.
- **Visual & Functional Outcome:** Every section in `Phases 03–12` has an exact genuine image/video path, verified resolution/aspect ratio, crop focal rule (`object-*`), zero competitor media or watermarked files, and unambiguous data/CTA policy.
- **Executable Tasks:**
  - [x] Scan entire workspace & inspect all image dimensions (`public/media/`, `public/brand/`, `Thennan_Cholai_Media/`, `reference-media/`) and classify into all `6` asset tiers (`ASSET_MAPPING.md`).
  - [x] Parse MP4 headers and inspect every frame visually across all `6` local `.mp4` files (`VIDEO_ASSET_ANALYSIS.md`), evaluating camera motion, sharpness, burned-in text, and hero vs. gallery suitability.
  - [x] Conduct dedicated twin coconut-palm silhouette investigation across `thennan-cholai-logo.jpg`, `district-bar-menu-2.webp`, reel outros, `lotus-mask.svg`, and courtyard photos (`COCONUT_CANOPY_DESIGN_SPEC.md`), confirming no watermarked upload file exists locally and banning watermarked/competitor masks.
  - [ ] Author original unwatermarked vector SVGs (`public/brand/coconut-canopy-mask.svg` with connected upper canopy core + shared hillock base, `sikku-kolam-rosette.svg`, `kolam-watermark.svg`, `organic-horizon-blend.svg`) matching spec tolerances.
  - [ ] Execute owner sign-off on promoting verified genuine photos `09..18.webp` and `hero-portal.mp4` (`1080×720`, `14.37s`) from `reference-media/teammate-staged-assets/` into `public/media/`.
  - [ ] Resolve owner decisions on dish foreground masking (circular/*kolam* soft mask vs transparent plate photography), bar menu exclusion, directory data/pricing boundary (`src/data/` vs `null`), Phase 10 review clearance, and CTA behaviour (`Reservation` vs `UNDER CONSTRUCTION — THIS COULD BE YOUR WEBSITE`).
  - [ ] Finalise `docs/operations/ASSET_INVENTORY.md` & `CONTENT_REQUIREMENTS.md` and lock `src/data/` schemas cleanly.
- **Probable Files:** `docs/operations/{ASSET_MAPPING,VIDEO_ASSET_ANALYSIS,ASSET_INVENTORY,CONTENT_REQUIREMENTS}.md`, `docs/design/COCONUT_CANOPY_DESIGN_SPEC.md`, `public/brand/*.svg`, `public/media/`, `src/data/{restaurant,menu,media}.ts`.
- **Dependencies:** `PHASE-00`.
- **Risks:** Opaque `#80210D` square JPEG crest clashing centered on transparent `#FDF5EC` Header; disjoint island fronds clipping poorly in Hero mask; publishing unapproved phone/menu pricing or social audio rights.
- **Validation & Acceptance Checklist:**
  - [x] Every asset path verified physically on disk (`MISSING: 0`) with empirical pixel/codec metadata recorded.
  - [x] All `4` Instagram reel URLs & Google Maps Place ID verified against `Gallery.html` / `Source.txt`.
  - [ ] Original vector SVGs created cleanly (`0` competitor/watermarked paths) and inspected visually at desktop + mobile sizes.
  - [ ] Every section in `ASSET_MAPPING.md` has a confirmed `public/` path and explicit owner approval for open content/CTA questions.
- **Measurable Exit Criteria:** Zero unmapped section slots, zero competitor/watermarked assets in production candidates, all custom vector SVGs saved under `public/brand/`, and all 5 Section 7 owner decisions locked.

---

### PHASE 02: Design System and Experience Blueprint
- **Phase ID:** `PHASE-02` · **Status:** `BLOCKED` *(4 specification documents complete on disk; implementation tokens, primitive components, & mask geometric test blocked until Phase 01 SVG authoring & owner sign-offs complete)*
- **Reference Timestamps:** Global tokens, transitions, layout rules & 9 homepage compositions (`00:00–02:14`).
- **Objective:** Translate walkthrough telemetry and Phase 01 assets into a complete design system, mathematically verified coconut-canopy hero animation blueprint (`COCONUT_CANOPY_MOTION_SPEC.md`), full 9-section homepage composition wireframe blueprint, responsive/accessibility safeguards, and ready-to-use CSS/UI tokens & base primitives.
- **Deliverables:**
  - [`docs/design/EDITORIAL_DESIGN_SYSTEM.md`](docs/design/EDITORIAL_DESIGN_SYSTEM.md) *(complete on disk)*
  - [`docs/design/COCONUT_CANOPY_MOTION_SPEC.md`](docs/design/COCONUT_CANOPY_MOTION_SPEC.md) *(complete on disk)*
  - [`docs/design/HOMEPAGE_LAYOUT_BLUEPRINT.md`](docs/design/HOMEPAGE_LAYOUT_BLUEPRINT.md) *(complete on disk)*
  - [`docs/design/RESPONSIVE_DESIGN_SPEC.md`](docs/design/RESPONSIVE_DESIGN_SPEC.md) *(complete on disk)*
  - *(Gated implementation step inside Phase 02 after Phase 01 completes):* Updated tokens & `Noto Serif Tamil` in `src/app/globals.css` / `layout.tsx`, plus reusable `GhostCtaButton`, `KolamWatermark`, and `OrganicBlend` base primitives + mask geometry verification harness.
- **Visual & Functional Outcome:** Unambiguous typography scale, AA-verified `#FDF5EC`/`#F5E6D6`/`#80210D`/`#120705`/`#EA9044`/`#FFE8C2`/`#23130E`/`#5E473E` palette, crisp `0px` editorial framing, top-aligned footer / bilateral header specs, viewport-adaptive `(50%, 34%)` vector curtain formula for Coconut Canopy scaling, and all 9 homepage sections wired on paper before writing Phase 03/04 UI.
- **Executable Tasks:**
  - [x] Specify complete palette contrast pairs, responsive `clamp()` font hierarchy, vertical spacing (`120–150px`), 12-col/4-col grids, `0px` framing rules, negative overlap constraints, watermark caps (`<= 12%`), bilateral Header, symmetrical Footer, and Ghost CTA rules (`EDITORIAL_DESIGN_SYSTEM.md`).
  - [x] Evaluate SVG/CSS masking architectures (`Option A` bitmap CSS mask scale vs `Option B` repainting `mask-size` vs **`Option C` stationary video + composited vector `#FDF5EC` curtain scaled around `(50%, 34%)`**) and define geometric `targetScale = (hypot(vw*0.5, vh*0.66) / R_pixel_core) * 1.15` formula (`COCONUT_CANOPY_MOTION_SPEC.md`).
  - [x] Specify section-by-section content, verified assets, layout, typography, colours, spacing, animation, interactions, and mobile arrangement for all 9 homepage bands (`HOMEPAGE_LAYOUT_BLUEPRINT.md`).
  - [x] Specify `320–1600px+` breakpoints, keyboard focus traps, `prefers-reduced-motion`, WCAG AA scrim protections, `<video>` preload/error fallbacks, `overflow-x: clip` sticky rule, and GSAP route cleanup (`RESPONSIVE_DESIGN_SPEC.md`).
  - [ ] *(Blocked on Phase 01 SVG completion)* Apply updated CSS tokens & `Noto Serif Tamil` font variable in `src/app/globals.css` & `src/app/layout.tsx`, and build shared primitive helpers (`GhostCtaButton.tsx`, `KolamWatermark.tsx`, `OrganicBlend.tsx`, updated `Container.tsx` `max-w-[1280px]`).
  - [ ] *(Blocked on Phase 01 SVG completion)* Run geometric testing of `coconut-canopy-mask.svg` scale expansion (`1 → targetScale`) across `1280×720`, `1440×900`, `1600×850`, and `375×812` to confirm crisp vector edges, zero corner gaps, and legible headline contrast prior to unlocking Phases 03–04.
- **Probable Files:** `docs/design/{EDITORIAL_DESIGN_SYSTEM,COCONUT_CANOPY_MOTION_SPEC,HOMEPAGE_LAYOUT_BLUEPRINT,RESPONSIVE_DESIGN_SPEC}.md`, `src/app/globals.css`, `src/app/layout.tsx`, `src/components/ui/{GhostCtaButton,KolamWatermark,OrganicBlend,Container,SectionHeading}.tsx`.
- **Dependencies:** `PHASE-00`, `PHASE-01`.
- **Risks:** Scaling jagged coconut palm mask blurring under CSS bitmap caching (mitigated by Option C vector overlay testing); `overflow: hidden` breaking sticky Guest Voices column (mitigated via `overflow-x: clip`); typography contrast loss over bright video frames.
- **Validation & Acceptance Checklist:**
  - [x] All `4` Phase 02 architecture/design specification files written completely and verified for `BROKEN_MD_LINKS = 0`.
  - [ ] Contrast checks (`>= 4.5:1` body, `>= 3:1` display) verified for every surface + scrim pairing.
  - [ ] Vector mask geometric scaling verified visually without raster blur, unclipped corners, or scroll jank.
  - [ ] `npm run lint`, `npm run typecheck`, `npm run build` exit `0` after Phase 02 token/primitive setup.
- **Measurable Exit Criteria:** All Phase 01 gates closed, design tokens & shared primitives built without errors, geometric canopy scale math tested visually across target desktop ratios, and both Phase 01 & Phase 02 formally signed off before unlocking **Phase 03** and **Phase 04**.

---

### PHASE 03: Header and Global Navigation
- **Phase ID:** `PHASE-03` · **Status:** `NOT STARTED`
- **Reference Timestamps:** `00:00–00:25`, `02:05–02:16`, `02:36–02:58`.
- **Objective:** Replace the left-aligned overlay bar with a symmetrical centered-crest bilateral header featuring transparent initial hero overlay, downward-scroll auto-hide, upward-scroll frosted reveal, active orange route highlighting, and dark `#120705` mobile navigation drawer.
- **Visual Outcome:** Desktop `grid-cols-[1fr_auto_1fr]` centered around the official Thennan crest (`~84px` height), crisp serif/sans nav links (`<= 14–16px`, `500` weight, active link in `#EA9044` / `#80210D`), transparent at `y = 0` on Hero, frosted `#FDF5EC/92` reveal on scroll-up; symmetric mobile top bar (`Menu` \| `Logo` \| `Reserve/Action`).
- **Functional Outcome:** Zero layout jump when hiding/revealing, route active state across multi-page routes, full keyboard Focus/Escape/ARIA drawer support via `useDialogLifecycle`.
- **Executable Tasks:**
  - [ ] Measure exact bilateral header height (`84px`), crest sizing (`~48–56px`), link spacing, and frosted cream opacity (`backdrop-blur-sm`) from walkthrough frames.
  - [ ] Implement `grid-cols-[1fr_auto_1fr]` bilateral alignment in `src/components/layout/Header.tsx` with symmetrical link parity (`Home · About` \| `[Crest]` \| `Menu · Contact` or balanced `3+3` per Phase 01 sign-off).
  - [ ] Implement `scrollY`-delta direction listener (with deadzone threshold to avoid flicker): transparent at top (`scrollY <= 12`), `-translate-y-full` on downward scroll, `translate-y-0 bg-cream/92 backdrop-blur-sm` on upward scroll, plus pathname reset.
  - [ ] Configure `usePathname()` active-route accent highlighting (`aria-current="page"` + `#80210D`/`#EA9044`).
  - [ ] Build symmetric `<1024px` mobile bar (`Menu` button \| centered crest \| quick `Reserve` / CTA trigger) and update `src/components/layout/MobileNav.tsx` for full route list + CTA inside `#120705` drawer.
  - [ ] Ensure skip-to-content link, `Escape` key closing, focus restoration, and zero overlap with pinned Hero GSAP stage.
- **Probable Files:** `src/components/layout/Header.tsx`, `src/components/layout/MobileNav.tsx`, `src/data/restaurant.ts`, `src/hooks/useDialogLifecycle.ts`.
- **Dependencies:** `PHASE-00`, `PHASE-01`, `PHASE-02`.
- **Risks:** Mobile `backdrop-blur` jitter; accidental hiding during tiny iOS bounce scrolls (mitigate with `scrollY > 80` threshold).
- **Validation Tasks:** Verify `1440px`, `1280px`, `768px`, `375px` states (top transparent, scroll-down hidden, scroll-up frosted, mobile drawer keyboard trap), `lint`/`typecheck`/`build`.
- **Exit Criteria:** Header geometry, scroll-hide/reveal physics, active states, and mobile drawer pass responsive & accessibility verification.

---

### PHASE 04: Cinematic Coconut Canopy Hero Portal
- **Phase ID:** `PHASE-04` · **Status:** `NOT STARTED`
- **Reference Timestamps:** `00:00–00:25`.
- **Objective:** Recreate the centered `#FDF5EC` landing hero featuring the pinned expanding **Coconut Canopy Silhouette** video portal (`COCONUT_CANOPY_DESIGN_SPEC.md`, `COCONUT_CANOPY_MOTION_SPEC.md`) expanding smoothly edge-to-edge on scroll with crisp readable contrast.
- **Visual Outcome:** Full-viewport `#FDF5EC` canvas (`00:00`), centered original twin coconut-palm silhouette revealing looping footage (`hero-portal.mp4` or approved clip), crisp `#FFFDF9`/`#FFE8C2` display headline stack over subtle central contrast scrim (`No mix-blend-mode: difference`), bottom `SCROLL TO EXPLORE`, cleanly expanding `scale(1) → scale(targetScale)` edge-to-edge (`00:05–00:25`).
- **Functional Outcome:** Smooth GSAP `ScrollTrigger` `pin: true, scrub: 0.65` portal expansion (`Option C` stationary video + composited vector overlay curtain), accessible Pause/Play toggle on video, `<video onError>` poster fallback, and clean non-pinned `<1024px` & `prefers-reduced-motion` behaviour.
- **Executable Tasks:**
  - [ ] Verify exact approved hero loop video (`public/media/videos/hero-portal.mp4` or Phase 01 alternative) + poster fallback (`01-garden-at-night.webp` / `wok.jpg`).
  - [ ] Wire `Option C` stationary `<video>` (`inset-0 w-full h-full object-cover muted loop playsInline preload="metadata"`) under `#FDF5EC` vector canopy curtain (`public/brand/coconut-canopy-mask.svg` geometry).
  - [ ] Implement centered serif H1 (`Thennan Cholai`) + `#FFE8C2` Tamil/tagline stack above protective radial dark gradient scrim (`<= 0.46` alpha inside canopy core).
  - [ ] Implement bottom `SCROLL TO EXPLORE` micro-indicator fading cleanly at `0.00 → 0.12` progress.
  - [ ] Establish GSAP `ScrollTrigger` pinned container (`gsap.context()` + `gsap.matchMedia('(min-width: 1024px)')`, `invalidateOnRefresh: true`) driving dynamic viewport `targetScale` around `(50%, 34%)` + final `0.78–0.96` curtain fade cleanly without overflow or shift on unpin.
  - [ ] Build accessible Pause/Play video control + `<video onError>` poster fallback + `useReducedMotion` non-pinned static/poster view + mobile `< 1024px` layout.
- **Probable Files:** `src/components/sections/HeroArrivalSection.tsx`, `src/app/globals.css`, `public/brand/coconut-canopy-mask.svg`, `src/data/media.ts`.
- **Dependencies:** `PHASE-00`, `PHASE-01`, `PHASE-02`, `PHASE-03`.
- **Risks:** Vector mask corner exposure on ultrawide ratios (solved by dynamic `hypot` formula + curtain fade tail); unpin jump into Section 2; iOS Safari sticky video paint.
- **Validation Tasks:** Inspect begin/mid/end scroll frames at `1600×850`, `1440×900`, `1280×720`, `768px`, and `375px`; test Pause button, broken `<video>` fallback, `prefers-reduced-motion: reduce`, and `lint`/`typecheck`/`build`.
- **Exit Criteria:** Pinned Coconut Canopy portal scales edge-to-edge smoothly on desktop, releases cleanly into Phase 05, maintains WCAG AA headline legibility at every frame, and degrades safely on mobile/reduced motion.

---

### PHASE 05: Asymmetric Culinary Collage
- **Phase ID:** `PHASE-05` · **Status:** `NOT STARTED`
- **Reference Timestamps:** `00:26–00:29`.
- **Objective:** Replace the upper *Enter the Grove* card container feel with the airy `#FDF5EC` three-image asymmetric culinary & garden collage featuring negative-margin image overlap, zero border radius, restrained 4-line copy, and `( ↗ )` ghost circular CTA.
- **Visual Outcome:** Left large `48px` serif heading (highlighting one key word in `#80210D`) above a *kolam*-masked circular secondary dish cut, tall dominant sharp-edged vertical center photograph, overlapping right horizontal photo breaking left via negative margin (`-ml-24`/`lg:-ml-36`), compact right `Plus Jakarta Sans` paragraph (`<= 40` words), and `( ↗ ) About Us` CTA.
- **Functional Outcome:** Clean responsive stacking below `1024px` without clipped text or overlapping collision; working route/action link per CTA decision.
- **Executable Tasks:**
  - [ ] Measure column proportions, vertical offset, negative overlap offset (`margin-left`), and image ratios from frames `00:26–00:29`.
  - [ ] Select authentic Thennan images for dominant vertical, overlapping secondary, and *kolam*-masked culinary accent slots (`02-banana-leaf-meal.webp`, `03-tent-dining.webp`, `04-curry.webp` / `16-pallipalayam-chicken.webp`).
  - [ ] Implement unboxed `rounded-none` 12-column asymmetric collage component (`src/components/sections/CulinaryCollageSection.tsx`) with generous `py-28 lg:py-36` whitespace.
  - [ ] Compose tight single-thought editorial copy (`<= 40` words) and wire `( ↗ )` `GhostCtaButton` destination (`/about` per Phase 12 / pending CTA check).
  - [ ] Implement mobile (`375px`) and tablet (`768px`) non-overlapping editorial stack and subtle entrance reveal (`opacity` + tiny `y` transform).
- **Probable Files:** `src/components/sections/CulinaryCollageSection.tsx` *(new)*, `src/components/ui/GhostCtaButton.tsx`, `src/app/page.tsx`.
- **Dependencies:** `PHASE-01`, `PHASE-02`, `PHASE-04` rhythm.
- **Risks:** Overlapping negative margin colliding with caption copy on `1024px` narrow laptops; awkward aspect cropping on vertical slot.
- **Validation Tasks:** Verify desktop (`1440px`/`1280px`), tablet (`768px`), and mobile (`375px`) overlap geometry + CTA hover/focus + build checks.
- **Exit Criteria:** Section matches the `00:26–00:29` airy negative-margin overlap and sharpness on desktop while stacking cleanly on mobile.

---

### PHASE 06: Heritage Story and Dark Vision Band
- **Phase ID:** `PHASE-06` · **Status:** `NOT STARTED`
- **Reference Timestamps:** `00:30–00:39`.
- **Objective:** Recreate the light-to-dark continuous storytelling chapter pairing a faint architectural *kolam* watermark story block (`00:30–00:32`), an organic feathered panoramic grove transition (`00:32–00:36`), and an obsidian `#120705` craftsmanship vision band (`00:36–00:39`).
- **Visual Outcome:** Left-cropped faint (`8–12%`) *kolam* watermark behind `#FDF5EC`, unboxed featured photo paired with large display typography (`Rooted in Coimbatore` / `Pure Chekku Oil`), smooth organic torn/feathered transition across a wide twilight/golden-hour coconut-lawn vista with subtle serif quote overlay, seamlessly darkening via organic brush edge into solid `#120705` featuring a faint bottom botanical/temple silhouette, crisp white serif manifesto + `#D6C3B6` body on left, and tall flush-bottom photograph on right (`~75–80vh`).
- **Functional Outcome:** Zero hard seam lines between `#FDF5EC` cream and `#120705` obsidian sections; legible contrast across panorama and dark vision blocks.
- **Executable Tasks:**
  - [ ] Craft original faint left-cropped *kolam* background watermark SVG and organic deckled SVG/CSS mask dividers (`OrganicBlend`).
  - [ ] Implement Heritage Story top block (`00:30–00:32`) on `#FDF5EC` using `KolamWatermark`, unboxed photography (`06-tent-view.webp` or `03-tent-dining.webp`), and large serif display typography with `#80210D` keyword accent.
  - [ ] Build panoramic grove transition (`00:32–00:36`) with `-mt-16` / `-mt-24` overlap (`05-garden-daylight.webp` or approved golden-hour panorama), top cream feather, legible dark scrim behind white serif copy, and bottom obsidian torn/feathered edge blend.
  - [ ] Build `#120705` Obsidian-Crimson Vision band (`00:36–00:39`) with subtle bottom ambient crest/palm silhouette, left editorial manifesto (`<= 60` words), and flush-bottom tall visual plane on right (`08-evening-palms.webp` / night entrance portrait).
  - [ ] Test responsive flow at `375px` & `768px` (ensure organic blend masks scale smoothly without visible stripes).
- **Probable Files:** `src/components/sections/HeritageVisionSection.tsx` *(new)*, `src/components/ui/KolamWatermark.tsx`, `src/components/ui/OrganicBlend.tsx`, `src/app/page.tsx`.
- **Dependencies:** `PHASE-01`, `PHASE-02`, `PHASE-05`.
- **Risks:** SVG mask seam sub-pixel hairline gaps on scaled screens (overlap masks by `2px` inside negative margin); white text becoming unreadable on bright daylight lawn sky (apply multi-stop scrim).
- **Validation Tasks:** Inspect `00:30–00:39` light-panorama-dark transitions across fractional browser zooms & mobile widths + run `lint`/`typecheck`/`build`.
- **Exit Criteria:** Top cream band flows continuously through panoramic grove vista into deep `#120705` vision band matching `00:30–00:39`.

---

### PHASE 07: Signature Dish Carousel
- **Phase ID:** `PHASE-07` · **Status:** `NOT STARTED`
- **Reference Timestamps:** `00:39–00:43`.
- **Objective:** Replace `SpatialTableSection` tabs/tilting box with the walkthrough's centered spotlight dish carousel floating over a `#FDF5EC` cream stage and pale `#F5E6D6` halo, flanked by circular `<`/`>` controls and floating `Cormorant Garamond` italic captions.
- **Visual Outcome:** Centered H2 (`A Taste of Tradition` / Thennan culinary header) + 2-line subtitle; centered plate/dish stage backed by dark temple-crimson *kolam* rosette medallion & outer `#F5E6D6` soft circular halo; oversized `56px` italic top-left and bottom-right mood phrases; circular hairline `<` / `>` buttons at outer flanks; centered active dish title, verified concise note (and honest verified INR price if approved in Phase 01), and `( ↗ ) View Full Menu` ghost CTA.
- **Functional Outcome:** Interactive slide state (mouse click, arrow keys `ArrowLeft`/`ArrowRight`, mobile touch swipe), ARIA live slide announcement (`aria-live="polite"`), zero unverified dish claims.
- **Executable Tasks:**
  - [ ] Confirm dish list & captions derived exclusively from `MENU_SPOTLIGHTS` / verified menu data (`src/data/menu.ts`).
  - [ ] Design original Thennan *kolam* rosette medallion (`#80210D` / `#120705`) + `#F5E6D6` concentric halo backdrop.
  - [ ] Rebuild `src/components/sections/SpatialTableSection.tsx` (or `DishCarouselSection.tsx`) matching centered plate composition, floating top-left/bottom-right italic phrases, and circular hairline `<`/`>` controls.
  - [ ] Wire slide transitions (`transform` + `opacity`, `<= 450ms`, instant under `prefers-reduced-motion`), keyboard arrows, touch swipe support, and optional quick-inspect / `( ↗ ) View Full Menu` CTA (`/menu`).
  - [ ] Verify mobile (`375px`) positioning of italic mood captions and arrows so they never clip the central medallion.
- **Probable Files:** `src/components/sections/SpatialTableSection.tsx` *(refactored)*, `src/data/menu.ts`, `src/components/ui/GhostCtaButton.tsx`.
- **Dependencies:** `PHASE-01`, `PHASE-02`, `PHASE-06`.
- **Risks:** Non-transparent rectangular food photos looking harsh over a floral halo (resolve via clean circular/soft-edged mask framing or approved cutouts per Phase 01); narrow tablet caption overlap.
- **Validation Tasks:** Keyboard navigation check, touch swipe check, slide bounds test (`wrap-around`), contrast check, `lint`/`typecheck`/`build`.
- **Exit Criteria:** Centered carousel visually matches `00:39–00:43` rhythm, announces active dish accessibly, and contains only verified Thennan data.

---

### PHASE 08: Photography Mosaic
- **Phase ID:** `PHASE-08` · **Status:** `NOT STARTED`
- **Reference Timestamps:** `00:43–00:48` *(verified `2 + 4 + 4` = `10` tile layout)*.
- **Objective:** Implement the sharp `0px`-radius editorial photography mosaic highlighting Thennan Cholai's dining atmosphere, plates, and gatherings with generous right-top editorial whitespace (`2` left tiles + editorial block on Row 1, `4` tiles Row 2, `4` tiles Row 3) and mobile swipe gallery.
- **Visual Outcome:** Crisp unboxed square/portrait `0px`-radius photographs on `#FDF5EC` separated by tight `16px` cream gutters, gentle internal `scale-[1.03]` hover zoom without changing frame size, Row 1 right editorial heading + concise summary.
- **Functional Outcome:** Zero layout shift, meaningful descriptive `alt` attributes per photograph, smooth horizontal swipe carousel on mobile (`<= 767px`) with scroll-snap/controls.
- **Executable Tasks:**
  - [ ] Finalise 10 curated Thennan photographs (combining `01..08` with Phase 01-approved staged sets or curated subset if fewer approved).
  - [ ] Build responsive `2 + 4 + 4` desktop CSS Grid (`src/components/sections/PhotoMosaicSection.tsx`) matching `00:43–00:48` framing & top-right editorial title block spacing.
  - [ ] Implement subtle hover image zoom (`overflow-hidden rounded-none`) gated under `@media (hover: hover)` and reduced motion.
  - [ ] Build mobile (`< 768px`) horizontal swipe strip (`snap-x snap-mandatory`) with optional lightbox preview if appropriate without adding chrome clutter.
  - [ ] Audit `alt` text descriptions against `src/data/media.ts` and `Next.js <Image sizes>` optimization.
- **Probable Files:** `src/components/sections/PhotoMosaicSection.tsx` *(new)*, `src/data/media.ts`, `src/app/page.tsx`.
- **Dependencies:** `PHASE-01`, `PHASE-02`, `PHASE-07`.
- **Risks:** Mixed aspect ratios distorting grid rows (enforce uniform `aspect-[4/5]` or `aspect-square` + `object-cover` matching portrait/landscape orientation cleanly).
- **Validation Tasks:** Inspect desktop `1440px` (`2+4+4` geometry), tablet `768px`, mobile `375px` swipe, Next `<Image>` sizing warnings, `lint`/`typecheck`/`build`.
- **Exit Criteria:** Mosaic reproduces `00:43–00:48` composition & sharpness with zero stock photos.

---

### PHASE 09: Horizontal Storytelling Timeline
- **Phase ID:** `PHASE-09` · **Status:** `NOT STARTED`
- **Reference Timestamps:** `00:48–01:52`.
- **Objective:** Build the dark `#120705` pinned horizontal scroll journey (`xPercent` GSAP ScrollTrigger scrub) telling Thennan Cholai's origin, philosophy, and Coimbatore dining zones/spaces (`Coconut Grove Lawn`, `Private Tent Pavilions`, `Family Group Tents`, `Evening Film Lawn`) connected by a continuous `1px` axis and rotating *kolam* node badges.
- **Visual Outcome:** Solid `#120705` canvas opening cleanly into a horizontal panoramic journey featuring `~200px` white serif markers (`2025` incorporation / `01`..`04` zone numerals), `~100px` chapter heading (`Where We Serve` / `The Spaces You Dine`), alternating above-axis / below-axis typography & `( ↗ )` CTA links, continuous `1px solid #3E3E3E` horizontal hairline carrying dark circles with slow-rotating `#EA9044` *kolam* icons, and tall + staggered multi-photo groupings (`0px` radius).
- **Functional Outcome:** On `>= 1024px` desktop (`!reducedMotion`), vertical scroll pins section and drives smooth horizontal track (`gsap.matchMedia()`); on `< 1024px` mobile/tablet or `prefers-reduced-motion`, cleanly renders a vertical staggered stack without pinning traps or horizontal page scrollbar overflow. Every `( ↗ )` CTA opens `/reserve` or preselected space action cleanly.
- **Executable Tasks:**
  - [ ] Draft truthful, client-grounded milestones & Coimbatore space entries (`2025 · Chinnavedampatti`, `Coconut Grove Lawn`, `Private Tent Pavilions`, `Group Celebrations & Lawn Screen`) replacing fabricated multi-city Rameshwaram years.
  - [ ] Implement continuous horizontal `1px` axis spine + rotating original *kolam* badge markers centered vertically across desktop track.
  - [ ] Lay out alternating above/below axis stops + paired staggered photo clusters (`src/components/sections/HorizontalTimelineSection.tsx`).
  - [ ] Wire GSAP `ScrollTrigger` (`pin: true, scrub: 1, invalidateOnRefresh: true`) scoped inside `gsap.context()` and `gsap.matchMedia('(min-width: 1024px)')` so width recalculates accurately on resize.
  - [ ] Build clean vertical responsive layout for `< 1024px` and reduced motion (`no pin`, full keyboard reachability for every CTA).
  - [ ] Verify header hides smoothly (`Phase 03`) so nothing obscures `200px` numerals during pinned scroll.
- **Probable Files:** `src/components/sections/HorizontalTimelineSection.tsx` *(new)*, `src/data/restaurant.ts`, `src/app/page.tsx`.
- **Dependencies:** `PHASE-01`, `PHASE-02`, `PHASE-08`.
- **Risks:** Horizontal overflow bleeding `body` width; ScrollTrigger end length feeling too fast/slow; Next.js route navigation leaving stuck GSAP pin-spacers if cleanup fails (`ctx.revert()` required).
- **Validation Tasks:** Stress test resize across `1440px <-> 768px`, verify route switch cleanup (no orphan pin-spacer divs), keyboard Tab navigation through pinned items without losing focus off-screen, `lint`/`typecheck`/`build`.
- **Exit Criteria:** Pinned horizontal alternating timeline scrubs smoothly at `1440px`/`1280px`, degrades cleanly at `<= 1023px` and `reducedMotion`, and uses 100% factual Thennan Cholai narrative.

---

### PHASE 10: Guest Voices
- **Phase ID:** `PHASE-10` · **Status:** `NOT STARTED`
- **Reference Timestamps:** `01:52–02:01`.
- **Objective:** Build the `#FDF5EC` staggered dual-column feedback showcase flanking a sticky centered editorial heading (`Voices of Our Guests` + `( ↗ )` CTA) while strictly respecting zero-fabrication content rules.
- **Visual Outcome:** Sticky centered block flanked by left and right columns of borderless `#F5E6D6` (`0px`) cards displaying `28px` `#5E473E` Cormorant quotes & clear attribution, with generous center horizontal gutter (`gap-8 lg:gap-14`) preventing frame `01:55` card-to-headline collision.
- **Functional Outcome:** If client review permission is confirmed in Phase 01, render verified public Google Maps / District highlights (`Mahesh Ramachandran`, `sunder s.m`, `Neeraj Prakash`, aggregate `4.3 / 5 across 1,207 Google reviews`); if client review publishing permission remains unconfirmed, present truthful editorial **Menu & Atmosphere Highlights** (observed dishes, venue differentiators like `Private Tents`, `100% Chekku Oil`, `Free Parking & Family Lawn`) without inventing customer quotes or stars.
- **Executable Tasks:**
  - [ ] Confirm Phase 01 testimonial permission status (`verified customer reviews` vs `honest signature-highlight editorial alternative`).
  - [ ] Define data structure (`GUEST_VOICES` or `ATMOSPHERE_VOICES` in `src/data/restaurant.ts`) avoiding fabricated customer names/quotes.
  - [ ] Implement `src/components/sections/GuestVoicesSection.tsx` with 3-column desktop geometry (`left staggered track` | `sticky center col` | `right staggered track`), wide center clearance avoiding overlap at `1280px`–`1600px`, and borderless `#F5E6D6` cards (`rounded-none`).
  - [ ] Wire sticky center CTA (`GhostCtaButton`: e.g. `/reserve` or `/contact#highlights`).
  - [ ] Ensure mobile (`375px`) stacks center intro first, then clean single-column quote cards without sticky trapping.
- **Probable Files:** `src/components/sections/GuestVoicesSection.tsx` *(new)*, `src/data/restaurant.ts`, `src/types/restaurant.ts`, `src/app/page.tsx`.
- **Dependencies:** `PHASE-01`, `PHASE-02`, `PHASE-09`.
- **Risks:** Center sticky column colliding with staggered columns on `1280px`; accidentally violating `content-integrity.md` by printing unapproved fake quotes.
- **Validation Tasks:** Inspect `1280px`, `1440px`, `768px`, `375px` column separation, verify zero fabricated reviews, `lint`/`typecheck`/`build`.
- **Exit Criteria:** Section matches `01:52–02:01` staggered visual rhythm with zero overlap and 100% truthful/approved content.

---

### PHASE 11: Global Footer
- **Phase ID:** `PHASE-11` · **Status:** `NOT STARTED`
- **Reference Timestamps:** `02:02–02:04` *(plus `02:32–02:34`, `02:53–02:54`, `03:03–03:06`)*.
- **Objective:** Rebuild `Footer.tsx` in `#120705` Obsidian-Crimson featuring the walkthrough's exact **top-aligned** symmetrical 3-column vertical geometry, oversized centered brand crest + 4 circular outline social/contact buttons, horizontal hairline divider, and 3-column utility/location bar.
- **Visual Outcome:** Deep `#120705` backdrop (`pt-24 sm:pt-36 pb-10`), Left top-aligned vertical Cormorant menu (`24px`, `#FFFDF9`, active route `#EA9044`), Center stacked crest + Tamil/English wordmark + `4` circular `40px` `1px`-bordered social/map icons, Right top-aligned `md:text-right` vertical menu, `1px solid #3E3E3E` bottom rule, and 3-part footer utility strip (`© Thennan Cholai (தென்னஞ்சோலை)` \| `Chinnavedampatti, Coimbatore · Veg & Non-Veg` \| `Demo & Rights Notice` / client info).
- **Functional Outcome:** Shared cleanly across `/` and all `/about`, `/menu`, `/gallery`, `/contact`, `/reserve`, `/inquiries` routes with active route highlighting and valid external `rel="noopener noreferrer"` links.
- **Executable Tasks:**
  - [ ] Confirm left (`Home`, `About`, `Menu`, `Reserve`, `Contact`) and right (`Gallery`, `Private Tents`, `Google Maps`, `Events`) link list parity using only working routes/verified destinations.
  - [ ] Refactor `src/components/layout/Footer.tsx` (`'use client'` if `usePathname()` highlights active route, or extract small `FooterActiveLink` keeping Server Component root!).
  - [ ] Render centered brand crest (`public/brand/thennan-cholai-logo.jpg` or Phase 01 SVG crest + `*sikku kolam*` line framing) with Tamil `தென்னஞ்சோலை` & `SUVAIYIN SORGAM`.
  - [ ] Add 4 circular `40px` outline icon buttons (Instagram `@thennancholai`, Google Maps, Phone/Contact if approved, Directions/WhatsApp fallback) with explicit accessible names.
  - [ ] Add `1px solid #3E3E3E` divider + 3-column bottom bar displaying honest demo/rights disclaimers or client-confirmed metadata.
  - [ ] Design clean stacked/centered mobile (`375px`) adaptation.
- **Probable Files:** `src/components/layout/Footer.tsx`, `src/data/restaurant.ts`, `src/components/ui/BrandLogo.tsx`.
- **Dependencies:** `PHASE-02`, `PHASE-03`.
- **Risks:** Active footer link state requiring client boundary (isolate interactive link state cleanly so static footer renders fast); contrast below AA on hairline icons (`use #D6C3B6` / `#EA9044` on `#120705`).
- **Validation Tasks:** Verify active route state across all routes, responsive stacks (`1440px`, `768px`, `375px`), contrast & accessibility audit, `lint`/`typecheck`/`build`.
- **Exit Criteria:** Footer matches `02:02–02:04` symmetrical top-aligned 3-column geometry across every route using truthful Thennan Cholai data.

---

### PHASE 12: Additional Pages
- **Phase ID:** `PHASE-12` · **Status:** `NOT STARTED`
- **Reference Timestamps:** `02:15–02:36` (`/about`), `02:37–02:57` (`/menu`), `02:58–03:06` (`/contact`), plus gallery (`00:43–00:48` / Reels), `/reserve`, and `/inquiries` route extensions.
- **Objective:** Implement complete, purposeful secondary pages matching the walkthrough's typography, whitespace, sharp framing, dark/light alternation, interactive controls, and header/footer continuity.
- **Visual & Functional Outcome (Per Route Family):**
  1. **`/about` (`02:15–02:36`):** Giant centered serif opening headline (`South Indian Soul, Coimbatore Palms`), wide `0px`-radius venue hero shot, unboxed story manifesto, dark `#120705` interactive **`T · H · E · N · N · A · N` Monogram Pillars Stepper** inside a central `#EA9044` diamond/kolam frame, light sourcing & culinary philosophy carousel (left `16:10` photo + right controls/dots — covering `100% Chekku Oil`, coconut grove dining, family hospitality), and symmetrical Footer.
  2. **`/menu` (`02:37–02:57`):** Centered giant display hero over faint geometric *kolam* watermark + full-bleed dish strip + **alternating `#FDF5EC` cream and `#120705` dark category strips** with 3-column sharp-corner dish showcases, search/dietary filter pills (Veg / Non-Veg / Beverages & Desserts), interactive Dish Inquiry List / tray (non-transactional demo helper), full-bleed twilight venue break, stat band (honest verified metrics only — e.g., dining spaces, observed specialties, city location), and 3-column Coimbatore dining zone / space cards + Footer.
  3. **`/gallery`:** Full unboxed photo gallery + `9:16` official reels gallery (`01..04.mp4`, `preload="none"`, `onError` poster + Instagram fallback) with clean category filter (`All`, `Garden & Tents`, `Food & Drinks`, `Reels`) and accessible image/video lightbox (`useDialogLifecycle`).
  4. **`/contact` (`02:58–03:06`):** Centered display hero + 2-column intro (`Location`, `Hours`, `Contact`, Google Maps verified link beside `07-entrance.webp`/`10-night-entrance.webp`) + full-width `#120705` bordered input inquiry form band + **`"Because Words Aren't Always Enough"` creator & reel feature strip** + Footer.
  5. **`/reserve` & `/inquiries` (if confirmed in Phase 01 vs unified modal/page):** Dedicated reservation/private-tent/events inquiry interface reusing validated booking logic (clear `DEMO PREVIEW` / static dispatch options via prefilled WhatsApp/`mailto:` without faking database confirmation, or routed to under-construction notice if governed by CTA rule).
- **Executable Tasks:**
  - [ ] Confirm final route map (`/about`, `/menu`, `/gallery`, `/contact`, `/reserve`, `/inquiries`) and navigation placement from Phase 01/03.
  - [ ] Build `src/app/about/page.tsx` + interactive `MonogramPillarsStepper` & `PhilosophyCarousel` components (`'use client'` leaf components only).
  - [ ] Build `src/app/menu/page.tsx` + `MenuExplorer` implementing alternating `#FDF5EC`/`#120705` bands, dietary/search filters, optional inquiry tray, and verified `MENU_ITEMS` data (`priceInr: null` honest handling or client-approved prices).
  - [ ] Build `src/app/gallery/page.tsx` reusing accessible `useDialogLifecycle` for lightbox & video fallback.
  - [ ] Build `src/app/contact/page.tsx` featuring `#120705` bordered input inquiry band (`03:00`) + video/reel showcase strip (`03:01–03:02`).
  - [ ] Build `src/app/reserve/page.tsx` & `src/app/inquiries/page.tsx` (reusing `ReservationModal` field schema/validation cleanly inside page layout instead of duplicating logic, plus clear demo disclaimer or CTA policy compliance).
  - [ ] Clean up/retire superseded homepage sections or re-compose `src/app/page.tsx` from Phases 04–10 without leaving dead component bloat.
- **Probable Files:** `src/app/about/page.tsx`, `src/app/menu/page.tsx`, `src/app/gallery/page.tsx`, `src/app/contact/page.tsx`, `src/app/reserve/page.tsx`, `src/app/inquiries/page.tsx`, `src/components/sections/` or `src/components/pages/`, `src/data/menu.ts`, `src/data/media.ts`, `src/data/restaurant.ts`.
- **Dependencies:** `PHASE-01`, `PHASE-02`, `PHASE-03`, `PHASE-11` (and carousel/gallery patterns from `PHASE-07`/`08`).
- **Risks:** Scope bloat from building unused thin routes; accidentally inventing unconfirmed menu prices or form submission backends; leaving orphaned code from previous `/` homepage.
- **Validation Tasks:** Verify every `<Link>` and `<form>` across all routes, keyboard navigation on Monogram stepper, filters, lightbox, and forms, `npm run lint`, `npm run typecheck`, `npm run build`.
- **Exit Criteria:** Every confirmed secondary route renders cohesive editorial layout matching `02:15–03:06`, passes accessibility checks, and stays free of fabricated business data.

---

### PHASE 13: Responsive, Motion and Technical Refinement
- **Phase ID:** `PHASE-13` · **Status:** `NOT STARTED`
- **Reference Timestamps:** Global UX & transitions across `00:00–03:06`.
- **Objective:** Audit and harden responsiveness, GSAP ScrollTrigger lifecycles across client route changes, motion restraint, touch ergonomics, accessibility, performance, SEO metadata, and zero console/network errors across all pages.
- **Visual & Functional Outcome:** Consistent frame-accurate layout across `1440px`, `1280px`, `768px`, and `375px`; smooth ScrollTrigger cleanup between App Router navigations; WCAG AA contrast and complete keyboard accessibility.
- **Executable Tasks:**
  - [ ] Audit & refine desktop (`1440px`) and laptop (`1280px`) breakpoints across `/` and all subpages (check sticky headers, negative overlaps, mosaic alignments).
  - [ ] Audit & refine tablet (`768px`) and mobile (`375px`) viewports (verify `0px` horizontal overflow `document.documentElement.scrollWidth <= window.innerWidth`).
  - [ ] Verify GSAP `ScrollTrigger.refresh()` and `gsap.context()` cleanup on App Router `<Link>` transitions (`/` → `/about` → `/menu` → `/contact` → `/`) with zero orphaned pin spacers or memory leaks.
  - [ ] Audit `useReducedMotion` across every animated component (Hero portal, Collage reveals, Carousel slides, Monogram stepper, Horizontal timeline).
  - [ ] Audit touch interactions (carousel swipe, mobile mosaic horizontal snap, `44×44px` minimum tap targets).
  - [ ] Audit keyboard navigation (`Tab` order, focus rings, `Escape` closing, modal focus restoration via `useDialogLifecycle`) & WCAG AA colour contrast across light/dark/overlay surfaces.
  - [ ] Audit image optimization (`Next/Image` `sizes`, `priority` restricted to above-the-fold LCP) & `<video>` loading (`preload="metadata"`/`"none"`, poster frames, `<video onError>` fallbacks).
  - [ ] Configure per-route SEO `metadata` (title, description, OpenGraph, favicon) without external broken URLs.
  - [ ] Verify zero runtime console errors, hydration warnings, or `404` asset requests.
- **Probable Files:** `src/app/**/page.tsx`, `src/app/layout.tsx`, `src/components/**/*`, `src/hooks/*`.
- **Dependencies:** `PHASE-03` through `PHASE-12`.
- **Risks:** Next.js App Router scroll-restoration interacting oddly with ScrollTrigger `pin: true`; slow LCP if large unresized video/images preload eagerly.
- **Validation Tasks:** Automated `lint`, `typecheck`, `build` + full multi-viewport browser walkthrough + console/network trace verification.
- **Exit Criteria:** Zero material responsive, GSAP lifecycle, accessibility, performance, or console defects remain across all routes.

---

### PHASE 14: Reference Parity and Final Acceptance
- **Phase ID:** `PHASE-14` · **Status:** `NOT STARTED`
- **Reference Timestamps:** Full `00:00–03:06` walkthrough comparison.
- **Objective:** Perform an objective side-by-side comparison of the completed local Thennan Cholai site against `reference-media/rameshwaramcafe-walkthrough.mp4`, resolve visual/timing gaps, verify business CTA compliance, and execute final static & live browser acceptance checks.
- **Visual & Functional Outcome:** Verifiable parity across all sections, scroll choreography, typography hierarchy, transitions, navigation, and multi-page routes with all intentional brand differences documented cleanly.
- **Executable Tasks:**
  - [ ] Re-watch `reference-media/rameshwaramcafe-walkthrough.mp4` (`00:00–03:06`) immediately prior to screenshot capture.
  - [ ] Capture live desktop (`1440px` / `1280px`) and mobile (`375px`) screenshots across `/` (all bands), `/about`, `/menu`, `/gallery`, `/contact`, and `/reserve`.
  - [ ] Compare section-by-section against storyboard: proportions, vertical heights, whitespace balance, negative-margin overlaps, organic blends, carousel halo, `2+4+4` mosaic, timeline alternation, dual-column voices, footer symmetry.
  - [ ] Compare text hierarchy, font weights/italics, display scale ratios, navigation hide/reveal timing, and route fade feel.
  - [ ] Execute targeted refinement passes for every identified visual or behavioural drift.
  - [ ] Verify business CTA compliance (`UNDER CONSTRUCTION — THIS COULD BE YOUR WEBSITE` or confirmed client interactive booking flow) and zero fabricated content / competitor leakage.
  - [ ] Run final `npm run lint`, `npm run typecheck`, `npm run build` (`exit 0`), update `context.md` & `implementation_plan.md`, and write final parity sign-off summary.
- **Probable Files:** All refined UI files + `context.md`, `implementation_plan.md`, parity report artifact/doc.
- **Dependencies:** `PHASE-13`.
- **Risks:** Browser remote debugging blocked in local environment (require manual/scripted Chromium verification before marking Phase 14 `COMPLETE`).
- **Validation Tasks:** Final static gate (`lint`, `typecheck`, `build`) + full live screenshot & interaction verification across every route and viewport.
- **Exit Criteria:** Every phase `00–13` complete, side-by-side parity assessment signed off with zero unapproved gaps, and clean build verified after final edit.

---

## 6. Progress Tracking Summary

- **Total Phases:** `15` (`PHASE-00` through `PHASE-14`)
- **Complete:** **`1` (`PHASE-00` — Reference Forensics & Baseline)**
- **In Progress:** **`1` (`PHASE-01` — Spec docs complete; awaiting vector SVG authoring & owner sign-offs)**
- **Blocked (on Upstream Exit Criteria):** **`1` (`PHASE-02` — All 4 blueprint docs complete; CSS tokens, shared primitives, & mask geometric test blocked until Phase 01 finishes)**
- **Not Started (Dependency-Gated):** **`12` (`PHASE-03` through `PHASE-14`)** — Implementation must **not** begin on Phase 03/04 until Phases 00, 01, and 02 achieve `COMPLETE` acceptance.

---

## 7. Open Blockers & Owner Decisions Required Before Phase 01–02 Sign-Off

1. **Public Listing Business Data & Pricing Boundary (`context.md` §9):** Confirm whether publicly gathered verified Coimbatore data & printed menu pricing (`THENNAN_CHOLAI_RESEARCH_AND_REPO_ANALYSIS.md`) may populate `src/data/` during recreation or whether fields remain `null` / `"Pending Client Confirmation"` until direct client sign-off (and resolve `641049` vs `641029` PIN and `11:00–23:00` vs `12:30–22:30` hours).
2. **Staged Photos & Bar Menu Inclusion (`reference-media/`):** Approve whether `hero-portal.mp4` (`1080×720`, `14s`) and `photos/09..18*.webp` from `reference-media/teammate-staged-assets/` move into `public/media/` for Phases 04–12, and confirm excluding *Ribu Social Welfare Club* liquor menu items.
3. **Business CTA Compliance Policy:** Resolve whether business CTAs (`Reserve`, `Book a Table`, `Get Direction`) link to interactive subpages/modals (`/reserve`, `/inquiries`, Google Maps) or whether a dedicated `/under-construction` route rendering **`UNDER CONSTRUCTION — THIS COULD BE YOUR WEBSITE`** is still required for sales-demo lock.
4. **Transparent Crest Artwork & Testimonials Clearance:** Approve creating original Thennan *sikku kolam* SVG vector assets cleanly derived from `public/brand/thennan-cholai-logo.jpg` (removing `lotus-mask.svg` dependency), and confirm testimonial clearance for Phase 10 (`verified reviews` vs `honest venue highlights`).
5. **Browser Visual QA Environment:** Enable Chrome remote debugging (`DevToolsActivePort`) or run local Chromium inspection before marking Phases 03–14 `COMPLETE`.

---

## 8. Final Programme Acceptance Criteria

The programme is accepted **only** when:
1. All `15` phases (`PHASE-00` through `PHASE-14`) achieve `COMPLETE` status in order.
2. Live visual screenshots and interactive verification across `1440px`, `1280px`, `768px`, and `375px` confirm visual, structural, behavioural, and responsive parity with `reference-media/rameshwaramcafe-walkthrough.mp4`.
3. Zero Rameshwaram Cafe logos, photographs, videos, copy, reviews, contacts, or source code appear anywhere in runtime `src/` or `public/`.
4. Zero fabricated prices, fake reviews, unverified claims, broken links, console errors, or accessibility failures exist.
5. `npm run lint`, `npm run typecheck`, and `npm run build` pass with exit code `0` after the final commit-ready edit.

---

## 9. Phase Execution Protocol (Mandatory for All Future Work)

Every coding session executing this roadmap **must** follow these 11 steps in strict order:
1. Read the target phase inside this `implementation_plan.md`.
2. Confirm every upstream dependency phase has status `COMPLETE`.
3. Inspect the corresponding timestamps in `docs/architecture/REFERENCE_STORYBOARD.md` (and re-watch that slice of `reference-media/rameshwaramcafe-walkthrough.mp4` if needed) plus mapped assets.
4. Inspect existing related files under `src/` before editing.
5. Implement **only** the current phase — never bundle multiple phases into one giant pass.
6. Run relevant checks (`npm run lint`, `npm run typecheck`, `npm run build`, responsive/DOM tests).
7. Compare visual layout, typography, spacing, and interaction behaviour directly against the walkthrough reference.
8. Record verification screenshots, command results, or honest blockers.
9. Update task checkboxes (`[x]`) and phase status (`IN PROGRESS` / `BLOCKED` / `COMPLETE`) in this file.
10. Record major architectural/design changes in `context.md` and `docs/architecture/DECISIONS.md`.
11. Proceed only then to the next dependency-satisfied phase.
