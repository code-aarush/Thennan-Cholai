# Repository Audit — Thennan Cholai

**Audit Date:** December 23, 2026  
**Baseline Audited:** Branch `design/brand-identity-adaptation` (`9a3a148`)  
**Scope:** Complete repository file inventory excluding `node_modules/`, `.next/`, `.git/`, and `tsconfig.tsbuildinfo`.

---

## 1. Summary of Findings
- **Active Application (`src/`):** Clean Next.js 16 App Router 5-act site; detected 4× duplicated modal/drawer `Escape` + scroll-lock + focus-restore `useEffect` logic, 1 unused hook (`src/hooks/useScrollProgress.ts`), 1 hardcoded array duplicating `src/data/menu.ts` (`SpatialTableSection.tsx`), 1 unused data export (`GALLERY_ITEMS`), and 1 unused type export (`ButtonProps`).
- **Public Runtime Assets (`public/`):** All 17 client media assets and `public/brand/thennan-cholai-logo.jpg` are actively referenced; 5 default `create-next-app` SVG icons (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) had zero references.
- **Exact SHA-256 Duplicates Found:**
  - `RAMESHWARAM_CAFE_REFERENCE_ANALYSIS.md` === `docs/research/rameshwaram-cafe/REFERENCE_ANALYSIS.md` (`51ad9ea27e98`)
  - `docs/THENNAN_CHOLAI_RESEARCH_AND_REPO_ANALYSIS.md` === `docs/research/rameshwaram-cafe/sources/THENNAN_CHOLAI_RESEARCH_AND_REPO_ANALYSIS.md` (`9d4f65a27c09`)
  - `reference-media/teammate-staged-assets/brand/logo-original.jpg` === `reference-media/Logo/logo..jpg` === `public/brand/thennan-cholai-logo.jpg` (`66e54888c4f7`)
- **Broken Links Found:** 3 broken relative links inside `docs/research/rameshwaram-cafe/REFERENCE_ANALYSIS.md`.
- **Stale Documentation:** `docs/MOTION_SYSTEM.md`, `docs/ARCHITECTURE.md`, and `docs/DECISIONS.md` contained pre-GSAP / pre-adaptation statements.

---

## 2. Classification & Action Matrix

| Category | Paths | Used / Purpose | Duplicate / Stale | Action | Risk |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **A/C. App & Routing** | `src/app/{layout,page,globals.css,favicon.ico}` | Active App Router shell & 5-act route | No | **KEEP** | High if altered |
| **B. Layout & UI** | `Header`, `MobileNav`, `Footer`, `Badge`, `BrandLogo`, `Button`, `Container`, `DemoWatermark`, `Reveal`, `SectionHeading` | Active shared UI & layout components | Modal/drawer lifecycle duplicated; `ButtonProps` unused export | **REFACTOR** (`useDialogLifecycle` + unexport `ButtonProps`) | Low |
| **B. Page Sections** | `HeroArrivalSection`, `GroveJourneySection`, `SpatialTableSection`, `FireGallerySection`, `InvitationSection` | Active Acts 01–05 on `/` | Hardcoded dish spotlights in `SpatialTableSection`; modal duplication | **REFACTOR** (move data to `src/data/menu.ts`, use `useDialogLifecycle`) | Low |
| **B. Reservation** | `ReservationContext.tsx`, `ReservationModal.tsx` | Simulated demo booking modal | Duplicated dialog lifecycle | **REFACTOR** (use `useDialogLifecycle`) | Low |
| **D. Hooks** | `usePointerParallax.ts`, `useReducedMotion.ts`, `useDialogLifecycle.ts` (new) | Active spatial/accessibility hooks | `useScrollProgress.ts` unused (`0` hits) | **REMOVE** `useScrollProgress.ts` | None |
| **E/F. Data & Types** | `src/data/{restaurant,menu,media}.ts`, `src/types/{index,restaurant,menu,media}.ts` | Centralised business, menu & media truth | `GALLERY_ITEMS` unused export | **REFACTOR** (export `MENU_SPOTLIGHTS` & `VIDEO_REELS`, prune dead array) | Low |
| **G. Brand Logo** | `public/brand/thennan-cholai-logo.jpg`, `reference-media/Logo/logo..jpg` | Official owner-supplied logo | `logo-original.jpg` exact SHA-256 duplicate | **REMOVE** duplicate `logo-original.jpg`; **KEEP** source & runtime | None |
| **H. Client Media** | `public/media/{photos/*,stills/*,videos/*}` (17 files) + `Thennan_Cholai_Media/` (gitignored) | Runtime media & untouched local originals | Web/Stills/Videos match local archive (intentional separation) | **KEEP** | Critical |
| **I. Research** | `docs/research/rameshwaram-cafe/**`, `reference-media/**` | Teammate research & walkthrough/assets | 2 root/docs exact MD copies; 3 broken links | **REMOVE** 2 duplicate MD copies; **REFACTOR** links | None |
| **J/K. Docs & Rules** | `AGENTS.md`, `context.md`, `README.md`, `CONTRIBUTING.md`, `implementation_plan.md`, `docs/*.md`, `.agents/rules/*.md` | Governance & project docs | Stale statements in `MOTION_SYSTEM`, `ARCHITECTURE`, `DECISIONS` | **REFACTOR** to match codebase; add cleanup docs | Low |
| **L/O. Config & Deps** | `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.gitignore`, `.env.example`, `.github/PULL_REQUEST_TEMPLATE.md` | Build, lint, TS, Git & PR template | Clean | **KEEP** | High |
| **Q. Starter SVGs** | `public/{file,globe,next,vercel,window}.svg` | Unused `create-next-app` template SVGs (`0` hits) | Unused | **REMOVE** | None |
