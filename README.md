# Thennan Cholai (தென்னஞ்சோலை) — Website Demonstration

> **Tagline:** *Suvaiyin Sorgam*  
> **Controlling Programme:** Reference-Aligned Editorial Recreation ([`implementation_plan.md`](./implementation_plan.md) · [`REFERENCE_STORYBOARD.md`](./docs/architecture/REFERENCE_STORYBOARD.md))  
> **Status:** Foundation Architecture Active — **Phase 00 `COMPLETE` · Phase 01 `IN PROGRESS` · Phase 02 `BLOCKED` on Phase 01** (current `/` runs clean pre-recreation baseline)

---

## Project Overview
This repository houses the frontend demonstration website for **Thennan Cholai**, a vegetarian and non-vegetarian restaurant in Coimbatore known for its outdoor coconut-garden ambience, private tent-style dining, traditional South Indian banana-leaf meals, and signature non-vegetarian dishes.

The purpose of this project is to demonstrate a bespoke, dimensional hospitality web experience to the prospective client prior to commissioning the full production website.

## Technology Stack
- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS 4
- **Motion & Depth:** GSAP + ScrollTrigger + Native CSS 3D Transforms
- **Icons:** `lucide-react`
- **Package Manager:** `npm`

## Implemented Features (Demo Scope)
- **Act 01 — The Arrival:** Full-viewport dimensional hero with GSAP entrance choreography, pointer-reactive layered depth, and scroll-out handoff.
- **Act 02 — Enter the Grove:** ScrollTrigger-pinned Day-to-Dusk garden transition (`05-garden-daylight.webp` → `08-evening-palms.webp`), private tent dining split (`03-tent-dining.webp`, `06-tent-view.webp`), and subtle `DEMO FOR THENNAN CHOLAI` editorial watermark.
- **Act 03 — The Table:** Interactive 3D-tilting culinary explorer with an expandable Dish Detail Modal (observed items only; pricing honestly marked pending client confirmation).
- **Act 04 — The Fire:** Horizontal draggable (desktop) and swipeable (mobile) 9:16 video reel gallery (`preload="none"`) with a focused 9:16 video lightbox.
- **Act 05 — The Invitation:** Interactive simulated `ReservationModal` (with validation and demo notice) and Coimbatore location preview.

## Getting Started

### Prerequisites
- Node.js 20+
- npm 10+

### Installation
```bash
npm ci
```

### Development
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### Verification Commands
```bash
npm run lint
npm run typecheck
npm run build
```

## Repository Structure
```text
Thennan-Cholai/
├── .agents/rules/           # Antigravity modular coding, design & content rules
├── docs/
│   ├── architecture/        # ARCHITECTURE.md, DECISIONS.md, REFERENCE_STORYBOARD.md, REFERENCE_INTERACTION_SPEC.md, REFERENCE_GAP_ANALYSIS.md
│   ├── archive/             # Historical audit snapshots & superseded specs
│   ├── design/              # DESIGN_SYSTEM.md, BRAND_ADAPTATION.md, MOTION_SYSTEM.md, EDITORIAL_DESIGN_SYSTEM.md, COCONUT_CANOPY_*, HOMEPAGE_LAYOUT_BLUEPRINT.md, RESPONSIVE_DESIGN_SPEC.md
│   ├── operations/          # DEVELOPER_GUIDE.md, ASSET_INVENTORY.md, ASSET_MAPPING.md, VIDEO_ASSET_ANALYSIS.md, CONTENT_REQUIREMENTS.md
│   └── research/            # RESEARCH_KNOWLEDGE_INDEX.md + rameshwaram-cafe/
├── public/
│   ├── brand/               # Official runtime logo (thennan-cholai-logo.jpg)
│   └── media/               # 17 optimised runtime photos, reel stills, and MP4 reels
├── reference-media/         # Preserved research walkthrough, external scans, source Logo/
├── src/
│   ├── app/                 # App Router layout, globals.css, page.tsx
│   ├── components/          # layout/, reservation/, sections/, ui/
│   ├── data/                # Centralised restaurant, menu, and media data
│   ├── hooks/               # useDialogLifecycle, usePointerParallax, useReducedMotion
│   └── types/               # Strict TypeScript interfaces
├── AGENTS.md                # Primary AI agent workspace instructions
├── CONTRIBUTING.md          # Branching, commit, and PR workflow
├── context.md               # Canonical project memory
├── implementation_plan.md   # Phased development roadmap (Phases 0–9)
└── README.md                # This file
```

