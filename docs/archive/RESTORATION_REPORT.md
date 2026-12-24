# Selective Restoration Report — Thennan Cholai

**Date:** December 23, 2026  
**Restoration Branch:** `restore/approved-thennan-design`  
**Backup Branch (Teammate State):** `backup/pre-restore-21340cf` (`21340cf`)  
**Selected Approved Baseline:** `04d666a` (`04d666a87c5828eefa1dc0f5aec098247e5b7fb2` — `feat: initialise Thennan Cholai immersive website`)  
**Teammate Commit Inspected:** `21340cf` (`21340cfc887473530b07eab1b59508b837b62e22` — `docs: add Rameshwaram Cafe reference analysis, research docs, media assets, and handoff plan` by `Anush <anushwastaken@gmail.com>`)

---

## 1. Why Baseline `04d666a` Was Selected
Repository history on `origin/main` contains exactly two commits: `04d666a` (the complete, previously approved **Enter the Grove** 5-act website implementation by Aarush) and `21340cf` (the teammate's White/Peach/Temple-Red redesign + Rameshwaram Cafe research). `04d666a` contains all 13 identifying characteristics requested for restoration.

## 2. Restored Application Inventory (`git diff --stat 04d666a -- src public/media` = empty)
- **App Shell:** `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/app/favicon.ico`
- **Layout:** `Header.tsx`, `MobileNav.tsx`, `Footer.tsx`
- **5-Act Sections:** `HeroArrivalSection.tsx`, `GroveJourneySection.tsx`, `SpatialTableSection.tsx`, `FireGallerySection.tsx`, `InvitationSection.tsx`
- **UI Primitives:** `Badge.tsx`, `Button.tsx`, `Container.tsx`, `DemoWatermark.tsx` (restored), `Reveal.tsx`, `SectionHeading.tsx`
- **Reservation Demo:** `ReservationContext.tsx`, `ReservationModal.tsx`
- **Hooks:** `usePointerParallax.ts`, `useReducedMotion.ts`, `useScrollProgress.ts` (restored)
- **Data & Types:** `src/data/{restaurant,menu,media}.ts`, `src/types/{index,restaurant,menu,media}.ts`
- **Active Media (`public/media/`):** Strictly the **17 approved runtime assets** (`8` `.webp` photos, `5` `.jpg` stills, `4` `.mp4` videos) + `public/media/README.md`.
- **Active Rules & Design Docs Restored:** `docs/DESIGN_SYSTEM.md`, `docs/MOTION_SYSTEM.md`, `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`, `.agents/rules/design-guidelines.md`, `.agents/rules/content-integrity.md`, `.env.example`, `README.md`, `implementation_plan.md`.

## 3. Unwanted Redesign Files Removed from Active `src/`
- `src/app/{contact,gallery,inquiries,menu,reserve}/page.tsx`
- `src/components/gallery/GalleryExperience.tsx`
- `src/components/inquiries/BusinessInquiryForm.tsx`
- `src/components/menu/MenuExplorer.tsx`
- `src/components/reservation/ReservationPageClient.tsx`
- `src/components/ui/{KolamDivider,KolamFrame}.tsx`
- `src/lib/inquiries.ts`, `src/types/inquiry.ts`

## 4. Research & Theme Context Preserved (Zero Data Loss)
- **Knowledge Base:** Created [`RESEARCH_KNOWLEDGE_INDEX.md`](../research/RESEARCH_KNOWLEDGE_INDEX.md) and [`docs/research/rameshwaram-cafe/`](../research/rameshwaram-cafe/) (`README.md`, `REFERENCE_ANALYSIS.md`, `THEME_CONTEXT.md`, `VISUAL_REFERENCES.md`, `INTERACTION_PATTERNS.md`, `NAVIGATION_AND_UX.md`, `ASSET_REFERENCES.md`, `sources/THENNAN_CHOLAI_RESEARCH_AND_REPO_ANALYSIS.md`).
- **Original Research Docs Kept Intact:** `RAMESHWARAM_CAFE_REFERENCE_ANALYSIS.md` and `docs/THENNAN_CHOLAI_RESEARCH_AND_REPO_ANALYSIS.md`.
- **Reference Media Kept Intact:** `reference-media/rameshwaramcafe-walkthrough.mp4` and `reference-media/internet-assets/`.
- **Teammate-Staged Assets Relocated (not deleted):** `public/media/{brand/*,photos/09..18*.webp,videos/hero-portal.mp4}` → `reference-media/teammate-staged-assets/`.

## 5. Infrastructure Retained
- `package.json` & `package-lock.json` (unchanged by `21340cf`; retains `gsap`, `lucide-react`, Next.js `16.5.3`, React `19.3.1`, Tailwind CSS `4.3.3`)
- `.gitignore`, `CONTRIBUTING.md`, `.github/PULL_REQUEST_TEMPLATE.md`, `docs/TEAM_ONBOARDING.md` (updated for restored baseline & research index)

## 6. Verification Results
- `npm ci` — **Passed** (`354` packages installed, `0 vulnerabilities`).
- `npm run lint` — **Passed** (0 errors).
- `npm run typecheck` — **Passed** (`tsc --noEmit`, 0 errors).
- `npm run build` — **Passed** (static `/` and `/_not-found` generated cleanly).
- Automated browser visual verification — Pending (Chrome `DevToolsActivePort` not enabled on host).

## 7. Next Steps
1. Open a Pull Request from `restore/approved-thennan-design` → `main`.
2. Perform live Chrome visual QA across `1440px`, `1280px`, `768px`, and `375px`.
3. Evaluate any future selective adoption of verified business data or design ideas from `docs/RESEARCH_KNOWLEDGE_INDEX.md`.
