# Maintenance Guide — Thennan Cholai

Practical engineering guide for developers and AI agents maintaining this repository.

---

## 1. Quick Start & Verification
```bash
npm ci
npm run dev       # Local server at http://localhost:3000
npm run lint      # ESLint check
npm run typecheck # Strict TypeScript check (tsc --noEmit)
npm run build     # Production build verification
```

## 2. Where to Make Changes
- **Business details, navigation & footer links:** [`src/data/restaurant.ts`](../src/data/restaurant.ts) (preserve `null` for unconfirmed client inputs).
- **Menu items & spotlight cards:** [`src/data/menu.ts`](../src/data/menu.ts) and [`src/types/menu.ts`](../src/types/menu.ts).
- **Media descriptors & video reels:** [`src/data/media.ts`](../src/data/media.ts) (served from `public/media/`).
- **Theme colours & typography tokens:** [`src/app/globals.css`](../src/app/globals.css) (`@theme inline`) and [`docs/DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md).
- **Accessible modals & drawers:** Reuse [`src/hooks/useDialogLifecycle.ts`](../src/hooks/useDialogLifecycle.ts) rather than writing new `Escape` / scroll-lock effects.

## 3. Core Rules
1. Read `AGENTS.md` and `context.md` before coding.
2. Never fabricate food prices, reviews, addresses, phone numbers, or operating hours.
3. Never replace official Thennan Cholai branding or `public/media/` with external `reference-media/` assets without explicit owner approval.
4. Work on a feature branch off `main` and open a Pull Request using `.github/PULL_REQUEST_TEMPLATE.md`.
