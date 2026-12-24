# Developer & Maintenance Guide — Thennan Cholai

Unified onboarding, development, and maintenance guide for engineers and AI coding agents.

---

## 1. Prerequisites & Local Setup
- **Node.js:** v20+ (verified on v24.14.0)
- **npm:** v10+ (verified on 11.9.0)

```bash
git clone https://github.com/code-aarush/Thennan-Cholai.git
cd Thennan-Cholai
npm ci
```

Copy `.env.example` to `.env.local` only if needed for local overrides (no secrets or API keys are required):
```bash
cp .env.example .env.local
```

### Run & Verify
```bash
npm run dev       # Start local dev server at http://localhost:3000
npm run lint      # ESLint check
npm run typecheck # Strict TypeScript check (tsc --noEmit)
npm run build     # Production build verification
```
All three checks (`lint`, `typecheck`, `build`) must pass cleanly before merging changes.

---

## 2. Essential Reading Before Coding
1. [`context.md`](../../context.md) — Canonical project memory (confirmed facts, adopted brand system, current implementation status).
2. [`AGENTS.md`](../../AGENTS.md) — Mandatory workspace engineering rules and design governance.
3. [`CONTRIBUTING.md`](../../CONTRIBUTING.md) — Branch naming, commit conventions, and review rules.
4. [`docs/design/DESIGN_SYSTEM.md`](../design/DESIGN_SYSTEM.md) — Adopted brand palette, typography, and tokens.
5. [`docs/architecture/ARCHITECTURE.md`](../architecture/ARCHITECTURE.md) — Application architecture and directory map.
6. [`implementation_plan.md`](../../implementation_plan.md) & [`docs/architecture/REFERENCE_STORYBOARD.md`](../architecture/REFERENCE_STORYBOARD.md) — Controlling 15-phase Rameshwaram reference recreation programme and two-pass video storyboard.
7. [`docs/research/RESEARCH_KNOWLEDGE_INDEX.md`](../research/RESEARCH_KNOWLEDGE_INDEX.md) — Supporting reference studies and public listing analysis.

---

## 3. Where to Make Changes
- **Business metadata, nav & footer links:** [`src/data/restaurant.ts`](../../src/data/restaurant.ts) (preserve `null` for unconfirmed client inputs).
- **Menu items & spotlight cards:** [`src/data/menu.ts`](../../src/data/menu.ts) and [`src/types/menu.ts`](../../src/types/menu.ts).
- **Media descriptors & video reels:** [`src/data/media.ts`](../../src/data/media.ts) (served from `public/media/`).
- **Theme colours & typography tokens:** [`src/app/globals.css`](../../src/app/globals.css) (`@theme inline`) and [`docs/design/DESIGN_SYSTEM.md`](../design/DESIGN_SYSTEM.md).
- **Accessible modals & drawers:** Reuse [`src/hooks/useDialogLifecycle.ts`](../../src/hooks/useDialogLifecycle.ts) instead of duplicating `Escape` / body scroll-lock / focus-restoration logic.
- **Pointer parallax:** Reuse [`src/hooks/usePointerParallax.ts`](../../src/hooks/usePointerParallax.ts) (mutates `--px`/`--py` CSS variables without React re-renders).

---

## 4. Core Rules
1. Never fabricate food prices, descriptions, reviews, addresses, phone numbers, or operating hours.
2. Never replace official Thennan Cholai branding or `public/media/` with external `reference-media/` assets without explicit owner approval.
3. Keep raw client media in `Thennan_Cholai_Media/` untouched.
