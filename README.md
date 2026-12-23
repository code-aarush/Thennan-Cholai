# Thennan Cholai (தென்னஞ்சோலை) — Website Demonstration

> **Tagline:** *Suvaiyin Sorgam*  
> **Creative Concept:** *Enter the Grove*  
> **Status:** Interactive Demonstration Prototype (Not Production-Ready)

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
├── .github/                 # Pull Request template
├── docs/                    # Architecture, design system, motion, asset inventory, onboarding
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
1. Read [CONTRIBUTING.md](./CONTRIBUTING.md) and [docs/TEAM_ONBOARDING.md](./docs/TEAM_ONBOARDING.md).
2. Branch off `main` (`feature/...`, `fix/...`, `design/...`, `docs/...`).
3. Run `npm run lint`, `npm run typecheck`, and `npm run build` before opening a Pull Request.

## Documentation Index
- [context.md](./context.md) — Canonical project memory and confirmed/pending facts
- [AGENTS.md](./AGENTS.md) — Mandatory instructions for AI coding agents
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Git & PR guidelines
- [docs/TEAM_ONBOARDING.md](./docs/TEAM_ONBOARDING.md) — Developer onboarding guide
- [implementation_plan.md](./implementation_plan.md) — Phased roadmap and acceptance criteria
- [docs/ASSET_INVENTORY.md](./docs/ASSET_INVENTORY.md) — Complete audit of all 13 photos and 4 videos
- [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) — Proposed visual tokens, typography, and layout rules
- [docs/CREATIVE_DIRECTION.md](./docs/CREATIVE_DIRECTION.md) — Creative thesis & materiality
- [docs/IMMERSIVE_EXPERIENCE_SPEC.md](./docs/IMMERSIVE_EXPERIENCE_SPEC.md) — Five-act spatial narrative
- [docs/MOTION_SYSTEM.md](./docs/MOTION_SYSTEM.md) — GSAP & CSS 3D motion architecture
- [docs/INTERACTION_SPEC.md](./docs/INTERACTION_SPEC.md) — Signature interaction specifications
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Application architecture and data flow
- [docs/CONTENT_REQUIREMENTS.md](./docs/CONTENT_REQUIREMENTS.md) — Information checklist needed from the client
- [docs/DECISIONS.md](./docs/DECISIONS.md) — Architectural decision log
- [docs/REPOSITORY_STRUCTURE.md](./docs/REPOSITORY_STRUCTURE.md) — Final directory architecture
- [docs/MAINTENANCE_GUIDE.md](./docs/MAINTENANCE_GUIDE.md) — Developer & AI agent maintenance guide
- [docs/ASSET_GOVERNANCE.md](./docs/ASSET_GOVERNANCE.md) — Media & brand asset separation rules
- [docs/RESEARCH_KNOWLEDGE_INDEX.md](./docs/RESEARCH_KNOWLEDGE_INDEX.md) — Preserved Rameshwaram Cafe & competitor research (reference only)
- [docs/CLEANUP_SUMMARY.md](./docs/CLEANUP_SUMMARY.md) — Repository cleanup summary (`chore/repository-cleanup`)

## Current Status
- **Completed:** Foundation, Design System, Media Integration, and 5-Act Interactive Homepage Prototype.
- **Pending:** Standalone `/menu`, `/reserve`, `/gallery`, `/contact` routes, browser visual QA screenshots, and client-confirmed business details.