## Collaboration Workflow
1. Read [CONTRIBUTING.md](./CONTRIBUTING.md) and [docs/operations/DEVELOPER_GUIDE.md](./docs/operations/DEVELOPER_GUIDE.md).
2. Branch off `main` (`feature/...`, `fix/...`, `design/...`, `docs/...`).
3. Run `npm run lint`, `npm run typecheck`, and `npm run build` before opening a Pull Request.

## Documentation Index
- [context.md](./context.md) — Canonical project memory and confirmed/pending facts
- [AGENTS.md](./AGENTS.md) — Mandatory instructions for AI coding agents
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Git & PR guidelines
- [implementation_plan.md](./implementation_plan.md) — **Single canonical 15-phase development roadmap (`PHASE-00`..`PHASE-14`)**
- **Phase 00 Forensics:** [REFERENCE_STORYBOARD.md](./docs/architecture/REFERENCE_STORYBOARD.md) · [REFERENCE_INTERACTION_SPEC.md](./docs/architecture/REFERENCE_INTERACTION_SPEC.md) · [REFERENCE_GAP_ANALYSIS.md](./docs/architecture/REFERENCE_GAP_ANALYSIS.md)
- **Phase 01 Asset & Mask Specs:** [ASSET_MAPPING.md](./docs/operations/ASSET_MAPPING.md) · [VIDEO_ASSET_ANALYSIS.md](./docs/operations/VIDEO_ASSET_ANALYSIS.md) · [COCONUT_CANOPY_DESIGN_SPEC.md](./docs/design/COCONUT_CANOPY_DESIGN_SPEC.md)
- **Phase 02 Design Blueprints:** [EDITORIAL_DESIGN_SYSTEM.md](./docs/design/EDITORIAL_DESIGN_SYSTEM.md) · [COCONUT_CANOPY_MOTION_SPEC.md](./docs/design/COCONUT_CANOPY_MOTION_SPEC.md) · [HOMEPAGE_LAYOUT_BLUEPRINT.md](./docs/design/HOMEPAGE_LAYOUT_BLUEPRINT.md) · [RESPONSIVE_DESIGN_SPEC.md](./docs/design/RESPONSIVE_DESIGN_SPEC.md)
- **Operations & Architecture:** [DEVELOPER_GUIDE.md](./docs/operations/DEVELOPER_GUIDE.md) · [ASSET_INVENTORY.md](./docs/operations/ASSET_INVENTORY.md) · [CONTENT_REQUIREMENTS.md](./docs/operations/CONTENT_REQUIREMENTS.md) · [ARCHITECTURE.md](./docs/architecture/ARCHITECTURE.md) · [DECISIONS.md](./docs/architecture/DECISIONS.md)
- **Legacy Baseline & Archive:** [DESIGN_SYSTEM.md](./docs/design/DESIGN_SYSTEM.md) · [BRAND_ADAPTATION.md](./docs/design/BRAND_ADAPTATION.md) · [MOTION_SYSTEM.md](./docs/design/MOTION_SYSTEM.md) · [RESEARCH_KNOWLEDGE_INDEX.md](./docs/research/RESEARCH_KNOWLEDGE_INDEX.md) · [docs/archive/README.md](./docs/archive/README.md)

## Current Status
- **Phase 00 (`COMPLETE`):** Full two-pass walkthrough forensics (`00:00–03:06`), interaction/state-machine specs, and 31-file `src/` gap audit completed on disk.
- **Phase 01 (`IN PROGRESS`):** Asset forensics, video codec/visual audit, and twin-coconut-palm silhouette geometry spec completed; awaiting SVG authoring (`public/brand/*.svg`) and owner sign-offs before Phase 02 execution (`BLOCKED`).
- **Phases 03–14 (`NOT STARTED`):** Gated until Phases 00, 01, and 02 achieve `COMPLETE` acceptance.
